import Link from "next/link";
import type { ReactElement, SVGProps } from "react";

import { contact } from "@/app/data/contact";

import { BrandLogo } from "./SiteHeader";

// Simple brand glyphs so the footer shows recognizable social icons instead
// of plain text names (Amit, 2026-11-29: wanted it to look like other big
// companies' sites, not just a row of labels).
const socialIcons: Record<string, (props: SVGProps<SVGSVGElement>) => ReactElement> = {
  Facebook: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94z" />
    </svg>
  ),
  Instagram: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.5.5.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43-.26.66-.6 1.21-1.15 1.76a4.9 4.9 0 0 1-1.76 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.76-1.15 4.9 4.9 0 0 1-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76A4.9 4.9 0 0 1 5.44.54C6.08.29 6.81.12 7.87.07 8.94.02 9.28 0 12 0zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.25a3.25 3.25 0 1 1 0-6.5 3.25 3.25 0 0 1 0 6.5zm5.2-8.44a1.17 1.17 0 1 0 0-2.34 1.17 1.17 0 0 0 0 2.34z" transform="translate(0 2)" />
    </svg>
  ),
  YouTube: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.5 7.2a3.02 3.02 0 0 0-2.12-2.14C19.5 4.6 12 4.6 12 4.6s-7.5 0-9.38.46A3.02 3.02 0 0 0 .5 7.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 4.8 3.02 3.02 0 0 0 2.12 2.14C4.5 19.4 12 19.4 12 19.4s7.5 0 9.38-.46a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-4.8zM9.6 15.4V8.6l6.2 3.4-6.2 3.4z" />
    </svg>
  ),
  Quora: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.18 0 2.3-.2 3.35-.58l1.6 1.97 2.1-1.67-1.58-1.95A9.96 9.96 0 0 0 22 12c0-5.52-4.48-10-10-10zm0 17.3c-.52 0-1.02-.05-1.5-.14l-1.83-2.26-2.1 1.67.98 1.2A7.3 7.3 0 0 1 4.7 12a7.3 7.3 0 1 1 14.6 0 7.27 7.27 0 0 1-2.14 5.17l-2.5-3.08-2.1 1.67 2.52 3.1a7.2 7.2 0 0 1-3.08.44z" />
    </svg>
  ),
  Reddit: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12.3c0-1.08-.88-1.96-1.96-1.96-.5 0-.96.19-1.3.5-1.3-.88-3.06-1.44-5.02-1.5l.86-2.7 2.37.56a1.43 1.43 0 1 0 .14-.63l-2.68-.63a.32.32 0 0 0-.38.22l-.97 3.05c-1.95.07-3.7.63-5 1.5a1.84 1.84 0 0 0-1.3-.5A1.96 1.96 0 0 0 5.78 14a1.9 1.9 0 0 0 .3 1.03 3.3 3.3 0 0 0-.04.5c0 2.52 2.94 4.57 6.56 4.57s6.56-2.05 6.56-4.57c0-.17-.01-.33-.04-.5.19-.3.3-.66.3-1.04.02-.12.02-.12.02-.12zM8.5 14.1a1.1 1.1 0 1 1 2.2 0 1.1 1.1 0 0 1-2.2 0zm6.9 2.9c-.73.73-2.12.79-2.9.79-.78 0-2.17-.06-2.9-.79a.33.33 0 0 1 .47-.47c.46.46 1.48.63 2.43.63.95 0 1.98-.17 2.43-.63a.33.33 0 1 1 .47.47zm-.4-1.8a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" />
    </svg>
  ),
  Trustpilot: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 1.6l2.98 6.77 7.37.65-5.58 4.9 1.67 7.22L12 17.3l-6.44 3.84 1.67-7.22-5.58-4.9 7.37-.65L12 1.6z" />
    </svg>
  ),
};

// Each platform's own brand color, so the footer icons look like the real
// logos rather than a generic grey set (Amit, 2026-11-29: wanted them
// colorful like other big companies' sites).
const socialBackgrounds: Record<string, string> = {
  Facebook: "#1877F2",
  Instagram: "linear-gradient(45deg, #F58529, #DD2A7B, #8134AF)",
  YouTube: "#FF0000",
  Quora: "#B92B27",
  Reddit: "#FF4500",
  Trustpilot: "#00B67A",
};

// Standing rule (Amit, 2026-11-29): every icon/badge on the site uses real
// brand colors, never plain grey/outline text. Keep this in sync with
// [[site-visual-rules]] in project memory when adding new badges.
const paymentBadges = [
  // UPI's own mark is two-tone orange + green (NPCI brand colors).
  { label: "UPI", background: "linear-gradient(90deg, #F37021 50%, #097939 50%)" },
  { label: "RuPay", background: "#F37021" },
  { label: "Visa", background: "#1A1F71" },
  { label: "Mastercard", background: "linear-gradient(90deg, #EB001B, #F79E1B)" },
];

// Razorpay's own navy + blue, used for the "Secured by Razorpay" badge.
const razorpayBackground = "linear-gradient(90deg, #072654, #3395FF)";

const columns = [
  {
    title: "Warranty",
    links: [
      { href: "/plans", label: "Plans & Prices" },
      { href: "/#how", label: "How It Works" },
      { href: "/claims", label: "Raise a Claim" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/guides", label: "Guides" },
      { href: "/faq", label: "FAQ" },
      { href: "/contact", label: "Contact Us" },
      { href: "/partners", label: "Become a Partner" },
    ],
  },
  {
    title: "Policies",
    links: [
      { href: "/terms", label: "Terms & Conditions" },
      { href: "/refund-policy", label: "Refund & Cancellation" },
      { href: "/shipping-policy", label: "Delivery Policy" },
      { href: "/privacy-policy", label: "Privacy Policy" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t-4 border-t-brand-blue bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-4">
        <div>
          <BrandLogo />
          <p className="mt-4 text-sm leading-6 text-slate-600">
            Extended warranty plans for your phones, TVs, laptops and home
            appliances. 100% cashless repairs.
          </p>
          <address className="mt-4 text-xs not-italic leading-5 text-slate-500">
            {contact.footerAddress}
          </address>
          <div className="mt-4 space-y-1 text-sm text-slate-700">
            <a href={`mailto:${contact.email}`} className="block hover:text-brand-blue">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="block hover:text-brand-blue">
              Call / WhatsApp: {contact.phone}
            </a>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5" aria-label="Follow Warrantys.co">
            {contact.socials.filter((s) => !("hideInFooter" in s && s.hideInFooter)).map((s) => {
              const Icon = socialIcons[s.label];
              const background = socialBackgrounds[s.label];
              return (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  style={background ? { background } : undefined}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  {Icon ? <Icon className="h-4 w-4" /> : <span className="text-xs">{s.label}</span>}
                </a>
              );
            })}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <div className="text-sm font-semibold text-slate-900">{column.title}</div>
            <ul className="mt-4 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-slate-600 hover:text-brand-blue">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-200 py-6">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-white">
            <span className="mr-1 font-medium text-slate-500">We accept:</span>
            {paymentBadges.map((method) => (
              <span
                key={method.label}
                style={{ background: method.background }}
                className="rounded px-2 py-1"
              >
                {method.label}
              </span>
            ))}
            <span className="rounded px-2 py-1" style={{ background: razorpayBackground }}>
              Secured by Razorpay
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-2 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
            <div>
              © {new Date().getFullYear()} {contact.brand} · {contact.company}
              {contact.gstin ? ` · GSTIN: ${contact.gstin}` : ""}
            </div>
            <div>Powered by Warrio AI</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
