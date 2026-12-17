"use client";

import { useEffect } from "react";

// Counts visits that arrive from AI assistants (ChatGPT, Perplexity, Copilot,
// Gemini, Claude) so the daily report can show whether AI answers send us
// people. Sends only the tool's name, once per browser session. No personal
// details, no cookies.
const PING = "https://n8n.warrantys.co/webhook/warrio-aivisit-7c41e2b9";

const SOURCES: Array<[RegExp, string]> = [
  [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$/, "chatgpt"],
  [/(^|\.)perplexity\.ai$/, "perplexity"],
  [/(^|\.)(copilot\.microsoft\.com|copilot\.cloud\.microsoft)$/, "copilot"],
  [/(^|\.)gemini\.google\.com$/, "gemini"],
  [/(^|\.)claude\.ai$/, "claude"],
  [/(^|\.)(you\.com|phind\.com|meta\.ai|grok\.com|deepseek\.com)$/, "otherai"],
];

function detect(): string | null {
  const params = new URLSearchParams(window.location.search);
  const utm = (params.get("utm_source") || "").toLowerCase();
  let host = "";
  try {
    host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : "";
  } catch {
    host = "";
  }
  for (const candidate of [host, utm]) {
    if (!candidate) continue;
    for (const [pattern, name] of SOURCES) {
      if (pattern.test(candidate)) return name;
    }
  }
  return null;
}

export default function AiReferralTracker() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem("warrio_ai_ref")) return;
      const src = detect();
      if (!src) return;
      sessionStorage.setItem("warrio_ai_ref", src);
      const body = new Blob([src], { type: "text/plain" });
      if (!navigator.sendBeacon?.(PING, body)) {
        void fetch(PING, { method: "POST", body, mode: "no-cors", keepalive: true }).catch(() => {});
      }
    } catch {
      // Tracking must never break the page.
    }
  }, []);
  return null;
}
