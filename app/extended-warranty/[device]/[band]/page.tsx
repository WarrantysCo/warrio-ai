import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import BandPageBlocks from "@/app/components/BandPageBlocks";
import PageShell from "@/app/components/PageShell";
import {
  BAND_PRICES_CHECKED_ON,
  bandDevices,
  bandFaqs,
  bandPages,
  bandPagesFor,
  bandPath,
  bandSlug,
  findBandPage,
  isBandDevice,
  type BandPage,
} from "@/app/data/bandPages";
import { bandRange, bandUrl, buyHref, ourBandPrices, rupees } from "@/app/lib/bandPricing";

export const dynamicParams = false;

export function generateStaticParams() {
  return bandPages.map((page) => ({ device: page.device, band: bandSlug(page) }));
}

type Params = Promise<{ device: string; band: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { device, band } = await params;
  const page = findBandPage(device, band);
  if (!page) return {};
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: bandPath(page) },
  };
}

const TENURES = [1, 2, 3] as const;

// "The 3-year plan saves you ₹X compared with Vijay Sales." Uses the longest
// plan both we and the shop sell, and says nothing if we are not cheaper.
function savingLine(page: BandPage, ours: Record<1 | 2 | 3, number | null>) {
  if (page.savingText) return page.savingText;
  const rival = page.rivals.find((entry) => entry.shop === "Vijay Sales") ?? page.rivals[0];
  if (!rival) return null;
  for (const years of [3, 2, 1] as const) {
    const theirs = rival.prices[years];
    const our = ours[years];
    if (theirs && our && theirs > our) {
      return `The ${years}-year plan saves you ${rupees(theirs - our)} compared with ${rival.shop}.`;
    }
  }
  return null;
}

export default async function BandPageView({ params }: { params: Params }) {
  const { device, band } = await params;
  const page = findBandPage(device, band);
  if (!page || !isBandDevice(device)) notFound();

  const deviceInfo = bandDevices[page.device];
  const ours = ourBandPrices(page);
  const threeYear = ours[3];
  const saving = savingLine(page, ours);
  const sameDevice = bandPagesFor(page.device);
  const index = sameDevice.indexOf(page);
  const lower = sameDevice[index - 1];
  const higher = sameDevice[index + 1];
  const range = bandRange(page.minInr, page.maxInr);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `Extended warranty for ${deviceInfo.plural} priced ${range}`,
    description: page.description,
    url: bandUrl(page),
    brand: { "@type": "Brand", name: "Warrantys.co" },
    category: "Extended warranty",
    offers: TENURES.flatMap((years) => {
      const price = ours[years];
      if (price === null) return [];
      return [
        {
          "@type": "Offer",
          name: `${years}-year plan`,
          price,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: bandUrl(page),
          areaServed: "IN",
        },
      ];
    }),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: bandFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const shopWord = page.rivals.length > 1 ? "their websites" : "their website";

  return (
    <PageShell eyebrow={`${deviceInfo.name} extended warranty`} title={page.h1} intro={page.intro}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <nav className="mb-6 text-sm text-slate-600" aria-label="Breadcrumb">
        <Link href={`/extended-warranty/${page.device}`} className="font-semibold text-brand-blue hover:text-brand-blue-dark">
          All {deviceInfo.name} price bands
        </Link>
        <span className="mx-2">›</span>
        <span>{range}</span>
      </nav>

      <section className="overflow-x-auto rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="text-slate-600">
            <tr className="border-b border-slate-200">
              <th className="py-3 pr-4 font-medium">Plan</th>
              <th className="rounded-t-xl bg-emerald-50 px-3 py-3 font-bold text-emerald-800">Warrantys.co</th>
              {page.rivals.map((rival) => (
                <th key={rival.shop} className="px-3 py-3 font-medium">
                  {rival.heading ?? rival.shop}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TENURES.map((years) => (
              <tr key={years} className="border-b border-slate-100 last:border-0">
                <td className="py-3 pr-4 font-semibold text-slate-700">
                  {years} {years === 1 ? "year" : "years"}
                </td>
                <td className="bg-emerald-50 px-3 py-3 text-lg font-black text-emerald-700">
                  {ours[years] === null ? "—" : rupees(ours[years])}
                </td>
                {page.rivals.map((rival) => {
                  const price = rival.prices[years];
                  return (
                    <td key={rival.shop} className="px-3 py-3 text-slate-600">
                      {price ? (
                        <>
                          <span className="font-semibold">{rupees(price)}</span>
                          {rival.note && (
                            <span className="block text-xs text-slate-500">({rival.note})</span>
                          )}
                        </>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm leading-6 text-slate-700">
          {saving && <span className="font-semibold text-emerald-800">{saving} </span>}
          Prices checked on {shopWord} on {BAND_PRICES_CHECKED_ON}.
        </p>
      </section>

      {threeYear !== null && (
        <div className="mt-6">
          <Link
            href={buyHref(page)}
            className="inline-block rounded-2xl bg-brand-blue px-7 py-4 font-bold text-white shadow-xl shadow-brand-blue/20 transition hover:-translate-y-0.5 hover:bg-brand-blue-dark"
          >
            Get my 3-year plan for {rupees(threeYear)}
          </Link>
          <p className="mt-2 text-sm text-slate-600">
            Covers {deviceInfo.plural} bought at any shop or website in India, up to 9 months ago.
          </p>
        </div>
      )}

      <BandPageBlocks />

      <nav className="mt-12 grid gap-3 sm:grid-cols-3" aria-label="Other price bands">
        {lower ? (
          <Link href={bandPath(lower)} className="rounded-2xl border border-slate-200 bg-white p-4 text-sm hover:border-brand-blue">
            <span className="block text-slate-500">‹ Lower price</span>
            <span className="font-semibold">{deviceInfo.plural} {bandRange(lower.minInr, lower.maxInr)}</span>
          </Link>
        ) : (
          <span />
        )}
        <Link
          href={`/extended-warranty/${page.device}`}
          className="rounded-2xl border border-slate-200 bg-white p-4 text-center text-sm font-semibold text-brand-blue hover:border-brand-blue"
        >
          All {deviceInfo.name} price bands
        </Link>
        {higher ? (
          <Link href={bandPath(higher)} className="rounded-2xl border border-slate-200 bg-white p-4 text-right text-sm hover:border-brand-blue">
            <span className="block text-slate-500">Higher price ›</span>
            <span className="font-semibold">{deviceInfo.plural} {bandRange(higher.minInr, higher.maxInr)}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </PageShell>
  );
}
