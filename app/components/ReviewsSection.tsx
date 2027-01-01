import { testimonials } from "@/app/data/testimonials";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ReviewsSection() {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold uppercase tracking-wider text-brand-blue">
            Customer reviews
          </div>
          <h2 className="font-display mt-3 text-3xl font-bold md:text-4xl">
            What our customers say
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((review) => (
            <div key={`${review.name}-${review.device}`} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue text-sm font-bold text-white" aria-hidden>
                  {initials(review.name)}
                </span>
                <div>
                  <div className="font-bold text-slate-900">{review.name}</div>
                  <div className="text-xs text-slate-500">{review.device} warranty</div>
                </div>
              </div>
              <div className="mt-3 text-amber-500" aria-hidden>
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">&ldquo;{review.quote}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
