// Sends a Google Analytics (GA4) event. No-op when gtag isn't loaded
// (e.g. during `npm run serve`, or if an ad blocker strips the tag).
export function trackEvent(name, params = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}
