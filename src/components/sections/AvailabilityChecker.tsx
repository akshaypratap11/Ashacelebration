"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Card } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Badge } from "@/ui/Badge";
import { Calendar, Search, CheckCircle2, XCircle, ArrowRight, Loader2 } from "lucide-react";
import { checkAvailabilityAction } from "@/app/actions/booking";

export function AvailabilityChecker() {
  const t = useTranslations("booking");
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
          message: res.isAvailable ? t("dateAvailable") : t("dateBooked"),
        });
      } catch (err) {
        setResult({
          checked: true,
          isAvailable: false,
          message: "Unable to verify date right now. Please try again.",
        });
      }
    });
  };

  const handleProceed = () => {
    router.push(`/booking?venue=${venueSlug}&date=${eventDate}&slot=${slot}`);
  };

  return (
    <div className="relative -mt-6 sm:-mt-8 z-20 max-w-5xl mx-auto px-4 sm:px-6">
      <Card
        ornate
        className="bg-white/95 backdrop-blur-md border border-gold-300 shadow-xl"
      >
        <div className="text-center mb-6">
          <Badge variant="gold" className="mb-2">
            Instant Availability Engine
          </Badge>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink-900">
            Check Your Auspicious Date
          </h2>
          <p className="text-xs sm:text-sm text-ink-600 mt-1">
            Zero double-booking guarantee • Instant real-time database verification
          </p>
        </div>

        <form onSubmit={handleCheck} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Venue selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                {t("selectVenue")}
              </label>
              <select
                value={venueSlug}
                onChange={(e) => {
                  setVenueSlug(e.target.value as "marriage-lawn" | "party-lawn");
                  setResult(null);
                }}
                className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
              >
                <option value="marriage-lawn">{t("venueMarriageLawn")}</option>
                <option value="party-lawn">{t("venuePartyLawn")}</option>
              </select>
            </div>

            {/* Date picker */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                {t("selectDate")}
              </label>
              <input
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                value={eventDate}
                onChange={(e) => {
                  setEventDate(e.target.value);
                  setResult(null);
                }}
                required
                className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
              />
            </div>

            {/* Slot selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1.5">
                {t("slotType")}
              </label>
              <select
                value={slot}
                onChange={(e) => {
                  setSlot(e.target.value as "FULL_DAY" | "MORNING" | "EVENING");
                  setResult(null);
                }}
                className="w-full h-11 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500 font-medium"
              >
                <option value="FULL_DAY">{t("slotFullDay")}</option>
                <option value="EVENING">{t("slotEvening")}</option>
                <option value="MORNING">{t("slotMorning")}</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-gold-200/40">
            <div className="text-xs text-ink-500 text-center sm:text-left">
              <span>Selected: </span>
              <span className="font-semibold text-ink-900">
                {venueSlug === "marriage-lawn" ? "Marriage Lawn" : "Party Lawn"}
              </span>
              <span> • Date: </span>
              <span className="font-semibold text-ink-900">{eventDate}</span>
              <span> • Slot: </span>
              <span className="font-semibold text-ink-900">{slot}</span>
            </div>

            <Button
              type="submit"
              disabled={isPending}
              variant="gold"
              className="w-full sm:w-auto px-6 gap-2"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Checking...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>Verify Availability</span>
                </>
              )}
            </Button>
          </div>
        </form>

        {/* Verification Result Notification */}
        {result?.checked && (
          <div
            className={`mt-4 p-4 rounded-sm border flex flex-col sm:flex-row items-center justify-between gap-3 animate-fade-in ${
              result.isAvailable
                ? "bg-forest-50 border-forest-300 text-forest-900"
                : "bg-crimson-50 border-crimson-300 text-crimson-900"
            }`}
          >
            <div className="flex items-center gap-3">
              {result.isAvailable ? (
                <CheckCircle2 className="w-6 h-6 text-forest-700 shrink-0" />
              ) : (
                <XCircle className="w-6 h-6 text-crimson-700 shrink-0" />
              )}
              <div>
                <p className="font-semibold text-sm">{result.message}</p>
                <p className="text-xs opacity-80">
                  {result.isAvailable
                    ? "Lock this slot right now with 25% token advance."
                    : "Please pick another date or inquire for alternative slots."}
                </p>
              </div>
            </div>

            {result.isAvailable && (
              <Button
                onClick={handleProceed}
                variant="default"
                size="sm"
                className="w-full sm:w-auto gap-2 bg-crimson-700 hover:bg-crimson-800 text-white shadow-sm"
              >
                <span>Continue Booking</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
