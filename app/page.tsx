"use client";

import { attributionPayload } from "@/app/lib/attributionClient";
import { CONTACT_CONSENT_TEXT } from "@/app/data/consent";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { trackEvent } from "@/app/lib/analytics";

import GetPlanBox, { FIND_PRICE_EVENT } from "./components/GetPlanBox";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import PriceCompare from "./components/PriceCompare";
import ReviewsSection from "./components/ReviewsSection";
import TrustSection from "./components/TrustSection";

import { contact } from "./data/contact";
import { priceCategories } from "./data/priceList";
import { getCategory, lowestPrice } from "./lib/agents/sales/pricing";
import { reportFromBrowser } from "./lib/monitoring/reportFromBrowser";
import { shrinkImage } from "./lib/shrinkImage";
import type { PlanQuote, SalesAnalysis } from "./lib/agents/sales/types";

type JourneyStep =
  | "chat"
  | "recommendation"
  | "options"
  | "eligibility"
  | "payLater"
  | "details"
  | "summary"
  | "success";

type CustomerDetails = {
  fullName: string;
  mobile: string;
  email: string;
  brand: string;
  model: string;
  serialNumber: string;
  purchaseDate: string;
  consent: boolean;
  contactConsent: boolean;
  heardFrom: string;
};

const emptyCustomerDetails: CustomerDetails = {
  fullName: "",
  mobile: "",
  email: "",
  brand: "",
  model: "",
  serialNumber: "",
  purchaseDate: "",
  consent: false,
  contactConsent: false,
  heardFrom: "",
};

// Product cards shown on the home page; every other category in the price
// list is still sold through "Other Product".
const featuredProducts: { id: string; label: string }[] = [
  { id: "mobile", label: "Mobile Phone" },
  { id: "tv", label: "TV" },
  { id: "laptop", label: "Laptop" },
  { id: "ac", label: "Air Conditioner" },
  { id: "refrigerator", label: "Refrigerator" },
  { id: "washing-machine", label: "Washing Machine" },
  { id: "water-purifier", label: "Water Purifier" },
  { id: "small-appliance", label: "Small Appliances" },
];

const products = [
  ...featuredProducts.flatMap(({ id, label }) => {
    const category = priceCategories.find((entry) => entry.id === id);
    return category
      ? [
          {
            name: label,
            icon: category.icon,
            price: `From ₹${lowestPrice(category).toLocaleString("en-IN")}`,
          },
        ]
      : [];
  }),
  {
    name: "Other Product",
    icon: "🛡️",
    price: "Ask Warrio",
  },
];

// Other pages link to /#ask to open the chat straight away.
const subscribeToHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const isAskHash = () => window.location.hash === "#ask";

// The browser stops waiting after this, so a customer is never left on
// "reviewing..." forever. The server answers within about 40 seconds.
const BILL_REQUEST_TIMEOUT_MS = 60_000;

// The answer never arrived: the connection dropped ("Load failed" on iPhone,
// "Failed to fetch" on Android), the wait ran out, or the hosting server sent
// back an error page instead of Warrio's answer. Worth one automatic retry.
class NoAnswerError extends Error {}

// Plain text questions answer much faster than a bill upload, but the same
// dropped-connection retry applies.
const CHAT_REQUEST_TIMEOUT_MS = 30_000;

async function postChatText(payload: Record<string, unknown>) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CHAT_REQUEST_TIMEOUT_MS);
  try {
    let response: Response;
    try {
      response = await fetch("/api/warrio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
    } catch (error) {
      throw new NoAnswerError(
        controller.signal.aborted
          ? `no answer within ${CHAT_REQUEST_TIMEOUT_MS / 1000}s`
          : error instanceof Error ? error.message : String(error)
      );
    }
    const result = await response.json().catch(() => {
      throw new NoAnswerError(`server sent an error page (status ${response.status})`);
    });
    return { response, result };
  } finally {
    clearTimeout(timer);
  }
}

async function postBill(formData: FormData) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), BILL_REQUEST_TIMEOUT_MS);
  try {
    let response: Response;
    try {
      response = await fetch("/api/warrio", {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });
    } catch (error) {
      throw new NoAnswerError(
        controller.signal.aborted
          ? `no answer within ${BILL_REQUEST_TIMEOUT_MS / 1000}s`
          : error instanceof Error ? error.message : String(error)
      );
    }
    const result = await response.json().catch(() => {
      throw new NoAnswerError(`server sent an error page (status ${response.status})`);
    });
    return { response, result };
  } finally {
    clearTimeout(timer);
  }
}

// Shown when Warrio could not read the bill, instead of a dead end: the
// customer can leave their number and the team gets their bill at once.
type BillHelp = {
  problem: string;
  status: "form" | "sending" | "sent" | "failed";
  error?: string;
  // Whether the bill itself reached the team along with the number.
  billSent?: boolean;
};

const quickQuestions = [
  "📎 Upload Invoice to Get Best Plan Options",
  "🔍 Check What's Covered",
  "🔧 I Need Help With a Breakdown",
  "📋 Understand My Warranty",
  "💬 Ask Warrio Something Else",
];

