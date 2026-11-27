/**
 * Privacy-safe analytics event helper (PRD Section 9.10)
 * Sends events to dataLayer or window analytics without any personal identifiable data.
 */
export type AnalyticsEvent =
  | "request_open"
  | "request_step"
  | "request_submit"
  | "request_success"
  | "request_error"
  | "call_click"
  | "whatsapp_click"
  | "track_view"
  | "enquiry_open"
  | "enquiry_submit"
  | "enquiry_success"
  | "enquiry_error"
  | "gallery_open"
  | "language_switch"
  | "section_view";

export function trackEvent(
  event: AnalyticsEvent,
  properties?: Record<string, string | number | boolean | null | undefined>
) {
  if (typeof window === "undefined") return;

  // Ensure no personal data is ever recorded
  const safeProperties = { ...properties };
  delete safeProperties.name;
  delete safeProperties.phone;
  delete safeProperties.email;
  delete safeProperties.message;

  if (process.env.NODE_ENV !== "production") {
    // Development console log for verification
    console.debug(`[Analytics Event: ${event}]`, safeProperties);
  }

  // Push to dataLayer if Google Analytics / GTM / Plausible is active
  if (Array.isArray((window as any).dataLayer)) {
    (window as any).dataLayer.push({
      event,
      ...safeProperties,
      timestamp: new Date().toISOString(),
    });
  }

  // Plausible custom event support
  if (typeof (window as any).plausible === "function") {
    (window as any).plausible(event, { props: safeProperties });
  }
}
