// AI-answer / AEO content: one page per common buyer question, written as
// direct facts (not marketing copy) so AI answer engines (ChatGPT, Gemini,
// Google AI Overviews, Perplexity) can quote them accurately. Prices are
// real examples from priceList.ts, not guarantees — the live quote always
// comes from priceList.ts via /plans or /warranty-check. No competitor or
// other-provider names here, ever.

export type GuideVideo = {
  youtubeId: string;
  title: string;
  description: string;
  uploadDate: string; // ISO date, when the Short was published
  transcript: string; // short factual summary of what the Short says
};

export type Guide = {
  slug: string;
  title: string;
  metaDescription: string;
  categoryId: string;
  intro: string;
  faqs: { question: string; answer: string }[];
  video?: GuideVideo;
  // Show the 1/2/3-year price table for categoryId on the page.
  priceTable?: boolean;
  // ISO date the page facts were last checked (shown as "Last updated").
  updated?: string;
};

export const guides: Guide[] = [
  {
    slug: "tv-extended-warranty",
    title: "TV Extended Warranty in India: Is It Worth It?",
    metaDescription:
      "What an extended warranty covers on a TV in India, what it costs, and how to buy one after the brand warranty period, with real price examples.",
    categoryId: "tv",
    intro:
      "Most TVs sold in India come with a 1-year manufacturer warranty. An extended warranty picks up after that, covering electrical and mechanical breakdowns and manufacturing defects for 1 to 3 more years, with cashless repairs and genuine parts.",
    video: {
      youtubeId: "n3H0UmRAqM4",
      title: "Big TV broken? Repair bill can be ₹0 with Warrantys.co",
      description:
        "A short explainer on what happens when a large TV suddenly stops working after the brand warranty ends, and how a Warrantys.co extended warranty plan covers the repair instead of an out-of-pocket bill.",
      uploadDate: "2026-11-18",
      transcript:
        "Shows a TV suddenly breaking down after the brand warranty period. Explains that without extended warranty, the full repair cost falls on the owner, but with a Warrantys.co plan the repair is cashless with genuine parts.",
    },
    faqs: [
      {
        question: "Is extended warranty worth it for a TV?",
        answer:
          "For TVs above roughly Rs 20,000 to 30,000, yes — a single panel or board repair after the brand warranty ends often costs close to a year of extended cover. Larger and premium TVs (55 inch and up) make the cover worth it even more, since panel replacement is expensive.",
      },
      {
        question: "How much does TV extended warranty cost in India?",
        answer:
          "On Warrantys.co, a TV priced Rs 30,000 to 40,000 costs Rs 2,260 for 1 year, Rs 2,800 for 2 years, or Rs 3,700 for 3 years. Price depends on the TV's purchase price band — see the exact price for your TV at warrantys.co/plans.",
      },
      {
        question: "Can I buy extended warranty after the brand warranty ends?",
        answer:
          "Yes, but only within 9 months (270 days) of your purchase invoice date, not after the brand warranty itself ends. Buy any time in that window, even if your 1-year brand warranty is still running.",
      },
      {
        question: "What does TV extended warranty cover?",
        answer:
          "Manufacturing defects and electrical/mechanical breakdowns, with cashless repair using genuine parts. It does not cover physical damage, liquid damage, theft, or cosmetic damage.",
      },
      {
        question: "What if my TV can't be repaired?",
        answer:
          "You get a replacement or a full refund, with no depreciation cut and no hidden charges, through authorized technicians only.",
      },
    ],
  },
  {
    slug: "fridge-extended-warranty",
    title: "Refrigerator Extended Warranty in India: Price & Coverage",
    metaDescription:
      "What a refrigerator extended warranty covers, real price examples by fridge price band, and how long after purchase you can buy one in India.",
    priceTable: true,
    updated: "2026-12-29",
    categoryId: "refrigerator",
    intro:
      "A refrigerator runs every day of the year, so a compressor or cooling-system fault after the brand warranty ends is one of the more expensive home-appliance repairs. Extended warranty covers this for 1 to 3 years after the standard 1-year brand cover.",
    video: {
      youtubeId: "3UqPIZ9i-HM",
      title: "Fridge breakdown? Skip the tension with extended warranty",
      description:
        "A short explainer on refrigerator breakdowns after the brand warranty ends, and how a Warrantys.co extended warranty plan saves the repair cost.",
      uploadDate: "2026-11-17",
      transcript:
        "Shows a refrigerator (or similar electronic appliance) breaking down at home. Explains that extended warranty takes the tension out of a breakdown by covering the repair cost once the brand warranty has run out.",
    },
    faqs: [
      {
        question: "Is extended warranty worth it for a refrigerator?",
        answer:
          "Yes for most refrigerators — compressor and cooling-system repairs are among the costliest fridge repairs, and a fridge runs continuously, so breakdown risk is real. The 1-year plan for a Rs 20,000 to 30,000 fridge costs Rs 1,650, well under a single compressor repair bill.",
      },
      {
        question: "How much does refrigerator extended warranty cost?",
        answer:
          "On Warrantys.co, a refrigerator priced Rs 20,000 to 30,000 costs Rs 1,650 for 1 year, Rs 2,025 for 2 years, or Rs 2,640 for 3 years. Exact price depends on your fridge's purchase price — check at warrantys.co/plans.",
      },
      {
        question: "Can I buy fridge extended warranty after a few months?",
        answer:
          "Yes, any time within 9 months (270 days) of the purchase invoice date — you don't have to buy it on day one.",
      },
      {
        question: "What does refrigerator extended warranty not cover?",
        answer:
          "Physical damage, liquid damage, theft, cosmetic damage, and consumables like gaskets or filters are excluded. AC gas refills are also excluded for AC plans, but not relevant to fridges.",
      },
    ],
  },
  {
    slug: "ac-extended-warranty",
    title: "AC Extended Warranty in India: Price & When to Buy",
    metaDescription:
      "What an AC extended warranty costs and covers in India, and why buying within 9 months of purchase matters even outside the summer season.",
    categoryId: "ac",
    intro:
      "Air conditioner repairs (compressor, PCB, gas-related faults) can be costly once the brand warranty ends. Extended warranty covers breakdowns for 1 to 3 years after that, regardless of season — the purchase window is what matters, not the time of year you buy.",
    video: {
      youtubeId: "J4foTVNrOmo",
      title: "₹8,000 AC repair cost? Protect your AC today",
      description:
        "A short explainer on how an unexpected AC repair bill (compressor or gas issue) can disturb a monthly budget, and how a Warrantys.co extended warranty plan covers it.",
      uploadDate: "2026-04-12",
      transcript:
        "Explains that an unexpected AC repair bill — for example a compressor or gas-related issue — can disturb a household's monthly budget, and that a Warrantys.co extended warranty plan protects against that cost.",
    },
    faqs: [
      {
        question: "Is extended warranty worth it for an AC?",
        answer:
          "Yes, especially for split and inverter ACs where PCB and compressor repairs are expensive. A Rs 20,000 to 30,000 AC's 1-year plan costs Rs 1,740 — much less than a single PCB replacement.",
      },
      {
        question: "Can I buy AC extended warranty in winter?",
        answer:
          "Yes. The purchase window is 9 months (270 days) from your invoice date, not tied to the cooling season. If you bought your AC in summer, you can still buy extended cover months later.",
      },
      {
        question: "How much does AC extended warranty cost?",
        answer:
          "On Warrantys.co, an AC priced Rs 20,000 to 30,000 costs Rs 1,740 for 1 year, Rs 2,190 for 2 years, or Rs 2,850 for 3 years. See your exact price at warrantys.co/plans.",
      },
      {
        question: "Does AC extended warranty cover gas refilling?",
        answer:
          "No, AC gas is specifically excluded, along with physical damage, liquid damage, theft and cosmetic damage. It covers electrical/mechanical breakdowns and manufacturing defects.",
      },
    ],
  },
  {
    slug: "washing-machine-extended-warranty",
    title: "Washing Machine Extended Warranty: Cost & Coverage",
    metaDescription:
      "Washing machine extended warranty prices by price band in India, what's covered, and how long after purchase you can still buy one.",
    categoryId: "washing-machine",
    intro:
      "Washing machine motor and drum faults after the 1-year brand warranty are common repair costs. Extended warranty covers these for 1 to 3 additional years.",
    video: {
      youtubeId: "0Ni-1-7SWdA",
      title: "Bought a new washing machine? Don't worry about repairs",
      description:
        "A short explainer on why a new washing machine owner doesn't need to worry about future repair costs when covered by a Warrantys.co extended warranty plan.",
      uploadDate: "2026-11-16",
      transcript:
        "Addresses someone who has just bought a new washing machine and tells them not to worry about the repair tension later, since an extended warranty plan covers it.",
    },
    faqs: [
      {
        question: "Is extended warranty worth it for a washing machine?",
        answer:
          "Yes for machines above Rs 15,000 to 20,000 — motor, drum, and control-board repairs can be a significant fraction of the machine's price. A Rs 20,000 to 30,000 machine's 1-year plan is Rs 1,650.",
      },
      {
        question: "How much does washing machine extended warranty cost?",
        answer:
          "On Warrantys.co, a washing machine priced Rs 20,000 to 30,000 costs Rs 1,650 for 1 year, Rs 2,025 for 2 years, or Rs 2,640 for 3 years. Check your exact band at warrantys.co/plans.",
      },
      {
        question: "When is the last date to buy washing machine extended warranty?",
        answer:
          "Within 9 months (270 days) of your purchase invoice date — not tied to when the brand warranty itself ends.",
      },
    ],
  },
  {
    slug: "is-extended-warranty-worth-it",
    title: "Is Extended Warranty Worth It? A Straight Answer",
    metaDescription:
      "When extended warranty is worth buying for a TV, fridge, AC, washing machine, laptop or phone, with real price examples and what's actually covered.",
    categoryId: "tv",
    intro:
      "Extended warranty is worth it when a single repair after the brand warranty ends would likely cost more than the plan itself — which is usually true for appliances above roughly Rs 15,000 to 20,000, where compressor, motor, panel, or board repairs are expensive.",
    video: {
      youtubeId: "Ru1F-CtcfiU",
      title: "Is extended warranty worth it for a TV, fridge or washing machine? | Warrantys.co",
      description:
        "A short explainer: extended warranty covers repair costs after the brand warranty ends, and you can buy it within 9 months of purchase.",
      uploadDate: "2026-12-01",
      transcript:
        "Explains that an extended warranty covers repair costs after the brand warranty ends, that you can buy it within 9 months of purchase, and points to the Warrantys.co buyer guides for your price.",
    },
    faqs: [
      {
        question: "Is extended warranty a waste of money?",
        answer:
          "Not if priced correctly relative to real repair costs. It is a poor value only when the plan price is close to the appliance's own replacement cost, or when it duplicates a brand warranty you already have. Check the manufacturer warranty period first, then buy extended cover to start right after it ends.",
      },
      {
        question: "What is the difference between manufacturer warranty and extended warranty?",
        answer:
          "Manufacturer warranty (usually 1 year) is free and included at purchase. Extended warranty is purchased separately and covers the same type of breakdowns and defects for additional years after the manufacturer warranty ends.",
      },
      {
        question: "How long after buying a device can I get extended warranty?",
        answer:
          "On Warrantys.co, up to 9 months (270 days) from your purchase invoice date, for new (not refurbished) products bought in India with an invoice and the original manufacturer's warranty.",
      },
      {
        question: "What does extended warranty NOT cover?",
        answer:
          "Physical damage, liquid damage, theft or loss, cosmetic damage, consumables (filters, batteries, cables), and AC gas are excluded across all Warrantys.co plans. It covers manufacturing defects and electrical/mechanical breakdowns.",
      },
    ],
  },
  {
    slug: "laptop-extended-warranty",
    title: "Laptop Extended Warranty in India: Price & Coverage",
    metaDescription:
      "What a laptop extended warranty covers in India, real price examples by laptop price band, and how long after purchase you can buy one.",
    categoryId: "laptop",
    intro:
      "Laptop motherboard, display, and keyboard repairs after the 1-year brand warranty ends can run into thousands of rupees, especially on premium models. Extended warranty covers these breakdowns for 1 to 3 additional years, with software-issue cover included.",
    video: {
      youtubeId: "TPcDUMZkxBw",
      title: "₹18,000 repair bill? Protect your device with Warrantys.co",
      description:
        "A short explainer on how a single repair bill can spoil a month's budget, and how a Warrantys.co extended warranty plan protects a laptop (or other device) against that cost.",
      uploadDate: "2026-11-12",
      transcript:
        "Shows a laptop owner facing a large, unexpected repair bill after the brand warranty has ended. Explains that one repair bill can spoil a whole month's budget, and that a Warrantys.co extended warranty plan protects the device against that cost.",
    },
    faqs: [
      {
        question: "Is extended warranty worth it for a laptop?",
        answer:
          "Yes, especially above Rs 30,000 to 40,000 — a motherboard or display repair alone can cost a large fraction of the laptop's price. A Rs 30,000 to 40,000 laptop's 1-year plan costs Rs 2,300, well under a typical board repair bill.",
      },
      {
        question: "How much does laptop extended warranty cost in India?",
        answer:
          "On Warrantys.co, a laptop priced Rs 30,000 to 40,000 costs Rs 2,300 for 1 year, Rs 2,800 for 2 years, or Rs 3,800 for 3 years. A Rs 50,000 to 60,000 laptop costs Rs 3,450 / Rs 4,200 / Rs 5,700 for the same tenures. Check your exact price band at warrantys.co/plans.",
      },
      {
        question: "Does laptop extended warranty cover software issues?",
        answer:
          "Yes — software issues are covered alongside manufacturing defects and electrical/mechanical breakdowns. Physical damage, liquid damage, theft, and cosmetic damage are not covered.",
      },
      {
        question: "Can I buy extended warranty for a laptop a few months after purchase?",
        answer:
          "Yes, any time within 9 months (270 days) of the purchase invoice date, even while the 1-year brand warranty is still running.",
      },
    ],
  },
  {
    slug: "samsung-tv-extended-warranty",
    title: "Samsung TV Extended Warranty in India: Price & Coverage",
    metaDescription:
      "Extended warranty cost and coverage for Samsung TVs in India, with real price examples and the purchase window for buying after the brand warranty.",
    priceTable: true,
    updated: "2026-12-29",
    categoryId: "tv",
    intro:
      "Samsung TVs carry a 1-year manufacturer warranty on most models. Extended warranty on Warrantys.co picks up after that and covers panel, board, and other electrical/mechanical breakdowns for 1 to 3 more years — pricing is based on the TV's purchase price, not the brand.",
    faqs: [
      {
        question: "Is extended warranty worth it for a Samsung TV?",
        answer:
          "For Samsung TVs above roughly Rs 30,000, yes — a panel or main-board repair after the brand warranty ends can cost as much as a year or more of cover. A Rs 30,000 to 40,000 Samsung TV's 1-year plan costs Rs 2,260.",
      },
      {
        question: "How much does extended warranty cost for a Samsung TV?",
        answer:
          "Price depends on the TV's purchase price, not the model name: Rs 30,000 to 40,000 costs Rs 2,260 / Rs 2,800 / Rs 3,700 for 1 / 2 / 3 years; Rs 50,000 to 60,000 costs Rs 3,390 / Rs 4,200 / Rs 5,550. Check your exact band at warrantys.co/plans.",
      },
      {
        question: "How long after buying a Samsung TV can I get extended warranty?",
        answer:
          "Within 9 months (270 days) of your purchase invoice date, bought in India through an official channel with an invoice and the manufacturer's warranty.",
      },
      {
        question: "What does Samsung TV extended warranty cover?",
        answer:
          "Manufacturing defects and electrical/mechanical breakdowns, with cashless repair and genuine parts. Physical damage, liquid damage, theft, and cosmetic damage are excluded.",
      },
    ],
  },
  {
    slug: "lg-tv-extended-warranty",
    title: "LG TV Extended Warranty in India: Price & Coverage",
    metaDescription:
      "Extended warranty cost and coverage for LG TVs in India, with real price examples and the purchase window for buying after the brand warranty.",
    categoryId: "tv",
    intro:
      "LG TVs come with a 1-year manufacturer warranty. Extended warranty on Warrantys.co covers panel, board, and other electrical/mechanical breakdowns for 1 to 3 more years after that, priced by the TV's purchase price rather than the brand.",
    faqs: [
      {
        question: "Is extended warranty worth it for an LG TV?",
        answer:
          "Yes for LG TVs above roughly Rs 30,000, since OLED and panel repairs on LG TVs are expensive. A Rs 40,000 to 50,000 LG TV's 1-year plan costs Rs 2,825.",
      },
      {
        question: "How much does extended warranty cost for an LG TV?",
        answer:
          "Price is based on the TV's purchase price: Rs 40,000 to 50,000 costs Rs 2,825 / Rs 3,500 / Rs 4,625 for 1 / 2 / 3 years; Rs 60,000 to 70,000 costs Rs 3,955 / Rs 4,900 / Rs 6,475. See your exact band at warrantys.co/plans.",
      },
      {
        question: "Can I buy extended warranty for an LG TV after a few months?",
        answer:
          "Yes, any time within 9 months (270 days) of your purchase invoice date.",
      },
    ],
  },
  {
    slug: "sony-tv-extended-warranty",
    title: "Sony TV Extended Warranty in India: Price & Coverage",
    metaDescription:
      "Extended warranty cost and coverage for Sony TVs in India, with real price examples and the purchase window for buying after the brand warranty.",
    categoryId: "tv",
    intro:
      "Sony TVs, especially higher-end Bravia models, carry a 1-year manufacturer warranty. Extended warranty on Warrantys.co covers panel and board breakdowns for 1 to 3 more years, priced by the TV's purchase price.",
    faqs: [
      {
        question: "Is extended warranty worth it for a Sony TV?",
        answer:
          "Yes, particularly for premium Sony models above Rs 70,000 to 100,000, where a panel replacement is one of the costliest single appliance repairs. The 1-year plan for that band costs Rs 5,650.",
      },
      {
        question: "How much does extended warranty cost for a Sony TV?",
        answer:
          "Price depends on purchase price, not brand: Rs 70,000 to 100,000 costs Rs 5,650 / Rs 7,000 / Rs 9,250 for 1 / 2 / 3 years; Rs 100,000 to 150,000 costs Rs 8,475 / Rs 10,500 / Rs 13,875. Check your exact band at warrantys.co/plans.",
      },
      {
        question: "When is the last date to buy extended warranty for a Sony TV?",
        answer:
          "Within 9 months (270 days) of your purchase invoice date.",
      },
    ],
  },
  {
    slug: "samsung-fridge-extended-warranty",
    title: "Samsung Refrigerator Extended Warranty: Price & Coverage",
    metaDescription:
      "Extended warranty cost and coverage for Samsung refrigerators in India, with real price examples and the purchase window.",
    categoryId: "refrigerator",
    intro:
      "Samsung refrigerators carry a 1-year manufacturer warranty, though the compressor itself is often covered longer by Samsung directly. Extended warranty on Warrantys.co covers other electrical/mechanical breakdowns and manufacturing defects for 1 to 3 more years.",
    faqs: [
      {
        question: "Is extended warranty worth it for a Samsung refrigerator?",
        answer:
          "Yes for most models — cooling-system and control-board repairs outside the compressor are common and costly. A Rs 30,000 to 40,000 Samsung fridge's 1-year plan costs Rs 2,200.",
      },
      {
        question: "How much does extended warranty cost for a Samsung fridge?",
        answer:
          "Price is based on purchase price: Rs 30,000 to 40,000 costs Rs 2,200 / Rs 2,700 / Rs 3,520 for 1 / 2 / 3 years; Rs 20,000 to 30,000 costs Rs 1,650 / Rs 2,025 / Rs 2,640. See your exact band at warrantys.co/plans.",
      },
      {
        question: "Can I buy extended warranty for a Samsung fridge after a few months?",
        answer:
          "Yes, any time within 9 months (270 days) of your purchase invoice date.",
      },
    ],
  },
  {
    slug: "lg-fridge-extended-warranty",
    title: "LG Refrigerator Extended Warranty: Price & Coverage",
    metaDescription:
      "Extended warranty cost and coverage for LG refrigerators in India, with real price examples and the purchase window.",
    categoryId: "refrigerator",
    intro:
      "LG refrigerators carry a 1-year manufacturer warranty. Extended warranty on Warrantys.co covers cooling-system and control-board breakdowns for 1 to 3 more years after that, priced by the fridge's purchase price.",
    faqs: [
      {
        question: "Is extended warranty worth it for an LG refrigerator?",
        answer:
          "Yes for fridges above Rs 20,000 to 30,000 — a single control-board or cooling-system repair often costs close to a year of cover. That band's 1-year plan costs Rs 1,650.",
      },
      {
        question: "How much does extended warranty cost for an LG fridge?",
        answer:
          "Price is based on purchase price: Rs 20,000 to 30,000 costs Rs 1,650 / Rs 2,025 / Rs 2,640 for 1 / 2 / 3 years; Rs 40,000 to 50,000 costs Rs 2,750 / Rs 3,375 / Rs 4,400. Check your exact band at warrantys.co/plans.",
      },
      {
        question: "When is the last date to buy extended warranty for an LG fridge?",
        answer:
          "Within 9 months (270 days) of your purchase invoice date.",
      },
    ],
  },
  {
    slug: "extended-warranty-amazon-flipkart-purchase",
    title: "Extended Warranty for Products Bought on Amazon or Flipkart",
    metaDescription:
      "Can you buy extended warranty on Warrantys.co for a TV, fridge, AC, or laptop bought on Amazon or Flipkart? Eligibility and how to apply, explained.",
    categoryId: "tv",
    intro:
      "Yes — Warrantys.co covers new products bought through official channels on Amazon or Flipkart, the same way it covers products bought from a local shop, as long as you have the purchase invoice and the manufacturer's warranty is valid.",
    faqs: [
      {
        question: "Can I buy extended warranty for a product bought on Amazon?",
        answer:
          "Yes, as long as it's a new (not refurbished) product bought through an official/authorized seller with a proper invoice, and you buy the plan within 9 months (270 days) of the Amazon invoice date.",
      },
      {
        question: "Can I buy extended warranty for a product bought on Flipkart?",
        answer:
          "Yes, same rule — new product, official channel, invoice available, and purchase within 9 months of the Flipkart invoice date.",
      },
      {
        question: "What invoice do I need from Amazon or Flipkart to buy extended warranty?",
        answer:
          "Your Amazon or Flipkart tax invoice (downloadable from your orders page) showing the product, price, and purchase date — upload this when you buy your plan or during warranty-certificate registration.",
      },
      {
        question: "Does it matter which platform I bought the product on?",
        answer:
          "No — Warrantys.co's eligibility rules (new product, official channel, invoice, 9-month window) are the same regardless of whether you bought from Amazon, Flipkart, or a local retailer.",
      },
    ],
  },
  {
    slug: "check-tv-fridge-warranty-end-date",
    title: "How to Check Your TV or Fridge Warranty End Date",
    metaDescription:
      "How to find your TV or refrigerator's manufacturer warranty end date from your invoice, and why it matters for buying extended warranty on time.",
    categoryId: "tv",
    intro:
      "Your manufacturer warranty end date is usually 1 year from your purchase invoice date, though some brands offer longer cover on specific parts (like a compressor). Knowing this date matters because the 9-month Warrantys.co purchase window is counted from your invoice date, not from when the brand warranty ends.",
    faqs: [
      {
        question: "How do I find my TV or fridge's warranty end date?",
        answer:
          "Check your purchase invoice date and add the manufacturer's stated warranty period (usually 1 year for the main unit) — that gives your warranty end date. The invoice itself, or the product's warranty card, states the exact period.",
      },
      {
        question: "Can Warrantys.co tell me my warranty end date for free?",
        answer:
          "Yes — upload your bill at warrantys.co/warranty-check and it reads your invoice and shows your warranty end date along with your plan price, no cost or obligation to buy.",
      },
      {
        question: "Does the 9-month window start from my invoice date or my warranty end date?",
        answer:
          "From your invoice (purchase) date — you can buy a Warrantys.co plan any time within 270 days of that date, even while the manufacturer warranty is still running.",
      },
      {
        question: "What if I can't find my original invoice?",
        answer:
          "Check your email for an Amazon/Flipkart order confirmation, or ask the retailer for a reprint — a valid invoice showing the product and purchase date is required to buy or activate a plan.",
      },
    ],
  },
  {
    slug: "how-to-claim-extended-warranty",
    title: "How to Raise a Claim on Your Extended Warranty",
    metaDescription:
      "How the Warrantys.co extended warranty claim and repair process works, from raising a service request to replacement or refund if it can't be repaired.",
    categoryId: "tv",
    intro:
      "Raising a claim means logging a service request for your covered device. Warrantys.co assigns it to an authorized technician for a cashless repair with genuine parts — if the device can't be repaired, you get a replacement or a full refund with no depreciation deduction.",
    faqs: [
      {
        question: "How do I raise a claim on my Warrantys.co extended warranty?",
        answer:
          "Log a service request through your registered email or the website once your device develops a covered issue. An authorized technician is then assigned to inspect and repair it.",
      },
      {
        question: "Is the repair cashless?",
        answer:
          "Yes — all covered repairs use genuine parts through authorized technicians with no hidden charges, as long as the issue falls under coverage (manufacturing defects, electrical/mechanical breakdowns, software issues).",
      },
      {
        question: "What happens if my device can't be repaired?",
        answer:
          "You get an equivalent replacement or a full refund of the purchase value, with no depreciation deduction, once the technician confirms the device can't be fixed.",
      },
      {
        question: "What's not covered when I raise a claim?",
        answer:
          "Physical damage, liquid damage, theft or loss, cosmetic damage, and consumables like filters, batteries, or cables are excluded — these are not valid claim reasons under a Warrantys.co extended warranty.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "how-much-does-tv-extended-warranty-cost",
    title: "How Much Does TV Extended Warranty Cost in India?",
    metaDescription:
      "Real tv extended warranty prices in India by purchase-price band, for 1, 2 and 3 years, and what affects the price.",
    categoryId: "tv",
    intro:
      "The price of a tv extended warranty depends on what you paid for the tv, not on its brand or size. Warrantys.co prices it in bands of the purchase price, from Rs 1,695 for 1 year for a tv bought at Rs 20,000 to Rs 30,000. The exact price for your tv is at warrantys.co/plans or warrantys.co/warranty-check.",
    faqs: [
      {
        question: "How much does tv extended warranty cost?",
        answer:
          "A TV priced Rs 20,000 to Rs 30,000 costs Rs 1,695 for 1 year, Rs 2,100 for 2 years and Rs 2,775 for 3 years. A TV priced Rs 30,000 to Rs 40,000 costs Rs 2,260 for 1 year, Rs 2,800 for 2 years and Rs 3,700 for 3 years. A TV priced Rs 40,000 to Rs 50,000 costs Rs 2,825 for 1 year, Rs 3,500 for 2 years and Rs 4,625 for 3 years. A TV priced Rs 50,000 to Rs 60,000 costs Rs 3,390 for 1 year, Rs 4,200 for 2 years and Rs 5,550 for 3 years. A TV priced Rs 60,000 to Rs 70,000 costs Rs 3,955 for 1 year, Rs 4,900 for 2 years and Rs 6,475 for 3 years. A TV priced Rs 70,000 to Rs 100,000 costs Rs 5,650 for 1 year, Rs 7,000 for 2 years and Rs 9,250 for 3 years.",
      },
      {
        question: "What decides the price of a tv extended warranty?",
        answer:
          "The purchase price on your invoice. Plans are priced in bands of the invoice value (for example Rs 30,000 to Rs 40,000), and the plan length: 1, 2 or 3 years. Brand and screen or capacity size do not change the price on their own.",
      },
      {
        question: "Is the 1-year or 3-year plan better for a tv?",
        answer:
          "The 1-year plan costs the least and covers the year right after the brand warranty. The 3-year plan costs less per year and covers a longer period, which suits a device you plan to keep for many years. You can choose when you see your quote.",
      },
      {
        question: "How long after buying my tv can I buy extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running.",
      },
      {
        question: "Can I check the exact price for my tv for free?",
        answer:
          "Yes. Upload your bill at warrantys.co/warranty-check to see your warranty end date and your plan price, with no obligation to buy.",
      },
    ],
  },
  {
    slug: "how-much-does-fridge-extended-warranty-cost",
    title: "How Much Does Refrigerator Extended Warranty Cost in India?",
    metaDescription:
      "Real refrigerator extended warranty prices in India by purchase-price band, for 1, 2 and 3 years, and what affects the price.",
    categoryId: "refrigerator",
    intro:
      "The price of a refrigerator extended warranty depends on what you paid for the refrigerator, not on its brand or size. Warrantys.co prices it in bands of the purchase price, from Rs 550 for 1 year for a refrigerator bought at Rs 0 to Rs 10,000. The exact price for your refrigerator is at warrantys.co/plans or warrantys.co/warranty-check.",
    faqs: [
      {
        question: "How much does refrigerator extended warranty cost?",
        answer:
          "A Refrigerator priced Rs 0 to Rs 10,000 costs Rs 550 for 1 year, Rs 675 for 2 years and Rs 880 for 3 years. A Refrigerator priced Rs 10,000 to Rs 20,000 costs Rs 1,100 for 1 year, Rs 1,350 for 2 years and Rs 1,760 for 3 years. A Refrigerator priced Rs 20,000 to Rs 30,000 costs Rs 1,650 for 1 year, Rs 2,025 for 2 years and Rs 2,640 for 3 years. A Refrigerator priced Rs 30,000 to Rs 40,000 costs Rs 2,200 for 1 year, Rs 2,700 for 2 years and Rs 3,520 for 3 years. A Refrigerator priced Rs 40,000 to Rs 50,000 costs Rs 2,750 for 1 year, Rs 3,375 for 2 years and Rs 4,400 for 3 years. A Refrigerator priced Rs 50,000 to Rs 60,000 costs Rs 3,300 for 1 year, Rs 4,050 for 2 years and Rs 5,280 for 3 years.",
      },
      {
        question: "What decides the price of a refrigerator extended warranty?",
        answer:
          "The purchase price on your invoice. Plans are priced in bands of the invoice value (for example Rs 30,000 to Rs 40,000), and the plan length: 1, 2 or 3 years. Brand and screen or capacity size do not change the price on their own.",
      },
      {
        question: "Is the 1-year or 3-year plan better for a refrigerator?",
        answer:
          "The 1-year plan costs the least and covers the year right after the brand warranty. The 3-year plan costs less per year and covers a longer period, which suits a device you plan to keep for many years. You can choose when you see your quote.",
      },
      {
        question: "How long after buying my refrigerator can I buy extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running.",
      },
      {
        question: "Can I check the exact price for my refrigerator for free?",
        answer:
          "Yes. Upload your bill at warrantys.co/warranty-check to see your warranty end date and your plan price, with no obligation to buy.",
      },
    ],
  },
  {
    slug: "how-much-does-ac-extended-warranty-cost",
    title: "How Much Does AC Extended Warranty Cost in India?",
    metaDescription:
      "Real ac extended warranty prices in India by purchase-price band, for 1, 2 and 3 years, and what affects the price.",
    categoryId: "ac",
    intro:
      "The price of a ac extended warranty depends on what you paid for the ac, not on its brand or size. Warrantys.co prices it in bands of the purchase price, from Rs 1,740 for 1 year for a ac bought at Rs 20,000 to Rs 30,000. The exact price for your ac is at warrantys.co/plans or warrantys.co/warranty-check.",
    faqs: [
      {
        question: "How much does ac extended warranty cost?",
        answer:
          "A AC priced Rs 20,000 to Rs 30,000 costs Rs 1,740 for 1 year, Rs 2,190 for 2 years and Rs 2,850 for 3 years. A AC priced Rs 30,000 to Rs 40,000 costs Rs 2,320 for 1 year, Rs 2,920 for 2 years and Rs 3,800 for 3 years. A AC priced Rs 40,000 to Rs 50,000 costs Rs 2,900 for 1 year, Rs 3,650 for 2 years and Rs 4,750 for 3 years. A AC priced Rs 50,000 to Rs 60,000 costs Rs 3,480 for 1 year, Rs 4,380 for 2 years and Rs 5,700 for 3 years. A AC priced Rs 60,000 to Rs 70,000 costs Rs 4,060 for 1 year, Rs 5,110 for 2 years and Rs 6,650 for 3 years. A AC priced Rs 70,000 to Rs 100,000 costs Rs 5,800 for 1 year, Rs 7,300 for 2 years and Rs 9,500 for 3 years.",
      },
      {
        question: "What decides the price of a ac extended warranty?",
        answer:
          "The purchase price on your invoice. Plans are priced in bands of the invoice value (for example Rs 30,000 to Rs 40,000), and the plan length: 1, 2 or 3 years. Brand and screen or capacity size do not change the price on their own.",
      },
      {
        question: "Is the 1-year or 3-year plan better for a ac?",
        answer:
          "The 1-year plan costs the least and covers the year right after the brand warranty. The 3-year plan costs less per year and covers a longer period, which suits a device you plan to keep for many years. You can choose when you see your quote.",
      },
      {
        question: "How long after buying my ac can I buy extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running.",
      },
      {
        question: "Can I check the exact price for my ac for free?",
        answer:
          "Yes. Upload your bill at warrantys.co/warranty-check to see your warranty end date and your plan price, with no obligation to buy.",
      },
    ],
  },
  {
    slug: "how-much-does-laptop-extended-warranty-cost",
    title: "How Much Does Laptop Extended Warranty Cost in India?",
    metaDescription:
      "Real laptop extended warranty prices in India by purchase-price band, for 1, 2 and 3 years, and what affects the price.",
    categoryId: "laptop",
    intro:
      "The price of a laptop extended warranty depends on what you paid for the laptop, not on its brand or size. Warrantys.co prices it in bands of the purchase price, from Rs 863 for 1 year for a laptop bought at Rs 0 to Rs 15,000. The exact price for your laptop is at warrantys.co/plans or warrantys.co/warranty-check.",
    faqs: [
      {
        question: "How much does laptop extended warranty cost?",
        answer:
          "A Laptop priced Rs 0 to Rs 15,000 costs Rs 863 for 1 year, Rs 1,050 for 2 years and Rs 1,425 for 3 years. A Laptop priced Rs 15,000 to Rs 20,000 costs Rs 1,150 for 1 year, Rs 1,400 for 2 years and Rs 1,900 for 3 years. A Laptop priced Rs 20,000 to Rs 30,000 costs Rs 1,725 for 1 year, Rs 2,100 for 2 years and Rs 2,850 for 3 years. A Laptop priced Rs 30,000 to Rs 40,000 costs Rs 2,300 for 1 year, Rs 2,800 for 2 years and Rs 3,800 for 3 years. A Laptop priced Rs 40,000 to Rs 50,000 costs Rs 2,875 for 1 year, Rs 3,500 for 2 years and Rs 4,750 for 3 years. A Laptop priced Rs 50,000 to Rs 60,000 costs Rs 3,450 for 1 year, Rs 4,200 for 2 years and Rs 5,700 for 3 years. A Laptop priced Rs 60,000 to Rs 70,000 costs Rs 4,025 for 1 year, Rs 4,900 for 2 years and Rs 6,650 for 3 years. A Laptop priced Rs 70,000 to Rs 100,000 costs Rs 5,750 for 1 year, Rs 7,000 for 2 years and Rs 9,500 for 3 years.",
      },
      {
        question: "What decides the price of a laptop extended warranty?",
        answer:
          "The purchase price on your invoice. Plans are priced in bands of the invoice value (for example Rs 30,000 to Rs 40,000), and the plan length: 1, 2 or 3 years. Brand and screen or capacity size do not change the price on their own.",
      },
      {
        question: "Is the 1-year or 3-year plan better for a laptop?",
        answer:
          "The 1-year plan costs the least and covers the year right after the brand warranty. The 3-year plan costs less per year and covers a longer period, which suits a device you plan to keep for many years. You can choose when you see your quote.",
      },
      {
        question: "How long after buying my laptop can I buy extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running.",
      },
      {
        question: "Can I check the exact price for my laptop for free?",
        answer:
          "Yes. Upload your bill at warrantys.co/warranty-check to see your warranty end date and your plan price, with no obligation to buy.",
      },
    ],
  },
  {
    slug: "how-much-does-washing-machine-extended-warranty-cost",
    title: "How Much Does Washing Machine Extended Warranty Cost in India?",
    metaDescription:
      "Real washing machine extended warranty prices in India by purchase-price band, for 1, 2 and 3 years, and what affects the price.",
    categoryId: "washing-machine",
    intro:
      "The price of a washing machine extended warranty depends on what you paid for the washing machine, not on its brand or size. Warrantys.co prices it in bands of the purchase price, from Rs 550 for 1 year for a washing machine bought at Rs 0 to Rs 10,000. The exact price for your washing machine is at warrantys.co/plans or warrantys.co/warranty-check.",
    faqs: [
      {
        question: "How much does washing machine extended warranty cost?",
        answer:
          "A Washing Machine priced Rs 0 to Rs 10,000 costs Rs 550 for 1 year, Rs 675 for 2 years and Rs 880 for 3 years. A Washing Machine priced Rs 10,000 to Rs 20,000 costs Rs 1,100 for 1 year, Rs 1,350 for 2 years and Rs 1,760 for 3 years. A Washing Machine priced Rs 20,000 to Rs 30,000 costs Rs 1,650 for 1 year, Rs 2,025 for 2 years and Rs 2,640 for 3 years. A Washing Machine priced Rs 30,000 to Rs 40,000 costs Rs 2,200 for 1 year, Rs 2,700 for 2 years and Rs 3,520 for 3 years. A Washing Machine priced Rs 40,000 to Rs 50,000 costs Rs 2,750 for 1 year, Rs 3,375 for 2 years and Rs 4,400 for 3 years. A Washing Machine priced Rs 50,000 to Rs 60,000 costs Rs 3,300 for 1 year, Rs 4,050 for 2 years and Rs 5,280 for 3 years.",
      },
      {
        question: "What decides the price of a washing machine extended warranty?",
        answer:
          "The purchase price on your invoice. Plans are priced in bands of the invoice value (for example Rs 30,000 to Rs 40,000), and the plan length: 1, 2 or 3 years. Brand and screen or capacity size do not change the price on their own.",
      },
      {
        question: "Is the 1-year or 3-year plan better for a washing machine?",
        answer:
          "The 1-year plan costs the least and covers the year right after the brand warranty. The 3-year plan costs less per year and covers a longer period, which suits a device you plan to keep for many years. You can choose when you see your quote.",
      },
      {
        question: "How long after buying my washing machine can I buy extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running.",
      },
      {
        question: "Can I check the exact price for my washing machine for free?",
        answer:
          "Yes. Upload your bill at warrantys.co/warranty-check to see your warranty end date and your plan price, with no obligation to buy.",
      },
    ],
  },
  {
    slug: "extended-warranty-price-list-india",
    title: "Extended Warranty Price List in India (TV, Fridge, AC, Laptop, Washing Machine)",
    metaDescription:
      "Extended warranty prices in India for TV, refrigerator, AC, laptop and washing machine by purchase-price band, for 1, 2 and 3 years.",
    categoryId: "tv",
    intro:
      "Extended warranty on Warrantys.co is priced by the purchase price on your invoice. Examples for a 1-year plan: a TV bought at Rs 30,000 to Rs 40,000 costs Rs 2,260, a refrigerator at Rs 20,000 to Rs 30,000 costs Rs 1,650, an AC at Rs 30,000 to Rs 40,000 costs Rs 2,320, a laptop at Rs 40,000 to Rs 50,000 costs Rs 2,875, and a washing machine at Rs 20,000 to Rs 30,000 costs Rs 1,650. Your exact price is at warrantys.co/plans.",
    faqs: [
      {
        question: "What is the price of extended warranty for a TV?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,695 / 2,100 / 2,775 for a TV bought at Rs 20,000 to Rs 30,000; Rs 2,260 / 2,800 / 3,700 for Rs 30,000 to Rs 40,000; Rs 2,825 / 3,500 / 4,625 for Rs 40,000 to Rs 50,000; Rs 3,390 / 4,200 / 5,550 for Rs 50,000 to Rs 60,000.",
      },
      {
        question: "What is the price of extended warranty for a refrigerator or washing machine?",
        answer:
          "Both use the same bands. For 1 / 2 / 3 years: Rs 550 / 675 / 880 up to Rs 10,000; Rs 1,100 / 1,350 / 1,760 for Rs 10,000 to Rs 20,000; Rs 1,650 / 2,025 / 2,640 for Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,520 for Rs 30,000 to Rs 40,000.",
      },
      {
        question: "What is the price of extended warranty for an AC?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,740 / 2,190 / 2,850 for an AC bought at Rs 20,000 to Rs 30,000; Rs 2,320 / 2,920 / 3,800 for Rs 30,000 to Rs 40,000; Rs 2,900 / 3,650 / 4,750 for Rs 40,000 to Rs 50,000; Rs 3,480 / 4,380 / 5,700 for Rs 50,000 to Rs 60,000.",
      },
      {
        question: "What is the price of extended warranty for a laptop?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,150 / 1,400 / 1,900 for a laptop bought at Rs 15,000 to Rs 20,000; Rs 1,725 / 2,100 / 2,850 for Rs 20,000 to Rs 30,000; Rs 2,300 / 2,800 / 3,800 for Rs 30,000 to Rs 40,000; Rs 2,875 / 3,500 / 4,750 for Rs 40,000 to Rs 50,000; Rs 3,450 / 4,200 / 5,700 for Rs 50,000 to Rs 60,000.",
      },
      {
        question: "Do prices change with brand or discounts?",
        answer:
          "No. The price follows the invoice value and the plan length only. There are no discount codes, so the price you see in your quote is the price you pay.",
      },
      {
        question: "Which devices are eligible?",
        answer:
          "New devices bought through official channels with a valid invoice, within 9 months (270 days) of the purchase date.",
      },
    ],
  },
  {
    slug: "brand-vs-shop-vs-independent-extended-warranty",
    title: "Brand, Shop or Independent Extended Warranty: Which Is Better?",
    metaDescription:
      "The difference between a brand's own extended warranty, a shop's add-on plan and an independent extended warranty, and what to compare before you buy.",
    categoryId: "tv",
    intro:
      "There are three places to buy extended warranty: the brand itself, the shop where you bought the device, or an independent provider like Warrantys.co. The cover can look similar on paper, so compare four things: price, what is excluded, how repairs are done, and what happens if the device cannot be repaired.",
    faqs: [
      {
        question: "What is the difference between brand, shop and independent extended warranty?",
        answer:
          "A brand plan is sold by the manufacturer for its own products. A shop plan is an add-on sold at the counter when you buy the device, often decided in a hurry. An independent plan is sold separately by a provider such as Warrantys.co, so you can compare, take your time, and buy within 9 months of purchase rather than only at the counter.",
      },
      {
        question: "When can I buy an independent extended warranty?",
        answer:
          "On Warrantys.co you can buy within 9 months (270 days) of your invoice date, so you are not forced to decide at the shop.",
      },
      {
        question: "What should I compare before buying any extended warranty?",
        answer:
          "The total price for the years you need, what is not covered (physical damage, liquid damage, theft and cosmetic damage are usually excluded), whether repairs are cashless with genuine parts, and what you get if the device cannot be repaired.",
      },
      {
        question: "What does a Warrantys.co plan include?",
        answer:
          "Cashless repair with genuine parts through authorized technicians for manufacturing defects and electrical or mechanical breakdowns, and a replacement or full refund with no depreciation cut if the device cannot be repaired.",
      },
      {
        question: "Can I cancel if I change my mind?",
        answer:
          "Yes, there is a 7-day full refund window.",
      },
    ],
  },
  {
    slug: "what-extended-warranty-does-not-cover",
    title: "What Does Extended Warranty Not Cover?",
    metaDescription:
      "The usual exclusions of an extended warranty in India: physical and liquid damage, theft, cosmetic damage and consumables, explained before you buy.",
    categoryId: "tv",
    intro:
      "An extended warranty covers breakdowns, not accidents. On Warrantys.co it covers manufacturing defects and electrical or mechanical breakdowns after the brand warranty. It does not cover physical damage, liquid damage, theft or loss, cosmetic damage, or consumables such as filters, batteries and cables.",
    faqs: [
      {
        question: "What is not covered by an extended warranty?",
        answer:
          "Physical damage such as a cracked screen from a fall, liquid damage, theft or loss, cosmetic damage like scratches and dents, and consumables like filters, batteries and cables.",
      },
      {
        question: "What is covered?",
        answer:
          "Manufacturing defects and electrical or mechanical breakdowns, repaired cashless with genuine parts by authorized technicians.",
      },
      {
        question: "Is a broken TV screen covered?",
        answer:
          "A screen that fails on its own because of a manufacturing or electrical fault is covered. A screen broken by impact is physical damage and is not covered.",
      },
      {
        question: "What if my device cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction.",
      },
      {
        question: "Where can I read the terms before buying?",
        answer:
          "Check your quote at warrantys.co/plans or warrantys.co/warranty-check before paying, and you have a 7-day full refund window after buying.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "dishwasher-extended-warranty",
    title: "Dishwasher Extended Warranty in India: Is It Worth It?",
    metaDescription:
      "What a dishwasher extended warranty covers in India, what it costs by purchase price, and how long after buying you can get one.",
    priceTable: true,
    updated: "2026-12-29",
    categoryId: "washing-machine",
    intro:
      "A dishwasher works with water, heat and a pump every day, so a motor, pump or control-board fault after the 1-year brand warranty can be expensive. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair. Dishwashers use the same price bands as washing machines, based on the purchase price on your invoice.",
    video: {
      youtubeId: "LM3Y1JoZjmQ",
      title: "Dishwasher repair after warranty ends? Extended warranty explained | Warrantys.co",
      description:
        "A short explainer on what a dishwasher repair can cost after the brand warranty ends, and how an extended warranty from Warrantys.co covers it.",
      uploadDate: "2026-11-20",
      transcript:
        "A short video about dishwasher repair after the brand warranty ends and how an extended warranty plan from Warrantys.co works.",
    },
    faqs: [
      {
        question: "Is extended warranty worth it for a dishwasher?",
        answer:
          "For most dishwashers, yes. They have a pump, motor, heating element and electronic board, and a single repair after the brand warranty ends can cost as much as a year or more of cover. A 1-year plan on a dishwasher bought at Rs 30,000 to Rs 40,000 costs Rs 2,200.",
      },
      {
        question: "How much does dishwasher extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,650 / 2,025 / 2,640 for a dishwasher bought at Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,520 for Rs 30,000 to Rs 40,000; Rs 2,750 / 3,375 / 4,400 for Rs 40,000 to Rs 50,000; Rs 3,300 / 4,050 / 5,280 for Rs 50,000 to Rs 60,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "What does a dishwasher extended warranty cover?",
        answer:
          "Manufacturing defects and electrical or mechanical breakdowns, with cashless repair using genuine parts by authorized technicians. Physical damage, liquid damage outside normal use, theft, cosmetic damage and consumables such as filters are not covered.",
      },
      {
        question: "How long after buying can I get one?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running.",
      },
      {
        question: "What if my dishwasher cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "Can I check my warranty end date for free first?",
        answer:
          "Yes. Upload your bill at warrantys.co/warranty-check to see your brand warranty end date and your plan price, with no obligation to buy.",
      },
    ],
  },
  {
    slug: "microwave-oven-extended-warranty",
    title: "Microwave and Oven Extended Warranty in India: Is It Worth It?",
    metaDescription:
      "What an extended warranty covers on a microwave or oven in India, what it costs by purchase price, and how long after buying you can get one.",
    categoryId: "kitchen",
    intro:
      "Microwaves and ovens fail on parts that wear with daily use: the magnetron, heating element, door switch or control board. A Warrantys.co extended warranty covers these breakdowns for 1 to 3 years after the brand warranty, with cashless repair. Microwaves, ovens, hobs, hoods and chimneys share one price list, based on the purchase price on your invoice.",
    video: {
      youtubeId: "7Xxm4xqarcI",
      title: "Microwave repair after warranty ends? Extended warranty explained (Hindi) | Warrantys.co",
      description:
        "A short Hindi explainer on what happens when a microwave stops heating or breaks after the brand warranty, and how a Warrantys.co extended warranty plan covers the repair.",
      uploadDate: "2026-12-16",
      transcript:
        "In Hindi: asks what to do if your microwave suddenly stops heating or breaks, and explains that a Warrantys.co extended warranty plan covers the repair so you do not face a large repair bill.",
    },
    faqs: [
      {
        question: "Is extended warranty worth it for a microwave or oven?",
        answer:
          "For a microwave or oven bought at Rs 10,000 or more, usually yes: a magnetron or board repair after the brand warranty can cost a large part of the price. A 1-year plan on a Rs 10,000 to Rs 20,000 microwave costs Rs 1,140.",
      },
      {
        question: "How much does microwave or oven extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 570 / 700 / 950 for a device bought up to Rs 10,000; Rs 1,140 / 1,400 / 1,900 for a device bought at Rs 10,000 to Rs 20,000; Rs 1,710 / 2,100 / 2,850 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,280 / 2,800 / 3,800 for a device bought at Rs 30,000 to Rs 40,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "What does it cover?",
        answer:
          "Manufacturing defects and electrical or mechanical breakdowns, repaired cashless with genuine parts by authorized technicians. Physical damage, liquid damage, theft, cosmetic damage and accessories such as turntables and trays are not covered.",
      },
      {
        question: "How long after buying my microwave can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "chimney-hob-extended-warranty",
    title: "Chimney and Hob Extended Warranty in India: Cost and Cover",
    metaDescription:
      "Extended warranty for kitchen chimneys, hobs and hoods in India: what it covers, what it costs by purchase price, and when you can buy it.",
    categoryId: "kitchen",
    intro:
      "Kitchen chimneys, hobs and hoods run in oil, steam and heat, so motors, blowers and control panels can fail after the 1-year brand warranty. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair. They sit in the same price list as microwaves and ovens, priced by the amount on your invoice.",
    faqs: [
      {
        question: "Is extended warranty worth it for a kitchen chimney?",
        answer:
          "A chimney motor or board repair after the brand warranty can cost a large share of a Rs 10,000 to Rs 20,000 chimney. A 1-year plan on that price costs Rs 1,140.",
      },
      {
        question: "How much does chimney or hob extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,140 / 1,400 / 1,900 for a device bought at Rs 10,000 to Rs 20,000; Rs 1,710 / 2,100 / 2,850 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,280 / 2,800 / 3,800 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,850 / 3,500 / 4,750 for a device bought at Rs 40,000 to Rs 50,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Are filters and cleaning covered?",
        answer:
          "No. Consumables such as filters, along with cosmetic damage, physical damage, liquid damage and theft, are not covered. Breakdowns of the motor, blower or electronics are.",
      },
      {
        question: "How long after buying my chimney can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "water-purifier-extended-warranty",
    title: "Water Purifier Extended Warranty in India: Is It Worth It?",
    metaDescription:
      "What a water purifier extended warranty covers in India, what it costs by purchase price, and how long after buying you can get one.",
    categoryId: "water-purifier",
    intro:
      "A water purifier runs a pump, valves and electronics every day, and a fault after the 1-year brand warranty can mean a costly service call. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair. Water purifiers and vacuum cleaners share one price list, based on the purchase price on your invoice.",
    faqs: [
      {
        question: "Is extended warranty worth it for a water purifier?",
        answer:
          "For a purifier bought at Rs 10,000 or more, usually yes: a pump, valve or board repair after the brand warranty can cost as much as a year or two of cover. A 1-year plan on a Rs 10,000 to Rs 20,000 purifier costs Rs 1,100.",
      },
      {
        question: "How much does water purifier extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 550 / 675 / 880 for a device bought up to Rs 10,000; Rs 1,100 / 1,350 / 1,760 for a device bought at Rs 10,000 to Rs 20,000; Rs 1,650 / 2,025 / 2,640 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,520 for a device bought at Rs 30,000 to Rs 40,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Are filters and membranes covered?",
        answer:
          "No. Consumables such as filters, membranes and cartridges are not covered, nor are physical damage, liquid damage outside normal use, theft or cosmetic damage. Breakdowns of the pump, valves and electronics are covered.",
      },
      {
        question: "How long after buying my water purifier can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "desktop-computer-extended-warranty",
    title: "Desktop Computer Extended Warranty in India: Cost and Cover",
    metaDescription:
      "Extended warranty for desktop computers in India: what it covers, what it costs by purchase price, and how long after buying you can get one.",
    categoryId: "desktop",
    intro:
      "A desktop computer can fail on its motherboard, power supply, hard disk or display after the brand warranty. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair and genuine parts. The price depends on the amount on your purchase invoice.",
    faqs: [
      {
        question: "Is extended warranty worth it for a desktop computer?",
        answer:
          "For a desktop bought at Rs 30,000 or more, usually yes: a motherboard or power supply repair after the brand warranty can cost a large part of the price. A 1-year plan on a Rs 30,000 to Rs 40,000 desktop costs Rs 2,300.",
      },
      {
        question: "How much does desktop extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,150 / 1,400 / 1,900 for a device bought at Rs 15,000 to Rs 20,000; Rs 1,725 / 2,100 / 2,850 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,300 / 2,800 / 3,800 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,875 / 3,500 / 4,750 for a device bought at Rs 40,000 to Rs 50,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "What is not covered on a desktop?",
        answer:
          "Physical damage, liquid damage, theft or loss, cosmetic damage such as scratches and dents, and consumables such as cables, batteries and accessories. Covered: manufacturing defects and electrical or mechanical breakdowns, repaired cashless with genuine parts.",
      },
      {
        question: "How long after buying my desktop can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "printer-extended-warranty",
    title: "Printer and Projector Extended Warranty in India: Cost and Cover",
    metaDescription:
      "Extended warranty for printers, projectors and scanners in India: what it covers, what it costs by purchase price, and when you can buy it.",
    categoryId: "office-equipment",
    intro:
      "Printers, projectors and scanners have moving parts and electronics that fail after the 1-year brand warranty. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair. They share one price list with other office equipment, priced by the amount on your invoice.",
    faqs: [
      {
        question: "Is extended warranty worth it for a printer?",
        answer:
          "For a printer or projector bought at Rs 15,000 or more, usually yes: a mechanism, board or lamp-unit fault can cost a large part of the price. A 1-year plan on a Rs 15,000 to Rs 20,000 device costs Rs 1,600.",
      },
      {
        question: "How much does printer or projector extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,200 / 1,620 / 1,920 for a device bought up to Rs 15,000; Rs 1,600 / 2,160 / 2,560 for a device bought at Rs 15,000 to Rs 20,000; Rs 2,400 / 3,240 / 3,840 for a device bought at Rs 20,000 to Rs 30,000; Rs 3,200 / 4,320 / 5,120 for a device bought at Rs 30,000 to Rs 40,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Are ink, toner and cartridges covered?",
        answer:
          "No. Consumables such as ink, toner, cartridges and cables are not covered, nor are physical damage, liquid damage, theft or cosmetic damage. Manufacturing defects and electrical or mechanical breakdowns are covered.",
      },
      {
        question: "How long after buying my printer can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "home-theatre-speaker-extended-warranty",
    title: "Home Theatre and Speaker Extended Warranty in India",
    metaDescription:
      "Extended warranty for home theatres, speakers and soundbars in India: what it covers, what it costs by purchase price, and when you can buy it.",
    categoryId: "audio-gaming",
    intro:
      "Home theatres, soundbars and speakers can lose output or fail on amplifier boards and power supplies after the brand warranty. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair. Audio systems and gaming consoles share one price list, based on the purchase price on your invoice.",
    faqs: [
      {
        question: "Is extended warranty worth it for a home theatre?",
        answer:
          "For a home theatre or speaker system bought at Rs 15,000 or more, usually yes: amplifier and board repairs after the brand warranty can be costly. A 1-year plan on a Rs 15,000 to Rs 20,000 system costs Rs 1,100.",
      },
      {
        question: "How much does home theatre extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 825 / 1,013 / 1,328 for a device bought up to Rs 15,000; Rs 1,100 / 1,350 / 1,770 for a device bought at Rs 15,000 to Rs 20,000; Rs 1,650 / 2,025 / 2,655 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,540 for a device bought at Rs 30,000 to Rs 40,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "What is not covered on a home theatre?",
        answer:
          "Physical damage, liquid damage, theft or loss, cosmetic damage such as scratches and dents, and consumables such as remotes, batteries and cables. Covered: manufacturing defects and electrical or mechanical breakdowns, repaired cashless with genuine parts.",
      },
      {
        question: "How long after buying my home theatre can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "gaming-console-extended-warranty",
    title: "Gaming Console Extended Warranty in India: Is It Worth It?",
    metaDescription:
      "What an extended warranty covers on a gaming console in India, what it costs by purchase price, and how long after buying you can get one.",
    categoryId: "audio-gaming",
    intro:
      "A gaming console runs hot for hours, so power, cooling and board faults can appear after the brand warranty. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair. Consoles share a price list with audio systems, based on the purchase price on your invoice.",
    faqs: [
      {
        question: "Is extended warranty worth it for a gaming console?",
        answer:
          "For a console bought at Rs 30,000 or more, usually yes: a power or board fault after the brand warranty can cost a large part of the price. A 1-year plan on a Rs 30,000 to Rs 40,000 console costs Rs 2,200.",
      },
      {
        question: "How much does gaming console extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,650 / 2,025 / 2,655 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,540 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,750 / 3,375 / 4,425 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,300 / 4,050 / 5,310 for a device bought at Rs 50,000 to Rs 60,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "What is not covered on a gaming console?",
        answer:
          "Physical damage, liquid damage, theft or loss, cosmetic damage such as scratches and dents, and consumables such as batteries, cables and accessories. Covered: manufacturing defects and electrical or mechanical breakdowns, repaired cashless with genuine parts.",
      },
      {
        question: "How long after buying my console can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "ups-inverter-extended-warranty",
    title: "UPS and Inverter Extended Warranty in India: Cost and Cover",
    metaDescription:
      "Extended warranty for UPS units, inverters and generators in India: what it covers, what it costs by purchase price, and when you can buy it.",
    categoryId: "ups-inverter",
    intro:
      "A UPS or inverter works every time the power goes, so its electronics and charging circuits take heavy use. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair. The plan covers the unit without the battery, and the price depends on the amount on your invoice.",
    faqs: [
      {
        question: "Is the battery covered?",
        answer:
          "No. The plan is for UPS, inverter and generator units without the battery, and batteries are consumables that are not covered.",
      },
      {
        question: "How much does UPS or inverter extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,425 / 1,613 / 1,928 for a device bought up to Rs 15,000; Rs 1,900 / 2,150 / 2,570 for a device bought at Rs 15,000 to Rs 20,000; Rs 2,850 / 3,225 / 3,855 for a device bought at Rs 20,000 to Rs 30,000; Rs 3,800 / 4,300 / 5,140 for a device bought at Rs 30,000 to Rs 40,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is extended warranty worth it for an inverter?",
        answer:
          "For a unit bought at Rs 15,000 or more, a board or charging-circuit repair after the brand warranty can cost a large part of the price. A 1-year plan on a Rs 15,000 to Rs 20,000 unit costs Rs 1,900.",
      },
      {
        question: "How long after buying my inverter can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "digital-camera-extended-warranty",
    title: "Digital Camera Extended Warranty in India: Cost and Cover",
    metaDescription:
      "Extended warranty for digital cameras in India: what it covers, what it costs by purchase price, and how long after buying you can get one.",
    categoryId: "digital-camera",
    intro:
      "A digital camera has a shutter, sensor and electronics that can fail after the 1-year brand warranty, and repairs are expensive. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair. The price depends on the amount on your purchase invoice.",
    faqs: [
      {
        question: "Is extended warranty worth it for a digital camera?",
        answer:
          "For a camera bought at Rs 30,000 or more, usually yes: a shutter or board repair after the brand warranty can cost a large part of the price. A 1-year plan on a Rs 30,000 to Rs 40,000 camera costs Rs 2,800.",
      },
      {
        question: "How much does camera extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,050 / 1,275 / 1,500 for a device bought up to Rs 15,000; Rs 1,400 / 1,700 / 2,000 for a device bought at Rs 15,000 to Rs 20,000; Rs 2,100 / 2,550 / 3,000 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,800 / 3,400 / 4,000 for a device bought at Rs 30,000 to Rs 40,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "What is not covered on a camera?",
        answer:
          "Physical damage, liquid damage, theft or loss, cosmetic damage such as scratches and dents, and consumables such as batteries, memory cards and cables. Covered: manufacturing defects and electrical or mechanical breakdowns, repaired cashless with genuine parts.",
      },
      {
        question: "How long after buying my camera can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "small-appliance-extended-warranty",
    title: "Geyser, Air Purifier and Mixer Grinder Extended Warranty",
    metaDescription:
      "Extended warranty for geysers, air purifiers, mixer grinders and other small appliances in India: cost by purchase price and what is covered.",
    categoryId: "small-appliance",
    intro:
      "Small appliances such as geysers, air purifiers, room heaters, coolers, mixer grinders, induction cooktops and juicers share one price list. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years after the brand warranty, with cashless repair. The price depends on the amount on your invoice, and even a Rs 5,000 appliance can be covered.",
    faqs: [
      {
        question: "Is extended warranty worth it for a geyser or air purifier?",
        answer:
          "Usually yes for geysers and air purifiers bought at Rs 5,000 or more, since heating elements, motors and boards fail with use. A 1-year plan on a Rs 5,000 to Rs 10,000 appliance costs Rs 550.",
      },
      {
        question: "How much does small appliance extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 138 / 169 / 220 for a device bought up to Rs 2,500; Rs 275 / 338 / 440 for a device bought at Rs 2,500 to Rs 5,000; Rs 550 / 675 / 880 for a device bought at Rs 5,000 to Rs 10,000; Rs 1,100 / 1,350 / 1,760 for a device bought at Rs 10,000 to Rs 20,000; Rs 1,650 / 2,025 / 2,640 for a device bought at Rs 20,000 to Rs 30,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "What is not covered?",
        answer:
          "Physical damage, liquid damage outside normal use, theft or loss, cosmetic damage, and consumables such as filters, blades and jars. Covered: manufacturing defects and electrical or mechanical breakdowns.",
      },
      {
        question: "How long after buying my appliance can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "how-long-after-buying-can-you-get-extended-warranty",
    title: "How Long After Buying Can You Get an Extended Warranty?",
    metaDescription:
      "You can buy an extended warranty up to 9 months (270 days) after the purchase invoice date. Here is how the timing works in India.",
    categoryId: "tv",
    intro:
      "On Warrantys.co you can buy an extended warranty any time within 9 months (270 days) of the date on your purchase invoice, even while the brand warranty is still running. The plan then starts the day the brand warranty ends, so you do not lose any cover by buying early or a few months late.",
    faqs: [
      {
        question: "What is the last day to buy an extended warranty?",
        answer:
          "270 days (9 months) after the purchase invoice date. After that the device is no longer eligible, and the plan cannot be bought.",
      },
      {
        question: "When does the extended warranty start?",
        answer:
          "Right after the manufacturer's warranty ends. You will get an SMS or email about the start.",
      },
      {
        question: "Is it better to buy at the time of purchase?",
        answer:
          "It is the simplest time, because you have the invoice in hand. But if you missed it, the 270-day window still lets you buy later.",
      },
      {
        question: "What if I am past 9 months?",
        answer:
          "The device is not eligible for a new plan. Check the date on your invoice at warrantys.co/warranty-check before paying.",
      },
      {
        question: "Can I get a refund if I change my mind?",
        answer:
          "Yes. There is a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "extended-warranty-refund-and-cancellation",
    title: "Extended Warranty Refund: 7-Day Cancellation and No-Repair Refund",
    metaDescription:
      "How refunds work on a Warrantys.co extended warranty: the 7-day full refund window and the full refund when a device cannot be repaired.",
    categoryId: "tv",
    intro:
      "There are two refund cases on a Warrantys.co extended warranty. First, you can cancel within 7 days of buying the plan for a full refund. Second, if a covered device cannot be repaired, you get a replacement or a full refund of the purchase value with no depreciation deduction.",
    faqs: [
      {
        question: "Can I cancel my extended warranty after buying?",
        answer:
          "Yes, within 7 days of buying the plan, for a full refund.",
      },
      {
        question: "What if I bought the plan before sending my bill?",
        answer:
          "Your plan starts after we check your bill. If the device is not eligible, you get a full refund.",
      },
      {
        question: "What happens if my device cannot be repaired?",
        answer:
          "You get an equivalent replacement or a full refund of the purchase value, with no depreciation deduction.",
      },
      {
        question: "How long does a refund take?",
        answer:
          "Refunds for 7-day cancellations are processed within 5 business days of your request, and refunds for an ineligible device within 10 business days once any required documents are received. Money goes back to the original payment method.",
      },
      {
        question: "How do I ask for a refund?",
        answer:
          "Email business@warrantys.co with your order number, the product covered and the reason.",
      },
      {
        question: "Is the plan transferable to someone else?",
        answer:
          "No. The plan is non-transferable.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "1-year-vs-3-year-extended-warranty",
    title: "1-Year, 2-Year or 3-Year Extended Warranty: Which Should You Pick?",
    metaDescription:
      "How the cost per year changes across 1, 2 and 3-year extended warranty plans in India, with real price examples, and how to choose.",
    categoryId: "tv",
    intro:
      "Longer plans cost more in total but less per year. For a TV bought at Rs 30,000 to Rs 40,000, a plan costs Rs 2,260 for 1 year, Rs 2,800 for 2 years and Rs 3,700 for 3 years. That is about Rs 2,260, Rs 1,400 and Rs 1,233 per year.",
    faqs: [
      {
        question: "Which extended warranty plan is best?",
        answer:
          "If you plan to keep the device for 3 or more years, the 3-year plan has the lowest cost per year. If you may sell or replace it sooner, a 1-year plan costs less in total.",
      },
      {
        question: "How is the price decided?",
        answer:
          "By the device category and the purchase price on your invoice, from our price list. The same list is used for everyone, and you see the exact price at warrantys.co/plans before paying.",
      },
      {
        question: "Does a longer plan cover more things?",
        answer:
          "No. Cover is the same across 1, 2 and 3 years. Only the length changes.",
      },
      {
        question: "Can I switch plans after buying?",
        answer:
          "You can cancel within 7 days for a full refund and buy another plan, within 9 months (270 days) of the purchase invoice date.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "refurbished-and-second-hand-extended-warranty",
    title: "Can You Get an Extended Warranty on a Refurbished or Second-Hand Device?",
    metaDescription:
      "Extended warranty on refurbished or second-hand products in India: what is eligible, what is not, and why the plan is not transferable.",
    categoryId: "tv",
    intro:
      "Warrantys.co extended warranty does not cover refurbished products. The device must be manufactured or legally imported into India, sold through official channels with an invoice and a manufacturer's warranty, and bought within the last 9 months. The plan is also non-transferable, so it cannot be passed to a new owner.",
    faqs: [
      {
        question: "Can I buy an extended warranty for a refurbished device?",
        answer:
          "No. Refurbished products are not covered.",
      },
      {
        question: "Can I buy one for a second-hand device?",
        answer:
          "No, because the device must be bought within 270 days with an invoice and a manufacturer's warranty, and the plan is non-transferable.",
      },
      {
        question: "Can I transfer my plan if I sell the device?",
        answer:
          "No. The plan is non-transferable.",
      },
      {
        question: "What does the device need to be eligible?",
        answer:
          "Sold through official channels in India with an invoice and manufacturer's warranty, from a supported brand, in working condition at a residential address, bought within the last 9 months.",
      },
      {
        question: "Where can I check eligibility?",
        answer:
          "Upload or enter your bill at warrantys.co/warranty-check before paying. If a plan turns out not to be eligible, you get a full refund.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "documents-needed-for-extended-warranty",
    title: "What Documents Do You Need to Buy an Extended Warranty?",
    metaDescription:
      "The details and documents needed to activate a Warrantys.co extended warranty: invoice, brand, model, serial number and warranty period.",
    categoryId: "tv",
    intro:
      "To activate a Warrantys.co extended warranty you need your purchase invoice and your device details. You can also pay first and send the bill within 7 days. Your plan starts after we check your bill.",
    faqs: [
      {
        question: "What details are needed to activate the plan?",
        answer:
          "The device brand, model, serial number, manufacturer's warranty period, invoice number and date, and a copy of the purchase invoice.",
      },
      {
        question: "Why do you need my invoice?",
        answer:
          "It proves the purchase date and price, which decide eligibility and the plan price. Thermal-paper invoices fade, so a digital copy helps.",
      },
      {
        question: "Can I pay before sending my bill?",
        answer:
          "Yes. Choose pay now and send the bill within 7 days. If the device is not eligible, you get a full refund.",
      },
      {
        question: "What if I lose my invoice later?",
        answer:
          "Once your plan is activated we keep the details, so you do not need to find the paper invoice again to raise a claim.",
      },
      {
        question: "Where do I send my details?",
        answer:
          "Use the activation link we send by SMS or email, or the form at warrantys.co/warranty-check.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "panasonic-tv-extended-warranty",
    title: "Panasonic TV Extended Warranty in India: Price and Coverage",
    metaDescription:
      "Extended warranty cost and coverage for Panasonic TVs in India, with real price examples and the purchase window for buying after the brand warranty.",
    categoryId: "tv",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "Panasonic TVs usually carry a 1-year brand warranty. A Warrantys.co extended warranty starts after it and covers panel, board and other electrical or mechanical breakdowns for 1 to 3 more years with cashless repair. The price depends on the TV's purchase price, not the brand.",
    faqs: [
      {
        question: "Is extended warranty worth it for a Panasonic TV?",
        answer:
          "For a Panasonic TV bought at Rs 30,000 or more, usually yes: a panel or main-board repair after the brand warranty can cost as much as a year or more of cover. A 1-year plan on a Rs 30,000 to Rs 40,000 TV costs Rs 2,260.",
      },
      {
        question: "How much does Panasonic TV extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,695 / 2,100 / 2,775 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,260 / 2,800 / 3,700 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,825 / 3,500 / 4,625 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,390 / 4,200 / 5,550 for a device bought at Rs 50,000 to Rs 60,000; Rs 5,650 / 7,000 / 9,250 for a device bought at Rs 70,000 to Rs 100,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is Panasonic TV covered?",
        answer:
          "Warrantys.co covers 800+ brands, and the list keeps growing. Check your bill at warrantys.co/warranty-check before paying. If your brand is not listed, email business@warrantys.co and we will look at adding it.",
      },
      {
        question: "How long after buying my Panasonic TV can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "tcl-tv-extended-warranty",
    title: "TCL TV Extended Warranty in India: Price and Coverage",
    metaDescription:
      "Extended warranty cost and coverage for TCL TVs in India, with real price examples and the purchase window for buying after the brand warranty.",
    categoryId: "tv",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "TCL TVs usually carry a 1-year brand warranty. A Warrantys.co extended warranty starts after it and covers panel, board and other electrical or mechanical breakdowns for 1 to 3 more years with cashless repair. The price depends on the TV's purchase price, not the brand.",
    faqs: [
      {
        question: "Is extended warranty worth it for a TCL TV?",
        answer:
          "For a TCL TV bought at Rs 30,000 or more, usually yes: a panel or main-board repair after the brand warranty can cost as much as a year or more of cover. A 1-year plan on a Rs 30,000 to Rs 40,000 TV costs Rs 2,260.",
      },
      {
        question: "How much does TCL TV extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,695 / 2,100 / 2,775 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,260 / 2,800 / 3,700 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,825 / 3,500 / 4,625 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,390 / 4,200 / 5,550 for a device bought at Rs 50,000 to Rs 60,000; Rs 5,650 / 7,000 / 9,250 for a device bought at Rs 70,000 to Rs 100,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is TCL TV covered?",
        answer:
          "Warrantys.co covers 800+ brands, and the list keeps growing. Check your bill at warrantys.co/warranty-check before paying. If your brand is not listed, email business@warrantys.co and we will look at adding it.",
      },
      {
        question: "How long after buying my TCL TV can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "hisense-tv-extended-warranty",
    title: "Hisense TV Extended Warranty in India: Price and Coverage",
    metaDescription:
      "Extended warranty cost and coverage for Hisense TVs in India, with real price examples and the purchase window for buying after the brand warranty.",
    categoryId: "tv",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "Hisense TVs usually carry a 1-year brand warranty. A Warrantys.co extended warranty starts after it and covers panel, board and other electrical or mechanical breakdowns for 1 to 3 more years with cashless repair. The price depends on the TV's purchase price, not the brand.",
    faqs: [
      {
        question: "Is extended warranty worth it for a Hisense TV?",
        answer:
          "For a Hisense TV bought at Rs 30,000 or more, usually yes: a panel or main-board repair after the brand warranty can cost as much as a year or more of cover. A 1-year plan on a Rs 30,000 to Rs 40,000 TV costs Rs 2,260.",
      },
      {
        question: "How much does Hisense TV extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,695 / 2,100 / 2,775 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,260 / 2,800 / 3,700 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,825 / 3,500 / 4,625 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,390 / 4,200 / 5,550 for a device bought at Rs 50,000 to Rs 60,000; Rs 5,650 / 7,000 / 9,250 for a device bought at Rs 70,000 to Rs 100,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is Hisense TV covered?",
        answer:
          "Warrantys.co covers 800+ brands, and the list keeps growing. Check your bill at warrantys.co/warranty-check before paying. If your brand is not listed, email business@warrantys.co and we will look at adding it.",
      },
      {
        question: "How long after buying my Hisense TV can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "oled-4k-tv-extended-warranty",
    title: "OLED and 4K TV Extended Warranty in India: Cost for Premium TVs",
    metaDescription:
      "Extended warranty cost for premium OLED, QLED and 4K TVs in India, by purchase price from Rs 70,000 to Rs 3 lakh, and what is covered.",
    categoryId: "tv",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "Premium TVs have the costliest panels, so a repair after the 1-year brand warranty can run into tens of thousands of rupees. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair. Premium TVs use the same price list as other TVs, priced by the amount on your invoice.",
    faqs: [
      {
        question: "Is extended warranty worth it for an OLED or 4K TV?",
        answer:
          "For a TV bought at Rs 70,000 or more, usually yes, because panel and board repairs are expensive. A 1-year plan on a Rs 70,000 to Rs 100,000 TV costs Rs 5,650.",
      },
      {
        question: "How much does extended warranty cost for a premium TV?",
        answer:
          "For 1 / 2 / 3 years: Rs 5,650 / 7,000 / 9,250 for a device bought at Rs 70,000 to Rs 100,000; Rs 8,475 / 10,500 / 13,875 for a device bought at Rs 100,000 to Rs 150,000; Rs 11,300 / 14,000 / 18,500 for a device bought at Rs 150,000 to Rs 200,000; Rs 16,950 / 21,000 / 27,750 for a device bought at Rs 200,000 to Rs 300,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is a cracked screen covered?",
        answer:
          "A screen that fails on its own through a manufacturing or electrical fault is covered. A screen broken by impact is physical damage and is not covered. Liquid damage and theft are also not covered.",
      },
      {
        question: "How long after buying my TV can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "whirlpool-fridge-extended-warranty",
    title: "Whirlpool Refrigerator Extended Warranty in India: Price and Coverage",
    metaDescription:
      "Extended warranty cost and coverage for Whirlpool refrigerators in India, with real price examples by purchase price and the buying window.",
    categoryId: "refrigerator",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "Whirlpool refrigerators usually carry a 1-year brand warranty. A Warrantys.co extended warranty starts after it and covers compressor, cooling-system and electrical breakdowns for 1 to 3 more years with cashless repair. The price depends on the fridge's purchase price, not the brand.",
    faqs: [
      {
        question: "Is extended warranty worth it for a Whirlpool fridge?",
        answer:
          "For a Whirlpool fridge bought at Rs 20,000 or more, usually yes: a compressor or cooling fault after the brand warranty is one of the costlier home-appliance repairs. A 1-year plan on a Rs 20,000 to Rs 30,000 fridge costs Rs 1,650.",
      },
      {
        question: "How much does Whirlpool fridge extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,100 / 1,350 / 1,760 for a device bought at Rs 10,000 to Rs 20,000; Rs 1,650 / 2,025 / 2,640 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,520 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,750 / 3,375 / 4,400 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,300 / 4,050 / 5,280 for a device bought at Rs 50,000 to Rs 60,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is Whirlpool refrigerator covered?",
        answer:
          "Warrantys.co covers 800+ brands, and the list keeps growing. Check your bill at warrantys.co/warranty-check before paying. If your brand is not listed, email business@warrantys.co and we will look at adding it.",
      },
      {
        question: "How long after buying my fridge can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "godrej-fridge-extended-warranty",
    title: "Godrej Refrigerator Extended Warranty in India: Price and Coverage",
    metaDescription:
      "Extended warranty cost and coverage for Godrej refrigerators in India, with real price examples by purchase price and the buying window.",
    categoryId: "refrigerator",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "Godrej refrigerators usually carry a 1-year brand warranty. A Warrantys.co extended warranty starts after it and covers compressor, cooling-system and electrical breakdowns for 1 to 3 more years with cashless repair. The price depends on the fridge's purchase price, not the brand.",
    faqs: [
      {
        question: "Is extended warranty worth it for a Godrej fridge?",
        answer:
          "For a Godrej fridge bought at Rs 20,000 or more, usually yes: a compressor or cooling fault after the brand warranty is one of the costlier home-appliance repairs. A 1-year plan on a Rs 20,000 to Rs 30,000 fridge costs Rs 1,650.",
      },
      {
        question: "How much does Godrej fridge extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,100 / 1,350 / 1,760 for a device bought at Rs 10,000 to Rs 20,000; Rs 1,650 / 2,025 / 2,640 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,520 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,750 / 3,375 / 4,400 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,300 / 4,050 / 5,280 for a device bought at Rs 50,000 to Rs 60,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is Godrej refrigerator covered?",
        answer:
          "Warrantys.co covers 800+ brands, and the list keeps growing. Check your bill at warrantys.co/warranty-check before paying. If your brand is not listed, email business@warrantys.co and we will look at adding it.",
      },
      {
        question: "How long after buying my fridge can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "haier-fridge-extended-warranty",
    title: "Haier Refrigerator Extended Warranty in India: Price and Coverage",
    metaDescription:
      "Extended warranty cost and coverage for Haier refrigerators in India, with real price examples by purchase price and the buying window.",
    categoryId: "refrigerator",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "Haier refrigerators usually carry a 1-year brand warranty. A Warrantys.co extended warranty starts after it and covers compressor, cooling-system and electrical breakdowns for 1 to 3 more years with cashless repair. The price depends on the fridge's purchase price, not the brand.",
    faqs: [
      {
        question: "Is extended warranty worth it for a Haier fridge?",
        answer:
          "For a Haier fridge bought at Rs 20,000 or more, usually yes: a compressor or cooling fault after the brand warranty is one of the costlier home-appliance repairs. A 1-year plan on a Rs 20,000 to Rs 30,000 fridge costs Rs 1,650.",
      },
      {
        question: "How much does Haier fridge extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,100 / 1,350 / 1,760 for a device bought at Rs 10,000 to Rs 20,000; Rs 1,650 / 2,025 / 2,640 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,520 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,750 / 3,375 / 4,400 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,300 / 4,050 / 5,280 for a device bought at Rs 50,000 to Rs 60,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is Haier refrigerator covered?",
        answer:
          "Warrantys.co covers 800+ brands, and the list keeps growing. Check your bill at warrantys.co/warranty-check before paying. If your brand is not listed, email business@warrantys.co and we will look at adding it.",
      },
      {
        question: "How long after buying my fridge can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "side-by-side-fridge-extended-warranty",
    title: "Side-by-Side and French Door Fridge Extended Warranty in India",
    metaDescription:
      "Extended warranty cost for side-by-side and French door refrigerators in India, by purchase price from Rs 50,000 to Rs 2 lakh, and what is covered.",
    categoryId: "refrigerator",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "Large side-by-side and French door fridges have bigger compressors, more sensors and more electronics, so repairs after the brand warranty can be costly. A Warrantys.co extended warranty covers breakdowns for 1 to 3 more years with cashless repair. They use the fridge price list, priced by the amount on your invoice.",
    faqs: [
      {
        question: "Is extended warranty worth it for a side-by-side fridge?",
        answer:
          "For a fridge bought at Rs 50,000 or more, usually yes. A 1-year plan on a Rs 50,000 to Rs 60,000 fridge costs Rs 3,300.",
      },
      {
        question: "How much does extended warranty cost for a premium fridge?",
        answer:
          "For 1 / 2 / 3 years: Rs 3,300 / 4,050 / 5,280 for a device bought at Rs 50,000 to Rs 60,000; Rs 3,850 / 4,725 / 6,160 for a device bought at Rs 60,000 to Rs 70,000; Rs 5,500 / 6,750 / 8,800 for a device bought at Rs 70,000 to Rs 100,000; Rs 8,250 / 10,125 / 13,200 for a device bought at Rs 100,000 to Rs 150,000; Rs 11,000 / 13,500 / 17,600 for a device bought at Rs 150,000 to Rs 200,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "What is not covered on a refrigerator?",
        answer:
          "Physical damage, liquid damage, theft or loss, cosmetic damage such as scratches and dents, and consumables such as water filters and accessories. Covered: manufacturing defects and electrical or mechanical breakdowns, repaired cashless with genuine parts.",
      },
      {
        question: "How long after buying my fridge can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "ifb-washing-machine-extended-warranty",
    title: "IFB Washing Machine Extended Warranty in India: Price and Coverage",
    metaDescription:
      "Extended warranty cost and coverage for IFB washing machines in India, with real price examples by purchase price and the buying window.",
    categoryId: "washing-machine",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "IFB washing machines usually carry a 1-year brand warranty. A Warrantys.co extended warranty starts after it and covers motor, drum, control-board and other electrical or mechanical breakdowns for 1 to 3 more years with cashless repair. The price depends on the machine's purchase price, not the brand.",
    faqs: [
      {
        question: "Is extended warranty worth it for a IFB washing machine?",
        answer:
          "For a machine bought at Rs 20,000 or more, usually yes: a motor or board repair after the brand warranty can cost a large part of the price. A 1-year plan on a Rs 20,000 to Rs 30,000 machine costs Rs 1,650.",
      },
      {
        question: "How much does IFB washing machine extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,100 / 1,350 / 1,760 for a device bought at Rs 10,000 to Rs 20,000; Rs 1,650 / 2,025 / 2,640 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,520 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,750 / 3,375 / 4,400 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,300 / 4,050 / 5,280 for a device bought at Rs 50,000 to Rs 60,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is IFB washing machine covered?",
        answer:
          "Warrantys.co covers 800+ brands, and the list keeps growing. Check your bill at warrantys.co/warranty-check before paying. If your brand is not listed, email business@warrantys.co and we will look at adding it.",
      },
      {
        question: "How long after buying my washing machine can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "bosch-washing-machine-extended-warranty",
    title: "Bosch Washing Machine Extended Warranty in India: Price and Coverage",
    metaDescription:
      "Extended warranty cost and coverage for Bosch washing machines in India, with real price examples by purchase price and the buying window.",
    categoryId: "washing-machine",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "Bosch washing machines usually carry a 1-year brand warranty. A Warrantys.co extended warranty starts after it and covers motor, drum, control-board and other electrical or mechanical breakdowns for 1 to 3 more years with cashless repair. The price depends on the machine's purchase price, not the brand.",
    faqs: [
      {
        question: "Is extended warranty worth it for a Bosch washing machine?",
        answer:
          "For a machine bought at Rs 20,000 or more, usually yes: a motor or board repair after the brand warranty can cost a large part of the price. A 1-year plan on a Rs 20,000 to Rs 30,000 machine costs Rs 1,650.",
      },
      {
        question: "How much does Bosch washing machine extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,100 / 1,350 / 1,760 for a device bought at Rs 10,000 to Rs 20,000; Rs 1,650 / 2,025 / 2,640 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,520 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,750 / 3,375 / 4,400 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,300 / 4,050 / 5,280 for a device bought at Rs 50,000 to Rs 60,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is Bosch washing machine covered?",
        answer:
          "Warrantys.co covers 800+ brands, and the list keeps growing. Check your bill at warrantys.co/warranty-check before paying. If your brand is not listed, email business@warrantys.co and we will look at adding it.",
      },
      {
        question: "How long after buying my washing machine can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "how-much-does-dishwasher-extended-warranty-cost",
    title: "How Much Does Dishwasher Extended Warranty Cost in India?",
    metaDescription:
      "Dishwasher extended warranty prices in India by purchase price: 1, 2 and 3-year plans from Rs 1,650 to over Rs 5,000, with real examples.",
    categoryId: "washing-machine",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "Dishwashers use the same price list as washing machines. The price depends on what you paid for the dishwasher, not the brand. For a dishwasher bought at Rs 30,000 to Rs 40,000, a plan costs Rs 2,200 for 1 year, Rs 2,700 for 2 years and Rs 3,520 for 3 years.",
    faqs: [
      {
        question: "How much does dishwasher extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 1,650 / 2,025 / 2,640 for a device bought at Rs 20,000 to Rs 30,000; Rs 2,200 / 2,700 / 3,520 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,750 / 3,375 / 4,400 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,300 / 4,050 / 5,280 for a device bought at Rs 50,000 to Rs 60,000; Rs 3,850 / 4,725 / 6,160 for a device bought at Rs 60,000 to Rs 70,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Does the price depend on the dishwasher brand?",
        answer:
          "No. It depends on the purchase price on your invoice, from our price list. The same invoice price gives the same plan price.",
      },
      {
        question: "What does a dishwasher plan cover?",
        answer:
          "Manufacturing defects and electrical or mechanical breakdowns, such as the pump, motor, heating element and control board, repaired cashless with genuine parts. Physical damage, liquid damage outside normal use, theft, cosmetic damage and consumables such as filters are not covered.",
      },
      {
        question: "How long after buying my dishwasher can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
  {
    slug: "bosch-dishwasher-extended-warranty",
    title: "Bosch Dishwasher Extended Warranty in India: Price and Coverage",
    metaDescription:
      "Extended warranty cost and coverage for Bosch dishwashers in India, with real price examples by purchase price and the buying window.",
    categoryId: "washing-machine",
    priceTable: true,
    updated: "2026-12-29",
    intro:
      "Bosch dishwashers usually carry a 1-year brand warranty. A Warrantys.co extended warranty starts after it and covers pump, motor, heating and control-board breakdowns for 1 to 3 more years with cashless repair. Dishwashers use the same price list as washing machines, priced by the amount on your invoice.",
    faqs: [
      {
        question: "Is extended warranty worth it for a Bosch dishwasher?",
        answer:
          "For a dishwasher bought at Rs 30,000 or more, usually yes: a pump or board repair after the brand warranty can cost as much as a year or more of cover. A 1-year plan on a Rs 30,000 to Rs 40,000 dishwasher costs Rs 2,200.",
      },
      {
        question: "How much does Bosch dishwasher extended warranty cost?",
        answer:
          "For 1 / 2 / 3 years: Rs 2,200 / 2,700 / 3,520 for a device bought at Rs 30,000 to Rs 40,000; Rs 2,750 / 3,375 / 4,400 for a device bought at Rs 40,000 to Rs 50,000; Rs 3,300 / 4,050 / 5,280 for a device bought at Rs 50,000 to Rs 60,000; Rs 3,850 / 4,725 / 6,160 for a device bought at Rs 60,000 to Rs 70,000; Rs 5,500 / 6,750 / 8,800 for a device bought at Rs 70,000 to Rs 100,000. Your exact price is at warrantys.co/plans.",
      },
      {
        question: "Is Bosch covered?",
        answer:
          "Warrantys.co covers 800+ brands, and the list keeps growing. Check your bill at warrantys.co/warranty-check before paying. If your brand is not listed, email business@warrantys.co and we will look at adding it.",
      },
      {
        question: "How long after buying my dishwasher can I get an extended warranty?",
        answer:
          "Within 9 months (270 days) of the purchase invoice date, even while the brand warranty is still running. The plan starts when the brand warranty ends.",
      },
      {
        question: "What if it cannot be repaired?",
        answer:
          "You get a replacement or a full refund with no depreciation deduction. You also have a 7-day full refund window after buying the plan.",
      },
      {
        question: "How fast are claims handled, and where does the service work?",
        answer:
          "We contact you within 24 hours of your claim. Claims are settled within 7 days once your documents are complete. Service is available across India.",
      },
    ],
  },
];