export default function Home() {
  const [question, setQuestion] = useState("");
  const [invoiceFile, setInvoiceFile] = useState<File | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const askedByLink = useSyncExternalStore(subscribeToHash, isAskHash, () => false);
  const [askLinkDismissed, setAskLinkDismissed] = useState(false);
  const isChatOpen = chatOpen || (askedByLink && !askLinkDismissed);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [answer, setAnswer] = useState("");
  const [isAnalyzingInvoice, setIsAnalyzingInvoice] = useState(false);
  const [invoiceAnalysis, setInvoiceAnalysis] =
    useState<SalesAnalysis | null>(null);
  const [selectedPlanId, setSelectedPlanId] = useState("");
  // Plan length the customer tapped before uploading the bill, so Warrio's
  // options open with that plan already chosen.
  const [preferredTenure, setPreferredTenure] = useState(0);
  // Set when the customer chose "Pay now, send bill later".
  const [payLater, setPayLater] = useState<{
    quote: PlanQuote;
    priceInr: number;
  } | null>(null);
  const [journeyStep, setJourneyStep] = useState<JourneyStep>("chat");
  const [customerDetails, setCustomerDetails] =
    useState<CustomerDetails>(emptyCustomerDetails);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadReference, setLeadReference] = useState("");
  const [paymentUrl, setPaymentUrl] = useState("");
  const [leadError, setLeadError] = useState("");
  const invoiceAnalysisRequestIdRef = useRef(0);
  const [billHelp, setBillHelp] = useState<BillHelp | null>(null);
  // The bill exactly as it was sent, so "Get help" can send it to the team.
  const lastBillRef = useRef<File | null>(null);
  const billHelpRef = useRef<HTMLDivElement | null>(null);
  // Bring the help card into view on a phone, where it can open below the fold.
  const billHelpShown = billHelp !== null;
  useEffect(() => {
    if (billHelpShown) billHelpRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [billHelpShown]);
  // A random id for this visit, so Warrantys.co can keep the whole chat with
  // the lead once the customer gives their name and mobile.
  const chatIdRef = useRef("");
  const getChatId = () => {
    if (!chatIdRef.current) chatIdRef.current = crypto.randomUUID();
    return chatIdRef.current;
  };

  const planOptions = invoiceAnalysis?.plan_options ?? [];
  const selectedPlan =
    payLater?.quote ?? planOptions.find((plan) => plan.id === selectedPlanId);
  const productName =
    payLater?.quote.category_name ??
    getCategory(invoiceAnalysis?.invoice.product_category ?? "")?.name ??
    "product";

  const updateCustomerDetail = <K extends keyof CustomerDetails>(
    field: K,
    value: CustomerDetails[K]
  ) => {
    setCustomerDetails((current) => ({ ...current, [field]: value }));
    setFormErrors([]);
    setLeadError("");
  };

  const validateCustomerDetails = () => {
    const errors: string[] = [];
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobilePattern = /^[6-9]\d{9}$/;

    if (!selectedPlan) errors.push("Please select one plan.");
    if (!customerDetails.fullName.trim()) {
      errors.push("Please enter your full name.");
    }
    if (!mobilePattern.test(customerDetails.mobile.trim())) {
      errors.push("Please enter a valid 10-digit mobile number.");
    }
    if (payLater) {
      // Device details come with the bill later; email is optional.
      const email = customerDetails.email.trim();
      if (email && !emailPattern.test(email)) {
        errors.push("Please enter a valid email address.");
      }
      if (!customerDetails.consent) {
        errors.push("Please confirm that you want to proceed with this plan.");
      }
      return errors;
    }
    const email = customerDetails.email.trim();
    if (email && !emailPattern.test(email)) {
      errors.push("Please enter a valid email address.");
    }
    if (!customerDetails.brand.trim()) {
      errors.push("Please enter the product brand.");
    }
    if (!customerDetails.model.trim()) {
      errors.push("Please enter the product model.");
    }
    if (!customerDetails.purchaseDate) {
      errors.push("Please enter the purchase date.");
    }
    if (!customerDetails.consent) {
      errors.push("Please confirm that you want to proceed with this plan.");
    }

    return errors;
  };

  const continueToDetails = () => {
    if (!selectedPlan || invoiceAnalysis?.eligibility_status !== "eligible") {
      setFormErrors(["Please select one plan."]);
      return;
    }

    trackEvent("plan_chosen", { value: selectedPlan.price_inr, currency: "INR" });

    setJourneyStep("details");
    setFormErrors([]);
  };

  const reviewOrder = () => {
    const errors = validateCustomerDetails();
    setFormErrors(errors);

    if (errors.length === 0) setJourneyStep("summary");
  };

  const submitLead = async () => {
    const errors = validateCustomerDetails();
    setFormErrors(errors);

    if (errors.length > 0 || !selectedPlan) return;

    setIsSubmittingLead(true);
    setLeadError("");

    try {
      const formData = new FormData();
      formData.append("fullName", customerDetails.fullName.trim());
      formData.append("mobile", customerDetails.mobile.trim());
      formData.append("email", customerDetails.email.trim());
      formData.append("selectedPlanId", selectedPlan.id);
      formData.append("consent", String(customerDetails.consent));
      formData.append("contactConsent", String(customerDetails.contactConsent));
      formData.append("chatId", getChatId());
      formData.append("attribution", attributionPayload());
      formData.append("heardFrom", customerDetails.heardFrom);

      if (payLater) {
        formData.append("billLater", "true");
        formData.append("priceInr", String(payLater.priceInr));
      } else {
        formData.append("brand", customerDetails.brand.trim());
        formData.append("model", customerDetails.model.trim());
        formData.append("serialNumber", customerDetails.serialNumber.trim());
        formData.append("purchaseDate", customerDetails.purchaseDate);
        formData.append("priceInr", String(invoiceAnalysis?.invoice.price_inr ?? ""));
        formData.append("analysis", JSON.stringify(invoiceAnalysis));
        if (invoiceFile) formData.append("invoice", invoiceFile, invoiceFile.name);
      }

      const response = await fetch("/api/leads", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (!response.ok || !result?.success) {
        setLeadError(result?.message || "We could not create your request.");
        return;
      }

      setLeadReference(result.leadReference);
      trackEvent("generate_lead", {
        value: selectedPlan?.price_inr ?? 0,
        currency: "INR",
        pay_later: payLater ? "yes" : "no",
      });
      setPaymentUrl(typeof result.paymentUrl === "string" ? result.paymentUrl : "");
      setJourneyStep("success");
    } catch (error) {
      reportFromBrowser({
        kind: "form_failed",
        message: `Plan form could not be sent: ${error instanceof Error ? error.message : String(error)}`,
        mobile: customerDetails.mobile.trim(),
      });
      setLeadError("We could not create your request. Please try again.");
    } finally {
      setIsSubmittingLead(false);
    }
  };

  const openWarrio = (message = "") => {
    if (!chatOpen) trackEvent("chat_started");
    setQuestion(message);
    setChatOpen(true);
  };


  // fileOverride lets a freshly picked invoice be reviewed straight away,
  // before the invoiceFile state update has landed.
  const submitQuestion = async (fileOverride?: File) => {
    const invoice = fileOverride ?? invoiceFile;
    const trimmedQuestion = question.trim();
    const hasInvoice = Boolean(invoice);
    let requestId = 0;

    if (!trimmedQuestion && !hasInvoice) {
      return;
    }

    if (hasInvoice && isAnalyzingInvoice) {
      return;
    }

    try {
      let response: Response;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let result: any;
      requestId = hasInvoice
        ? ++invoiceAnalysisRequestIdRef.current
        : invoiceAnalysisRequestIdRef.current;

      if (hasInvoice && invoice) {
        setIsAnalyzingInvoice(true);
        setAnswer("");
        setBillHelp(null);

        const startedAt = Date.now();
        const bill = await shrinkImage(invoice);
        lastBillRef.current = bill;
        const formData = new FormData();
        formData.append(
          "message",
          trimmedQuestion ||
            "Please analyze this invoice and recommend the available warranty options."
        );
        formData.append("invoice", bill, bill.name);
        formData.append("chatId", getChatId());

        if (selectedProduct) {
          formData.append("selectedProduct", selectedProduct);
        }

        let sent: Awaited<ReturnType<typeof postBill>>;
        try {
          sent = await postBill(formData);
        } catch (firstError) {
          if (!(firstError instanceof NoAnswerError)) throw firstError;
          // One quiet retry: most dropped connections work the second time.
          if (requestId === invoiceAnalysisRequestIdRef.current) {
            setAnswer("The connection dropped for a moment. Trying once more...");
          }
          try {
            sent = await postBill(formData);
          } catch (secondError) {
            const reason = secondError instanceof Error ? secondError.message : String(secondError);
            if (requestId !== invoiceAnalysisRequestIdRef.current) return;
            reportFromBrowser({
              kind: "form_failed",
              message: `Warrio bill upload got no answer after 2 tries: ${reason} (first try: ${firstError.message}; file ${(bill.size / 1024 / 1024).toFixed(1)} MB ${bill.type || "unknown type"}${bill !== invoice ? `, shrunk from ${(invoice.size / 1024 / 1024).toFixed(1)} MB` : ""}; ${Math.round((Date.now() - startedAt) / 1000)}s)`,
            });
            setAnswer("");
            setBillHelp({ problem: `No answer: ${reason}`, status: "form" });
            return;
          }
        }

        if (requestId !== invoiceAnalysisRequestIdRef.current) return;
        const { response: billResponse, result: billResult } = sent;
        if (!billResponse.ok || !billResult?.success) {
          // Our server already reported this one; offer the safety net.
          setAnswer(typeof billResult?.message === "string" ? billResult.message : "");
          setBillHelp({
            problem: `Warrio could not read the bill (${billResponse.status})`,
            status: "form",
          });
          return;
        }
        response = billResponse;
        result = billResult;
      } else {
        const payload = {
          message: trimmedQuestion,
          selectedProduct: selectedProduct || undefined,
          chatId: getChatId(),
        };
        let sent: Awaited<ReturnType<typeof postChatText>>;
        try {
          sent = await postChatText(payload);
        } catch (firstError) {
          if (!(firstError instanceof NoAnswerError)) throw firstError;
          // One quiet retry: most dropped connections work the second time.
          setAnswer("The connection dropped for a moment. Trying once more...");
          try {
            sent = await postChatText(payload);
          } catch (secondError) {
            const reason = secondError instanceof Error ? secondError.message : String(secondError);
            reportFromBrowser({
              kind: "form_failed",
              message: `Warrio chat got no answer after 2 tries: ${reason} (first try: ${firstError.message})`,
            });
            setAnswer("Warrio is temporarily unavailable. Please try again.");
            return;
          }
        }
        response = sent.response;
        result = sent.result;

        if (!response.ok || !result?.success) {
          setAnswer(
            result?.message ||
              "Warrio is temporarily unavailable. Please try again."
          );
          return;
        }
      }

      setQuestion("");
      setAnswer(result.message);

      if (result.analysis) {
        const analysis = result.analysis as SalesAnalysis;
        const invoice = analysis.invoice;

        setInvoiceAnalysis(analysis);
        setSelectedProduct(getCategory(invoice.product_category)?.name || "");
        setSelectedPlanId(
          analysis.plan_options.find((plan) => plan.tenure_years === preferredTenure)
            ?.id ||
            analysis.recommended_plan_id ||
            ""
        );
        setCustomerDetails((current) => ({
          ...current,
          fullName: current.fullName || invoice.name_on_invoice || "",
          brand: invoice.brand || current.brand,
          model: invoice.model || current.model,
          serialNumber: invoice.serial_or_imei || current.serialNumber,
          purchaseDate: invoice.invoice_date || current.purchaseDate,
        }));
        setJourneyStep(
          analysis.eligibility_status === "eligible"
            ? "recommendation"
            : "eligibility"
        );
      }
    } catch (error) {
      reportFromBrowser({
        kind: "form_failed",
        message: `Warrio ${hasInvoice ? "bill upload" : "chat"} got no answer: ${error instanceof Error ? error.message : String(error)}`,
      });
      if (hasInvoice) {
        if (requestId === invoiceAnalysisRequestIdRef.current) {
          setAnswer("");
          setBillHelp({
            problem: `Error: ${error instanceof Error ? error.message : String(error)}`,
            status: "form",
          });
        }
      } else {
        setAnswer("Warrio is temporarily unavailable. Please try again.");
      }
    } finally {
      if (hasInvoice && requestId === invoiceAnalysisRequestIdRef.current) {
        setIsAnalyzingInvoice(false);
      }
    }
  };

  // The safety net: the customer leaves their number, and the team gets the
  // bill and an urgent email straight away (see app/api/warrio/help).
  const sendBillHelp = async () => {
    if (!billHelp || billHelp.status === "sending") return;
    const mobile = customerDetails.mobile.trim().replace(/\D/g, "").slice(-10);
    const email = customerDetails.email.trim();
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      setBillHelp({ ...billHelp, error: "Please enter your 10-digit mobile number." });
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setBillHelp({ ...billHelp, error: "Please check your email address, or leave it empty." });
      return;
    }
    setBillHelp({ ...billHelp, status: "sending", error: undefined });

    const send = async (withBill: boolean) => {
      const formData = new FormData();
      formData.append("fullName", customerDetails.fullName.trim());
      formData.append("mobile", mobile);
      formData.append("email", email);
      formData.append("problem", billHelp.problem);
      formData.append("chatId", getChatId());
      const bill = lastBillRef.current;
      if (withBill && bill) formData.append("invoice", bill, bill.name);
      const response = await fetch("/api/warrio/help", { method: "POST", body: formData });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || `status ${response.status}`);
      }
    };

    try {
      let billSent = Boolean(lastBillRef.current);
      try {
        await send(true);
      } catch (error) {
        // A 400 means the details need fixing; anything else, try once more
        // without the bill, so at least the number reaches the team.
        if (error instanceof Error && /mobile|email/i.test(error.message)) throw error;
        billSent = false;
        await send(false);
      }
      trackEvent("bill_help_requested");
      setBillHelp({ ...billHelp, status: "sent", error: undefined, billSent });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (/mobile|email/i.test(message)) {
        setBillHelp({ ...billHelp, status: "form", error: message });
        return;
      }
      // Even if our server cannot be reached, this small report usually gets
      // through, and it carries the customer's number to Amit's alert email.
      reportFromBrowser({
        kind: "form_failed",
        message: `Customer could not send their number after a failed bill upload (${message}). Contact them: ${customerDetails.fullName.trim() || "no name"}${email ? `, ${email}` : ""}`,
        mobile,
      });
      setBillHelp({ ...billHelp, status: "failed", error: undefined });
    }
  };

  // Closes the chat and opens "Find my price" in the plan box at the top.
  const findPlanManually = () => {
    setChatOpen(false);
    setAskLinkDismissed(true);
    window.setTimeout(() => window.dispatchEvent(new Event(FIND_PRICE_EVENT)), 50);
  };

  // Picking an invoice anywhere on the page opens Warrio and starts the review.
  const reviewInvoice = (file: File | null) => {
    setInvoiceFile(file);
    if (!file) return;
    setPayLater(null);
    setChatOpen(true);
    setJourneyStep("chat");
    setInvoiceAnalysis(null);
    setFormErrors([]);
    setLeadError("");
    setBillHelp(null);
    void submitQuestion(file);
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <SiteHeader onAskWarrio={() => openWarrio()} />

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(120,255,34,0.10),transparent_45%),radial-gradient(circle_at_85%_0%,rgba(30,139,232,0.16),transparent_50%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-12 lg:grid-cols-2 lg:items-center lg:py-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-green bg-brand-green/15 px-4 py-2 text-sm font-semibold text-brand-green-dark shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-green-dark" />
              Extended warranty for TVs, fridges, ACs &amp; more
            </div>

            <h1 className="font-display max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Bought a TV or fridge in the last 9 months, anywhere?
              <span className="block text-brand-blue">
                Protect it for less.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-700">
              Extended warranty for devices bought from any shop or website in
              India. Cashless repairs after your brand warranty ends, for less
              than the big stores charge.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <button
                type="button"
                onClick={() => openWarrio("I want to protect my product")}
                className="rounded-2xl bg-brand-blue px-7 py-4 font-bold shadow-xl shadow-brand-blue/20 transition hover:-translate-y-0.5 hover:bg-brand-blue-dark text-white"
              >
                🛡️ Protect My Product
              </button>

              <button
                type="button"
                onClick={() => openWarrio()}
                className="rounded-2xl border border-slate-300 bg-slate-50 px-7 py-4 font-bold backdrop-blur transition hover:bg-slate-100"
              >
                🤖 Ask Warrio
              </button>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-600">
              <span>✓ Bought anywhere in India</span>
              <span>✓ Cashless repairs</span>
              <span>✓ Claim support</span>
            </div>

            <div className="mt-8 max-w-md">
              <PriceCompare categoryId="tv" compact />
              <Link href="/plans" className="mt-2 inline-block text-sm font-semibold text-brand-blue hover:text-brand-blue-dark">
                Compare prices for ACs, fridges and washing machines →
              </Link>
            </div>
          </div>

          {/* On phones the plan box comes first, so customers can start straight away. */}
          <div className="order-first mx-auto w-full max-w-lg lg:order-none">
            <GetPlanBox
              onInvoice={reviewInvoice}
              onSelectProduct={(productName, tenureYears) => {
                setSelectedProduct(productName);
                setSelectedPlanId("");
                setPreferredTenure(tenureYears);
              }}
              onPayLater={(quote, priceInr) => {
                setPayLater({ quote, priceInr });
                setSelectedProduct(quote.category_name);
                setJourneyStep("payLater");
                setFormErrors([]);
                setLeadError("");
                setChatOpen(true);
              }}
            />
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-6 text-sm font-medium text-slate-700 sm:grid-cols-4">
          <div className="flex items-center gap-2">
            <span aria-hidden>🛠️</span> 100% Cashless Repairs
          </div>
          <div className="flex items-center gap-2">
            <span aria-hidden>🏢</span> Registered Indian Company
          </div>
          <div className="flex items-center gap-2">
            <span aria-hidden>🔒</span> Secure Payment by Razorpay
          </div>
          <div className="flex items-center gap-2">
            <span aria-hidden>🤝</span> Claim Support Included
          </div>
        </div>
      </section>

      <TrustSection />

      <ReviewsSection />

      <section id="protect" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 max-w-2xl">
            <div className="text-sm font-semibold uppercase tracking-wider text-brand-blue">
              Protect your product
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold md:text-4xl">
              What do you want to protect?
            </h2>
            <p className="mt-4 text-slate-600">
              Choose a product and Warrio will guide you through the next step.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <button
                key={product.name}
                onClick={() => {
                  setSelectedProduct(product.name);
                  setSelectedPlanId("");
                  setPreferredTenure(0);
                  setPayLater(null);
                  setJourneyStep("chat");
                  setFormErrors([]);
                  setLeadError("");
                  openWarrio(`I want to protect my ${product.name}`);
                }}
                className="group rounded-3xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-md hover:bg-blue-50"
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${
                      index % 2 === 0 ? "bg-brand-green/15" : "bg-brand-blue/10"
                    }`}
                  >
                    {product.icon}
                  </span>
                  <span className="text-sm text-slate-500 transition group-hover:text-brand-blue">
                    →
                  </span>
                </div>

                <div className="mt-6 text-lg font-bold">{product.name}</div>
                <div className="mt-2 text-sm font-semibold text-brand-blue-dark">
                  {product.price}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <div className="text-sm font-semibold uppercase tracking-wider text-brand-blue">
              Simple
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold md:text-4xl">
              Warranty support without the headache
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Tell Warrio",
                text: "Tell us what product you own or what problem you're facing.",
              },
              {
                number: "02",
                title: "Get guidance",
                text: "Warrio helps you understand your available warranty options and next steps.",
              },
              {
                number: "03",
                title: "Take action",
                text: "Register, protect, raise a claim or connect with support.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-slate-200 bg-white p-7"
              >
                <div className="text-sm font-bold text-brand-blue">
                  {step.number}
                </div>
                <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="support" className="px-6 pb-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-500/20 bg-blue-50 p-8 md:p-12">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold">Not sure what you need?</h2>
              <p className="mt-3 max-w-xl text-slate-600">
                Ask Warrio. It&apos;s built to help you understand your
                warranty options before you make a decision.
              </p>
            </div>

              <button
                type="button"
                onClick={() => openWarrio("I need help choosing the right warranty")}
                className="shrink-0 rounded-2xl bg-brand-blue px-7 py-4 font-bold hover:bg-brand-blue-dark text-white"
              >
                Talk to Warrio →
              </button>
          </div>
        </div>
      </section>

      <SiteFooter />

      {isChatOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 p-4 backdrop-blur-sm md:items-center">
          <div className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto overscroll-contain rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold">🛡️ Warrio AI</div>
                <div className="text-xs text-slate-500">Warranty assistant</div>
              </div>

              <button
                onClick={() => {
                  setChatOpen(false);
                  setAskLinkDismissed(true);
                }}
                className="rounded-full bg-slate-100 px-3 py-2 text-slate-700 hover:bg-slate-200"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 rounded-2xl bg-slate-100 p-4 text-sm leading-6 text-slate-700">
              {selectedProduct
                ? `Great - let's look at protection options for your ${selectedProduct}.`
                : "Tell me what you need help with and I'll guide you."}
            </div>

            {journeyStep === "success" ? (
              <div className="mt-5 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-5 text-sm leading-6 text-emerald-900">
                <div className="text-base font-bold">
                  Your warranty request has been created successfully.
                </div>
                <div className="mt-3">Lead reference: {leadReference}</div>
                <div>Selected plan: {selectedPlan?.plan_name}</div>
                <div>
                  Price: ₹{selectedPlan?.price_inr.toLocaleString("en-IN")}
                </div>
                {paymentUrl ? (
                  <a
                    href={paymentUrl}
                    onClick={() =>
                      trackEvent("begin_checkout", { value: selectedPlan?.price_inr ?? 0, currency: "INR" })
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 block rounded-xl bg-brand-blue py-3 text-center text-base font-bold text-white transition hover:bg-brand-blue-dark"
                  >
                    Pay ₹{selectedPlan?.price_inr.toLocaleString("en-IN")} securely →
                  </a>
                ) : (
                  <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-slate-700">
                    Our payment page is busy right now. Our team will call you
                    within 2 hours to complete your plan.
                    <div className="mt-3 flex gap-4 text-sm">
                      <a href={contact.phoneHref} className="font-semibold text-brand-blue hover:text-brand-blue-dark">
                        📞 Call us
                      </a>
                      <a
                        href={`${contact.whatsappHref}?text=${encodeURIComponent(
                          `Hello Warrantys.co, my request reference is ${leadReference}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand-blue hover:text-brand-blue-dark"
                      >
                        💬 WhatsApp us
                      </a>
                    </div>
                  </div>
                )}
                {payLater && (
                  <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-slate-800">
                    <div className="font-bold">Next: send us your bill</div>
                    <p className="mt-1">
                      Please send a photo or PDF of your purchase bill within 7
                      days so we can start your plan.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-4 text-sm">
                      <a
                        href={`${contact.whatsappHref}?text=${encodeURIComponent(
                          `Hello Warrantys.co, here is my bill for request ${leadReference}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand-blue hover:text-brand-blue-dark"
                      >
                        💬 Send bill on WhatsApp
                      </a>
                      <a
                        href={`mailto:${contact.email}?subject=${encodeURIComponent(
                          `Bill for ${leadReference}`
                        )}`}
                        className="font-semibold text-brand-blue hover:text-brand-blue-dark"
                      >
                        ✉️ Email your bill
                      </a>
                    </div>
                  </div>
                )}
                <p className="mt-2 text-xs text-emerald-900/80">
                  {paymentUrl
                    ? "Opens Razorpay's secure payment page. "
                    : ""}
                  We never ask for OTP, PIN or card details on call or chat.
                </p>
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-sm font-semibold text-brand-blue">
                  {journeyStep === "chat"
                    ? "Start with your purchase invoice"
                    : journeyStep === "recommendation"
                      ? "Warrio's recommendation"
                      : journeyStep === "options"
                        ? "Choose your plan"
                        : journeyStep === "eligibility"
                          ? "Eligibility review"
                        : journeyStep === "payLater"
                          ? "Pay now, send bill later"
                    : journeyStep === "details"
                      ? "Customer details"
                      : "Review your request"}
                </div>

                {journeyStep === "chat" && !invoiceAnalysis && (
                  <>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      Upload your purchase invoice and Warrio will check the product,
                      purchase date and available protection options for you.
                    </p>
                    <button
                      type="button"
                      onClick={() => document.getElementById("invoice-upload")?.click()}
                      className="mt-4 w-full rounded-xl bg-brand-blue py-3 font-semibold transition hover:bg-brand-blue-dark text-white"
                    >
                      Upload purchase invoice
                    </button>
                  </>
                )}

                {invoiceAnalysis && journeyStep === "recommendation" && selectedPlan && (
                  <>
                    <div className="mt-3 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-800">
                      <div className="whitespace-pre-line">{answer}</div>
                      <div className="mt-3 font-semibold text-brand-blue">
                        Recommended: {selectedPlan.plan_name} · ₹
                        {selectedPlan.price_inr.toLocaleString("en-IN")}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={continueToDetails}
                      className="mt-4 w-full rounded-xl bg-brand-blue py-3 font-semibold transition hover:bg-brand-blue-dark text-white"
                    >
                      Generate Secure Payment Link
                    </button>
                    <button
                      type="button"
                      onClick={() => setJourneyStep("options")}
                      className="mt-2 w-full rounded-xl border border-slate-200 py-3 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      Compare all plans
                    </button>
                  </>
                )}

                {invoiceAnalysis && journeyStep === "options" && (
                  <>
                    <p className="mt-3 text-sm leading-6 text-slate-700">
                      Choose the protection that suits you for your {productName}.
                    </p>
                    <div className="mt-3 space-y-2">
                      {planOptions.map((plan) => {
                        const chosen = plan.id === selectedPlanId;
                        return (
                          <button
                            type="button"
                            key={plan.id}
                            aria-pressed={chosen}
                            onClick={() => setSelectedPlanId(plan.id)}
                            className={`flex w-full items-center justify-between rounded-xl border-2 px-4 py-3 text-left transition ${
                              chosen
                                ? "border-brand-blue bg-blue-50"
                                : "border-slate-200 bg-white hover:border-brand-blue/50"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span
                                className={`flex h-5 w-5 items-center justify-center rounded-full border-2 text-xs ${
                                  chosen ? "border-brand-blue bg-brand-blue text-white" : "border-slate-300"
                                }`}
                              >
                                {chosen ? "✓" : ""}
                              </span>
                              <span className="font-semibold text-slate-800">{plan.label}</span>
                              {plan.id === invoiceAnalysis.recommended_plan_id && (
                                <span className="rounded-full bg-brand-green/20 px-2 py-0.5 text-xs font-semibold text-brand-green-dark">
                                  Recommended
                                </span>
                              )}
                            </span>
                            <span className="font-bold text-brand-blue">
                              ₹{plan.price_inr.toLocaleString("en-IN")}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={continueToDetails}
                      disabled={!selectedPlan}
                      className="mt-4 w-full rounded-xl bg-brand-blue py-3 font-semibold text-white transition hover:bg-brand-blue-dark disabled:opacity-60"
                    >
                      {selectedPlan
                        ? `Continue with ₹${selectedPlan.price_inr.toLocaleString("en-IN")}`
                        : "Choose a plan"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setJourneyStep("recommendation")}
                      className="mt-2 w-full rounded-xl border border-slate-200 py-3 text-sm text-slate-700 hover:bg-slate-50"
                    >
                      ← Back
                    </button>
                  </>
                )}

                {invoiceAnalysis && journeyStep === "eligibility" && (
                  <div className="mt-3 whitespace-pre-line rounded-xl border border-amber-300/20 bg-amber-300/10 p-4 text-sm leading-6 text-amber-900">
                    {invoiceAnalysis.reply}
                  </div>
                )}

                {journeyStep === "payLater" && payLater && (
                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-800">
                      <div className="font-semibold">{payLater.quote.plan_name}</div>
                      <div className="text-lg font-black text-brand-blue">
                        ₹{payLater.quote.price_inr.toLocaleString("en-IN")}
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input aria-label="Mobile number" type="tel" inputMode="numeric" placeholder="Mobile number" value={customerDetails.mobile} onChange={(event) => updateCustomerDetail("mobile", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500" />
                      <input aria-label="Full name" placeholder="Full name" value={customerDetails.fullName} onChange={(event) => updateCustomerDetail("fullName", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500" />
                      <input aria-label="Email" type="email" placeholder="Email (optional)" value={customerDetails.email} onChange={(event) => updateCustomerDetail("email", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500 sm:col-span-2" />
                      <select aria-label="How did you hear about us?" value={customerDetails.heardFrom} onChange={(event) => updateCustomerDetail("heardFrom", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 sm:col-span-2">
                        <option value="">How did you hear about us? (optional)</option>
                        <option value="Google search">Google search</option>
                        <option value="Facebook or Instagram">Facebook or Instagram</option>
                        <option value="YouTube">YouTube</option>
                        <option value="ChatGPT or other AI">ChatGPT or other AI</option>
                        <option value="Friend or family">Friend or family</option>
                        <option value="WhatsApp message">WhatsApp message</option>
                        <option value="Shop or partner">Shop or partner</option>
                        <option value="Amazon">Amazon</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <p className="rounded-xl border border-slate-200 bg-white p-3 text-xs leading-5 text-slate-600">
                      Your plan starts after we check your bill. Please send it
                      within 7 days of paying. If your device is not eligible,
                      you get a full refund.
                    </p>
                    <label className="flex gap-3 text-sm leading-6 text-slate-700">
                      <input type="checkbox" checked={customerDetails.consent} onChange={(event) => updateCustomerDetail("consent", event.target.checked)} className="mt-1" />
                      <span>I want to proceed with this {productName} plan.</span>
                    </label>
                    <label className="flex gap-3 text-xs leading-5 text-slate-600">
                      <input type="checkbox" checked={customerDetails.contactConsent} onChange={(event) => updateCustomerDetail("contactConsent", event.target.checked)} className="mt-1" />
                      <span>{CONTACT_CONSENT_TEXT}{" "}<a href="/privacy-policy" target="_blank" rel="noreferrer" className="font-semibold text-brand-blue">Privacy policy</a> (optional)</span>
                    </label>
                    {leadError && <div className="rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-sm text-red-800">{leadError}</div>}
                    <button type="button" onClick={submitLead} disabled={isSubmittingLead} className="w-full rounded-xl bg-brand-blue py-3 font-semibold text-white transition hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60">
                      {isSubmittingLead ? "Creating your payment link..." : "Continue to secure payment"}
                    </button>
                    <button type="button" onClick={() => { setChatOpen(false); setAskLinkDismissed(true); }} className="w-full rounded-xl border border-slate-200 py-3 text-sm text-slate-700 hover:bg-slate-50">
                      ← Change plan
                    </button>
                  </div>
                )}

                {journeyStep === "details" && (
                  <div className="mt-4 space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input aria-label="Mobile number" type="tel" inputMode="numeric" placeholder="Mobile number" value={customerDetails.mobile} onChange={(event) => updateCustomerDetail("mobile", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500" />
                      <input aria-label="Full name" placeholder="Full name" value={customerDetails.fullName} onChange={(event) => updateCustomerDetail("fullName", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500" />
                      <input aria-label="Email" type="email" placeholder="Email (optional)" value={customerDetails.email} onChange={(event) => updateCustomerDetail("email", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500 sm:col-span-2" />
                      <input aria-label="Brand" placeholder="Brand" value={customerDetails.brand} onChange={(event) => updateCustomerDetail("brand", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500" />
                      <input aria-label="Model" placeholder="Model" value={customerDetails.model} onChange={(event) => updateCustomerDetail("model", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500" />
                      <input aria-label="Serial number" placeholder="Serial number (optional)" value={customerDetails.serialNumber} onChange={(event) => updateCustomerDetail("serialNumber", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500" />
                      <input aria-label="Purchase date" type="date" value={customerDetails.purchaseDate} onChange={(event) => updateCustomerDetail("purchaseDate", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500" />
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm text-slate-700">
                      <button type="button" onClick={() => document.getElementById("invoice-upload")?.click()} className="font-semibold text-brand-blue hover:text-brand-blue-dark">
                        {invoiceFile ? "Replace invoice" : "Upload invoice"}
                      </button>
                      <span className="ml-2">{invoiceFile ? invoiceFile.name : "(optional, you can send it later)"}</span>
                    </div>

                    <select aria-label="How did you hear about us?" value={customerDetails.heardFrom} onChange={(event) => updateCustomerDetail("heardFrom", event.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 w-full">
                        <option value="">How did you hear about us? (optional)</option>
                        <option value="Google search">Google search</option>
                        <option value="Facebook or Instagram">Facebook or Instagram</option>
                        <option value="YouTube">YouTube</option>
                        <option value="ChatGPT or other AI">ChatGPT or other AI</option>
                        <option value="Friend or family">Friend or family</option>
                        <option value="WhatsApp message">WhatsApp message</option>
                        <option value="Shop or partner">Shop or partner</option>
                        <option value="Amazon">Amazon</option>
                        <option value="Other">Other</option>
                      </select>

                    <label className="flex gap-3 text-sm leading-6 text-slate-700">
                      <input type="checkbox" checked={customerDetails.consent} onChange={(event) => updateCustomerDetail("consent", event.target.checked)} className="mt-1" />
                      <span>I want to proceed with the selected {productName} warranty plan.</span>
                    </label>

                    <button type="button" onClick={reviewOrder} className="w-full rounded-xl bg-brand-blue py-3 font-semibold transition hover:bg-brand-blue-dark text-white">
                      Review request
                    </button>
                    <button type="button" onClick={() => { setFormErrors([]); setJourneyStep("options"); }} className="w-full rounded-xl border border-slate-200 py-3 text-sm text-slate-700 hover:bg-slate-50">
                      ← Change plan
                    </button>
                  </div>
                )}

                {journeyStep === "summary" && selectedPlan && (
                  <div className="mt-4 space-y-2 text-sm text-slate-700">
                    <div className="rounded-xl bg-slate-50 p-4 leading-7">
                      <div>Customer: {customerDetails.fullName}</div>
                      <div>Product: {selectedPlan.category_name}</div>
                      <div>Brand/model: {customerDetails.brand} / {customerDetails.model}</div>
                      <div>Selected plan: {selectedPlan.label}</div>
                      <div>Price: ₹{selectedPlan.price_inr.toLocaleString("en-IN")}</div>
                      <div>Purchase date: {customerDetails.purchaseDate}</div>
                      <div>Invoice: {invoiceFile ? invoiceFile.name : "Not uploaded"}</div>
                      <div>Mobile: {customerDetails.mobile}{customerDetails.email ? ` / ${customerDetails.email}` : ""}</div>
                    </div>
                    {leadError && <div className="rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-red-800">{leadError}</div>}
                    <button type="button" onClick={submitLead} disabled={isSubmittingLead} className="w-full rounded-xl bg-brand-blue py-3 font-semibold transition hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60 text-white">
                      {isSubmittingLead ? "Creating request..." : "Proceed to Purchase"}
                    </button>
                    <button type="button" onClick={() => setJourneyStep("details")} className="w-full rounded-xl border border-slate-200 py-3 text-sm text-slate-700 hover:bg-slate-50">
                      Edit details
                    </button>
                  </div>
                )}

                {formErrors.length > 0 && (
                  <div className="mt-3 rounded-xl border border-red-400/20 bg-red-500/10 p-3 text-sm leading-6 text-red-800">
                    {formErrors.map((error) => <div key={error}>{error}</div>)}
                  </div>
                )}
              </div>
            )}

            {journeyStep === "chat" && isAnalyzingInvoice ? (
              <div className="mt-4 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4 text-sm leading-6 text-blue-900">
                {answer || "Warrio is reviewing your invoice... this can take up to a minute."}
              </div>
            ) : journeyStep === "chat" && billHelp ? (
              <div ref={billHelpRef} className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-slate-800">
                {billHelp.status === "sent" ? (
                  <>
                    <div className="font-semibold text-emerald-800">
                      ✅ Thank you{customerDetails.fullName.trim() ? `, ${customerDetails.fullName.trim().split(/\s+/)[0]}` : ""}! We have your details{billHelp.billSent ? " and your bill" : ""}.
                    </div>
                    <p className="mt-1">
                      We are fixing a technical issue with bill reading. We will get back to you soon on {customerDetails.mobile.trim().replace(/\D/g, "").slice(-10)} with your exact plan price.
                      {customerDetails.email.trim() ? " We will also email you." : ""}
                    </p>
                    <button
                      type="button"
                      onClick={findPlanManually}
                      className="mt-3 w-full rounded-xl border-2 border-brand-blue bg-white py-2.5 text-sm font-semibold text-brand-blue"
                    >
                      🔍 Don&apos;t want to wait? Find your plan yourself
                    </button>
                  </>
                ) : billHelp.status === "failed" ? (
                  <>
                    <div className="font-semibold text-slate-900">Sorry, our website is having trouble right now.</div>
                    <p className="mt-1">
                      We have noted your number and our team will contact you. You can also email your bill to{" "}
                      <a href={`mailto:${contact.email}?subject=${encodeURIComponent("My bill for a warranty price")}`} className="font-semibold text-brand-blue">
                        {contact.email}
                      </a>
                      .
                    </p>
                    <button type="button" onClick={() => document.getElementById("invoice-upload")?.click()} className="mt-3 w-full rounded-xl border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-700">
                      Try uploading again
                    </button>
                  </>
                ) : (
                  <>
                    <div className="font-semibold text-slate-900">
                      Sorry, we have a technical issue reading bills right now.
                    </div>
                    <p className="mt-1">
                      Leave your mobile number and we will get back to you soon with your exact plan price. Your bill is sent to our team along with it.
                    </p>
                    <button
                      type="button"
                      onClick={findPlanManually}
                      className="mt-3 w-full rounded-xl border-2 border-brand-blue bg-white py-2.5 text-sm font-semibold text-brand-blue"
                    >
                      🔍 Or find your plan yourself now
                    </button>
                    <div className="mt-3 space-y-2">
                      <input
                        value={customerDetails.fullName}
                        onChange={(event) => updateCustomerDetail("fullName", event.target.value)}
                        placeholder="Your name"
                        autoComplete="name"
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-500"
                      />
                      <input
                        value={customerDetails.mobile}
                        onChange={(event) => updateCustomerDetail("mobile", event.target.value)}
                        placeholder="10-digit mobile number (WhatsApp)"
                        inputMode="tel"
                        autoComplete="tel"
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-500"
                      />
                      <input
                        value={customerDetails.email}
                        onChange={(event) => updateCustomerDetail("email", event.target.value)}
                        placeholder="Email (optional, to get your price by email)"
                        inputMode="email"
                        autoComplete="email"
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-blue-500"
                      />
                    </div>
                    {billHelp.error && (
                      <div className="mt-2 text-sm text-red-700">{billHelp.error}</div>
                    )}
                    <button
                      type="button"
                      onClick={() => void sendBillHelp()}
                      disabled={billHelp.status === "sending"}
                      className="mt-3 w-full rounded-xl bg-brand-blue py-3 font-semibold text-white transition hover:bg-brand-blue-dark disabled:opacity-60"
                    >
                      {billHelp.status === "sending" ? "Sending..." : "Get my price from the team"}
                    </button>
                    <p className="mt-2 text-xs text-slate-600">
                      We only use your number to reply about this request.
                    </p>
                    <p className="mt-2 text-xs text-slate-600">
                      Or{" "}
                      <button type="button" onClick={() => document.getElementById("invoice-upload")?.click()} className="font-semibold text-brand-blue">
                        try uploading the bill again
                      </button>
                      .
                    </p>
                  </>
                )}
              </div>
            ) : journeyStep === "chat" && answer ? (
              <div className="mt-4 max-h-56 overflow-y-auto rounded-2xl bg-slate-100 p-4 text-sm leading-6 text-slate-800 whitespace-pre-wrap select-text">
                {answer}
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap gap-2">
              {quickQuestions.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    if (item.includes("Upload Invoice")) {
                      document.getElementById("invoice-upload")?.click();
                      return;
                    }

                    if (item.includes("Check What's Covered")) {
                      setQuestion(
                        "Please explain what is covered under the available warranty plans."
                      );
                      return;
                    }

                    if (item.includes("Breakdown")) {
                      setQuestion("I need help with a product breakdown.");
                      return;
                    }

                    if (item.includes("Understand My Warranty")) {
                      setQuestion(
                        "Please explain my warranty and the important terms I should know."
                      );
                      return;
                    }

                    if (item.includes("Ask Warrio")) {
                      setQuestion("");
                      return;
                    }

                    setQuestion(item);
                  }}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-700 hover:bg-slate-100"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <input
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                id="invoice-upload"
                onChange={(e) => {
                  reviewInvoice(e.target.files?.[0] || null);
                  e.target.value = "";
                }}
              />

              {invoiceFile && (
                <div className="mb-2 w-full rounded-2xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-sm text-brand-blue">
                  📎 Invoice selected:{" "}
                  <span className="font-semibold">{invoiceFile.name}</span>
                  {isAnalyzingInvoice && (
                    <div className="mt-1 text-xs text-blue-800">
                      Reviewing this invoice now.
                    </div>
                  )}
                </div>
              )}

              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void submitQuestion();
                  }
                }}
                placeholder="Ask Warrio anything..."
                rows={1}
                className="min-h-[48px] min-w-0 flex-1 resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500"
              />

              <button
                type="button"
                onClick={() => void submitQuestion()}
                disabled={isAnalyzingInvoice && Boolean(invoiceFile)}
                className="rounded-2xl bg-brand-blue px-5 font-bold hover:bg-brand-blue-dark text-white"
              >
                {isAnalyzingInvoice && invoiceFile ? "..." : "→"}
              </button>
            </div>

          </div>
        </div>
      )}
    </main>
  );
}
