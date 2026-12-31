import "server-only";

import { SchemaType, type ObjectSchema } from "@google/generative-ai/server";

import {
  AI_NOT_CONFIGURED_MESSAGE,
  AI_UNAVAILABLE_MESSAGE,
  BILL_READ_FAILED_MESSAGE,
  createModel,
  getErrorMessage,
  prepareInvoicePart,
} from "../../ai/gemini";
import type { InvoiceUpload } from "../../invoiceFile";
import { reportProblem } from "../../monitoring/problems";
import { buildVerifiedDataBlock } from "../knowledge";
import type { AgentRequest, AgentResponse, WarrioAgent } from "../types";
import {
  buildExtractionPrompt,
  buildReplyPrompt,
  categoryNames,
} from "./instructions";
import { decideSale, getCategory, getCategoryByName } from "./pricing";
import type { InvoiceDetails, SalesAnalysis, SalesDecision } from "./types";

const nullableString = { type: SchemaType.STRING, nullable: true } as const;

const extractionSchema: ObjectSchema = {
  type: SchemaType.OBJECT,
  properties: {
    is_invoice: { type: SchemaType.BOOLEAN },
    seller: nullableString,
    invoice_number: nullableString,
    invoice_date: nullableString,
    name_on_invoice: nullableString,
    product_category: {
      type: SchemaType.STRING,
      format: "enum",
      enum: categoryNames(),
    },
    brand: nullableString,
    model: nullableString,
    serial_or_imei: nullableString,
    price_inr: { type: SchemaType.NUMBER, nullable: true },
    purchase_country: nullableString,
    customer_language: {
      type: SchemaType.STRING,
      format: "enum",
      enum: ["english", "hindi", "hinglish"],
    },
    notes_for_team: { type: SchemaType.STRING },
  },
  required: [
    "is_invoice",
    "seller",
    "invoice_number",
    "invoice_date",
    "name_on_invoice",
    "product_category",
    "brand",
    "model",
    "serial_or_imei",
    "price_inr",
    "purchase_country",
    "customer_language",
    "notes_for_team",
  ],
};

type Extraction = {
  isInvoice: boolean;
  invoice: InvoiceDetails;
  language: string;
  aiNotes: string;
};

