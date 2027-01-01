"use client";

import { useEffect, useRef, useState } from "react";

import PriceCompare from "@/app/components/PriceCompare";
import { CONTACT_CONSENT_TEXT } from "@/app/data/consent";
import { comparisonFor } from "@/app/data/priceComparison";
import { priceCategories } from "@/app/data/priceList";
import { trackEvent } from "@/app/lib/analytics";
import { salesRules } from "@/app/data/salesRules";
import { quotePlans } from "@/app/lib/agents/sales/pricing";
import type { PlanQuote } from "@/app/lib/agents/sales/types";

type Tab = "upload" | "price";

export const FIND_PRICE_EVENT = "warrio:find-price";

// The home page's two quick ways in: upload a bill for Warrio to read, or
// look up the price yourself. After picking a plan the customer can upload
// the bill now, or pay now and send the bill later so no sale is lost.
export default function GetPlanBox({
  onInvoice,
  onSelectProduct,
  onPayLater,
}: {
  onInvoice: (file: File | null) => void;
  onSelectProduct: (productName: string, tenureYears: number) => void;
  onPayLater: (quote: PlanQuote, priceInr: number) => void;
}) {
  const [tab, setTab] = useState<Tab>("upload");
  const [categoryId, setCategoryId] = useState("");
  const [priceText, setPriceText] = useState("");
  const [chosenQuoteId, setChosenQuoteId] = useState("");
  // True while the price came from a band page link, not from the customer.
  const [pricePreset, setPricePreset] = useState(false);
  const [waMobile, setWaMobile] = useState("");
  const [waConsent, setWaConsent] = useState(false);
  const [waStatus, setWaStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [waError, setWaError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // Warrio's chat sends customers here when it cannot read their bill, so
  // they can still pick their plan by price (see FIND_PRICE_EVENT).
  useEffect(() => {
    const openPriceTab = () => {
      setTab("price");
      boxRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener(FIND_PRICE_EVENT, openPriceTab);
    return () => window.removeEventListener(FIND_PRICE_EVENT, openPriceTab);
  }, []);

  // The /extended-warranty price-band pages link here as
  // /?device=tv&price=30000&years=3: open "Find my price" with the device,
  // the band and that plan already chosen.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const presetDevice = params.get("device") ?? "";
    const presetPrice = Number(params.get("price"));
    const presetYears = Number(params.get("years")) || 3;
    if (!priceCategories.some((entry) => entry.id === presetDevice) || !(presetPrice > 0)) return;
    const presetQuote = quotePlans(presetDevice, presetPrice).find(
      (quote) => quote.tenure_years === presetYears
    );
    // Reading the address bar only works after the page has loaded in the
    // browser, so these one-off presets are set here rather than in useState.
    /* eslint-disable react-hooks/set-state-in-effect */
    setTab("price");
    setCategoryId(presetDevice);
    setPriceText(String(presetPrice));
    setPricePreset(true);
    if (presetQuote) setChosenQuoteId(presetQuote.id);
    /* eslint-enable react-hooks/set-state-in-effect */
    window.setTimeout(
      () => boxRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      100
    );
  }, []);

  const priceInr = Number(priceText.replace(/[^\d]/g, ""));
  const category = priceCategories.find((entry) => entry.id === categoryId);
  const quotes = category && priceInr > 0 ? quotePlans(category.id, priceInr) : [];
  const chosenQuote = quotes.find((quote) => quote.id === chosenQuoteId);

  // Show the shop comparison only when the customer's device is in the same
  // price band as the example we checked rival prices for.
  const comparison = category ? comparisonFor(category.id) : undefined;
  const sameBandAsComparison =
    comparison !== undefined &&
    quotes[0]?.id ===
      quotePlans(comparison.categoryId, comparison.examplePriceInr)[0]?.id;

  async function sendPriceOnWhatsApp() {
    if (!category || waStatus === "sending") return;
    const digits = waMobile.replace(/\D/g, "").replace(/^(91|0)(?=[6-9]\d{9}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setWaError("Please enter your 10-digit mobile number.");
      return;
    }
    setWaStatus("sending");
    setWaError("");
    try {
      const response = await fetch("/api/warrio/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mobile: digits,
          categoryId: category.id,
          devicePrice: String(priceInr),
          contactConsent: waConsent,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) {
        setWaStatus("idle");
        setWaError(result.message || "Sorry, that did not go through. Please try once more.");
        return;
      }
      trackEvent("generate_lead", { method: "price_on_whatsapp", category: category.id });
      setWaStatus("sent");
    } catch {
      setWaStatus("idle");
      setWaError("Sorry, that did not go through. Please check your internet and try again.");
    }
  }

  const tabClass = (active: boolean) =>
    `flex-1 rounded-xl px-4 py-3 text-sm font-bold transition ${
      active ? "bg-white text-brand-blue shadow" : "text-slate-600 hover:text-slate-900"
    }`;

  return (
    <div ref={boxRef} className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200">
      <div className="text-lg font-black">Get your plan in 1 minute</div>

      <div className="mt-4 flex gap-1 rounded-2xl bg-slate-100 p-1">
        <button type="button" onClick={() => setTab("upload")} className={tabClass(tab === "upload")}>
          📎 Upload your bill
        </button>
        <button type="button" onClick={() => setTab("price")} className={tabClass(tab === "price")}>
          🔍 Find my price
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={(event) => {
          onInvoice(event.target.files?.[0] || null);
          event.target.value = "";
        }}
      />

      {tab === "upload" ? (
        <div className="mt-5">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-brand-blue/40 bg-blue-50 px-6 py-8 text-center transition hover:border-brand-blue hover:bg-blue-100"
          >
            <span className="text-4xl">🧾</span>
            <span className="text-lg font-bold text-brand-blue">
              Upload a photo or PDF of your bill
            </span>
            <span className="text-sm text-slate-600">
              Warrio reads it and shows your plan and price in seconds
            </span>
          </button>
          <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
            <li>✅ No typing: Warrio fills in your details</li>
            <li>✅ Exact price for your device</li>
            <li>✅ Pay securely and you&apos;re covered</li>
          </ul>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          <label className="block text-sm font-semibold text-slate-700">
            Your device
            <select
              value={categoryId}
              onChange={(event) => {
                setCategoryId(event.target.value);
                setWaStatus("idle");
              }}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base font-normal outline-none focus:border-brand-blue"
            >
              <option value="">Choose your device</option>
              {priceCategories.map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {entry.icon} {entry.name}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Price you paid (₹)
            <input
              inputMode="numeric"
              placeholder="e.g. 45000"
              value={priceText}
              onChange={(event) => {
                setPriceText(event.target.value);
                setPricePreset(false);
                setWaStatus("idle");
              }}
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-base font-normal outline-none placeholder:text-slate-400 focus:border-brand-blue"
            />
            {pricePreset && (
              <span className="mt-1 block text-xs font-normal text-slate-600">
                Please change this to the exact price on your bill.
              </span>
            )}
          </label>

          {category && priceInr > 0 && (
            <div className="rounded-2xl bg-slate-50 p-4">
              {quotes.length > 0 ? (
                <>
                  <div className="text-sm font-semibold text-slate-700">
                    Choose your plan
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {quotes.map((quote) => {
                      const chosen = quote.id === chosenQuote?.id;
                      return (
                        <button
                          type="button"
                          key={quote.id}
                          aria-pressed={chosen}
                          onClick={() => setChosenQuoteId(quote.id)}
                          className={`rounded-xl border-2 p-3 text-center transition ${
                            chosen
                              ? "border-brand-green-dark bg-brand-green/15"
                              : "border-slate-200 bg-white hover:border-brand-blue"
                          }`}
                        >
                          <div className="text-xs text-slate-600">
                            {chosen ? "✓ " : ""}
                            {quote.label}
                          </div>
                          <div className="mt-1 text-lg font-black text-brand-blue">
                            ₹{quote.price_inr.toLocaleString("en-IN")}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {sameBandAsComparison && comparison && (
                    <div className="mt-3">
                      <PriceCompare categoryId={comparison.categoryId} compact />
                    </div>
                  )}
                  {chosenQuote ? (
                    <>
                      <div className="mt-3 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-2">
                        <div>
                          <div className="text-xs font-bold text-emerald-700">
                            What&apos;s covered
                          </div>
                          <ul className="mt-1 space-y-0.5 text-xs text-slate-700">
                            {salesRules.coverage.map((item) => (
                              <li key={item}>✓ {item}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-700">
                            Not covered
                          </div>
                          <ul className="mt-1 space-y-0.5 text-xs text-slate-600">
                            {salesRules.exclusions.map((item) => (
                              <li key={item}>✕ {item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProduct(category.name, chosenQuote.tenure_years);
                          fileInputRef.current?.click();
                        }}
                        className="mt-3 w-full rounded-xl bg-brand-blue py-3 font-bold text-white transition hover:bg-brand-blue-dark"
                      >
                        📎 Upload bill now
                      </button>
                      <button
                        type="button"
                        onClick={() => onPayLater(chosenQuote, priceInr)}
                        className="mt-2 w-full rounded-xl border-2 border-brand-blue bg-white py-3 font-bold text-brand-blue transition hover:bg-blue-50"
                      >
                        💳 Pay now, send bill later
                      </button>
                    </>
                  ) : (
                    <p className="mt-3 text-center text-sm text-slate-600">
                      Tap a plan to continue.
                    </p>
                  )}
                  <div className="mt-3 rounded-xl border border-[#25D366]/40 bg-[#25D366]/10 p-3">
                    {waStatus === "sent" ? (
                      <p className="text-sm font-semibold text-emerald-800">
                        ✅ Done! We&apos;ll WhatsApp these prices to {waMobile.replace(/\D/g, "").slice(-10)} shortly.
                      </p>
                    ) : (
                      <>
                        <div className="text-sm font-bold text-slate-800">
                          Not ready yet? Get these prices on WhatsApp
                        </div>
                        <div className="mt-2 flex gap-2">
                          <input
                            value={waMobile}
                            onChange={(event) => setWaMobile(event.target.value)}
                            placeholder="10-digit mobile number"
                            inputMode="tel"
                            autoComplete="tel"
                            aria-label="Your WhatsApp mobile number"
                            className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base outline-none focus:border-[#25D366]"
                          />
                          <button
                            type="button"
                            onClick={() => void sendPriceOnWhatsApp()}
                            disabled={waStatus === "sending"}
                            className="shrink-0 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1EBE5A] disabled:opacity-60"
                          >
                            {waStatus === "sending" ? "Sending..." : "Send"}
                          </button>
                        </div>
                        <label className="mt-2 flex items-start gap-2 text-xs leading-5 text-slate-600">
                          <input
                            type="checkbox"
                            checked={waConsent}
                            onChange={(event) => setWaConsent(event.target.checked)}
                            className="mt-1"
                          />
                          <span>{CONTACT_CONSENT_TEXT} (optional)</span>
                        </label>
                        {waError && <p className="mt-1 text-sm text-red-700">{waError}</p>}
                      </>
                    )}
                  </div>
                </>
              ) : (
                <p className="text-sm text-slate-700">
                  We don&apos;t have a ready price for this amount. Upload your
                  bill and Warrio will check it for you.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
