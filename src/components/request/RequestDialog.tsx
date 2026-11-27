// src/components/request/RequestDialog.tsx
"use client";

import React, { useState, useEffect, useCallback } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { Locale } from "@/data/site-content";
import { site } from "@/data/site-content";
import { trackEvent } from "@/lib/analytics";
import { BookingRequestSchema } from "@/lib/request-schema";
import { StepWhat } from "./StepWhat";
import { StepDetails } from "./StepDetails";
import { StepContact } from "./StepContact";
import { StepReview } from "./StepReview";
import { SuccessPanel } from "./SuccessPanel";
import type { RequestFormData, WizardStep, OpenRequestOptions } from "./types";

interface RequestDialogProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
  prefill?: OpenRequestOptions | null;
  savedFormData: RequestFormData;
  onSaveFormData: (data: RequestFormData) => void;
}

const STEP_TITLES = {
  1: { en: "Space", hi: "स्थान" },
  2: { en: "Details", hi: "विवरण" },
  3: { en: "Contact", hi: "संपर्क" },
  4: { en: "Review", hi: "समीक्षा" },
};

export function RequestDialog({
  isOpen,
  onClose,
  locale,
  prefill,
  savedFormData,
  onSaveFormData,
}: RequestDialogProps) {
  const isHi = locale === "hi";

  // Initial step: Step 2 if kind is prefilled, else Step 1
  const [currentStep, setCurrentStep] = useState<WizardStep>(() => {
    return prefill?.kind ? 2 : 1;
  });

  const [formData, setFormData] = useState<RequestFormData>(savedFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<{ type: string; message: string } | null>(null);
  const [serverSlotError, setServerSlotError] = useState<string | undefined>(undefined);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  // Sync prefill on open
  useEffect(() => {
    if (isOpen) {
      trackEvent("request_open", {
        kind: prefill?.kind || formData.kind,
        step: prefill?.kind ? 2 : 1,
      });

      if (prefill) {
        setFormData((prev) => ({
          ...prev,
          kind: prefill.kind || prev.kind,
          eventType: prefill.eventType || prev.eventType,
          eventDate: prefill.date || prev.eventDate,
          roomTypeSlug: prefill.roomSlug || prev.roomTypeSlug,
          guests: prefill.guests || prev.guests,
          message: prefill.message || prev.message,
        }));
        if (prefill.kind) {
          setCurrentStep(2);
        }
      }
    } else {
      // Persist state when closing
      onSaveFormData(formData);
    }
  }, [isOpen, prefill]); // eslint-disable-line react-hooks/exhaustive-deps

  const updateFormData = useCallback((partial: Partial<RequestFormData>) => {
    setFormData((prev) => {
      let changed = false;
      for (const [k, v] of Object.entries(partial)) {
        if ((prev as any)[k] !== v) {
          changed = true;
          break;
        }
      }
      if (!changed) return prev;
      return { ...prev, ...partial };
    });
    // Clear field-specific errors
    setErrors((prev) => {
      let hasErrorForField = false;
      for (const k of Object.keys(partial)) {
        if (prev[k]) {
          hasErrorForField = true;
          break;
        }
      }
      if (!hasErrorForField) return prev;
      const copy = { ...prev };
      for (const k of Object.keys(partial)) {
        delete copy[k];
      }
      return copy;
    });
  }, []);

  // Validate Step 2
  const validateStep2 = (): boolean => {
    const errs: Record<string, string> = {};

    if (formData.kind === "marriage_lawn" || formData.kind === "party_lawn") {
      if (!formData.eventType || !formData.eventType.trim()) {
        errs.eventType = isHi ? "कृपया आयोजन का प्रकार चुनें।" : "Please select an event type.";
      }
      if (!formData.dateFlexible) {
        if (!formData.eventDate) {
          errs.eventDate = isHi ? "कृपया उत्सव की तारीख चुनें।" : "Please select an event date.";
        }
        if (!formData.slot) {
          errs.slot = isHi ? "कृपया समय स्लॉट चुनें।" : "Please select a time slot.";
        }
      }
      if (formData.guests && (formData.guests < 10 || formData.guests > 10000)) {
        errs.guests = isHi ? "मेहमानों की संख्या 10 से 10,000 के बीच होनी चाहिए।" : "Guests must be between 10 and 10,000.";
      }
    } else if (formData.kind === "hotel") {
      const today = new Date().toISOString().slice(0, 10);
      if (!formData.checkIn) {
        errs.checkIn = isHi ? "चेक-इन तिथि आवश्यक है।" : "Check-in date is required.";
      } else if (formData.checkIn < today) {
        errs.checkIn = isHi ? "चेक-इन तिथि भूतकाल में नहीं हो सकती।" : "Check-in cannot be in the past.";
      }

      if (!formData.checkOut) {
        errs.checkOut = isHi ? "चेक-आउट तिथि आवश्यक है।" : "Check-out date is required.";
      } else if (formData.checkIn && formData.checkOut <= formData.checkIn) {
        errs.checkOut = isHi ? "चेक-आउट तिथि चेक-इन के बाद की होनी चाहिए।" : "Check-out must be after check-in.";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Validate Step 3
  const validateStep3 = (): boolean => {
    const errs: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = isHi ? "कृपया अपना नाम दर्ज करें (कम से कम 2 अक्षर)।" : "Please enter your name (min 2 characters).";
    }
    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      errs.phone = isHi
        ? "मान्य 10 अंकों का मोबाइल नंबर दर्ज करें (6-9 से शुरू)।"
        : "Enter a valid 10-digit Indian mobile number.";
    }
    if (formData.email && formData.email.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        errs.email = isHi ? "अमान्य ईमेल पता।" : "Invalid email address.";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleBlurField = (field: string) => {
    if (field === "name") {
      if (!formData.name.trim() || formData.name.trim().length < 2) {
        setErrors((p) => ({
          ...p,
          name: isHi ? "कृपया अपना नाम दर्ज करें (कम से कम 2 अक्षर)।" : "Please enter your name (min 2 characters).",
        }));
      }
    } else if (field === "phone") {
      if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
        setErrors((p) => ({
          ...p,
          phone: isHi
            ? "मान्य 10 अंकों का मोबाइल नंबर दर्ज करें (6-9 से शुरू)।"
            : "Enter a valid 10-digit Indian mobile number.",
        }));
      }
    } else if (field === "email") {
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        setErrors((p) => ({
          ...p,
          email: isHi ? "अमान्य ईमेल पता।" : "Invalid email address.",
        }));
      }
    }
  };

  const goToStep = (step: WizardStep) => {
    setCurrentStep(step);
    trackEvent("request_step", { step, kind: formData.kind });
  };

  const handleNextFrom1 = () => {
    goToStep(2);
  };

  const handleNextFrom2 = () => {
    if (validateStep2()) {
      goToStep(3);
    }
  };

  const handleNextFrom3 = () => {
    if (validateStep3()) {
      goToStep(4);
    }
  };

  // Submit via Supabase Edge Function `submit-request`
  const handleSubmit = async () => {
    // 1. Honeypot check
    if (formData.website && formData.website.trim().length > 0) {
      return; // Silent bot reject
    }

    // 2. Validate with shared Zod schema
    const payload: Record<string, unknown> = {
      kind: formData.kind,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email?.trim() || undefined,
      locale,
      message: [
        formData.message?.trim(),
        formData.selectedAddons && formData.selectedAddons.length > 0
          ? `Addons: ${formData.selectedAddons.join(", ")}`
          : undefined,
      ]
        .filter(Boolean)
        .join("\n\n") || undefined,
      website: formData.website || undefined,
      turnstileToken: formData.turnstileToken || undefined,
    };

    if (formData.kind === "marriage_lawn" || formData.kind === "party_lawn") {
      payload.eventType = formData.eventType;
      payload.dateFlexible = formData.dateFlexible;
      if (!formData.dateFlexible) {
        payload.eventDate = formData.eventDate;
        payload.slot = formData.slot;
      }
      if (formData.guests) {
        payload.guests = Number(formData.guests);
      }
    } else if (formData.kind === "hotel") {
      payload.checkIn = formData.checkIn;
      payload.checkOut = formData.checkOut;
      payload.adults = Number(formData.adults);
      payload.children = Number(formData.children);
      payload.rooms = Number(formData.rooms);
      if (formData.roomTypeSlug) {
        payload.roomTypeSlug = formData.roomTypeSlug;
      }
    }

    const zodResult = BookingRequestSchema.safeParse(payload);
    if (!zodResult.success) {
      const fieldErrors = zodResult.error.flatten().fieldErrors;
      const formatted: Record<string, string> = {};
      for (const [k, v] of Object.entries(fieldErrors)) {
        formatted[k] = v?.[0] || "Invalid value";
      }
      setErrors(formatted);

      // Jump to step with first error
      if (formatted.eventType || formatted.eventDate || formatted.slot || formatted.guests || formatted.checkIn || formatted.checkOut) {
        setCurrentStep(2);
      } else if (formatted.name || formatted.phone || formatted.email) {
        setCurrentStep(3);
      }
      return;
    }

    setIsSubmitting(true);
    setSubmissionError(null);
    setServerSlotError(undefined);
    trackEvent("request_submit", { kind: formData.kind });

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
    if (!supabaseUrl || !anonKey) {
      setIsSubmitting(false);
      setSubmissionError({
        type: "network_error",
        message: isHi
          ? "कॉन्फ़िगरेशन त्रुटि। कृपया सीधे फोन या व्हाट्सएप से संपर्क करें।"
          : "Missing configuration. Please contact us directly via call or WhatsApp.",
      });
      return;
    }

    try {
      const res = await fetch(`${supabaseUrl}/functions/v1/submit-request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.status === 422) {
        // Validation errors returned by server
        const data = await res.json().catch(() => ({}));
        const fieldErrors = data.details || {};
        const formatted: Record<string, string> = {};
        for (const [k, v] of Object.entries(fieldErrors)) {
          formatted[k] = Array.isArray(v) ? (v[0] as string) : String(v);
        }
        setErrors(formatted);
        if (formatted.eventType || formatted.eventDate || formatted.slot || formatted.guests || formatted.checkIn || formatted.checkOut) {
          setCurrentStep(2);
        } else if (formatted.name || formatted.phone || formatted.email) {
          setCurrentStep(3);
        }
        setIsSubmitting(false);
        trackEvent("request_error", { status: 422, reason: "validation_error" });
        return;
      }

      if (res.status === 409) {
        // Slot/Room conflict
        setIsSubmitting(false);
        setServerSlotError(
          isHi
            ? "चुनी गई तारीख व स्लॉट या कमरे अब उपलब्ध नहीं हैं। कृपया अन्य तारीख या स्लॉट चुनें।"
            : "The selected date, slot, or room is no longer available. Please select another option."
        );
        setCurrentStep(2);
        trackEvent("request_error", { status: 409, reason: "slot_conflict" });
        return;
      }

      if (res.status === 429) {
        setIsSubmitting(false);
        setSubmissionError({
          type: "rate_limited",
          message: isHi
            ? "बहुत सारे अनुरोध दर्ज हुए हैं। कृपया कुछ मिनट प्रतीक्षा करें और फिर पुनः प्रयास करें।"
            : "Too many requests. Please wait a few minutes before trying again.",
        });
        trackEvent("request_error", { status: 429, reason: "rate_limited" });
        return;
      }

      if (res.status === 400) {
        setIsSubmitting(false);
        setSubmissionError({
          type: "bot_check",
          message: isHi
            ? "सुरक्षा जांच विफल रही। कृपया पुनः प्रयास करें।"
            : "Verification check failed. Please retry submission.",
        });
        trackEvent("request_error", { status: 400, reason: "bot_check" });
        return;
      }

      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }

      const resData = await res.json();
      const generatedRef = resData.ref || `AC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

      setSubmittedRef(generatedRef);
      setIsSubmitting(false);
      trackEvent("request_success", { ref: generatedRef, kind: formData.kind });
    } catch (err) {
      console.warn("Submission failed:", err);
      setIsSubmitting(false);
      setSubmissionError({
        type: "network_error",
        message: isHi
          ? "तकनीकी त्रुटि के कारण अनुरोध नहीं भेजा जा सका। आप पुनः प्रयास कर सकते हैं या सीधे फोन/व्हाट्सएप पर संपर्क कर सकते हैं।"
          : "We encountered a network issue submitting your request. Please retry, or reach us directly via call or WhatsApp.",
      });
      trackEvent("request_error", { status: 500, reason: "network_error" });
    }
  };

  const handleClose = () => {
    onSaveFormData(formData);
    onClose();
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <Dialog.Portal>
        {/* Overlay */}
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" />

        {/* Content Panel: Desktop Slide-over (max 520px) | Mobile Bottom Sheet (92svh) */}
        <Dialog.Content
          aria-describedby="req-dialog-desc"
          className="fixed z-50 flex flex-col bg-[#FAF5EC] border-black/10 shadow-none outline-none
            bottom-0 left-0 right-0 h-[92svh] rounded-t-[32px] border-t
            md:bottom-0 md:top-0 md:right-0 md:left-auto md:h-full md:w-full md:max-w-[520px] md:rounded-none md:border-l md:border-t-0
            animate-in slide-in-from-bottom md:slide-in-from-right duration-300"
        >
          {/* Mobile Drag Handle */}
          <div className="pt-3 pb-1 md:hidden flex justify-center shrink-0">
            <div className="h-1.5 w-12 rounded-full bg-black/20" />
          </div>

          {/* Top Bar / Header */}
          <div className="flex items-center justify-between px-6 pt-4 pb-4 border-b border-black/10 shrink-0">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b8893b]">
                {site.name}
              </span>
              <Dialog.Title className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                {isHi ? "बुकिंग अनुरोध" : "Booking Request"}
              </Dialog.Title>
            </div>

            <Dialog.Close asChild>
              <button
                type="button"
                className="grid h-9 w-9 place-items-center rounded-full border border-black/15 text-ink/70 hover:bg-black/5 hover:text-ink transition"
                aria-label={isHi ? "बंद करें" : "Close dialog"}
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          <p id="req-dialog-desc" className="sr-only">
            Unified booking request modal for Marriage Lawn, Party Lawn, and Hotel rooms at Asha Celebration.
          </p>

          {/* Progress Bar (Visible only before success) */}
          {!submittedRef && (
            <div className="px-6 py-3 border-b border-black/5 bg-white shrink-0">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-ink/60">
                  {isHi ? `चरण ${currentStep} / 4` : `Step ${currentStep} of 4`}:{" "}
                  <strong className="text-ink font-semibold">{STEP_TITLES[currentStep][locale]}</strong>
                </span>
                <span className="text-[11px] text-[#b8893b] font-semibold">{currentStep * 25}%</span>
              </div>
              <div className="h-1 w-full rounded-full bg-black/5 overflow-hidden">
                <div
                  className="h-full bg-[#3e0c16] transition-all duration-300 ease-out"
                  style={{ width: `${currentStep * 25}%` }}
                />
              </div>
            </div>
          )}

          {/* Scrollable Form Body */}
          <div className="flex-1 overflow-y-auto px-6 py-6 overscroll-contain">
            {submittedRef ? (
              <SuccessPanel
                locale={locale}
                refNumber={submittedRef}
                formData={formData}
                onClose={handleClose}
              />
            ) : (
              <>
                {currentStep === 1 && (
                  <StepWhat
                    locale={locale}
                    selectedKind={formData.kind}
                    onSelectKind={(k) => updateFormData({ kind: k })}
                    onNext={handleNextFrom1}
                  />
                )}

                {currentStep === 2 && (
                  <StepDetails
                    locale={locale}
                    formData={formData}
                    updateFormData={updateFormData}
                    errors={errors}
                    onNext={handleNextFrom2}
                    onBack={() => goToStep(1)}
                    serverSlotError={serverSlotError}
                  />
                )}

                {currentStep === 3 && (
                  <StepContact
                    locale={locale}
                    formData={formData}
                    updateFormData={updateFormData}
                    errors={errors}
                    onBlurField={handleBlurField}
                    onNext={handleNextFrom3}
                    onBack={() => goToStep(2)}
                  />
                )}

                {currentStep === 4 && (
                  <StepReview
                    locale={locale}
                    formData={formData}
                    updateFormData={updateFormData}
                    onJumpToStep={goToStep}
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                    submissionError={submissionError}
                    onRetry={handleSubmit}
                  />
                )}
              </>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
