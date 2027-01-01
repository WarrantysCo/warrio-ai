import "server-only";

import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";

import { leadsFile } from "@/app/lib/integrations/leadStore";
import { isValidWarrantyToken, siteUrl, warrantyToken } from "@/app/lib/warranty/link";

// Price quotes sent on WhatsApp from the home page price finder (2026-12-29).
// Each quote is kept next to the leads, one JSON line each, so the "Pay now"
// link in the WhatsApp message can find the device and price again. The
// price itself is always worked out again from the price list when the
// customer pays, never read from the link.

export type StoredQuote = {
  date: string;
  reference: string;
  mobile: string;
  category_id: string;
  device_price_inr: number;
  contact_consent: boolean;
};

function quotesFile() {
  return path.join(/*turbopackIgnore: true*/ path.dirname(/*turbopackIgnore: true*/ leadsFile()), "quotes.jsonl");
}

export async function saveQuote(quote: StoredQuote): Promise<boolean> {
  try {
    const file = quotesFile();
    await mkdir(/*turbopackIgnore: true*/ path.dirname(file), { recursive: true });
    await appendFile(/*turbopackIgnore: true*/ file, `${JSON.stringify(quote)}\n`, "utf8");
    return true;
  } catch (error) {
    console.error("Saving quote failed:", error instanceof Error ? error.message : error);
    return false;
  }
}

export async function readQuote(reference: string): Promise<StoredQuote | null> {
  let text: string;
  try {
    text = await readFile(/*turbopackIgnore: true*/ quotesFile(), "utf8");
  } catch {
    return null;
  }
  let found: StoredQuote | null = null;
  for (const line of text.split("\n")) {
    if (!line.includes(reference)) continue;
    try {
      const quote = JSON.parse(line) as StoredQuote;
      if (quote.reference === reference) found = quote;
    } catch {
      // skip a broken line
    }
  }
  return found;
}

// Quote references are short and easy to guess, so the link carries a code
// made from the server secret, like the "complete your warranty" link.
export function payToken(reference: string) {
  return warrantyToken(`pay:${reference}`);
}

export function isValidPayToken(reference: string, token: string) {
  return isValidWarrantyToken(`pay:${reference}`, token);
}

export function payLink(reference: string, tenureYears: number) {
  return `${siteUrl()}/pay/${encodeURIComponent(reference)}/${tenureYears}/${payToken(reference)}`;
}

// One order per quote and plan, so tapping the same link twice reuses the
// same order and Razorpay link instead of making a new one.
export function quoteLeadReference(reference: string, tenureYears: number) {
  return `${reference}-${tenureYears}Y`;
}
