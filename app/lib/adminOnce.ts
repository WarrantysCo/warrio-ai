import "server-only";

// Stops one admin action from running twice at the same time. On 23 Dec 2026
// the "Approve and send certificate" button was tapped many times while the
// first send was still working (a send takes a few seconds), and the customer
// got 23 copies of the same certificate. Each key (action + order) can only
// be held by one request at a time; later taps are turned away until the
// first one finishes.

const inFlight = new Set<string>();

// Returns a release function, or null when the same action is already running.
export function claimAdminAction(key: string): (() => void) | null {
  if (inFlight.has(key)) return null;
  inFlight.add(key);
  return () => {
    inFlight.delete(key);
  };
}
