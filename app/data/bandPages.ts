// One search-friendly page per device and price band, e.g.
// /extended-warranty/tv/20000-30000. Copy approved by Amit on 11 Dec 2026
// ("Warrantys.co price-band pages: TV and fridge (draft 1)").
//
// Our own prices are NOT stored here: the pages read them from priceList.ts
// through quotePlans(), so a price-list change updates every page. Rival
// prices were read on each shop's own product page on BAND_PRICES_CHECKED_ON;
// re-check them (links below) at least once a month while these pages are live.
//
// Never name the insurer on these pages until Amit confirms in writing that we
// may (see trust.ts). Until then the pages use INSURER_LINE.

export const BAND_PRICES_CHECKED_ON = "11 Dec 2026";

export const INSURER_LINE = "Plans backed by one of India's biggest insurance companies.";

export type BandDevice = "tv" | "refrigerator";

export type RivalBandPrice = {
  shop: string;
  // Column heading when the rival's band differs from ours.
  heading?: string;
  // Rival price by plan length in years (only the ones we checked).
  prices: Partial<Record<1 | 2 | 3, number>>;
  // Shown under the price when the shop's plan has a catch.
  note?: string;
  sources: Partial<Record<1 | 2 | 3, string>>;
};

export type BandPage = {
  device: BandDevice;
  // Matches a band in priceList.ts: above minInr, up to maxInr.
  minInr: number;
  maxInr: number;
  title: string;
  description: string;
  h1: string;
  intro: string;
  rivals: RivalBandPrice[];
  // Replaces the worked-out "The 3-year plan saves you..." line.
  savingText?: string;
};

export const bandDevices: Record<
  BandDevice,
  { name: string; plural: string; hubTitle: string; hubDescription: string; hubIntro: string }
> = {
  tv: {
    name: "TV",
    plural: "TVs",
    hubTitle: "TV Extended Warranty Prices by TV Price | Warrantys.co",
    hubDescription:
      "Extended warranty for TVs bought anywhere in India, from ₹1,695. Pick your TV's price to see 1, 2 and 3-year plan prices next to Vijay Sales and Reliance.",
    hubIntro:
      "Pick the price you paid for your TV to see your 1, 2 and 3-year plan prices, next to what the big stores charge. Covers TVs bought at any shop or website in India.",
  },
  refrigerator: {
    name: "Fridge",
    plural: "fridges",
    hubTitle: "Refrigerator Extended Warranty Prices by Fridge Price | Warrantys.co",
    hubDescription:
      "Extended warranty for fridges bought anywhere in India, from ₹1,650. Pick your fridge's price to see 1, 2 and 3-year plan prices next to Vijay Sales.",
    hubIntro:
      "Pick the price you paid for your fridge to see your 1, 2 and 3-year plan prices, next to what the big stores charge. Covers fridges bought at any shop or website in India.",
  },
};

const VS = "https://www.vijaysales.com/p/";
const RD = "https://www.reliancedigital.in/product/";
const RELIANCE_NOTE = "Reliance buyers only";

