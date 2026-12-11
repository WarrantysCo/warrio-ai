import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import BandPageBlocks from "@/app/components/BandPageBlocks";
import PageShell from "@/app/components/PageShell";
import {
  BAND_PRICES_CHECKED_ON,
  bandDevices,
  bandPagesFor,
  bandPath,
  isBandDevice,
} from "@/app/data/bandPages";
import { bandRange, ourBandPrices, rupees } from "@/app/lib/bandPricing";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(bandDevices).map((device) => ({ device }));
}

type Params = Promise<{ device: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { device } = await params;
  if (!isBandDevice(device)) return {};
  const info = bandDevices[device];
  return {
    title: { absolute: info.hubTitle },
    description: info.hubDescription,
    alternates: { canonical: `/extended-warranty/${device}` },
  };
}

// Hub page: every price band for one device, each linking to its own page.
export default async function BandHubPage({ params }: { params: Params }) {
  const { device } = await params;
  if (!isBandDevice(device)) notFound();
  const info = bandDevices[device];
  const pages = bandPagesFor(device);

  return (
    <PageShell
      eyebrow={`${info.name} extended warranty`}
      title={`${info.name} extended warranty prices`}
      intro={info.hubIntro}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {pages.map((page) => {
          const ours = ourBandPrices(page);
          const vijay = page.rivals.find((rival) => rival.shop === "Vijay Sales");
          return (
            <Link
              key={bandPath(page)}
              href={bandPath(page)}
              className="group rounded-3xl border border-slate-200 bg-white p-5 transition hover:border-brand-blue hover:shadow-lg"
            >
              <div className="text-sm text-slate-500">{info.name} price you paid</div>
              <div className="mt-1 text-xl font-black">{bandRange(page.minInr, page.maxInr)}</div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                {ours[1] !== null && (
                  <span>
                    1 year <span className="font-bold text-emerald-700">{rupees(ours[1])}</span>
                  </span>
                )}
                {ours[3] !== null && (
                  <span>
                    3 years <span className="font-bold text-emerald-700">{rupees(ours[3])}</span>
                    {vijay?.prices[3] && (
                      <span className="text-slate-500"> (Vijay Sales {rupees(vijay.prices[3])})</span>
                    )}
                  </span>
                )}
              </div>
              <div className="mt-3 text-sm font-semibold text-brand-blue group-hover:text-brand-blue-dark">
                See plans and compare →
              </div>
            </Link>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-slate-600">
        Shop prices checked on their websites on {BAND_PRICES_CHECKED_ON}. Paid a different amount?{" "}
        <Link href="/plans" className="font-semibold text-brand-blue hover:text-brand-blue-dark">
          See every price band
        </Link>
        .
      </p>

      <BandPageBlocks />
    </PageShell>
  );
}
