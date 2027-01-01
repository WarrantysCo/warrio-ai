import { bandPath, type BandPage } from "@/app/data/bandPages";
import { quotePlans } from "@/app/lib/agents/sales/pricing";

export const rupees = (value: number) => `₹${value.toLocaleString("en-IN")}`;

// "₹20,001 – ₹30,000": bands start one rupee above the band below, so a
// price on the edge (₹30,000) only ever shows one plan price.
export const bandRange = (minInr: number, maxInr: number) =>
  minInr === 0 ? `Up to ${rupees(maxInr)}` : `${rupees(minInr + 1)} – ${rupees(maxInr)}`;

// Our 1, 2 and 3-year prices for a band page, straight from the price list.
export function ourBandPrices(page: BandPage) {
  const quotes = quotePlans(page.device, page.maxInr);
  const price = (years: number) =>
    quotes.find((quote) => quote.tenure_years === years)?.price_inr ?? null;
  return { 1: price(1), 2: price(2), 3: price(3) } as Record<1 | 2 | 3, number | null>;
}

// Opens the home page price finder with the device, the band and the
// 3-year plan already chosen (see GetPlanBox).
export const buyHref = (page: BandPage) =>
  `/?device=${page.device}&price=${page.maxInr}&years=3`;

export const SITE_URL = (process.env.SITE_URL || "https://warrantys.co").replace(/\/+$/, "");

export const bandUrl = (page: BandPage) => `${SITE_URL}${bandPath(page)}`;
