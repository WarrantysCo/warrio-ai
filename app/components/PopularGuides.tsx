import Link from "next/link";

import { guides } from "@/app/data/guides";

// Plain links to the most-asked guides. Links from the home page and /plans
// are how search engines find the guides, so keep this on both pages.
const popularSlugs = [
  "extended-warranty-price-list-india",
  "tv-extended-warranty",
  "fridge-extended-warranty",
  "ac-extended-warranty",
  "laptop-extended-warranty",
  "is-extended-warranty-worth-it",
];

export default function PopularGuides() {
  const popular = popularSlugs
    .map((slug) => guides.find((guide) => guide.slug === slug))
    .filter((guide) => guide !== undefined);

  return (
    <section className="mt-10" aria-labelledby="popular-guides">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 id="popular-guides" className="text-2xl font-bold">
          Popular guides
        </h2>
        <Link href="/guides" className="text-sm font-semibold text-brand-blue hover:text-brand-blue-dark">
          See all guides
        </Link>
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {popular.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/guides/${guide.slug}`}
              className="block h-full rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-900 transition hover:border-brand-blue hover:shadow-md"
            >
              {guide.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
