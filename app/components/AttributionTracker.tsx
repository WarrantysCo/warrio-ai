"use client";

import { useEffect } from "react";

import { captureAttribution } from "@/app/lib/attributionClient";

// Remembers, in this browser only, where the visitor came from (Google,
// Facebook, a guide, a shop QR code ...) so it can be saved with their order.
export default function AttributionTracker() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