function text(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function parseExtraction(rawText: string): Extraction {
  const parsed = JSON.parse(rawText) as Record<string, unknown>;
  const price = typeof parsed.price_inr === "number" ? parsed.price_inr : null;
  const category = getCategoryByName(text(parsed.product_category));

  return {
    isInvoice: parsed.is_invoice === true,
    invoice: {
      seller: text(parsed.seller),
      invoice_number: text(parsed.invoice_number),
      invoice_date: text(parsed.invoice_date),
      name_on_invoice: text(parsed.name_on_invoice),
      product_category: category?.id ?? "other",
      brand: text(parsed.brand),
      model: text(parsed.model),
      serial_or_imei: text(parsed.serial_or_imei),
      price_inr: price !== null && price > 0 ? Math.round(price) : null,
      purchase_country: text(parsed.purchase_country),
    },
    language: text(parsed.customer_language) ?? "english",
    aiNotes: text(parsed.notes_for_team) ?? "",
  };
}

function firstName(name: string | null | undefined) {
  return name?.trim().split(/\s+/)[0] || null;
}

// Used when the AI reply step fails, so the customer still gets a correct answer.
function fallbackReply(
  invoice: InvoiceDetails,
  decision: SalesDecision,
  customerName?: string
) {
  const name = firstName(customerName) ?? firstName(invoice.name_on_invoice);
  const greeting = name ? `Hi ${name},` : "Hi,";
  const device = [invoice.brand, invoice.model].filter(Boolean).join(" ");

  if (decision.eligibility_status !== "eligible" || !decision.recommended_plan) {
    return `${greeting}\nThank you for sharing your invoice${device ? ` for your ${device}` : ""}.\nA team member from Warrantys.co will check the details and call you shortly.`;
  }

  return `${greeting}\nI can see your ${device || getCategory(invoice.product_category)?.name}${invoice.price_inr ? ` bought for Rs ${invoice.price_inr.toLocaleString("en-IN")}` : ""}.\nI recommend the ${decision.recommended_plan} for Rs ${decision.plan_price_inr?.toLocaleString("en-IN")}.\nIt covers repairs of manufacturing and electrical faults after the brand warranty ends.\nWhenever you feel ready, our team can share a secure payment link. If you have any question, I am happy to help.`;
}

// The whole bill reading must finish well before the hosting proxy gives up
// on the request. When it did not (Gemini slow, 45s + 15s allowed), the proxy
// dropped the connection and the customer's phone showed "Load failed" with no
// answer at all (2026-11-29). The browser waits for this, so keep it short.
export const WEBSITE_BILL_BUDGET_MS = 40_000;
// Time kept back for the reply step and sending the answer.
const REPLY_RESERVE_MS = 5_000;
// Not worth asking the AI to write the reply with less time than this left;
// the ready-made reply is used instead.
const MIN_REPLY_MS = 6_000;

const NOT_INVOICE_REPLY =
  "Hi! I could not read the device details from this file. Please upload a clear photo or PDF of the full purchase invoice, and I will suggest the right plan for you.";

// Matches our own invoices/certificates (e.g. "DEETYA WARRANTY PRIVATE LIMITED
// (Warrantys.co)"), as opposed to the customer's original device purchase
// invoice from a retailer.
const OWN_SELLER_PATTERN = /deetya warranty|warrantys\.co/i;

const OWN_INVOICE_REPLY =
  "Hi! This looks like your Warrantys.co extended warranty invoice, not a new device purchase invoice — you already have an active plan for this device, so there's no need to buy another. If you need help with a claim or have questions about your existing plan, just let me know and our team will assist you.";

export async function analyzeInvoice(input: {
  message: string;
  customerName?: string;
  invoice: InvoiceUpload;
  now?: Date;
  // How long the whole reading may take. Background re-reads can wait longer.
  budgetMs?: number;
}): Promise<AgentResponse> {
  const model = createModel();

  if (!model) {
    return { success: false, agent: "sales", message: AI_NOT_CONFIGURED_MESSAGE };
  }

  const now = input.now ?? new Date();
  const deadline = Date.now() + (input.budgetMs ?? WEBSITE_BILL_BUDGET_MS);
  let cleanup: undefined | (() => Promise<void>);

  try {
    const invoicePart = await prepareInvoicePart(input.invoice, deadline - REPLY_RESERVE_MS);
    cleanup = invoicePart.cleanup;

    const extracted = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: buildExtractionPrompt({
                message: input.message,
                customerName: input.customerName,
                today: now.toISOString().slice(0, 10),
              }),
            },
            invoicePart.part,
          ],
        },
      ],
      generationConfig: {
        temperature: 0,
        responseMimeType: "application/json",
        responseSchema: extractionSchema,
        maxOutputTokens: 1024,
      },
    },
    { totalBudgetMs: Math.max(deadline - REPLY_RESERVE_MS - Date.now(), 5_000) });

    const extraction = parseExtraction(extracted.response.text());

    if (extraction.isInvoice && OWN_SELLER_PATTERN.test(extraction.invoice.seller ?? "")) {
      // Flagged clearly (not just left to the AI's own notes) so it stands
      // out in amber on /admin/warranty and in the leads export, per Amit
      // (31 Dec 2026): Warrio must highlight this case, not handle it quietly.
      const flaggedNote = [
        "ALREADY HAS A PLAN: customer uploaded their own existing Warrantys.co extended warranty invoice/certificate (not a new device purchase invoice) — no new plan was recommended.",
        extraction.aiNotes,
      ]
        .filter(Boolean)
        .join(" ");
      const analysis: SalesAnalysis = {
        is_invoice: true,
        invoice: extraction.invoice,
        eligibility_status: "ineligible",
        eligibility_message:
          "Customer uploaded their own existing Warrantys.co warranty invoice/certificate, not a new device purchase invoice.",
        days_since_purchase: null,
        recommended_plan_id: null,
        recommended_plan: null,
        plan_price_inr: null,
        plan_options: [],
        notes_for_team: flaggedNote,
        reply: OWN_INVOICE_REPLY,
      };
      return { success: true, agent: "sales", message: OWN_INVOICE_REPLY, analysis };
    }

    const decision = decideSale(extraction.invoice, now);
    const { team_notes: teamNotes, ...decisionFields } = decision;
    const notes = [extraction.aiNotes, ...teamNotes].filter(Boolean).join(" ");

    let reply = NOT_INVOICE_REPLY;

    const replyTimeLeft = deadline - Date.now() - 1_000;

    if (extraction.isInvoice) {
      reply = fallbackReply(extraction.invoice, decision, input.customerName);

      if (replyTimeLeft >= MIN_REPLY_MS) try {
        const written = await model.generateContent({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: buildReplyPrompt({
                    message: input.message,
                    customerName: input.customerName,
                    language: extraction.language,
                    invoice: extraction.invoice,
                    categoryName:
                      getCategory(extraction.invoice.product_category)?.name ?? null,
                    decision,
                  }),
                },
              ],
            },
          ],
          generationConfig: { temperature: 0.3, maxOutputTokens: 512 },
        },
        // A ready-made reply exists if this is slow, so don't keep the customer waiting.
        { totalBudgetMs: Math.min(15_000, replyTimeLeft) });
        reply = written.response.text().trim() || reply;
      } catch (error) {
        console.error("Sales reply error:", getErrorMessage(error));
      }
    }

    const analysis: SalesAnalysis = {
      is_invoice: extraction.isInvoice,
      invoice: extraction.invoice,
      ...(extraction.isInvoice
        ? decisionFields
        : {
            ...decisionFields,
            eligibility_status: "cannot_confirm" as const,
            eligibility_message: "The file could not be read as an invoice.",
            recommended_plan_id: null,
            recommended_plan: null,
            plan_price_inr: null,
            plan_options: [],
          }),
      notes_for_team: notes,
      reply,
    };

    return { success: true, agent: "sales", message: reply, analysis };
  } catch (error) {
    await reportProblem({
      kind: "warrio_ai",
      where: "Warrio bill reading",
      message: `Could not read a customer's bill: ${getErrorMessage(error)}`,
    });
    return { success: false, agent: "sales", message: BILL_READ_FAILED_MESSAGE };
  } finally {
    if (cleanup) await cleanup();
  }
}

