import type { Metadata } from "next";

import PageShell from "@/app/components/PageShell";
import { priceCategories } from "@/app/data/priceList";

import WarrantyCheck from "./WarrantyCheck";

export const metadata: Metadata = {
  title: "Free Warranty Check & Bill Locker | Warrantys.co",
  description:
    "Upload any bill. See the date your brand warranty ends, keep the bill safe for free, and get a reminder before the warranty runs out.",
};

export default function WarrantyCheckPage() {
  return (
    <PageShell
      eyebrow="Free · takes 30 seconds"
      title="When does your warranty end?"
      intro="Upload the bill of your phone, TV, AC, fridge or any device. We show the date your brand warranty ends, keep your bill safe for free, and remind you before it runs out."
    >
      <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
        <div className="text-xs font-bold uppercase tracking-wide text-brand-blue">
          Short answer
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-800">
          Upload your bill and we show the date your brand warranty ends, usually 1 year after the purchase date. Keeping the bill here is free, we remind you before the warranty runs out, and there is nothing to buy. If you want cover after that, an extended warranty can be bought within 9 months (270 days) of the purchase date.
        </p>
        <p className="mt-3 text-xs text-slate-600">Last updated 29 December 2026</p>
      </div>
      <WarrantyCheck
        categories={priceCategories.map((category) => ({
          id: category.id,
          name: category.name,
          icon: category.icon,
        }))}
      />
    </PageShell>
  );
}
