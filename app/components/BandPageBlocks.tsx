import { bandCovered, bandFaqs, bandNotCovered, bandSteps } from "@/app/data/bandPages";

// "What's covered", "How it works" and "Common questions": the same on every
// /extended-warranty band page, so they are written once here.
export default function BandPageBlocks() {
  return (
    <>
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-emerald-400/20 bg-emerald-50 p-6">
          <h2 className="text-xl font-bold text-emerald-700">What&apos;s covered</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-700">
            {bandCovered.map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">Not covered</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">{bandNotCovered}</p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {bandSteps.map((step, index) => (
            <li key={step} className="rounded-2xl border border-slate-200 bg-white p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue font-black text-white">
                {index + 1}
              </span>
              <p className="mt-3 text-sm leading-6 text-slate-700">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Common questions</h2>
        <div className="mt-4 space-y-3">
          {bandFaqs.map((faq, index) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-slate-200 bg-white open:bg-slate-50"
              open={index === 0}
            >
              <summary className="flex cursor-pointer list-none items-start gap-4 px-5 py-4 font-semibold">
                <span className="flex-1">{faq.question}</span>
                <span className="text-slate-500 transition group-open:rotate-90">›</span>
              </summary>
              <p className="px-5 pb-5 text-sm leading-6 text-slate-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
