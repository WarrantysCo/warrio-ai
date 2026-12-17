import { priceCategories } from "@/app/data/priceList";
import {
  comparisonFor,
  PRICE_COMPARISON_CHECKED_ON,
  priceComparisons,
  type PriceComparison,
} from "@/app/data/priceComparison";
import { quotePlans } from "@/app/lib/agents/sales/pricing";

const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;

// Our 1-year price for the example device, straight from the price list.
// Returns null (and the card hides) if our price is not the lowest, so a later
// price-list change can never make the site advertise a worse deal.
function ourOneYearPrice(entry: PriceComparison) {
  const quote = quotePlans(entry.categoryId, entry.examplePriceInr).find(
    (plan) => plan.tenure_years === 1
  );
  if (!quote) return null;
  const cheapestRival = Math.min(...entry.rivals.map((rival) => rival.priceInr));
  return quote.price_inr < cheapestRival ? quote.price_inr : null;
}

export function hasPriceCompare(categoryId: string) {
  const entry = comparisonFor(categoryId);
  return Boolean(entry && ourOneYearPrice(entry) !== null);
}

export function PriceCompareFootnote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-5 text-slate-500 ${className}`}>
      1-year extended warranty prices from each shop&apos;s own website, checked{" "}
      {PRICE_COMPARISON_CHECKED_ON}. What each plan covers can differ. Ours works on
      devices bought from any shop or website in India.
    </p>
  );
}

// One device's comparison: our price first, then the shops'.
export default function PriceCompare({
  categoryId,
  compact = false,
  showFootnote = true,
}: {
  categoryId: string;
  compact?: boolean;
  showFootnote?: boolean;
}) {
  const entry = comparisonFor(categoryId);
  if (!entry) return null;
  const ours = ourOneYearPrice(entry);
  if (ours === null) return null;
  const category = priceCategories.find((item) => item.id === categoryId);
  const cheapestRival = Math.min(...entry.rivals.map((rival) => rival.priceInr));
  const saving = cheapestRival - ours;

  return (
    <div className={`rounded-2xl border border-emerald-300 bg-white ${compact ? "p-3" : "p-4"}`}>
      <div className="text-sm font-bold text-slate-800">
        {category?.icon} {rupees(entry.examplePriceInr)} {entry.deviceLabel ?? category?.name ?? "device"}: 1-year plan
      </div>
      <ul className="mt-2 space-y-1.5 text-sm">
        <li className="flex items-center justify-between gap-3 rounded-xl bg-emerald-50 px-3 py-2">
          <span className="font-bold text-emerald-800">Warrantys.co</span>
          <span className="text-right">
            <span className="text-base font-black text-emerald-700">{rupees(ours)}</span>
            <span className="ml-2 rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white">
              Save {rupees(saving)}
            </span>
          </span>
        </li>
        {entry.rivals.map((rival) => (
          <li key={rival.shop} className="flex items-start justify-between gap-3 px-3">
            <span className="text-slate-600">
              {rival.shop}
              {rival.note && <span className="block text-xs text-slate-500">{rival.note}</span>}
            </span>
            <span className="font-semibold text-slate-600">
              {rupees(rival.priceInr)}
            </span>
          </li>
        ))}
      </ul>
      {showFootnote && <PriceCompareFootnote className="mt-2" />}
    </div>
  );
}

// All the devices we have checked rival prices for, side by side.
export function PriceCompareGrid() {
  const shown = priceComparisons.filter((entry) => hasPriceCompare(entry.categoryId));
  if (shown.length === 0) return null;
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {shown.map((entry) => (
          <PriceCompare key={entry.categoryId} categoryId={entry.categoryId} showFootnote={false} />
        ))}
      </div>
      <PriceCompareFootnote className="mt-3" />
    </div>
  );
}
