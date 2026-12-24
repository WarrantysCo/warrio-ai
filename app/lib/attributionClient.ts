// Browser side of lead-source tracking. Saves where a visitor came from the
// first time they arrive (and again if they come back from somewhere new), so
// that when they order days later we still know what brought them.
import type { Attribution, Touch } from "@/app/lib/attribution";

const KEY = "warrio_attr_v1";

const SEARCH: Array<[RegExp, string]> = [
  [/(^|\.)google\./, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)yahoo\./, "yahoo"],
];
const SOCIAL: Array<[RegExp, string]> = [
  [/(^|\.)(facebook\.com|fb\.com|l\.facebook\.com|lm\.facebook\.com)$/, "facebook"],
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)(t\.co|twitter\.com|x\.com)$/, "twitter"],
  [/(^|\.)linkedin\.com$/, "linkedin"],
  [/(^|\.)(wa\.me|whatsapp\.com)$/, "whatsapp"],
  [/(^|\.)(quora\.com|reddit\.com)$/, "community"],
];
const AI: Array<[RegExp, string]> = [
  [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$/, "chatgpt"],
  [/(^|\.)perplexity\.ai$/, "perplexity"],
  [/(^|\.)(copilot\.microsoft\.com|copilot\.cloud\.microsoft)$/, "copilot"],
  [/(^|\.)gemini\.google\.com$/, "gemini"],
  [/(^|\.)claude\.ai$/, "claude"],
];

function match(list: Array<[RegExp, string]>, host: string) {
  return list.find(([pattern]) => pattern.test(host))?.[1] ?? "";
}

function readTouch(): Touch | null {
  const params = new URLSearchParams(window.location.search);
  let host = "";
  try {
    host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : "";
  } catch {
    host = "";
  }
  if (host === window.location.hostname.toLowerCase() || host.endsWith(".warrantys.co")) host = "";

  const utmSource = (params.get("utm_source") || "").toLowerCase();
  const utmMedium = (params.get("utm_medium") || "").toLowerCase();
  const utmCampaign = params.get("utm_campaign") || "";
  const base = {
    campaign: utmCampaign,
    referrer: host,
    landing: window.location.pathname,
    at: new Date().toISOString(),
  };

  if (utmSource) return { ...base, source: utmSource, medium: utmMedium || "campaign" };
  if (params.get("gclid")) return { ...base, source: "google", medium: "cpc" };
  const partner = params.get("partner");
  if (partner) return { ...base, source: "partner", medium: "referral", campaign: partner };
  if (!host) return null; // direct: do not overwrite an earlier real source
  const ai = match(AI, host);
  if (ai) return { ...base, source: ai, medium: "ai-assistant" };
  const search = match(SEARCH, host);
  if (search) return { ...base, source: search, medium: "organic" };
  const social = match(SOCIAL, host);
  if (social) return { ...base, source: social, medium: "social" };
  return { ...base, source: host, medium: "referral" };
}

type Stored = { first: Touch; last: Touch };

export function captureAttribution() {
  try {
    const touch = readTouch();
    const raw = localStorage.getItem(KEY);
    const stored: Stored | null = raw ? JSON.parse(raw) : null;
    if (!stored) {
      const direct: Touch = {
        source: "direct",
        medium: "none",
        campaign: "",
        referrer: "",
        landing: window.location.pathname,
        at: new Date().toISOString(),
      };
      const first = touch ?? direct;
      localStorage.setItem(KEY, JSON.stringify({ first, last: first }));
    } else if (touch) {
      localStorage.setItem(KEY, JSON.stringify({ first: stored.first, last: touch }));
    }
  } catch {
    // Tracking must never break the page.
  }
}

function cookie(name: string) {
  const match = document.cookie.split("; ").find((part) => part.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
}

// JSON string to send with an order. Empty string if nothing is known.
export function attributionPayload(): string {
  try {
    const raw = localStorage.getItem(KEY);
    const stored: Stored | null = raw ? JSON.parse(raw) : null;
    const gaId = process.env.NEXT_PUBLIC_GA_ID?.replace(/^G-/, "") ?? "";
    const clientId = cookie("_ga").split(".").slice(2, 4).join(".");
    const sessionCookie = gaId ? cookie(`_ga_${gaId}`) : "";
    const sessionId = sessionCookie.match(/^GS\d\.\d\.s?(\d+)/)?.[1] ?? "";
    if (!stored && !clientId) return "";
    const payload: Partial<Attribution> = {
      ga_client_id: clientId,
      ga_session_id: sessionId,
      first: stored?.first,
      last: stored?.last,
    };
    return JSON.stringify(payload);
  } catch {
    return "";
  }
}
