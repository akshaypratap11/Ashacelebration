// src/components/request/StepReview.tsx
"use client";

import React, { useState, useCallback } from "react";
import { Loader2, AlertCircle, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import type { Locale } from "@/data/site-content";
import { site, isPlaceholder, rooms as siteRooms } from "@/data/site-content";
import { Turnstile } from "./Turnstile";
import { PrivacyModal } from "@/components/ui/PrivacyModal";
import type { RequestFormData, WizardStep } from "./types";

interface StepReviewProps {
  locale: Locale;
  formData: RequestFormData;
  updateFormData: (data: Partial<RequestFormData>) => void;
  onJumpToStep: (step: WizardStep) => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  submissionError: { type: string; message: string } | null;
  onRetry: () => void;
}

export function StepReview({
  locale,
  formData,
  updateFormData,
  onJumpToStep,
  onSubmit,
  isSubmitting,
  submissionError,
  onRetry,
}: StepReviewProps) {
  const isHi = locale === "hi";
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const isHotel = formData.kind === "hotel";

  const kindLabels: Record<string, { en: string; hi: string }> = {
    marriage_lawn: { en: "Marriage Lawn", hi: "मैरिज लॉन" },
    party_lawn: { en: "Party Lawn", hi: "पार्टी लॉन" },
    hotel: { en: "Hotel & Guest Suites", hi: "होटल व कमरे" },
  };

  const slotLabels: Record<string, { en: string; hi: string }> = {
    day: { en: "Day Slot", hi: "प्रातः स्लॉट" },
    night: { en: "Night Slot", hi: "सांध्य स्लॉट" },
    full_day: { en: "Full Day (24 Hours)", hi: "पूरा दिन (24 घंटे)" },
  };

  const selectedRoom = siteRooms.find((r) => r.slug === formData.roomTypeSlug);

  const handleToken = useCallback(
    (token: string) => {
      if (formData.turnstileToken !== token) {
        updateFormData({ turnstileToken: token });
      }
    },
    [formData.turnstileToken, updateFormData]
  );

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.consent) {
      setConsentError(true);
      return;
    }
    setConsentError(false);
    onSubmit();
  };

  const showCallButton = !isPlaceholder(site.phone);
  const showWhatsappButton = !isPlaceholder(site.whatsapp);

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6 animate-in fade-in duration-200" noValidate>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b8893b]">
          {isHi ? "चरण 4: समीक्षा व पुष्टि" : "Step 4: Review & Confirm"}
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
          {isHi ? "अनुरोध की समीक्षा करें" : "Review Your Request"}
        </h3>
        <p className="text-sm text-ink/70 mt-1">
          {isHi
            ? "कृपया अपने विवरण की जांच करें। पुष्टि के बाद हमारी टीम आपसे संपर्क करेगी।"
            : "Review details before submitting. No advance payment is charged online."}
        </p>
      </div>

      {/* Summary Card */}
      <div className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6 space-y-5 text-sm">
        {/* Section 1: Space */}
        <div className="flex items-start justify-between pb-4 border-b border-black/10">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/50">
              {isHi ? "परिसर" : "Chosen Space"}
            </span>
            <p className="font-serif text-lg font-semibold text-ink mt-0.5">
              {kindLabels[formData.kind]?.[locale] || formData.kind}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onJumpToStep(1)}
            className="text-xs font-semibold text-[#b8893b] hover:underline"
          >
            {isHi ? "बदलें" : "Edit"}
          </button>
        </div>

        {/* Section 2: Details */}
        <div className="flex items-start justify-between pb-4 border-b border-black/10">
          <div className="space-y-1.5 flex-1 pr-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/50">
              {isHi ? "आयोजन / प्रवास विवरण" : "Dates & Schedule"}
            </span>

            {!isHotel ? (
              <div className="space-y-1 text-ink/80 text-xs sm:text-sm">
                <p>
                  <span className="font-medium text-ink">{isHi ? "समारोह:" : "Occasion:"}</span>{" "}
                  {formData.eventType}
                </p>
                <p>
                  <span className="font-medium text-ink">{isHi ? "तारीख:" : "Date:"}</span>{" "}
                  {formData.dateFlexible
                    ? isHi
                      ? "तारीख अभी तय नहीं है"
                      : "Date not fixed yet"
                    : `${formData.eventDate} (${slotLabels[formData.slot || ""]?.[locale] || formData.slot})`}
                </p>
                {formData.guests && (
                  <p>
                    <span className="font-medium text-ink">{isHi ? "मेहमान:" : "Expected Guests:"}</span>{" "}
                    {formData.guests}
                  </p>
                )}
                {formData.selectedAddons && formData.selectedAddons.length > 0 && (
                  <p>
                    <span className="font-medium text-ink">{isHi ? "अतिरिक्त आवश्यकताएँ:" : "Add-ons:"}</span>{" "}
                    {formData.selectedAddons.join(", ")}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-1 text-ink/80 text-xs sm:text-sm">
                <p>
                  <span className="font-medium text-ink">{isHi ? "प्रवास अवधि:" : "Stay Duration:"}</span>{" "}
                  {formData.checkIn} &rarr; {formData.checkOut}
                </p>
                <p>
                  <span className="font-medium text-ink">{isHi ? "मेहमान व कमरे:" : "Occupancy:"}</span>{" "}
                  {formData.rooms} {isHi ? "कमरा/कमरे" : "room(s)"}, {formData.adults} {isHi ? "वयस्क" : "adult(s)"}
                  {formData.children > 0 && `, ${formData.children} ${isHi ? "बच्चे" : "children"}`}
                </p>
                {selectedRoom && (
                  <p>
                    <span className="font-medium text-ink">{isHi ? "कमरे का प्रकार:" : "Room Preference:"}</span>{" "}
                    {selectedRoom.name[locale]}
                  </p>
                )}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => onJumpToStep(2)}
            className="text-xs font-semibold text-[#b8893b] hover:underline"
          >
            {isHi ? "बदलें" : "Edit"}
          </button>
        </div>

        {/* Section 3: Contact */}
        <div className="flex items-start justify-between">
          <div className="space-y-1 text-xs sm:text-sm text-ink/80">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/50">
              {isHi ? "संपर्क विवरण" : "Contact Details"}
            </span>
            <p>
              <span className="font-medium text-ink">{isHi ? "नाम:" : "Name:"}</span> {formData.name}
            </p>
            <p className="font-mono">
              <span className="font-sans font-medium text-ink">{isHi ? "मोबाइल:" : "Phone:"}</span> +91{" "}
              {formData.phone}
            </p>
            {formData.email && (
              <p>
                <span className="font-medium text-ink">{isHi ? "ईमेल:" : "Email:"}</span> {formData.email}
              </p>
            )}
            {formData.message && (
              <p className="italic text-ink/70 max-w-sm line-clamp-2">
                &ldquo;{formData.message}&rdquo;
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onJumpToStep(3)}
            className="text-xs font-semibold text-[#b8893b] hover:underline"
          >
            {isHi ? "बदलें" : "Edit"}
          </button>
        </div>
      </div>

      {/* Consent Checkbox */}
      <div className="space-y-1.5">
        <div className="flex items-start gap-3">
          <input
            id="req-consent"
            type="checkbox"
            required
            checked={formData.consent}
            onChange={(e) => {
              updateFormData({ consent: e.target.checked });
              if (e.target.checked) setConsentError(false);
            }}
            className="mt-1 h-4 w-4 rounded border-black/20 text-[#3e0c16] focus:ring-[#3e0c16]"
          />
          <label htmlFor="req-consent" className="text-xs sm:text-sm text-ink/80 leading-relaxed cursor-pointer">
            {isHi ? (
              <>
                मैं इस अनुरोध के संबंध में आशा सेलिब्रेशन प्रबंधन द्वारा संपर्क किए जाने की सहमति देता/देती हूँ।{" "}
                <button
                  type="button"
                  onClick={() => setShowPrivacy(true)}
                  className="font-semibold text-[#b8893b] underline"
                >
                  गोपनीयता नीति देखें
                </button>
              </>
            ) : (
              <>
                I agree to be contacted by Asha Celebration management regarding this booking request.{" "}
                <button
                  type="button"
                  onClick={() => setShowPrivacy(true)}
                  className="font-semibold text-[#b8893b] underline"
                >
                  Read privacy notice
                </button>
              </>
            )}
          </label>
        </div>

        {consentError && (
          <p className="text-xs text-red-600 flex items-center gap-1 pl-7">
            <AlertCircle className="h-3 w-3" />
            <span>
              {isHi
                ? "आगे बढ़ने के लिए सहमति आवश्यक है।"
                : "Please consent to proceed with your booking request."}
            </span>
          </p>
        )}
      </div>

      {/* Turnstile Widget */}
      <Turnstile onToken={handleToken} />

      {/* Submission Errors */}
      {submissionError && (
        <div className="rounded-2xl border border-red-500/30 bg-red-50 p-4 text-xs sm:text-sm text-red-900 space-y-3">
          <div className="flex items-start gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
            <p>{submissionError.message}</p>
          </div>

          {/* Fallback buttons if server/network error */}
          {(submissionError.type === "network_error" || submissionError.type === "server_error") && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-red-200">
              <button
                type="button"
                onClick={onRetry}
                className="rounded-full bg-[#3e0c16] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B1220]"
              >
                {isHi ? "पुनः प्रयास करें" : "Retry Now"}
              </button>

              {showCallButton && (
                <a
                  href={`tel:+91${site.phone}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/20 bg-white px-4 py-2 text-xs font-semibold text-ink hover:bg-black/5"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{isHi ? "सीधे कॉल करें" : "Call Management"}</span>
                </a>
              )}

              {showWhatsappButton && (
                <a
                  href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
                    `Namaste Asha Celebration, I am requesting to book ${kindLabels[formData.kind]?.en || formData.kind}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" size={16} />
                  <span>{isHi ? "व्हाट्सएप करें" : "WhatsApp Us"}</span>
                </a>
              )}
            </div>
          )}
        </div>
      )}

      {/* Buttons */}
      <div className="pt-4 border-t border-black/10 flex items-center justify-between">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => onJumpToStep(3)}
          className="rounded-full border border-black/15 bg-white px-6 py-3 text-xs sm:text-sm font-medium text-ink hover:bg-black/5 transition disabled:opacity-50"
        >
          {isHi ? "पीछे जाएं" : "Back"}
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-[#3e0c16] px-8 py-3.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#5B1220] focus:ring-2 focus:ring-[#3e0c16] disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{isHi ? "अनुरोध भेजा जा रहा है..." : "Submitting Request..."}</span>
            </>
          ) : (
            <span>{isHi ? "अनुरोध सबमिट करें" : "Submit Request"}</span>
          )}
        </button>
      </div>

      {/* Privacy Modal */}
      <PrivacyModal isOpen={showPrivacy} onClose={() => setShowPrivacy(false)} locale={locale} />
    </form>
  );
}
