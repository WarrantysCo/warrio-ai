import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import PageShell from "@/app/components/PageShell";
import { guides } from "@/app/data/guides";
import { priceCategories } from "@/app/data/priceList";

const DEFAULT_UPDATED = "2026-12-29";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const rupees = (value: number) => `Rs ${value.toLocaleString("en-IN")}`;

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.metaDescription,
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  // FAQPage structured data so search and AI crawlers can parse the
  // question/answer pairs directly, in addition to the visible <details> list.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    dateModified: guide.updated ?? DEFAULT_UPDATED,
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  // VideoObject structured data for the matching YouTube Short, so search
  // and AI crawlers can index the video alongside the page's text.
  const video = guide.video;
  const videoJsonLd = video && {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`,
    uploadDate: video.uploadDate,
    contentUrl: `https://www.youtube.com/shorts/${video.youtubeId}`,
    embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
  };

  const updated = guide.updated ?? DEFAULT_UPDATED;
  const shortAnswer = guide.faqs[0]?.answer;
  const category = guide.priceTable
    ? priceCategories.find((entry) => entry.id === guide.categoryId)
    : undefined;
  const bands = category ? category.bands.slice(0, 9) : [];

  return (
    <PageShell eyebrow="Guide" title={guide.title} intro={guide.intro}>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {videoJsonLd && (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
        />
      )}

      <div className="mb-6 rounded-2xl border border-blue-200 bg-blue-50 p-5">
        <div className="text-xs font-bold uppercase tracking-wide text-brand-blue">
          Short answer
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-800">{shortAnswer}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link
            href="/warranty-check"
            className="rounded-xl bg-brand-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-blue-dark"
          >
            Check your warranty free in 30 seconds
          </Link>
          <span className="text-xs text-slate-600">
            Last updated {formatDate(updated)}
          </span>
        </div>
      </div>

      {bands.length > 0 && (
        <div className="mb-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <caption className="px-5 pt-4 text-left font-semibold">
              {category?.name} extended warranty price by purchase price
            </caption>
            <thead className="text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Bought for</th>
                <th className="px-5 py-3">1 year</th>
                <th className="px-5 py-3">2 years</th>
                <th className="px-5 py-3">3 years</th>
              </tr>
            </thead>
            <tbody>
              {bands.map(([from, to, one, two, three]) => (
                <tr key={from} className="border-t border-slate-100">
                  <td className="px-5 py-3">
                    {from === 0 ? `Up to ${rupees(to)}` : `${rupees(from)} to ${rupees(to)}`}
                  </td>
                  <td className="px-5 py-3 font-semibold">{one === null ? "-" : rupees(one)}</td>
                  <td className="px-5 py-3 font-semibold">{two === null ? "-" : rupees(two)}</td>
                  <td className="px-5 py-3 font-semibold">{three === null ? "-" : rupees(three)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-5 pb-4 pt-2 text-xs text-slate-500">
            Prices are from our price list and depend on the purchase price on your invoice. Your exact price is shown at warrantys.co/plans.
          </p>
        </div>
      )}

      {video && (
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="aspect-[9/16] max-w-xs">
            <iframe
              src={`https://www.youtube.com/embed/${video.youtubeId}`}
              title={video.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <p className="px-5 py-4 text-sm leading-6 text-slate-700">
            {video.transcript}
          </p>
        </div>
      )}

      <div className="space-y-3">
        {guide.faqs.map((faq, index) => (
          <details
            key={faq.question}
            className="group rounded-2xl border border-slate-200 bg-white open:bg-slate-50"
            open={index === 0}
          >
            <summary className="flex cursor-pointer list-none items-start gap-4 px-5 py-4 font-semibold">
              <span className="flex-1">{faq.question}</span>
              <span className="text-slate-500 transition group-open:rotate-90">
                ›
              </span>
            </summary>
            <p className="px-5 pb-5 text-sm leading-6 text-slate-700">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/plans"
          className="rounded-xl bg-brand-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-blue-dark"
        >
          See your exact price
        </Link>
        <Link
          href="/warranty-check"
          className="rounded-xl border-2 border-brand-blue px-5 py-3 text-sm font-bold text-brand-blue transition hover:bg-blue-50"
        >
          Free warranty check
        </Link>
      </div>
    </PageShell>
  );
}
