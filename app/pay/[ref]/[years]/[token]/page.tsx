import type { Metadata } from "next";
import Link from "next/link";

import PageShell from "@/app/components/PageShell";
import { findQuotePlan } from "@/app/lib/quotes/order";

// The "Pay now" link under each plan in a WhatsApp price quote opens here.
// The page shows the plan and price again and the customer taps one button
// to go to Razorpay. Nothing is created just by opening the page, because
// WhatsApp opens every link once to draw its preview.

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pay for your plan | Warrantys.co",
  robots: { index: false, follow: false },
};

export default async function PayPage({
  params,
  searchParams,
}: {
  params: Promise<{ ref: string; years: string; token: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { ref, years, token } = await params;
  const reference = decodeURIComponent(ref);
  const found = await findQuotePlan(reference, years, token);

  if (!found) {
    return (
      <PageShell eyebrow="Warrantys.co" title="This link is not working">
        <p className="max-w-2xl text-lg leading-8 text-slate-700">
          Please open the link exactly as we sent it on WhatsApp, or reply to
          our WhatsApp message and we will send you a new one. You can also{" "}
          <Link href="/" className="font-semibold text-brand-blue underline">
            check your price again here
          </Link>
          .
        </p>
      </PageShell>
    );
  }

  const status = (await searchParams).status;
  const { plan, deviceName } = found;
  const price = `₹${plan.price_inr.toLocaleString("en-IN")}`;

  return (
    <PageShell
      eyebrow="Your Warrantys.co plan"
      title={`${plan.label}: ${price}`}
      intro={<>Extended warranty for your {deviceName}.</>}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="max-w-xl">
          {status === "failed" || status === "busy" ? (
            <p className="mb-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-800">
              Sorry, the payment page did not open. Please try once more in a
              minute, or reply to our WhatsApp message and we will send you a
              payment link.
            </p>
          ) : null}

          <form action="/api/pay" method="post">
            <input type="hidden" name="reference" value={reference} />
            <input type="hidden" name="years" value={years} />
            <input type="hidden" name="token" value={token} />
            <button
              type="submit"
              className="w-full rounded-2xl bg-brand-blue px-6 py-4 text-lg font-bold text-white shadow transition hover:opacity-90"
            >
              Pay {price} securely
            </button>
          </form>

          <ul className="mt-6 space-y-2 text-base leading-7 text-slate-700">
            <li>💳 You pay on Razorpay with UPI, card or net banking.</li>
            <li>
              🧾 After paying, you upload your bill and device details. You can
              also send the bill within 7 days.
            </li>
            <li>
              ↩️ Plans are for devices up to 9 months old. If your device is not
              eligible, you get all your money back.
            </li>
          </ul>
        </div>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-700">
          <div className="text-base font-bold text-slate-900">Your plan</div>
          <div className="mt-2">{plan.plan_name}</div>
          <div>Plan price: {price}</div>
          <div className="mt-2 text-slate-500">Quote reference: {reference}</div>
        </aside>
      </div>
    </PageShell>
  );
}