export const bandPages: BandPage[] = [
  {
    device: "tv",
    minInr: 20000,
    maxInr: 30000,
    title: "TV Extended Warranty for ₹20,000 to ₹30,000 TVs | from ₹1,695",
    description:
      "Extend your TV warranty by 1 to 3 years from ₹1,695. Covers TVs bought at any shop or online in India. Cheaper than Vijay Sales and Reliance.",
    h1: "Extended warranty for TVs priced ₹20,001 to ₹30,000",
    intro:
      "Bought a TV for ₹20,000 to ₹30,000 in the last 9 months? Cover it for 1, 2 or 3 more years after the brand warranty ends, wherever you bought it.",
    rivals: [
      {
        shop: "Vijay Sales",
        prices: { 1: 1999, 3: 4249 },
        sources: {
          1: `${VS}P136528/136528/1-year-vs-plus-extended-warranty-for-televisions-from-rs-20001-to-rs-30000`,
          3: `${VS}P136528/136558/3-year-vs-plus-extended-warranty-for-televisions-from-rs-20001-to-rs-30000`,
        },
      },
      {
        shop: "Reliance Digital",
        prices: { 1: 2299 },
        note: RELIANCE_NOTE,
        sources: { 1: `${RD}1-year-resq-care-plan-rcp-extended-warranty-tv-from-rs-20000-to-rs-30000-9501290` },
      },
    ],
  },
  {
    device: "tv",
    minInr: 30000,
    maxInr: 40000,
    title: "TV Extended Warranty for ₹30,000 to ₹40,000 TVs | from ₹2,260",
    description:
      "Extend your TV warranty by 1 to 3 years from ₹2,260. Save up to ₹2,249 compared with Vijay Sales. Covers TVs bought anywhere in India.",
    h1: "Extended warranty for TVs priced ₹30,001 to ₹40,000",
    intro:
      "A ₹30,000 to ₹40,000 TV is usually a 43 or 50 inch set, and a panel or main board repair after the brand warranty can cost a large share of what you paid. Cover it for up to 3 more years, wherever you bought it.",
    rivals: [
      {
        shop: "Vijay Sales",
        prices: { 1: 2799, 3: 5949 },
        sources: {
          1: `${VS}P136529/136529/1-year-vs-plus-extended-warranty-for-televisions-from-rs-30001-to-rs-40000`,
          3: `${VS}P136529/136559/3-year-vs-plus-extended-warranty-for-televisions-from-rs-30001-to-rs-40000`,
        },
      },
      {
        shop: "Reliance Digital",
        prices: { 1: 3199 },
        note: RELIANCE_NOTE,
        sources: { 1: `${RD}1-year-resq-care-plan-rcp-extended-warranty-tv-from-rs-30000-to-rs-40000-9501274` },
      },
    ],
  },
  {
    device: "tv",
    minInr: 40000,
    maxInr: 50000,
    title: "TV Extended Warranty for ₹40,000 to ₹50,000 TVs | from ₹2,825",
    description:
      "1 to 3 year extended warranty for TVs priced ₹40,000 to ₹50,000, from ₹2,825. Any shop or online purchase in India. Cashless repairs.",
    h1: "Extended warranty for TVs priced ₹40,001 to ₹50,000",
    intro:
      "Keep your ₹40,000 to ₹50,000 TV covered for up to 3 more years after the brand warranty, with cashless home repairs.",
    rivals: [
      {
        shop: "Vijay Sales",
        prices: { 1: 3599, 3: 7649 },
        sources: {
          1: `${VS}P138924/138924/1-year-vs-plus-extended-warranty-for-televisions-from-rs-40001-to-rs-50000`,
          3: `${VS}P138924/138968/3-year-vs-plus-extended-warranty-for-televisions-from-rs-40001-to-rs-50000`,
        },
      },
    ],
  },
  {
    device: "tv",
    minInr: 50000,
    maxInr: 60000,
    title: "TV Extended Warranty for ₹50,000 to ₹60,000 TVs | from ₹3,390",
    description:
      "Extended warranty for ₹50,000 to ₹60,000 TVs from ₹3,390. 3 years for ₹5,550, against ₹9,349 at Vijay Sales. Covers TVs bought anywhere.",
    h1: "Extended warranty for TVs priced ₹50,001 to ₹60,000",
    intro:
      "Bigger screens cost more to fix. Cover your ₹50,000 to ₹60,000 TV for up to 3 years after the brand warranty, at well under what the big stores charge.",
    rivals: [
      {
        shop: "Vijay Sales",
        prices: { 1: 4399, 3: 9349 },
        sources: {
          1: `${VS}P138925/138925/1-year-vs-plus-extended-warranty-for-televisions-from-rs-50001-to-rs-60000`,
          3: `${VS}P138925/138969/3-year-vs-plus-extended-warranty-for-televisions-from-rs-50001-to-rs-60000`,
        },
      },
    ],
  },
  {
    device: "tv",
    minInr: 60000,
    maxInr: 70000,
    title: "TV Extended Warranty for ₹60,000 to ₹70,000 TVs | from ₹3,955",
    description:
      "Extended warranty for ₹60,000 to ₹70,000 TVs from ₹3,955, against ₹5,199 at Vijay Sales. Up to 3 years, cashless, any shop in India.",
    h1: "Extended warranty for TVs priced ₹60,001 to ₹70,000",
    intro:
      "Protect your ₹60,000 to ₹70,000 TV for up to 3 years after the brand warranty. One plan covers unlimited repairs up to what you paid.",
    rivals: [
      {
        shop: "Vijay Sales",
        prices: { 1: 5199 },
        sources: {
          1: `${VS}P138926/138926/1-year-vs-plus-extended-warranty-for-televisions-from-rs-60001-to-rs-70000`,
        },
      },
    ],
  },
  {
    device: "tv",
    minInr: 70000,
    maxInr: 100000,
    title: "TV Extended Warranty for ₹70,000 to ₹1 Lakh TVs | from ₹5,650",
    description:
      "Extended warranty for premium TVs from ₹70,000 to ₹1 lakh, from ₹5,650. OLED, QLED and large LED TVs bought anywhere in India.",
    h1: "Extended warranty for TVs priced ₹70,001 to ₹1,00,000",
    intro:
      "OLED, QLED and 65 inch sets are expensive to repair once the brand warranty ends. Cover yours for up to 3 more years.",
    rivals: [
      {
        shop: "Vijay Sales",
        heading: "Vijay Sales (₹70k to ₹80k TVs)",
        prices: { 1: 5999 },
        sources: {
          1: `${VS}P138927/138927/1-year-vs-plus-extended-warranty-for-televisions-from-rs-70001-to-rs-80000`,
        },
      },
    ],
    savingText:
      "One price for any TV from ₹70,001 to ₹1 lakh. Vijay Sales charges ₹5,999 for 1 year on a ₹70,000 to ₹80,000 TV alone, and more above that.",
  },
  {
    device: "refrigerator",
    minInr: 20000,
    maxInr: 30000,
    title: "Refrigerator Extended Warranty for ₹20,000 to ₹30,000 | from ₹1,650",
    description:
      "Extended warranty for fridges priced ₹20,000 to ₹30,000. 3 years for ₹2,640, against ₹3,749 at Vijay Sales. Any shop or online purchase.",
    h1: "Extended warranty for fridges priced ₹20,001 to ₹30,000",
    intro:
      "A compressor or cooling fault after the brand warranty can be costly. Cover your ₹20,000 to ₹30,000 fridge for up to 3 more years, wherever you bought it.",
    rivals: [
      {
        shop: "Vijay Sales",
        prices: { 1: 1749, 3: 3749 },
        sources: {
          1: `${VS}P136476/136476/1-year-vs-plus-extended-warranty-for-refrigerators-from-rs-20001-to-rs-30000`,
          3: `${VS}P136476/136498/3-year-vs-plus-extended-warranty-for-refrigerators-from-rs-20001-to-rs-30000`,
        },
      },
    ],
  },
  {
    device: "refrigerator",
    minInr: 30000,
    maxInr: 40000,
    title: "Refrigerator Extended Warranty for ₹30,000 to ₹40,000 | from ₹2,200",
    description:
      "Extended warranty for fridges priced ₹30,000 to ₹40,000, from ₹2,200. Save ₹1,729 on 3 years compared with Vijay Sales.",
    h1: "Extended warranty for fridges priced ₹30,001 to ₹40,000",
    intro:
      "Double door and frost-free fridges in this range are worth protecting. Cover yours for up to 3 years after the brand warranty, with cashless home repairs.",
    rivals: [
      {
        shop: "Vijay Sales",
        prices: { 1: 2449, 3: 5249 },
        sources: {
          1: `${VS}P136477/136477/1-year-vs-plus-extended-warranty-for-refrigerators-from-rs-30001-to-rs-40000`,
          3: `${VS}P136477/136499/3-year-vs-plus-extended-warranty-for-refrigerators-from-rs-30001-to-rs-40000`,
        },
      },
    ],
  },
  {
    device: "refrigerator",
    minInr: 40000,
    maxInr: 50000,
    // Leads with the 3-year price: Reliance's 1-year (₹2,699, Reliance buyers
    // only) is below ours (₹2,750). If Amit lowers our 1-year price to ₹2,649,
    // change this to "from ₹2,649" and lead with price like the other pages.
    title: "Refrigerator Extended Warranty for ₹40,000 to ₹50,000 | 3 years ₹4,400",
    description:
      "3-year extended warranty for ₹40,000 to ₹50,000 fridges for ₹4,400, against ₹6,749 at Vijay Sales. Covers fridges bought at any shop in India.",
    h1: "Extended warranty for fridges priced ₹40,001 to ₹50,000",
    intro:
      "Bought your fridge somewhere other than Reliance? Store plans often only cover what that store sold. Warrantys.co covers fridges bought at any shop or website in India.",
    rivals: [
      {
        shop: "Vijay Sales",
        prices: { 1: 3149, 3: 6749 },
        sources: {
          1: `${VS}P138868/138868/1-year-vs-plus-extended-warranty-for-refrigerators-from-rs-40001-to-rs-50000`,
          3: `${VS}P138868/138896/3-year-vs-plus-extended-warranty-for-refrigerators-from-rs-40001-to-rs-50000`,
        },
      },
      {
        shop: "Reliance Digital",
        prices: { 1: 2699 },
        note: RELIANCE_NOTE,
        sources: { 1: `${RD}1-year-resq-care-plan-rcp-extended-warranty-refrigerator-from-rs-40000-to-rs-50000-9500914` },
      },
    ],
  },
  {
    device: "refrigerator",
    minInr: 50000,
    maxInr: 60000,
    title: "Refrigerator Extended Warranty for ₹50,000 to ₹60,000 | from ₹3,300",
    description:
      "Extended warranty for premium fridges from ₹50,000 to ₹60,000. 3 years for ₹5,280, against ₹8,249 at Vijay Sales. Any shop in India.",
    h1: "Extended warranty for fridges priced ₹50,001 to ₹60,000",
    intro:
      "Side-by-side and premium fridges cost the most to repair. Cover yours for up to 3 years after the brand warranty, with unlimited repairs up to what you paid.",
    rivals: [
      {
        shop: "Vijay Sales",
        prices: { 1: 3849, 3: 8249 },
        sources: {
          1: `${VS}P138869/138869/1-year-vs-plus-extended-warranty-for-refrigerators-from-rs-50001-to-rs-60000`,
          3: `${VS}P138869/138897/3-year-vs-plus-extended-warranty-for-refrigerators-from-rs-50001-to-rs-60000`,
        },
      },
    ],
  },
];

