// src/app/[locale]/track/TrackRequestClient.tsx
"use client";

import React, { useState, useEffect } from "react";
import { Search, Loader2, AlertCircle, CheckCircle2, Circle, MessageSquareQuote, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Link } from "@/i18n/routing";
import type { Locale } from "@/data/site-content";
import { site, isPlaceholder } from "@/data/site-content";
import { trackEvent } from "@/lib/analytics";

interface TrackRequestClientProps {
  locale: Locale;
  initialRef?: string;
  initialLast4?: string;
}

const TIMELINE_STEPS = [
  {
    key: "received",
    statuses: ["new", "received"],
    title: { en: "1. Request Received", hi: "1. अनुरोध प्राप्त हुआ" },
    desc: {
      en: "Your booking enquiry is securely logged and assigned to our venue desk.",
      hi: "आपका अनुरोध सफलतापूर्वक दर्ज हो गया है और प्रबंधन को आवंटित किया गया है।",
    },
  },
  {
    key: "contacted",
    statuses: ["contacted"],
    title: { en: "2. Contacted by Manager", hi: "2. प्रबंधन द्वारा संपर्क" },
    desc: {
      en: "Our team has connected to discuss occasion scope, timings, and availability.",
      hi: "हमारी टीम ने आपसे संपर्क कर तिथियों व प्राथमिक आवश्यकताओं पर चर्चा की है।",
    },
  },
  {
    key: "visit_scheduled",
    statuses: ["visit_scheduled"],
    title: { en: "3. Site Visit Scheduled", hi: "3. परिसर भ्रमण निर्धारित" },
    desc: {
      en: "A personal walkthrough of lawns, mandap spaces, and rooms is arranged.",
      hi: "लॉन, स्टेज और कमरों के प्रत्यक्ष मुआयने हेतु विजिट निर्धारित की गई है।",
    },
  },
  {
    key: "quote_shared",
    statuses: ["quote_shared"],
    title: { en: "4. Quote & Proposal Shared", hi: "4. कोटेशन व प्रस्ताव साझा" },
    desc: {
      en: "Custom pricing proposal and catering/decor options sent for review.",
      hi: "आपकी आवश्यकताओं के अनुसार दर सूची और पैकेज विवरण साझा किया गया है।",
    },
  },
  {
    key: "confirmed",
    statuses: ["confirmed"],
    title: { en: "5. Booking Confirmed", hi: "5. बुकिंग की पुष्टि" },
    desc: {
      en: "Token advance received. Venue dates are exclusively locked for your celebration.",
      hi: "अग्रिम टोकन जमा होने के साथ आपके उत्सव की तारीखें निश्चित कर दी गई हैं।",
    },
  },
];

const STATUS_ORDER: Record<string, number> = {
  new: 0,
  received: 0,
  contacted: 1,
  visit_scheduled: 2,
  quote_shared: 3,
  confirmed: 4,
};

const KIND_NAMES: Record<string, { en: string; hi: string }> = {
  marriage_lawn: { en: "Marriage Lawn", hi: "मैरिज लॉन" },
  party_lawn: { en: "Party Lawn", hi: "पार्टी लॉन" },
  hotel: { en: "Hotel & Guest Suites", hi: "होटल व कमरे" },
};

