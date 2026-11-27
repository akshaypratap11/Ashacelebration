// src/components/request/StepDetails.tsx
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { AlertCircle, Plus, Minus, Loader2, Check } from "lucide-react";
import type { Locale } from "@/data/site-content";
import { rooms as siteRooms } from "@/data/site-content";
import { Calendar } from "./Calendar";
import type { RequestFormData } from "./types";

interface StepDetailsProps {
  locale: Locale;
  formData: RequestFormData;
  updateFormData: (data: Partial<RequestFormData>) => void;
  errors: Record<string, string>;
  onNext: () => void;
  onBack: () => void;
  serverSlotError?: string;
}

const EVENT_TYPES = {
  marriage_lawn: [
    { value: "Wedding", label: { en: "Wedding & Reception", hi: "विवाह एवं रिसेप्शन" } },
    { value: "Engagement", label: { en: "Engagement Ceremony", hi: "सगाई / रोका समारोह" } },
    { value: "Reception", label: { en: "Reception Banquet", hi: "प्रीतिभोज (रिसेप्शन)" } },
    { value: "Sangeet / Haldi", label: { en: "Sangeet / Haldi / Mehendi", hi: "संगीत / हल्दी / मेहंदी" } },
  ],
  party_lawn: [
    { value: "Birthday", label: { en: "Birthday Celebration", hi: "जन्मदिन उत्सव" } },
    { value: "Anniversary", label: { en: "Anniversary Party", hi: "सालगिरह पार्टी" } },
    { value: "Kitty", label: { en: "Kitty Party / Social", hi: "किटी पार्टी / मिलन" } },
    { value: "Corporate", label: { en: "Corporate Event / Seminar", hi: "कॉर्पोरेट इवेंट" } },
    { value: "Baby shower", label: { en: "Baby Shower / Godh Bharai", hi: "गोद भराई (बेबी शॉवर)" } },
    { value: "Other", label: { en: "Other Family Gathering", hi: "अन्य पारिवारिक आयोजन" } },
  ],
};

const LAWN_ADDONS = [
  { id: "decor", label: { en: "Floral & Theme Decor", hi: "फूलों व थीम की सजावट" } },
  { id: "catering", label: { en: "Full Catering Setup", hi: "खान-पान (कैटरिंग)" } },
  { id: "dj", label: { en: "DJ & Acoustic Setup", hi: "डीजे व साउंड व्यवस्था" } },
  { id: "rooms", label: { en: "Guest Rooms on Premises", hi: "मेहमानों हेतु कमरे" } },
];