function buildChatInstruction() {
  return `You are Warrio, the friendly sales assistant for Warrantys.co (Deetya Warranty Private Limited), an Indian company selling extended warranty plans for electronics and home appliances.

Help the customer pick the right plan. The exact price depends on the device price on their invoice, so when they want a plan, ask them to upload their purchase invoice. Keep answers to 5 to 8 short lines, in the customer's language (English, Hindi or Hinglish).

${buildVerifiedDataBlock()}`;
}

async function answerQuestion(request: AgentRequest): Promise<AgentResponse> {
  const model = createModel(buildChatInstruction());

  if (!model) {
    return { success: false, agent: "sales", message: AI_NOT_CONFIGURED_MESSAGE };
  }

  try {
    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: request.selectedProduct
                ? `Product the customer picked: ${request.selectedProduct}\n\n${request.message}`
                : request.message,
            },
          ],
        },
      ],
      generationConfig: { temperature: 0.4 },
    });

    return { success: true, agent: "sales", message: result.response.text() };
  } catch (error) {
    await reportProblem({
      kind: "warrio_ai",
      where: "Warrio chat",
      message: `Could not answer a customer: ${getErrorMessage(error)}`,
    });
    return { success: false, agent: "sales", message: AI_UNAVAILABLE_MESSAGE };
  }
}

export const salesAgent: WarrioAgent = {
  id: "sales",
  title: "Sales",
  job: "Reads the customer's invoice, recommends a plan and creates the lead.",
  status: "live",
  handle: (request) =>
    request.invoice
      ? analyzeInvoice({
          message: request.message,
          customerName: request.customerName,
          invoice: request.invoice,
        })
      : answerQuestion(request),
};
