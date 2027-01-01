import { randomInt } from "node:crypto";

import { NextResponse } from "next/server";

import { analyzeInvoice } from "@/app/lib/agents/sales/agent";
import { getCategory } from "@/app/lib/agents/sales/pricing";
import type { SalesAnalysis } from "@/app/lib/agents/sales/types";
import { cleanChatId, saveChatLine } from "@/app/lib/chats/store";
import { sendLeadToHubSpotDetailed } from "@/app/lib/integrations/hubspot";
import { isSupportedInvoiceFile, MAX_INVOICE_UPLOAD_BYTES, toInvoiceUpload } from "@/app/lib/invoiceFile";
import { allowRequest } from "@/app/lib/locker/rateLimit";
import { alertEmailTo, reportProblem } from "@/app/lib/monitoring/problems";
import { brandedHtml, leadUpdatesAddress, sendMail } from "@/app/lib/warranty/email";
import { saveInvoiceFile } from "@/app/lib/warranty/store";

export const dynamic = "force-dynamic";

// The safety net for a failed bill reading (2026-11-29: a customer's upload
// ended in "Load failed" and they simply left). When Warrio cannot answer, the
// chat asks for the customer's mobile instead of leaving a dead end. This:
//  1. answers the customer straight away ("we have it, we will message you"),
//  2. saves the bill and the number, and puts them at the top of /admin/problems,
//  3. tries to read the bill again in the background, with more time,
//  4. emails Amit at once with the number, the bill attached and, if the
//     second reading worked, the device and exact plan prices, so he can
//     WhatsApp the customer their price within minutes,
//  5. adds the customer to HubSpot, and emails the customer (if they gave an
//     email) to confirm, with their plan prices when known.

// The background re-read is not tied to the customer's open connection.
const BACKGROUND_BILL_BUDGET_MS = 90_000;

function value(form: FormData, key: string, max = 200) {
  const entry = form.get(key);
  return typeof entry === "string" ? entry.trim().slice(0, max) : "";
}

function indiaTime(date: Date) {
  return date.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
}

function siteUrl() {
  return (process.env.SITE_URL || "https://warrantys.co").replace(/\/+$/, "");
}

function rupees(amount: number) {
  return `Rs ${amount.toLocaleString("en-IN")}`;
}

function deviceOf(analysis: SalesAnalysis | null) {
  if (!analysis?.is_invoice) return "";
  const invoice = analysis.invoice;
  return (
    [invoice.brand, invoice.model].filter(Boolean).join(" ") ||
    getCategory(invoice.product_category)?.name ||
    ""
  );
}

