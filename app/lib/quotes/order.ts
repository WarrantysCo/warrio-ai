import "server-only";

import { getCategory, quotePlans } from "@/app/lib/agents/sales/pricing";
import type { PlanQuote } from "@/app/lib/agents/sales/types";
import { sendLeadToHubSpotDetailed } from "@/app/lib/integrations/hubspot";
import { readLeads, saveLead, type StoredLead } from "@/app/lib/integrations/leadStore";
import { sendLeadToN8n } from "@/app/lib/integrations/n8n";
import { createPaymentLink } from "@/app/lib/integrations/razorpay";
import { archiveNewLead } from "@/app/lib/leadArchive";
import { reportProblem } from "@/app/lib/monitoring/problems";
import { warrantyLink } from "@/app/lib/warranty/link";
import { readWarrantyStatus } from "@/app/lib/warranty/store";

import { isValidPayToken, quoteLeadReference, readQuote, type StoredQuote } from "./store";

// Turns a WhatsApp price quote into a real order when the customer taps
// "Pay now" under one plan. It works like "Pay now, send bill later" on the
// home page: the customer pays first and sends the bill within 7 days on the
// "complete your warranty" page; if the device is not eligible they get a
// full refund.

export type QuotePlan = { quote: StoredQuote; plan: PlanQuote; deviceName: string };

export async function findQuotePlan(
  reference: string,
  years: string,
  token: string
): Promise<QuotePlan | null> {
  if (!/^WAR-QUOTE-\d{6}$/.test(reference) || !isValidPayToken(reference, token)) return null;
  const quote = await readQuote(reference);
  const category = quote ? getCategory(quote.category_id) : null;
  if (!quote || !category) return null;
  const plan = quotePlans(category.id, quote.device_price_inr).find(
    (entry) => String(entry.tenure_years) === years
  );
  if (!plan) return null;
  return {
    quote,
    plan,
    deviceName: `${category.name} bought for Rs ${quote.device_price_inr.toLocaleString("en-IN")}`,
  };
}

export type PayDestination =
  | { kind: "pay"; url: string }
  | { kind: "paid"; url: string }
  | { kind: "failed" };

// Two taps at once must not make two orders or two Razorpay links.
const inFlight = new Map<string, Promise<PayDestination>>();

export function startQuotePayment(found: QuotePlan): Promise<PayDestination> {
  const leadReference = quoteLeadReference(found.quote.reference, found.plan.tenure_years);
  const running = inFlight.get(leadReference);
  if (running) return running;
  const job = makePayment(found, leadReference).finally(() => inFlight.delete(leadReference));
  inFlight.set(leadReference, job);
  return job;
}

async function makePayment({ quote, plan }: QuotePlan, leadReference: string): Promise<PayDestination> {
  // Already paid: take them straight to the "complete your warranty" page.
  if ((await readWarrantyStatus(leadReference)).payment) {
    return { kind: "paid", url: warrantyLink(leadReference) };
  }
  // Tapped before: reuse the same Razorpay link.
  const existing = (await readLeads()).findLast((row) => row.lead_reference === leadReference);
  if (existing?.payment_link) return { kind: "pay", url: existing.payment_link };

  const paymentUrl = await createPaymentLink({
    priceInr: plan.price_inr,
    planName: plan.plan_name,
    device: plan.category_name,
    name: "Website visitor",
    mobile: quote.mobile,
    email: "",
    leadReference,
    callbackUrl: warrantyLink(leadReference),
  });
  if (!paymentUrl) return { kind: "failed" };

  const lead: StoredLead = {
    date: new Date().toISOString(),
    name: "Website visitor",
    mobile: quote.mobile,
    email: "",
    question: "",
    invoice_ok: false,
    invoice_file: "",
    seller: null,
    invoice_number: null,
    invoice_date: null,
    name_on_invoice: null,
    product_category: plan.category_name,
    brand: "",
    model: "",
    serial_or_imei: "",
    price_inr: quote.device_price_inr,
    days_since_purchase: null,
    recommended_plan: plan.plan_name,
    plan_price_inr: plan.price_inr,
    notes_for_team: `Opened the Pay now link from WhatsApp price quote ${quote.reference}. Paid before sending the bill. Collect the bill within 7 days and check eligibility before starting the plan; refund in full if not eligible.`,
    warrio_reply: "",
    status: "bill_pending",
    source: "website",
    lead_reference: leadReference,
    payment_link: paymentUrl,
  };

  const saved = await saveLead(lead);
  if (!saved) {
    await reportProblem({
      kind: "saving_failed",
      where: "/api/pay",
      message: "An order from a WhatsApp pay link was not saved on our server (see leads.jsonl).",
      lead_reference: leadReference,
      mobile: quote.mobile,
    });
  }

  // HubSpot, n8n and the email to Amit happen after the customer is on their way.
  void (async () => {
    const [, hubspot] = await Promise.all([sendLeadToN8n(lead), sendLeadToHubSpotDetailed(lead)]);
    await archiveNewLead({ lead, invoice: null, chatId: "", hubspot });
  })().catch((error: unknown) => {
    console.error("Quote order follow-up failed:", error instanceof Error ? error.message : error);
  });

  return { kind: "pay", url: paymentUrl };
}
