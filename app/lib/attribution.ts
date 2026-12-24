// How a customer found us. The browser collects this (see AttributionTracker)
// and sends it with the order; the server cleans it here before saving it.
// It holds no name, mobile number or email.
export type Touch = {
  source: string; // google, facebook, instagram, chatgpt, direct, ...
  medium: string; // organic, social, cpc, referral, none, ...
  campaign: string;
  referrer: string; // host only, e.g. www.google.com
  landing: string; // first page they opened, path only
  at: string; // ISO time
};

export type Attribution = {
  ga_client_id: string;
  ga_session_id: string;
  first: Touch;
  last: Touch;
};

const text = (value: unknown, max = 80) =>
  typeof value === "string" ? value.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "";

function cleanTouch(raw: unknown): Touch {
  const t = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    source: text(t.source, 40),
    medium: text(t.medium, 40),
    campaign: text(t.campaign, 60),
    referrer: text(t.referrer, 80),
    landing: text(t.landing, 120),
    at: text(t.at, 30),
  };
}

// Returns null when the browser sent nothing usable.
export function cleanAttribution(raw: string): Attribution | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const clientId = text(parsed.ga_client_id, 40);
    const sessionId = text(parsed.ga_session_id, 20);
    return {
      ga_client_id: /^\d{5,12}\.\d{5,12}$/.test(clientId) ? clientId : "",
      ga_session_id: /^\d{5,15}$/.test(sessionId) ? sessionId : "",
      first: cleanTouch(parsed.first),
      last: cleanTouch(parsed.last),
    };
  } catch {
    return null;
  }
}

export function describeTouch(touch: Touch): string {
  if (!touch.source) return "unknown";
  const parts = [touch.source, touch.medium, touch.campaign].filter(Boolean).join(" / ");
  return `${parts}${touch.landing ? ` (landed on ${touch.landing})` : ""}`;
}