export function StepDetails({
  locale,
  formData,
  updateFormData,
  errors,
  onNext,
  onBack,
  serverSlotError,
}: StepDetailsProps) {
  const isHi = locale === "hi";
  const isHotel = formData.kind === "hotel";

  // Booked slots for selected lawn date
  const [bookedSlotsOnDate, setBookedSlotsOnDate] = useState<string[]>([]);

  const handleSlotAvailabilityChange = useCallback((booked: string[]) => {
    setBookedSlotsOnDate((prev) => {
      if (
        prev.length === booked.length &&
        prev.every((slot, i) => slot === booked[i])
      ) {
        return prev;
      }
      return booked;
    });
  }, []);

  // Hotel availability state
  const [hotelRoomStatuses, setHotelRoomStatuses] = useState<Record<string, "available" | "limited" | "unavailable">>({});
  const [isCheckingHotel, setIsCheckingHotel] = useState(false);
  const [hotelCheckError, setHotelCheckError] = useState(false);

  // Fetch hotel availability when checkIn and checkOut change
  useEffect(() => {
    if (!isHotel || !formData.checkIn || !formData.checkOut || formData.checkOut <= formData.checkIn) {
      return;
    }

    let active = true;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
    if (!supabaseUrl || !anonKey) return;

    setIsCheckingHotel(true);
    setHotelCheckError(false);

    fetch(
      `${supabaseUrl}/functions/v1/get-availability?kind=hotel&checkIn=${formData.checkIn}&checkOut=${formData.checkOut}`,
      {
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
      }
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to check hotel availability");
        return res.json();
      })
      .then((data: Array<{ slug: string; status: "available" | "limited" | "unavailable" }>) => {
        if (active) {
          const map: Record<string, "available" | "limited" | "unavailable"> = {};
          for (const item of data) {
            map[item.slug] = item.status;
          }
          setHotelRoomStatuses(map);
          setIsCheckingHotel(false);
        }
      })
      .catch((err) => {
        if (active) {
          console.warn("Hotel availability fetch error:", err);
          setHotelCheckError(true);
          setIsCheckingHotel(false);
        }
      });

    return () => {
      active = false;
    };
  }, [isHotel, formData.checkIn, formData.checkOut]);

  // Today string for min dates
  const todayStr = new Date().toISOString().slice(0, 10);

  const toggleAddon = (id: string) => {
    const current = formData.selectedAddons || [];
    const updated = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
    updateFormData({ selectedAddons: updated });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b8893b]">
          {isHi ? "चरण 2: आयोजन का विवरण" : "Step 2: Celebration Details"}
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
          {isHotel
            ? isHi
              ? "कमरे और आवास की तिथियां"
              : "Dates and Room Preferences"
            : isHi
            ? "उत्सव की तिथि और आवश्यकताएं"
            : "Event Schedule & Preferences"}
        </h3>
      </div>

      {serverSlotError && (
        <div className="rounded-xl border border-red-500/30 bg-red-50 p-4 text-xs text-red-900 flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
          <span>{serverSlotError}</span>
        </div>
      )}

      {/* LAWN DETAILS */}
      {!isHotel && (
        <div className="space-y-5">
          {/* Event Type */}
          <div>
            <label htmlFor="req-event-type" className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
              {isHi ? "आयोजन का प्रकार" : "Occasion / Event Type"} <span className="text-red-500">*</span>
            </label>
            <select
              id="req-event-type"
              value={formData.eventType}
              onChange={(e) => updateFormData({ eventType: e.target.value })}
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3e0c16] ${
                errors.eventType ? "border-red-500" : "border-black/15"
              }`}
            >
              <option value="">{isHi ? "-- प्रकार चुनें --" : "-- Select Occasion --"}</option>
              {EVENT_TYPES[formData.kind as "marriage_lawn" | "party_lawn"]?.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label[locale]}
                </option>
              ))}
            </select>
            {errors.eventType && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                <span>{errors.eventType}</span>
              </p>
            )}
          </div>

          {/* Date Flexible Checkbox */}
          <div className="flex items-center gap-2.5 py-1">
            <input
              type="checkbox"
              id="req-flexible-date"
              checked={formData.dateFlexible}
              onChange={(e) => updateFormData({ dateFlexible: e.target.checked })}
              className="h-4 w-4 rounded border-black/20 text-[#3e0c16] focus:ring-[#3e0c16]"
            />
            <label htmlFor="req-flexible-date" className="text-xs sm:text-sm font-medium text-ink cursor-pointer">
              {isHi ? "मेरी तारीख अभी तय नहीं है (तारीख वैकल्पिक रखें)" : "My date is not fixed yet (keep date optional)"}
            </label>
          </div>

          {/* Calendar & Slot (hidden or disabled if dateFlexible) */}
          {!formData.dateFlexible && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                  {isHi ? "उत्सव की तारीख" : "Select Celebration Date"} <span className="text-red-500">*</span>
                </label>
                <Calendar
                  locale={locale}
                  selectedDate={formData.eventDate}
                  onSelectDate={(date) => updateFormData({ eventDate: date })}
                  kind={formData.kind as "marriage_lawn" | "party_lawn"}
                  onSlotAvailabilityChange={handleSlotAvailabilityChange}
                />
                {errors.eventDate && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    <span>{errors.eventDate}</span>
                  </p>
                )}
              </div>

              {/* Slot selector */}
              {formData.eventDate && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75">
                    {isHi ? "समय स्लॉट चुनें" : "Select Time Slot"} <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "day" as const, label: { en: "Day Slot", hi: "प्रातः स्लॉट" } },
                      { id: "night" as const, label: { en: "Night Slot", hi: "सांध्य स्लॉट" } },
                      { id: "full_day" as const, label: { en: "Full Day (24h)", hi: "पूरा दिन (24h)" } },
                    ].map((slotOption) => {
                      const isBooked = bookedSlotsOnDate.length > 0;
                      const isSelected = formData.slot === slotOption.id;

                      return (
                        <button
                          key={slotOption.id}
                          type="button"
                          disabled={isBooked}
                          onClick={() => updateFormData({ slot: slotOption.id })}
                          className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-medium transition outline-none ${
                            isBooked
                              ? "border-red-200 bg-red-50 text-red-400 cursor-not-allowed line-through"
                              : isSelected
                              ? "border-[#3e0c16] bg-[#3e0c16] text-white"
                              : "border-black/15 bg-white text-ink hover:border-black/30"
                          }`}
                        >
                          {slotOption.label[locale]}
                        </button>
                      );
                    })}
                  </div>
                  {bookedSlotsOnDate.length > 0 && (
                    <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {isHi
                          ? "यह तारीख पहले से आरक्षित (Booked) है। कृपया कोई अन्य उपलब्ध तारीख चुनें।"
                          : "This date is already fully booked. Please pick another available date."}
                      </span>
                    </p>
                  )}
                  {errors.slot && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      <span>{errors.slot}</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Guest Count */}
          <div>
            <label htmlFor="req-guests" className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
              {isHi ? "अपेक्षित मेहमान संख्या (10 - 10,000)" : "Expected Guest Count (10 - 10,000)"}
            </label>
            <input
              id="req-guests"
              type="number"
              min={10}
              max={10000}
              value={formData.guests || ""}
              onChange={(e) => updateFormData({ guests: e.target.value ? Number(e.target.value) : undefined })}
              placeholder={isHi ? "उदा. 350" : "e.g. 350"}
              className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3e0c16] ${
                errors.guests ? "border-red-500" : "border-black/15"
              }`}
            />
            {errors.guests && (
              <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                <span>{errors.guests}</span>
              </p>
            )}
          </div>

          {/* Optional Add-on Chips */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-2">
              {isHi ? "अतिरिक्त सेवाएं (वैकल्पिक)" : "Optional Add-on Requirements"}
            </label>
            <div className="flex flex-wrap gap-2">
              {LAWN_ADDONS.map((addon) => {
                const isSelected = (formData.selectedAddons || []).includes(addon.id);

                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition flex items-center gap-1.5 ${
                      isSelected
                        ? "border-[#3e0c16] bg-[#3e0c16] text-white"
                        : "border-black/15 bg-white text-ink/80 hover:border-black/30"
                    }`}
                  >
                    {isSelected ? <Check className="h-3 w-3 stroke-[2.5]" /> : <Plus className="h-3 w-3" />}
                    <span>{addon.label[locale]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* HOTEL DETAILS */}
      {isHotel && (
        <div className="space-y-5">
          {/* Date Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="req-checkin" className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                {isHi ? "चेक-इन तिथि" : "Check-in Date"} <span className="text-red-500">*</span>
              </label>
              <input
                id="req-checkin"
                type="date"
                min={todayStr}
                value={formData.checkIn}
                onChange={(e) => updateFormData({ checkIn: e.target.value })}
                className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#3e0c16] ${
                  errors.checkIn ? "border-red-500" : "border-black/15"
                }`}
              />
              {errors.checkIn && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  <span>{errors.checkIn}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="req-checkout" className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                {isHi ? "चेक-आउट तिथि" : "Check-out Date"} <span className="text-red-500">*</span>
              </label>
              <input
                id="req-checkout"
                type="date"
                min={formData.checkIn || todayStr}
                value={formData.checkOut}
                onChange={(e) => updateFormData({ checkOut: e.target.value })}
                className={`w-full rounded-xl border bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#3e0c16] ${
                  errors.checkOut ? "border-red-500" : "border-black/15"
                }`}
              />
              {errors.checkOut && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  <span>{errors.checkOut}</span>
                </p>
              )}
            </div>
          </div>

          {/* Occupancy counters */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 rounded-2xl border border-black/10 bg-white p-3.5 sm:p-4">
            {/* Adults */}
            <div className="text-center space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/70">
                {isHi ? "वयस्क" : "Adults"}
              </span>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={formData.adults <= 1}
                  onClick={() => updateFormData({ adults: Math.max(1, formData.adults - 1) })}
                  className="grid h-7 w-7 place-items-center rounded-full border border-black/15 hover:bg-black/5 disabled:opacity-30"
                  aria-label="Decrease adults"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="font-serif text-lg font-semibold w-5">{formData.adults}</span>
                <button
                  type="button"
                  disabled={formData.adults >= 10}
                  onClick={() => updateFormData({ adults: Math.min(10, formData.adults + 1) })}
                  className="grid h-7 w-7 place-items-center rounded-full border border-black/15 hover:bg-black/5 disabled:opacity-30"
                  aria-label="Increase adults"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Children */}
            <div className="text-center space-y-1 border-x border-black/10">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/70">
                {isHi ? "बच्चे" : "Children"}
              </span>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={formData.children <= 0}
                  onClick={() => updateFormData({ children: Math.max(0, formData.children - 1) })}
                  className="grid h-7 w-7 place-items-center rounded-full border border-black/15 hover:bg-black/5 disabled:opacity-30"
                  aria-label="Decrease children"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="font-serif text-lg font-semibold w-5">{formData.children}</span>
                <button
                  type="button"
                  disabled={formData.children >= 6}
                  onClick={() => updateFormData({ children: Math.min(6, formData.children + 1) })}
                  className="grid h-7 w-7 place-items-center rounded-full border border-black/15 hover:bg-black/5 disabled:opacity-30"
                  aria-label="Increase children"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Rooms */}
            <div className="text-center space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/70">
                {isHi ? "कमरे" : "Rooms"}
              </span>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={formData.rooms <= 1}
                  onClick={() => updateFormData({ rooms: Math.max(1, formData.rooms - 1) })}
                  className="grid h-7 w-7 place-items-center rounded-full border border-black/15 hover:bg-black/5 disabled:opacity-30"
                  aria-label="Decrease rooms"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="font-serif text-lg font-semibold w-5">{formData.rooms}</span>
                <button
                  type="button"
                  disabled={formData.rooms >= 10}
                  onClick={() => updateFormData({ rooms: Math.min(10, formData.rooms + 1) })}
                  className="grid h-7 w-7 place-items-center rounded-full border border-black/15 hover:bg-black/5 disabled:opacity-30"
                  aria-label="Increase rooms"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          {/* Room Preference Tiles */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75">
                {isHi ? "कमरे का प्रकार चुनें" : "Select Room Preference"}
              </label>
              {isCheckingHotel && (
                <div className="flex items-center gap-1.5 text-xs text-ink/60">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>{isHi ? "जांच हो रही है..." : "Checking..."}</span>
                </div>
              )}
            </div>

            <div className="grid gap-2.5">
              {siteRooms.map((room) => {
                const isSelected = formData.roomTypeSlug === room.slug;
                const status = hotelRoomStatuses[room.slug] || "available";
                const isUnavailable = status === "unavailable";

                return (
                  <div
                    key={room.slug}
                    role="button"
                    tabIndex={isUnavailable ? -1 : 0}
                    onClick={() => {
                      if (!isUnavailable) {
                        updateFormData({ roomTypeSlug: isSelected ? undefined : room.slug });
                      }
                    }}
                    onKeyDown={(e) => {
                      if (!isUnavailable && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        updateFormData({ roomTypeSlug: isSelected ? undefined : room.slug });
                      }
                    }}
                    className={`rounded-2xl border p-4 transition-all outline-none ${
                      isUnavailable
                        ? "border-black/10 bg-black/5 opacity-50 cursor-not-allowed"
                        : isSelected
                        ? "border-[#3e0c16] bg-[#3e0c16]/5 ring-1 ring-[#3e0c16] cursor-pointer"
                        : "border-black/10 bg-white hover:border-black/25 cursor-pointer"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3.5 flex-1 min-w-0">
                        {room.image && (
                          <div className="relative h-20 w-20 sm:w-24 shrink-0 overflow-hidden rounded-xl border border-black/10 bg-[#FAF5EC]">
                            <Image
                              src={room.image}
                              alt={room.name[locale]}
                              fill
                              sizes="96px"
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-serif text-base sm:text-lg font-semibold text-ink">
                              {room.name[locale]}
                            </h4>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                status === "available"
                                  ? "bg-[#FAF5EC] text-[#b8893b] border border-[#b8893b]/20"
                                  : status === "limited"
                                  ? "bg-amber-50 text-amber-800 border border-amber-300"
                                  : "bg-red-50 text-red-800 border border-red-200"
                              }`}
                            >
                              {status === "available"
                                ? isHi
                                  ? "उपलब्ध"
                                  : "Available"
                                : status === "limited"
                                ? isHi
                                  ? "सीमित सीटें"
                                  : "Limited"
                                : isHi
                                ? "उपलब्ध नहीं"
                                : "Not Available"}
                            </span>
                          </div>
                          <p className="text-xs text-ink/70 mt-0.5">{room.bedType[locale]}</p>
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {room.amenities.map((am, i) => (
                              <span
                                key={i}
                                className="rounded-md bg-[#FAF5EC] px-2 py-0.5 text-[10px] text-ink/80 border border-black/5"
                              >
                                {am[locale]}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition mt-0.5 ${
                          isSelected
                            ? "border-[#3e0c16] bg-[#3e0c16] text-white"
                            : "border-black/20 bg-white"
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3 stroke-[2.5]" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {hotelCheckError && (
              <p className="text-xs text-amber-700 mt-1">
                {isHi
                  ? "उपलब्धता लोड नहीं हो सकी; हमारी टीम आपकी तिथियों की पुष्टि करेगी।"
                  : "Availability could not be loaded; our team will confirm your dates."}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className="pt-4 border-t border-black/10 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-black/15 bg-white px-6 py-3 text-xs sm:text-sm font-medium text-ink hover:bg-black/5 transition"
        >
          {isHi ? "पीछे जाएं" : "Back"}
        </button>

        <button
          type="button"
          onClick={onNext}
          className="rounded-full bg-[#3e0c16] px-8 py-3 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#5B1220] focus:ring-2 focus:ring-[#3e0c16]"
        >
          {isHi ? "आगे: संपर्क विवरण" : "Next: Contact Details"}
        </button>
      </div>
    </div>
  );
}
