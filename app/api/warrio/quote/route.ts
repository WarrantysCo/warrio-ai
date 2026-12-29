import { randomInt } from "node:crypto";

import { NextResponse } from "next/server";

import { getCategory, quotePlans } from "@/app/lib/agents/sales/pricing";
import { saveContactConsent } from "@/app/lib/consent/store";
import { sendLeadToHubSpotDetailed } from "@/app/lib/integrations/hubspot";
import { allowRequest } from "@/app/lib/locker/rateLimit";
import { payLink, payToken, saveQuote } from "@/app/lib/quotes/store";
import { alertEmailTo, reportProblem } from "@/app/lib/monitoring/problems";
import { leadUpdatesAddress, sendMail } from "@/app/lib/warranty/email";

export const dynamic = "force-dynamic";

// "Send me this price on WhatsApp" from the home page price finder
// (2026-12-11). A visitor who sees a price but does not pay yet leaves their
// number, so the lead is not lost:
//  1. the lead goes to HubSpot (status "quote_requested") so the existing
//     follow-up plan, and the WhatsApp/RCS messages planned for January,
//     can reach them,
//  2. Amit gets an email with a ready WhatsApp link and the exact prices,
//  3. their "you may contact me" agreement is recorded when they ticked it.
// Since 2026-12-29 every plan in the WhatsApp message also has its own
// "pay now" link (see app/pay), so the customer can buy in one tap.
// Prices are worked out again here from the price list, never trusted from
// the browser.

function rupees(amount: number) {
  return `Rs ${amount.toLocaleString("en-IN")}`;
}

export async function POST(request: Request) {
  try {
    if (!allowRequest(request, 10)) {
      return NextResponse.json(
        { success: false, message: "Too many tries. Please try again in an hour." },
        { status: 429 }
      );
    }

    const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
    const text = (key: string, max: number) =>
      typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "";

    const mobile = text("mobile", 20).replace(/\D/g, "").replace(/^(91|0)(?=[6-9]\d{9}$)/, "");
    const categoryId = text("categoryId", 40);
    const devicePrice = Math.round(Number(text("devicePrice", 12)) || 0);
    const contactConsent = body.contactConsent === true;

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const category = getCategory(categoryId);
    const quotes = category && devicePrice > 0 ? quotePlans(category.id, devicePrice) : [];
    if (!category || quotes.length === 0) {
      return NextResponse.json(
        { success: false, message: "Please choose your device and price first." },
        { status: 400 }
      );
    }

    const reference = `WAR-QUOTE-${randomInt(0, 1_000_000).toString().padStart(6, "0")}`;
    const planLines = quotes.map((quote) => `- ${quote.label}: ${rupees(quote.price_inr)}`);
    // Save the quote first, so the pay links work the moment Amit sends them.
    const canPay =
      Boolean(payToken(reference)) &&
      (await saveQuote({
        date: new Date().toISOString(),
        reference,
        mobile,
        category_id: category.id,
        device_price_inr: devicePrice,
        contact_consent: contactConsent,
      }));
    const planLinesWithPay = canPay
      ? quotes.map(
          (quote) =>
            `- ${quote.label}: ${rupees(quote.price_inr)}\n  Pay now: ${payLink(reference, quote.tenure_years)}`
        )
      : planLines;
    const cheapest = [...quotes].sort((a, b) => a.price_inr - b.price_inr)[0];
    const device = `${category.name} bought for ${rupees(devicePrice)}`;

    if (contactConsent) {
      void saveContactConsent({ source: "price-finder-whatsapp", reference, mobile });
    }

    // The visitor gets their answer now; the rest can never fail what they see.
    void (async () => {
      const whatsAppText = [
        `Hi, this is Warrantys.co. Here is your extended warranty price for your ${device}:`,
        ``,
        ...planLinesWithPay,
        ``,
        canPay
          ? `Tap "Pay now" under the plan you want to pay securely with Razorpay. After paying you can upload your bill, or send it within 7 days. Any question, just reply here.`
          : `Reply with the plan you want and we will send a secure payment link.`,
      ].join("\n");
      await sendMail({
        to: alertEmailTo(),
        bcc: leadUpdatesAddress() !== alertEmailTo() ? leadUpdatesAddress() : undefined,
        subject: `New lead: send price on WhatsApp to ${mobile} (${category.name})`,
        text: [
          `Hi Amit,`,
          ``,
          `A visitor checked a price on warrantys.co and asked for it on WhatsApp.`,
          ``,
          `Mobile: ${mobile}`,
          `Device: ${device}`,
          `Prices shown:`,
          ...planLinesWithPay,
          `Agreed to follow-up messages: ${contactConsent ? "yes" : "no (reply about this price only)"}`,
          `Reference: ${reference}`,
          ``,
          `Send them the price${canPay ? " and pay links" : ""} in one tap:`,
          `https://wa.me/91${mobile}?text=${encodeURIComponent(whatsAppText)}`,
        ].join("\n"),
      });

      await sendLeadToHubSpotDetailed({
        date: new Date().toISOString(),
        name: "Website visitor",
        mobile,
        email: "",
        question: "",
        invoice_ok: false,
        invoice_file: "",
        seller: null,
        invoice_number: null,
        invoice_date: null,
        name_on_invoice: null,
        product_category: category.name,
        brand: "",
        model: "",
        serial_or_imei: "",
        price_inr: devicePrice,
        days_since_purchase: null,
        recommended_plan: cheapest.label,
        plan_price_inr: cheapest.price_inr,
        notes_for_team: `Asked for their price on WhatsApp from the price finder. ${planLines.join(" ")} Follow-up consent: ${contactConsent ? "yes" : "no"}.`,
        warrio_reply: "",
        status: "quote_requested",
        source: "website",
        lead_reference: reference,
        payment_link: "",
      });
    })().catch((error: unknown) => {
      console.error("Quote follow-up failed:", error instanceof Error ? error.message : error);
    });

    return NextResponse.json({ success: true, reference });
  } catch (error) {
    await reportProblem({
      kind: "saving_failed",
      where: "/api/warrio/quote",
      message: `Could not save a WhatsApp price request: ${error instanceof Error ? error.message : String(error)}`,
    });
    return NextResponse.json(
      { success: false, message: "Sorry, that did not go through. Please try once more." },
      { status: 500 }
    );
  }
}