export async function POST(request: Request) {
  try {
    if (!allowRequest(request, 10)) {
      return NextResponse.json(
        { success: false, message: "Too many tries. Please try again in an hour." },
        { status: 429 }
      );
    }

    const form = await request.formData();
    const name = value(form, "fullName", 80);
    const mobile = value(form, "mobile", 20).replace(/\D/g, "").replace(/^(91|0)(?=[6-9]\d{9}$)/, "");
    const email = value(form, "email", 120);
    const problem = value(form, "problem", 300);
    const chatId = cleanChatId(value(form, "chatId", 64));
    const invoiceEntry = form.get("invoice");
    const invoice =
      invoiceEntry instanceof File &&
      invoiceEntry.size > 0 &&
      invoiceEntry.size <= MAX_INVOICE_UPLOAD_BYTES &&
      isSupportedInvoiceFile(invoiceEntry)
        ? invoiceEntry
        : null;

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please check your email address, or leave it empty." },
        { status: 400 }
      );
    }

    const now = new Date();
    const reference = `WAR-HELP-${randomInt(0, 1_000_000).toString().padStart(6, "0")}`;
    const savedName = invoice ? await saveInvoiceFile(reference, invoice).catch(() => "") : "";
    const who = `${name || "No name given"}, ${mobile}${email ? `, ${email}` : ""}`;

    if (chatId) {
      await saveChatLine({
        chat_id: chatId,
        kind: "event",
        text: `Bill reading failed (${problem || "no answer"}). Customer left their details for a call back: ${who}.${savedName ? ` Bill saved as ${savedName}.` : ""}`,
      });
      await saveChatLine({ chat_id: chatId, kind: "linked", text: "", lead_reference: reference });
    }

    // Shown on /admin/problems at once; the fuller email follows below.
    await reportProblem({
      kind: "customer_waiting",
      where: "/ (Warrio bill upload)",
      message: `${who} is waiting for their plan price. What went wrong: ${problem || "no answer"}.`,
      lead_reference: reference,
      mobile,
      skipAlert: true,
    });

    const invoiceBuffer = invoice ? Buffer.from(await invoice.arrayBuffer()) : null;
    const upload = invoice ? await toInvoiceUpload(invoice) : null;

    // The customer gets their answer now; the rest happens on its own and can
    // never fail what they see.
    void (async () => {
      let analysis: SalesAnalysis | null = null;
      if (upload) {
        try {
          const result = await analyzeInvoice({
            message: "Please analyze this invoice and recommend the available warranty options.",
            customerName: name || undefined,
            invoice: upload,
            budgetMs: BACKGROUND_BILL_BUDGET_MS,
          });
          analysis = result.success && result.analysis ? result.analysis : null;
        } catch {
          analysis = null;
        }
      }

      const device = deviceOf(analysis);
      const plans = analysis?.eligibility_status === "eligible" ? analysis.plan_options : [];
      const planLines = plans.map((plan) => `- ${plan.plan_name}: ${rupees(plan.price_inr)}`);
      const readSummary = !upload
        ? "No bill came with the request (the upload itself failed). Ask the customer to WhatsApp a photo of the bill."
        : !analysis
          ? "Warrio could not read the bill on a second try either. Open the attached bill and quote the price by hand."
          : !analysis.is_invoice
            ? "Warrio read the file again but it does not look like a purchase bill. Ask the customer for a clear photo of the full bill."
            : [
                `Warrio read the bill on a second try:`,
                `Device: ${device}${analysis.invoice.price_inr ? `, bought for ${rupees(analysis.invoice.price_inr)}` : ""}${analysis.invoice.invoice_date ? ` on ${analysis.invoice.invoice_date}` : ""}`,
                `Eligibility: ${analysis.eligibility_status} - ${analysis.eligibility_message}`,
                ...(planLines.length ? [`Plan prices:`, ...planLines] : []),
              ].join("\n");

      const whatsApp = `https://wa.me/91${mobile}`;
      await sendMail({
        to: alertEmailTo(),
        bcc: leadUpdatesAddress() !== alertEmailTo() ? leadUpdatesAddress() : undefined,
        subject: `URGENT: customer waiting, contact ${mobile} now${device ? ` (${device})` : ""}`,
        text: [
          `Hi Amit,`,
          ``,
          `A customer's bill upload failed on warrantys.co and they left their number instead of leaving the site. They were told our team will message them shortly. Please WhatsApp or call them now.`,
          ``,
          `Customer: ${who}`,
          `WhatsApp them: ${whatsApp}`,
          `Reference: ${reference}`,
          `What went wrong: ${problem || "no answer"}`,
          `Time: ${indiaTime(now)}`,
          ``,
          readSummary,
          ``,
          savedName ? `Bill attached (also saved as ${savedName}).` : "",
          `Their chat: ${siteUrl()}/admin/chats`,
          `All problems: ${siteUrl()}/admin/problems`,
        ].filter((line) => line !== "").join("\n"),
        attachments: invoiceBuffer && savedName ? [{ filename: savedName, content: invoiceBuffer }] : undefined,
      });

      if (chatId && analysis?.is_invoice) {
        await saveChatLine({
          chat_id: chatId,
          kind: "event",
          text: `Second try read the bill: ${device}, ${analysis.eligibility_status}. ${planLines.join(" ") || "No plans."}`,
        });
      }

      const cheapest = [...plans].sort((a, b) => a.price_inr - b.price_inr)[0];
      await sendLeadToHubSpotDetailed({
        date: now.toISOString(),
        name: name || "Website visitor",
        mobile,
        email,
        question: "",
        invoice_ok: Boolean(analysis?.is_invoice),
        invoice_file: savedName,
        seller: analysis?.invoice.seller ?? null,
        invoice_number: analysis?.invoice.invoice_number ?? null,
        invoice_date: analysis?.invoice.invoice_date ?? null,
        name_on_invoice: analysis?.invoice.name_on_invoice ?? null,
        product_category: getCategory(analysis?.invoice.product_category ?? "")?.name ?? "Not known yet",
        brand: analysis?.invoice.brand ?? "",
        model: analysis?.invoice.model ?? "",
        serial_or_imei: analysis?.invoice.serial_or_imei ?? "",
        price_inr: analysis?.invoice.price_inr ?? 0,
        days_since_purchase: analysis?.days_since_purchase ?? null,
        recommended_plan: analysis?.recommended_plan ?? "Needs a call back",
        plan_price_inr: analysis?.plan_price_inr ?? cheapest?.price_inr ?? 0,
        notes_for_team: `Bill upload failed on the website (${problem || "no answer"}); customer left their number for a call back. ${readSummary.replace(/\n/g, " ")}`,
        warrio_reply: "",
        status: "needs_help",
        source: "website",
        lead_reference: reference,
        payment_link: "",
      });

      if (email && process.env.HELP_CUSTOMER_EMAIL !== "off") {
        const firstName = name.split(/\s+/)[0];
        const lines = [
          `Hi${firstName ? ` ${firstName}` : ""},`,
          ``,
          `Thank you for your patience. Our website had trouble reading your bill just now, sorry about that. We have received your details${savedName ? " and your bill" : ""}, and our team will message you on ${mobile} shortly.`,
          ...(planLines.length
            ? [``, `Good news: we have now read your bill${device ? ` for your ${device}` : ""}. Your extended warranty options are:`, ...planLines, ``, `Our team will send you a secure payment link for the plan you choose. You can also reply to this email with the plan you want.`]
            : []),
        ];
        await sendMail({
          to: email,
          replyTo: leadUpdatesAddress(),
          subject: planLines.length ? `Your extended warranty price${device ? ` for your ${device}` : ""}` : "We have your request - Warrantys.co",
          text: [...lines, ``, `Warrantys.co team`, siteUrl()].join("\n"),
          html: brandedHtml(lines),
        });
      }
    })().catch((error: unknown) => {
      console.error("Help follow-up failed:", error instanceof Error ? error.message : error);
    });

    return NextResponse.json({ success: true, reference });
  } catch (error) {
    await reportProblem({
      kind: "saving_failed",
      where: "/api/warrio/help",
      message: `Could not save a customer's call-back request: ${error instanceof Error ? error.message : String(error)}`,
    });
    return NextResponse.json(
      { success: false, message: "Sorry, that did not go through. Please try once more." },
      { status: 500 }
    );
  }
}
