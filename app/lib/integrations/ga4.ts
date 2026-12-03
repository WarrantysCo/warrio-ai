import "server-only";

// Server-side Google Analytics 4 events via the Measurement Protocol, so a
// completed payment is counted in GA4 even though it happens on Razorpay's
// page and the customer may never come back to our site. Without this GA4
// shows 0 revenue. Needs two values, both from the GA4 Data Stream:
//   NEXT_PUBLIC_GA_ID       the measurement id (G-XXXXXXX), already set for the
//                           browser tag.
//   GA4_API_SECRET          Admin > Data Streams > (stream) > Measurement
//                           Protocol API secrets > Create. Set on Hostinger.
// Leave GA4_API_SECRET empty to skip (no-op), so nothing breaks before setup.

type EventParams = Record<string, string | number>;

export async function sendServerEvent(
  name: string,
  params: EventParams,
  clientId: string
): Promise<"sent" | "skipped" | "failed"> {
  const measurementId = process.env.NEXT_PUBLIC_GA_ID;
  const apiSecret = process.env.GA4_API_SECRET;
  if (!measurementId || !apiSecret) return "skipped";

  const url = `https://www.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(
    measurementId
  )}&api_secret=${encodeURIComponent(apiSecret)}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: clientId,
        events: [{ name, params }],
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("GA4 Measurement Protocol failed:", response.status);
      return "failed";
    }
    return "sent";
  } catch (error) {
    console.error(
      "GA4 Measurement Protocol error:",
      error instanceof Error ? error.message : error
    );
    return "failed";
  }
}
