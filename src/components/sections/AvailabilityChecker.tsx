"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Calendar, Search, CheckCircle2, XCircle, ArrowRight, Loader2 } from "lucide-react";
import { checkAvailabilityAction } from "@/app/actions/booking";

export function AvailabilityChecker() {
  const t = useTranslations("booking");
  const locale = useLocale() as "en" | "hi";
  const isHi = locale === "hi";
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  // Form states
  const [venueSlug, setVenueSlug] = useState<"marriage-lawn" | "party-lawn">("marriage-lawn");
  const [slot, setSlot] = useState<"FULL_DAY" | "MORNING" | "EVENING">("FULL_DAY");

  // Set default date to 14 days from today
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 14);
  const defaultDateStr = defaultDate.toISOString().slice(0, 10);
  const [eventDate, setEventDate] = useState(defaultDateStr);

  // Result state
  const [result, setResult] = useState<{
    checked: boolean;
    isAvailable: boolean;
    message?: string;
  } | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        const res = await checkAvailabilityAction({
          venueSlug,
          eventDate,
          slot,
        });
        setResult({
          checked: true,
          isAvailable: res.isAvailable,
          message: res.isAvailable
            ? (isHi ? "यह तारीख उपलब्ध है! आप अपना आरक्षण जारी रख सकते हैं।" : "This date is available for reservation!")
            : (isHi ? "यह तारीख पहले से आरक्षित है। कृपया कोई अन्य तारीख चुनें।" : "This date is already reserved. Please select another date."),
        });
      } catch (err) {
        setResult({
          checked: true,
          isAvailable: false,
          message: isHi
            ? "उपलब्धता की जांच करने में असमर्थ। कृपया पुनः प्रयास करें।"
            : "Unable to verify date right now. Please try again.",
        });
      }
    });
  };

  const handleProceed = () => {
    router.push(`/booking?venue=${venueSlug}&date=${eventDate}&slot=${slot}`);
  };

  return (
    <div className="relative -mt-8 sm:-mt-10 z-20 max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-ivory border border-gold/30 rounded-[2px] shadow-sm p-6 sm:p-8">
        <div className="text-center mb-6">
          <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em] block mb-1">
            {isHi ? "त्वरित उपलब्धता जांच" : "Real-Time Date Verification"}
          </span>
          <h2 className="text-h3 font-heading font-normal text-ink">
            {isHi ? "शुभ तिथि की उपलब्धता जांचें" : "Check Auspicious Date Availability"}
          </h2>
          <p className="text-small font-light text-ink/70 mt-1">
            {isHi
              ? "डबल-बुकिंग मुक्त प्रणाली • सीधे डेटाबेस से रीयल-टाइम सत्यापन"
              : "Zero double-booking guarantee • Instant verification from our reservation ledger"}
          </p>
        </div>

        <form onSubmit={handleCheck} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Venue selector */}
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                {isHi ? "स्थल चुनें" : "Select Sanctuary"}
              </label>
              <select
                value={venueSlug}
                onChange={(e) => {
                  setVenueSlug(e.target.value as "marriage-lawn" | "party-lawn");
                  setResult(null);
                }}
                className="w-full h-11 px-3 text-xs uppercase tracking-wider rounded-[2px] border border-gold/30 bg-ivory-dark/40 text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              >
                <option value="marriage-lawn">
                  {isHi ? "मैरिज लॉन (विवाह लॉन)" : "Marriage Lawn"}
                </option>
                <option value="party-lawn">
                  {isHi ? "पार्टी लॉन" : "Party Lawn"}
                </option>
              </select>
            </div>

            {/* Date picker */}
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                {isHi ? "समारोह तिथि" : "Event Date"}
              </label>
              <input
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                value={eventDate}
                onChange={(e) => {
                  setEventDate(e.target.value);
                  setResult(null);
                }}
                className="w-full h-11 px-3 text-xs rounded-[2px] border border-gold/30 bg-ivory-dark/40 text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold font-sans"
                required
              />
            </div>

            {/* Slot selector */}
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1.5">
                {isHi ? "समय स्लॉट" : "Time Slot"}
              </label>
              <select
                value={slot}
                onChange={(e) => {
                  setSlot(e.target.value as any);
                  setResult(null);
                }}
                className="w-full h-11 px-3 text-xs uppercase tracking-wider rounded-[2px] border border-gold/30 bg-ivory-dark/40 text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
              >
                <option value="FULL_DAY">{isHi ? "पूरा दिन (Full Day)" : "Full Day (Grand Celebration)"}</option>
                <option value="EVENING">{isHi ? "संध्या (Evening)" : "Evening (6 PM - 12 AM)"}</option>
                <option value="MORNING">{isHi ? "प्रातः (Morning)" : "Morning (9 AM - 4 PM)"}</option>
              </select>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <div className="text-xs text-ink/65 font-light">
              <span>{isHi ? "चुना गया स्थल: " : "Checking availability for: "}</span>
              <strong className="text-ink font-medium">
                {venueSlug === "marriage-lawn"
                  ? (isHi ? "मैरिज लॉन" : "Marriage Lawn")
                  : (isHi ? "पार्टी लॉन" : "Party Lawn")}
              </strong>
            </div>

            <Button
              type="submit"
              disabled={isPending}
              variant="primary"
              size="default"
              className="w-full sm:w-auto min-w-[180px]"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin text-gold" />
                  <span>{isHi ? "जांच जारी..." : "Checking..."}</span>
                </>
              ) : (
                <>
                  <Search className="w-3.5 h-3.5 mr-2 text-gold-light" />
                  <span>{isHi ? "उपलब्धता जांचें" : "Verify Availability"}</span>
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Dynamic Verification Result */}
        {result && (
          <div
            className={`mt-5 p-4 rounded-[2px] border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-300 ${
              result.isAvailable
                ? "bg-forest/10 border-forest/30 text-ink"
                : "bg-maroon/10 border-maroon/30 text-ink"
            }`}
          >
            <div className="flex items-center gap-3">
              {result.isAvailable ? (
                <CheckCircle2 className="w-5 h-5 text-forest shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-maroon shrink-0" />
              )}
              <div>
                <p className="text-xs sm:text-sm font-medium">{result.message}</p>
                <p className="text-[11px] text-ink/70">
                  {eventDate} •{" "}
                  {slot === "FULL_DAY"
                    ? (isHi ? "पूरा दिन" : "Full Day")
                    : slot === "EVENING"
                    ? (isHi ? "संध्या" : "Evening")
                    : (isHi ? "प्रातः" : "Morning")}
                </p>
              </div>
            </div>

            {result.isAvailable ? (
              <Button
                onClick={handleProceed}
                variant="primary"
                size="sm"
                className="w-full sm:w-auto shrink-0 gap-1.5"
              >
                <span>{isHi ? "तारीख बुक करें" : "Reserve This Date"}</span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-light" />
              </Button>
            ) : (
              <Button
                onClick={() => setResult(null)}
                variant="outline"
                size="sm"
                className="w-full sm:w-auto shrink-0"
              >
                <span>{isHi ? "अन्य तिथि चुनें" : "Choose Another Date"}</span>
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
