"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "@/i18n/routing";
import { Button } from "@/components/ui/Button";
import { Calendar, Search, CheckCircle2, XCircle, ArrowRight, Loader2 } from "lucide-react";
import { checkAvailabilityAction } from "@/app/actions/booking";
import { type Locale } from "@/data/site-content";

export function QuickCheck({ locale }: { locale: Locale }) {
  const isHi = locale === "hi";
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [venueSlug, setVenueSlug] = useState<"marriage-lawn" | "party-lawn">("marriage-lawn");
  const [slot, setSlot] = useState<"FULL_DAY" | "MORNING" | "EVENING">("FULL_DAY");

  // Default date: 14 days ahead
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 14);
  const [eventDate, setEventDate] = useState(defaultDate.toISOString().slice(0, 10));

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
            ? (isHi ? "यह तिथि उपलब्ध है! आप अपना आरक्षण जारी रख सकते हैं।" : "This date is available for celebration!")
            : (isHi ? "यह तिथि पहले से आरक्षित है। कृपया कोई अन्य तिथि चुनें।" : "This date is already reserved. Please pick another date."),
        });
      } catch (err) {
        setResult({
          checked: true,
          isAvailable: false,
          message: isHi
            ? "उपलब्धता जांचने में असमर्थ। कृपया पुनः प्रयास करें।"
            : "Unable to verify availability right now. Please try again.",
        });
      }
    });
  };

  const handleProceed = () => {
    router.push(`/booking?venue=${venueSlug}&date=${eventDate}&slot=${slot}`);
  };

  return (
    <div className="w-full rounded-[2px] border border-gold/30 bg-maroon-dark/85 backdrop-blur-md p-4 sm:p-5 shadow-2xl">
      <form onSubmit={handleCheck} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        {/* Sanctuary selector */}
        <div className="lg:col-span-3">
          <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light mb-1.5">
            {isHi ? "स्थल चुनें" : "Sanctuary"}
          </label>
          <select
            value={venueSlug}
            onChange={(e) => {
              setVenueSlug(e.target.value as "marriage-lawn" | "party-lawn");
              setResult(null);
            }}
            className="w-full h-11 px-3 text-xs uppercase tracking-wider rounded-[2px] border border-gold/40 bg-maroon/60 text-ivory focus:outline-none focus:border-gold-light font-medium"
          >
            <option value="marriage-lawn">{isHi ? "मैरिज लॉन" : "Marriage Lawn"}</option>
            <option value="party-lawn">{isHi ? "पार्टी लॉन" : "Party Lawn"}</option>
          </select>
        </div>

        {/* Date picker */}
        <div className="lg:col-span-3">
          <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light mb-1.5">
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
            className="w-full h-11 px-3 text-xs rounded-[2px] border border-gold/40 bg-maroon/60 text-ivory focus:outline-none focus:border-gold-light font-sans"
            required
          />
        </div>

        {/* Slot selector */}
        <div className="lg:col-span-3">
          <label className="block text-[11px] font-medium uppercase tracking-[0.16em] text-gold-light mb-1.5">
            {isHi ? "समय स्लॉट" : "Time Slot"}
          </label>
          <select
            value={slot}
            onChange={(e) => {
              setSlot(e.target.value as any);
              setResult(null);
            }}
            className="w-full h-11 px-3 text-xs uppercase tracking-wider rounded-[2px] border border-gold/40 bg-maroon/60 text-ivory focus:outline-none focus:border-gold-light font-medium"
          >
            <option value="FULL_DAY">{isHi ? "पूरा दिन" : "Full Day"}</option>
            <option value="EVENING">{isHi ? "संध्या (6 PM - 12 AM)" : "Evening (6 PM - 12 AM)"}</option>
            <option value="MORNING">{isHi ? "प्रातः (9 AM - 4 PM)" : "Morning (9 AM - 4 PM)"}</option>
          </select>
        </div>

        {/* Check Button */}
        <div className="lg:col-span-3">
          <Button
            type="submit"
            disabled={isPending}
            variant="gold"
            size="default"
            className="w-full h-11 justify-center !bg-gold !text-maroon-dark hover:!bg-gold-light font-semibold"
          >
            {isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                <span>{isHi ? "जांच जारी..." : "Checking..."}</span>
              </>
            ) : (
              <>
                <Search className="w-3.5 h-3.5 mr-2" />
                <span>{isHi ? "उपलब्धता जांचें" : "Check Availability"}</span>
              </>
            )}
          </Button>
        </div>
      </form>

      {/* Result banner */}
      {result && (
        <div
          className={`mt-3.5 p-3 sm:p-4 rounded-[2px] border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs transition-all ${
            result.isAvailable
              ? "bg-forest/20 border-forest/40 text-ivory"
              : "bg-maroon/40 border-maroon/60 text-ivory"
          }`}
        >
          <div className="flex items-center gap-2.5">
            {result.isAvailable ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
            )}
            <p className="font-medium">{result.message}</p>
          </div>

          {result.isAvailable ? (
            <Button
              onClick={handleProceed}
              variant="primary"
              size="sm"
              className="w-full sm:w-auto shrink-0 !bg-gold !text-maroon-dark hover:!bg-gold-light font-semibold"
            >
              <span>{isHi ? "आरक्षण करें" : "Reserve Date"}</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          ) : (
            <Button
              onClick={() => setResult(null)}
              variant="outline"
              size="sm"
              className="w-full sm:w-auto shrink-0 !text-ivory !border-ivory/40"
            >
              <span>{isHi ? "अन्य तिथि चुनें" : "Pick Other Date"}</span>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
