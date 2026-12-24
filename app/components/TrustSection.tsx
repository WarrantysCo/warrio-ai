import Link from "next/link";

import { contact } from "@/app/data/contact";
import { trust } from "@/app/data/trust";

type Card = { icon: string; color: string; title: string; text: string; href?: string; linkText?: string };

function cards(): Card[] {
  const list: Card[] = [
    {
      icon: "🏢",
      color: "bg-blue-600",
      title: "Registered Indian company",
      text: `${contact.company}. GSTIN ${contact.gstin}. GST invoice on request.`,
    },
  ];

  const { ordersSold, rating, storefrontUrl } = trust.amazon;
  if (ordersSold || rating) {
    const parts = [
      ordersSold ? `${ordersSold.toLocaleString("en-IN")}+ plans sold on Amazon.in` : "",
      rating ? `rated ${rating}/5 by Amazon buyers` : "",
    ].filter(Boolean);
    list.push({
      icon: "⭐",
      color: "bg-orange-500",
      title: "Trusted on Amazon",
      text: `${parts.join(", ")}.`.replace(/^./, (c) => c.toUpperCase()),
      href: storefrontUrl ?? undefined,
      linkText: "See us on Amazon",
    });
  }

  if (trust.insurerName) {
    list.push({
      icon: "🛡️",
      color: "bg-emerald-600",
      title: "Insurance-backed repairs",
      text: `Repair costs under our plans are insured with ${trust.insurerName}.`,
    });
  }

  list.push(
    {
      icon: "↩️",
      color: "bg-violet-600",
      title: "7-day full refund",
      text: "Change your mind within 7 days of buying and get all your money back. No reason needed.",
      href: "/refund-policy",
      linkText: "Refund policy",
    },
    {
      icon: "🔒",
      color: "bg-sky-600",
      title: "Safe payment by Razorpay",
      text: "Pay by UPI, card or net banking on Razorpay's secure page. We never see your card details.",
    },
    {
      icon: "🛠️",
      color: "bg-amber-500",
      title: "Cashless repairs",
      text: "Authorised technicians and genuine parts. If it can't be fixed, we replace it or refund it.",
      href: "/claims",
      linkText: "How claims work",
    }
  );
  return list;
}

export default function TrustSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold uppercase tracking-wider text-brand-blue">
            Why trust us
          </div>
          <h2 className="font-display mt-3 text-3xl font-bold md:text-4xl">
            A real company you can check
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards().map((card) => (
            <div key={card.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-3">
                <span className={`flex h-10 w-10 items-center justify-center rounded-full text-lg ${card.color}`} aria-hidden>
                  {card.icon}
                </span>
                <span className="font-bold text-slate-900">{card.title}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{card.text}</p>
              {card.href && card.linkText && (
                <Link href={card.href} className="mt-2 inline-block text-sm font-semibold text-brand-blue hover:text-brand-blue-dark">
                  {card.linkText} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