export function TrackRequestClient({ locale, initialRef = "", initialLast4 = "" }: TrackRequestClientProps) {
  const isHi = locale === "hi";

  const [ref, setRef] = useState(initialRef);
  const [last4, setLast4] = useState(initialLast4);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [result, setResult] = useState<{
    status: string;
    kind: string;
    publicNote: string | null;
  } | null>(null);

  useEffect(() => {
    trackEvent("track_view", { hasInitialRef: Boolean(initialRef) });
    if (initialRef && initialLast4 && initialLast4.length === 4) {
      handleTrack(initialRef, initialLast4);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleTrack = async (targetRef: string, targetLast4: string) => {
    const cleanRef = targetRef.trim().toUpperCase();
    const cleanLast4 = targetLast4.trim();

    if (!cleanRef || cleanLast4.length !== 4) {
      setErrorMessage(
        isHi
          ? "कृपया मान्य संदर्भ कोड (उदा. AC-123456) और मोबाइल के अंतिम 4 अंक दर्ज करें।"
          : "Please enter your reference ID and the last 4 digits of your phone."
      );
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setResult(null);

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
    if (!supabaseUrl || !anonKey) {
      setErrorMessage(
        isHi
          ? "कॉन्फ़िगरेशन त्रुटि। कृपया सीधे संपर्क करें।"
          : "Missing service configuration. Please contact us directly."
      );
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch(`${supabaseUrl}/functions/v1/track-request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
        body: JSON.stringify({
          ref: cleanRef,
          last4: cleanLast4,
        }),
      });

      if (res.status === 404) {
        setErrorMessage(
          isHi
            ? "इस संदर्भ कोड और मोबाइल नंबर से कोई अनुरोध नहीं मिला। कृपया जांच कर पुनः प्रयास करें।"
            : "No booking request found with this reference and mobile number. Please check and try again."
        );
        setIsLoading(false);
        return;
      }

      if (res.status === 429) {
        setErrorMessage(
          isHi
            ? "बहुत सारे अनुरोध दर्ज हुए हैं। कृपया कुछ समय बाद पुनः प्रयास करें।"
            : "Too many track requests. Please wait a while before trying again."
        );
        setIsLoading(false);
        return;
      }

      if (!res.ok) {
        throw new Error("Track request failed");
      }

      const data = await res.json();
      setResult(data);
      setIsLoading(false);
    } catch (e) {
      console.warn("Track error:", e);
      setErrorMessage(
        isHi
          ? "अनुरोध की स्थिति जांचते समय तकनीकी समस्या आई। कृपया पुनः प्रयास करें।"
          : "Could not retrieve status due to a connection error. Please try again."
      );
      setIsLoading(false);
    }
  };

  const onSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    handleTrack(ref, last4);
  };

  const currentStepIndex = result ? (STATUS_ORDER[result.status] ?? 0) : -1;
  const isCancelledOrRejected = result?.status === "cancelled" || result?.status === "rejected";

  const showCallButton = !isPlaceholder(site.phone);
  const showWhatsappButton = !isPlaceholder(site.whatsapp);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="text-center space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8893b]">
          {isHi ? "अनुरोध स्थिति ट्रैकिंग" : "Request Status Concierge"}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
          {isHi ? "अपने अनुरोध की स्थिति देखें" : "Track Your Booking Request"}
        </h1>
        <p className="text-xs sm:text-sm text-ink/70 max-w-md mx-auto leading-relaxed">
          {isHi
            ? "अपने बुकिंग संदर्भ कोड (AC-... या AR-...) और पंजीकृत मोबाइल नंबर के अंतिम 4 अंक दर्ज करें।"
            : "Enter your reference code (AC-... / AR-...) and the last 4 digits of your registered phone."}
        </p>
      </div>

      {/* Search Card */}
      <form
        onSubmit={onSubmitForm}
        className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8 space-y-4 shadow-none"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <label
              htmlFor="track-ref"
              className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5"
            >
              {isHi ? "संदर्भ कोड (Reference Code)" : "Reference ID"} <span className="text-red-500">*</span>
            </label>
            <input
              id="track-ref"
              type="text"
              required
              value={ref}
              onChange={(e) => setRef(e.target.value.toUpperCase())}
              placeholder="e.g. AC-3N8WU5"
              className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm font-mono tracking-wider outline-none transition focus:border-[#3e0c16]"
            />
          </div>

          <div>
            <label
              htmlFor="track-phone"
              className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5"
            >
              {isHi ? "मोबाइल के अंतिम 4 अंक" : "Last 4 Digits of Phone"} <span className="text-red-500">*</span>
            </label>
            <input
              id="track-phone"
              type="tel"
              required
              maxLength={4}
              pattern="\d{4}"
              value={last4}
              onChange={(e) => setLast4(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="e.g. 4321"
              className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm font-mono tracking-wider outline-none transition focus:border-[#3e0c16]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-full bg-[#3e0c16] px-8 py-3.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#5B1220] focus:ring-2 focus:ring-[#3e0c16] disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{isHi ? "जांच की जा रही है..." : "Checking Status..."}</span>
            </>
          ) : (
            <>
              <Search className="h-4 w-4" />
              <span>{isHi ? "अनुरोध की स्थिति देखें" : "Track Request Status"}</span>
            </>
          )}
        </button>

        {errorMessage && (
          <div className="rounded-xl border border-red-500/30 bg-red-50 p-4 text-xs text-red-900 flex items-start gap-2.5 animate-in fade-in">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}
      </form>

      {/* Result Card */}
      {result && (
        <div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8 space-y-6 shadow-none animate-in fade-in duration-300">
          {/* Header Summary */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-black/10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/50">
                {isHi ? "अनुरोध विवरण" : "Request Summary"}
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                {KIND_NAMES[result.kind]?.[locale] || result.kind}
              </h2>
            </div>
            <div className="rounded-full bg-[#FAF5EC] px-3 py-1 text-xs font-mono font-bold text-[#3e0c16] border border-[#b8893b]/30">
              {ref}
            </div>
          </div>

          {/* Cancelled / Rejected Notice */}
          {isCancelledOrRejected && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-50 p-4 text-xs sm:text-sm text-amber-900 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
              <div>
                <p className="font-semibold">
                  {isHi ? "अनुरोध निरस्त या अनुपलब्ध" : "Request Cancelled or Declined"}
                </p>
                <p className="text-xs text-amber-800 mt-0.5 leading-relaxed">
                  {isHi
                    ? "यह अनुरोध वर्तमान में सक्रिय नहीं है। अधिक जानकारी या वैकल्पिक तिथियों के लिए सीधे संपर्क करें।"
                    : "This booking request is currently closed. Please contact our manager for alternative dates."}
                </p>
              </div>
            </div>
          )}

          {/* Public Team Note */}
          {result.publicNote && (
            <div className="rounded-2xl border border-[#b8893b]/30 bg-[#FAF5EC] p-4 text-xs sm:text-sm text-ink space-y-1.5">
              <div className="flex items-center gap-2 text-[#3e0c16] font-semibold text-xs">
                <MessageSquareQuote className="h-4 w-4 text-[#b8893b]" />
                <span>{isHi ? "प्रबंधन की ओर से संदेश:" : "Note from Asha Celebration Team:"}</span>
              </div>
              <p className="italic text-ink/80 leading-relaxed pl-6">{result.publicNote}</p>
            </div>
          )}

          {/* Vertical Timeline */}
          {!isCancelledOrRejected && (
            <div className="space-y-0 relative pl-4 sm:pl-6 before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-black/10">
              {TIMELINE_STEPS.map((step, idx) => {
                const isPassed = idx < currentStepIndex;
                const isCurrent = idx === currentStepIndex;
                const isUpcoming = idx > currentStepIndex;

                return (
                  <div key={step.key} className="relative pb-6 last:pb-1 group">
                    {/* Node Dot */}
                    <div
                      className={`absolute -left-4 sm:-left-6 top-1 grid h-5 w-5 place-items-center rounded-full border transition-all ${
                        isCurrent
                          ? "border-[#3e0c16] bg-[#3e0c16] text-white ring-4 ring-[#3e0c16]/15"
                          : isPassed
                          ? "border-[#b8893b] bg-[#b8893b] text-white"
                          : "border-black/20 bg-white text-ink/20"
                      }`}
                    >
                      {isPassed ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : isCurrent ? (
                        <Circle className="h-2.5 w-2.5 fill-white stroke-none" />
                      ) : (
                        <Circle className="h-2 w-2 stroke-[1.5]" />
                      )}
                    </div>

                    <div className="pl-4">
                      <div className="flex items-center gap-2">
                        <h4
                          className={`font-serif text-base sm:text-lg font-semibold ${
                            isCurrent
                              ? "text-[#3e0c16]"
                              : isPassed
                              ? "text-ink"
                              : "text-ink/40"
                          }`}
                        >
                          {step.title[locale]}
                        </h4>
                        {isCurrent && (
                          <span className="rounded-full bg-[#3e0c16]/10 px-2 py-0.5 text-[10px] font-semibold text-[#3e0c16] border border-[#3e0c16]/20">
                            {isHi ? "वर्तमान स्थिति" : "Current Status"}
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-xs mt-0.5 leading-relaxed ${
                          isCurrent
                            ? "text-ink/80"
                            : isPassed
                            ? "text-ink/65"
                            : "text-ink/35"
                        }`}
                      >
                        {step.desc[locale]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Fallback Help / Assistance */}
          <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-ink/70">
              {isHi ? "क्या आपको सहायता चाहिए?" : "Need immediate assistance with this booking?"}
            </span>
            <div className="flex gap-2">
              {showCallButton && (
                <a
                  href={`tel:+91${site.phone}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-3.5 py-1.5 font-medium text-ink hover:bg-black/5"
                >
                  <Phone className="h-3 w-3" />
                  <span>{isHi ? "कॉल करें" : "Call Us"}</span>
                </a>
              )}
              {showWhatsappButton && (
                <a
                  href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
                    `Namaste Asha Celebration, tracking reference ${ref}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-1.5 font-medium text-white hover:opacity-90"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" size={16} />
                  <span>{isHi ? "व्हाट्सएप" : "WhatsApp"}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Back to Home Link */}
      <div className="text-center pt-2">
        <Link
          href="/"
          className="text-xs uppercase tracking-[0.16em] text-[#b8893b] hover:text-[#3e0c16] transition-colors font-medium"
        >
          &larr; {isHi ? "मुख्य पृष्ठ पर लौटें" : "Return to Home Page"}
        </Link>
      </div>
    </div>
  );
}
