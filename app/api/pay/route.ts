import { NextResponse } from "next/server";

import { allowRequest } from "@/app/lib/locker/rateLimit";
import { findQuotePlan, startQuotePayment } from "@/app/lib/quotes/order";
import { siteUrl } from "@/app/lib/warranty/link";

export const dynamic = "force-dynamic";

// The "Pay securely" button on /pay/... posts here. Only a button tap makes
// an order and a Razorpay link: WhatsApp opens every link once to draw its
// preview, and that must not create orders for all three plans.

function field(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, 40) : "";
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const reference = form ? field(form, "reference") : "";
  const years = form ? field(form, "years") : "";
  const token = form ? field(form, "token") : "";

  // Redirects use the site address, never the server's own (see the
  // 0.0.0.0:3000 redirect bug on the admin pages).
  const back = (status: string) => {
    // Built from what was posted, so it never hands out a valid code.
    const page = `${siteUrl()}/pay/${encodeURIComponent(reference)}/${encodeURIComponent(years)}/${encodeURIComponent(token)}`;
    return NextResponse.redirect(`${page}?status=${status}`, 303);
  };

  if (!allowRequest(request, 20)) return back("busy");

  const found = await findQuotePlan(reference, years, token);
  if (!found) return NextResponse.redirect(`${siteUrl()}/`, 303);

  const destination = await startQuotePayment(found);
  if (destination.kind === "failed") return back("failed");
  return NextResponse.redirect(destination.url, 303);
}
