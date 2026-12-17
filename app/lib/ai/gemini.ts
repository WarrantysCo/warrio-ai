import "server-only";

import {
  GoogleGenerativeAI,
  GoogleGenerativeAIAbortError,
  GoogleGenerativeAIFetchError,
  type GenerateContentRequest,
} from "@google/generative-ai";
import {
  FileState,
  GoogleAIFileManager,
  type Part,
} from "@google/generative-ai/server";

import type { InvoiceUpload } from "../invoiceFile";

const apiKey = process.env.GEMINI_API_KEY;

// Without a time limit, a stalled Gemini call hangs until the hosting proxy
// itself times out and returns its own HTML error page, which breaks the
// customer's JSON parsing instead of showing our friendly message. Each try
// gets its own limit, and all tries together stay inside one overall budget.
const MODEL_REQUEST_TIMEOUT_MS = 20_000;
const DEFAULT_TOTAL_BUDGET_MS = 45_000;
// Not worth starting another model with less time than this left.
const MIN_ATTEMPT_MS = 5_000;
// Google's 503 "high demand" is usually a brief spike (seconds, not minutes).
// A short pause before the next model gives it a chance to clear instead of
// hitting every model back-to-back while all of them are still overloaded.
const OVERLOAD_BACKOFF_MS = 2_000;

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
const fileManager = apiKey
  ? new GoogleAIFileManager(apiKey, { timeout: MODEL_REQUEST_TIMEOUT_MS })
  : null;

// Tried in order. Google often answers 503 "high demand", or simply stalls,
// for a few seconds, so a busy or slow model hands the request to the next
// one instead of failing the customer.
const MODEL_NAMES = ["gemini-3.1-flash-lite", "gemini-flash-lite-latest", "gemini-flash-latest"];
// These mean the request itself or our API key is wrong, so another model
// would fail the same way. Everything else (timeouts, network blips, 404 for
// a retired model, 429, 5xx) is worth one more try on the next model.
const NO_RETRY_STATUSES = new Set([400, 401, 403]);
const FILE_POLL_INTERVAL_MS = 1_000;
const FILE_POLL_TIMEOUT_MS = 15_000;

export const AI_NOT_CONFIGURED_MESSAGE =
  "Warrio AI is being connected. The AI provider is not configured yet.";
export const AI_UNAVAILABLE_MESSAGE =
  "Warrio is temporarily unavailable. Please try again.";
// Shown when every model failed to read a bill. Never a dead end: the customer
// can retry, or pick their plan by price and send the bill later.
export const BILL_READ_FAILED_MESSAGE =
  "Sorry, Warrio could not read your bill just now. Please upload it once more in a minute. You can also tap \"Find my price\" at the top of the page, choose your plan and pick \"Pay now, send bill later\".";

export function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

export function isRetryableGeminiError(error: unknown) {
  if (error instanceof GoogleGenerativeAIFetchError && error.status !== undefined) {
    return !NO_RETRY_STATUSES.has(error.status);
  }
  // Timeouts (GoogleGenerativeAIAbortError), dropped connections and other
  // network failures have no HTTP status.
  return true;
}

// 429 (rate limited) and 503 (overloaded) mean Google itself is the
// bottleneck right now, not our request, so a brief pause actually helps.
function isOverloadedError(error: unknown) {
  return (
    error instanceof GoogleGenerativeAIFetchError &&
    (error.status === 429 || error.status === 503)
  );
}

function describeError(error: unknown) {
  if (error instanceof GoogleGenerativeAIAbortError) return "timed out";
  if (error instanceof GoogleGenerativeAIFetchError && error.status !== undefined) {
    return String(error.status);
  }
  return getErrorMessage(error);
}

export function createModel(systemInstruction?: string) {
  const client = genAI;
  if (!client) return null;

  return {
    async generateContent(
      request: GenerateContentRequest,
      options: { totalBudgetMs?: number } = {}
    ) {
      const deadline = Date.now() + (options.totalBudgetMs ?? DEFAULT_TOTAL_BUDGET_MS);
      const failures: string[] = [];
      let lastError: unknown;

      for (const model of MODEL_NAMES) {
        const remaining = deadline - Date.now();
        if (failures.length > 0 && remaining < MIN_ATTEMPT_MS) break;

        try {
          return await client
            .getGenerativeModel(
              { model, systemInstruction },
              { timeout: Math.min(MODEL_REQUEST_TIMEOUT_MS, Math.max(remaining, MIN_ATTEMPT_MS)) }
            )
            .generateContent(request);
        } catch (error) {
          lastError = error;
          failures.push(`${model}: ${describeError(error)}`);
          if (!isRetryableGeminiError(error)) throw error;
          console.error(`Gemini ${model} failed (${describeError(error)}), trying the next model.`);

          if (isOverloadedError(error)) {
            const pause = Math.min(OVERLOAD_BACKOFF_MS, deadline - Date.now() - MIN_ATTEMPT_MS);
            if (pause > 0) await new Promise((resolve) => setTimeout(resolve, pause));
          }
        }
      }

      // Say which models were tried, so the problem alert shows the full story.
      const message = `All Gemini models failed (${failures.join("; ")}). Last error: ${getErrorMessage(lastError)}`;
      throw new Error(message, { cause: lastError });
    },
  };
}

async function uploadPdfForAnalysis(invoice: InvoiceUpload, deadline?: number) {
  if (!fileManager) {
    throw new Error(AI_NOT_CONFIGURED_MESSAGE);
  }

  const upload = () =>
    fileManager.uploadFile(invoice.buffer, {
      mimeType: invoice.mimeType,
      displayName: invoice.fileName,
    });
  // One more try if the upload itself stalls or the connection drops.
  const uploaded = await upload().catch((error: unknown) => {
    // A second try is only worth it if there is still time to read the bill.
    if (!isRetryableGeminiError(error) || (deadline && deadline - Date.now() < 15_000)) throw error;
    console.error(`Gemini PDF upload failed (${describeError(error)}), trying again.`);
    return upload();
  });

  const pollUntil = Math.min(Date.now() + FILE_POLL_TIMEOUT_MS, deadline ?? Infinity);
  let latestFile = uploaded.file;

  while (
    latestFile.state === FileState.PROCESSING &&
    Date.now() < pollUntil
  ) {
    await new Promise((resolve) => setTimeout(resolve, FILE_POLL_INTERVAL_MS));
    latestFile = await fileManager.getFile(latestFile.name);
  }

  if (latestFile.state !== FileState.ACTIVE) {
    throw new Error("Uploaded invoice file is not ready for analysis yet.");
  }

  return {
    part: {
      fileData: {
        mimeType: latestFile.mimeType,
        fileUri: latestFile.uri,
      },
    } satisfies Part,
    cleanup: async () => {
      try {
        await fileManager.deleteFile(latestFile.name);
      } catch {
        // Best-effort cleanup only.
      }
    },
  };
}

// PDFs go through the Gemini file API; images are sent inline. `deadline`
// (a Date.now() time) stops waiting for a slow PDF in time to still answer.
export async function prepareInvoicePart(
  invoice: InvoiceUpload,
  deadline?: number
): Promise<{ part: Part; cleanup?: () => Promise<void> }> {
  if (invoice.mimeType === "application/pdf") {
    return uploadPdfForAnalysis(invoice, deadline);
  }

  return {
    part: {
      inlineData: {
        mimeType: invoice.mimeType,
        data: invoice.buffer.toString("base64"),
      },
    },
  };
}
