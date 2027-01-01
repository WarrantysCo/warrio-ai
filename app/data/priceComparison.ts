// What big shops charge for a similar 1-year extended warranty, so customers
// can see our price is fair. Every number here was read off the shop's own
// product page on `checkedOn`; re-check them (links below) before changing
// any figure, and at least once a month while this is on the site.
//
// Our own price always comes from priceList.ts through quotePlans(), never
// from this file, so a price-list change can never show a wrong "our price".

export type RivalPrice = {
  shop: string;
  priceInr: number;
  // Shown under the price when the shop's plan has a catch customers should know.
  note?: string;
  source: string;
};

export type PriceComparison = {
  categoryId: string;
  // Device price used for the example; must fall inside one band of priceList.ts.
  examplePriceInr: number;
  // Device name for the card, when the price-list name is wider than what
  // the rival plans cover (e.g. "Washing Machine / Dishwasher").
  deviceLabel?: string;
  // The rivals' band, as they name it on their sites.
  bandLabel: string;
  rivals: RivalPrice[];
};

export const PRICE_COMPARISON_CHECKED_ON = "11 Dec 2026";

const RELIANCE_NOTE = "Only for devices bought at Reliance";

export const priceComparisons: PriceComparison[] = [
  {
    categoryId: "tv",
    examplePriceInr: 35000,
    bandLabel: "₹30,001 – ₹40,000",
    rivals: [
      {
        shop: "Vijay Sales",
        priceInr: 2799,
        source: "https://www.vijaysales.com/p/P136529/136529/1-year-vs-plus-extended-warranty-for-televisions-from-rs-30001-to-rs-40000",
      },
      {
        shop: "Reliance Digital",
        priceInr: 3199,
        note: RELIANCE_NOTE,
        source: "https://www.reliancedigital.in/product/1-year-resq-care-plan-rcp-extended-warranty-tv-from-rs-30000-to-rs-40000-9501274",
      },
    ],
  },
  {
    categoryId: "ac",
    examplePriceInr: 35000,
    bandLabel: "₹30,001 – ₹40,000",
    rivals: [
      {
        shop: "Vijay Sales",
        priceInr: 3103,
        source: "https://www.vijaysales.com/p/P136171/136171/1-year-vs-plus-extended-warranty-for-ac-from-rs-30001-to-rs-40000",
      },
      {
        shop: "Reliance Digital",
        priceInr: 2899,
        note: RELIANCE_NOTE,
        source: "https://www.reliancedigital.in/product/1-year-resq-care-plan-rcp-extended-warranty-air-conditioner-from-rs-30000-to-rs-40000-9500809",
      },
    ],
  },
  {
    categoryId: "refrigerator",
    examplePriceInr: 35000,
    bandLabel: "₹30,001 – ₹40,000",
    rivals: [
      {
        shop: "Vijay Sales",
        priceInr: 2449,
        source: "https://www.vijaysales.com/p/P136477/136477/1-year-vs-plus-extended-warranty-for-refrigerators-from-rs-30001-to-rs-40000",
      },
    ],
  },
  {
    categoryId: "washing-machine",
    examplePriceInr: 35000,
    deviceLabel: "Washing Machine",
    bandLabel: "₹30,001 – ₹40,000",
    rivals: [
      {
        shop: "Vijay Sales",
        priceInr: 2799,
        source: "https://www.vijaysales.com/p/P136589/136589/1-year-vs-plus-extended-warranty-for-washing-machine-from-rs-30001-to-rs-40000",
      },
    ],
  },
];

export function comparisonFor(categoryId: string) {
  return priceComparisons.find((entry) => entry.categoryId === categoryId);
}