// Shared blocks, the same on every band page.
export const bandCovered = [
  "Repairs for faults the brand warranty covers, after the brand warranty ends.",
  "Spare parts, labour and technician visits, cashless. No co-pay.",
  "Unlimited repairs, up to the price you paid for the product.",
  "If it can't be repaired within 30 days: a replacement or a full refund of the price you paid, with no deduction for age.",
  INSURER_LINE,
];

export const bandNotCovered =
  "Physical or liquid damage, theft, cosmetic damage, accessories (remote, cables, batteries), power problems, and repairs by unauthorised shops. A technician visits your home first; if the device must go to a service centre, pickup/drop-off transport may carry a charge.";

export const bandSteps = [
  "Enter what you paid and pick 1, 2 or 3 years.",
  "Pay online, then upload your bill (now or later).",
  "Your plan starts the day your brand warranty ends. To claim, call or WhatsApp us and a technician comes to you.",
];

export const bandFaqs = [
  {
    question: "I bought it on Amazon or Flipkart. Can I still buy this?",
    answer: "Yes. Any shop or website in India counts, as long as you have the bill.",
  },
  {
    question: "How long after buying can I get a plan?",
    answer: "Up to 270 days (about 9 months) from your bill date.",
  },
  {
    question: "What if I change my mind?",
    answer: "Cancel within 7 days for a full refund, no reason needed.",
  },
  {
    question: "Do I pay anything when I claim?",
    answer: "No. Parts, labour and visits are covered.",
  },
];

export const bandSlug = (page: Pick<BandPage, "minInr" | "maxInr">) =>
  `${page.minInr}-${page.maxInr}`;

export const bandPath = (page: Pick<BandPage, "device" | "minInr" | "maxInr">) =>
  `/extended-warranty/${page.device}/${bandSlug(page)}`;

export function bandPagesFor(device: string) {
  return bandPages.filter((page) => page.device === device);
}

export function findBandPage(device: string, slug: string) {
  return bandPages.find((page) => page.device === device && bandSlug(page) === slug) ?? null;
}

export function isBandDevice(device: string): device is BandDevice {
  return device in bandDevices;
}
