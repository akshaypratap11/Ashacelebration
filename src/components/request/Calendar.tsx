// src/components/request/Calendar.tsx
"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import type { Locale } from "@/data/site-content";

interface CalendarProps {
  locale: Locale;
  selectedDate: string; // YYYY-MM-DD
  onSelectDate: (date: string) => void;
  kind: "marriage_lawn" | "party_lawn";
  onSlotAvailabilityChange?: (slotsForSelectedDate: string[]) => void;
}

const WEEKDAYS = {
  en: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
  hi: ["र", "सो", "मं", "बु", "गु", "शु", "श"],
};

export function Calendar({
  locale,
  selectedDate,
  onSelectDate,
  kind,
  onSlotAvailabilityChange,
}: CalendarProps) {
  const isHi = locale === "hi";

  // Today in IST
  const todayStr = useMemo(() => {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utc + 5.5 * 3600000);
    return ist.toISOString().slice(0, 10);
  }, []);

  // Cursor month
  const [cursor, setCursor] = useState(() => {
    if (selectedDate && selectedDate >= todayStr) {
      const [y, m] = selectedDate.split("-").map(Number);
      return new Date(y, m - 1, 1);
    }
    const [y, m] = todayStr.split("-").map(Number);
    return new Date(y, m - 1, 1);
  });

  const [bookedMap, setBookedMap] = useState<Record<string, string[]>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const monthStr = useMemo(() => {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, "0");
    return `${y}-${m}`;
  }, [cursor]);

  // Fetch availability from Supabase Edge Function
  useEffect(() => {
    let active = true;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
    if (!supabaseUrl || !anonKey) return;

    setIsLoading(true);
    setHasError(false);

    fetch(`${supabaseUrl}/functions/v1/get-availability?kind=${kind}&month=${monthStr}`, {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load availability");
        return res.json();
      })
      .then((data) => {
        if (active) {
          setBookedMap(data.booked || {});
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          console.warn("Availability fetch error:", err);
          setHasError(true);
          setBookedMap({});
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [kind, monthStr]);

  const onSlotAvailabilityChangeRef = useRef(onSlotAvailabilityChange);
  useEffect(() => {
    onSlotAvailabilityChangeRef.current = onSlotAvailabilityChange;
  });

  const lastReportedRef = useRef<{ date: string; slots: string } | null>(null);

  // Notify parent of booked slots for selectedDate
  useEffect(() => {
    if (selectedDate && onSlotAvailabilityChangeRef.current) {
      const bookedSlots = bookedMap[selectedDate] || [];
      const slotsKey = bookedSlots.slice().sort().join(",");
      if (
        !lastReportedRef.current ||
        lastReportedRef.current.date !== selectedDate ||
        lastReportedRef.current.slots !== slotsKey
      ) {
        lastReportedRef.current = { date: selectedDate, slots: slotsKey };
        onSlotAvailabilityChangeRef.current(bookedSlots);
      }
    }
  }, [selectedDate, bookedMap]);

  const daysGrid = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ dateStr: string; dayNum: number } | null> = [];
    for (let i = 0; i < firstDayIndex; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= totalDays; d++) {
      const dStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      cells.push({ dateStr: dStr, dayNum: d });
    }
    return cells;
  }, [cursor]);

  const monthLabel = cursor.toLocaleDateString(isHi ? "hi-IN" : "en-IN", {
    month: "long",
    year: "numeric",
  });

  // Check if prev month is disabled (cannot go before current month)
  const isPrevDisabled = useMemo(() => {
    const [todayY, todayM] = todayStr.split("-").map(Number);
    const cursorY = cursor.getFullYear();
    const cursorM = cursor.getMonth() + 1;
    return cursorY < todayY || (cursorY === todayY && cursorM <= todayM);
  }, [cursor, todayStr]);

  // Keyboard navigation across days
  const handleKeyDown = (e: React.KeyboardEvent, dateStr: string) => {
    if (!dateStr) return;
    const [y, m, d] = dateStr.split("-").map(Number);
    let targetDate: Date | null = null;

    if (e.key === "ArrowRight") {
      targetDate = new Date(y, m - 1, d + 1);
    } else if (e.key === "ArrowLeft") {
      targetDate = new Date(y, m - 1, d - 1);
    } else if (e.key === "ArrowDown") {
      targetDate = new Date(y, m - 1, d + 7);
    } else if (e.key === "ArrowUp") {
      targetDate = new Date(y, m - 1, d - 7);
    }

    if (targetDate) {
      e.preventDefault();
      const targetStr = `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, "0")}-${String(
        targetDate.getDate()
      ).padStart(2, "0")}`;

      if (targetStr >= todayStr) {
        // Adjust cursor if moved to next/prev month
        if (targetDate.getMonth() !== cursor.getMonth()) {
          setCursor(new Date(targetDate.getFullYear(), targetDate.getMonth(), 1));
        }
        onSelectDate(targetStr);
        // Focus new cell
        setTimeout(() => {
          const btn = containerRef.current?.querySelector(`[data-date="${targetStr}"]`) as HTMLButtonElement;
          btn?.focus();
        }, 10);
      }
    }
  };

  return (
    <div ref={containerRef} className="rounded-2xl border border-black/10 bg-white p-4 text-ink">
      {/* Month & Nav Controls */}
      <div className="flex items-center justify-between pb-3 border-b border-black/10">
        <div className="flex items-center gap-2">
          <span className="font-serif text-lg font-semibold capitalize text-ink">{monthLabel}</span>
          {isLoading && (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#3e0c16]" aria-label="Loading availability" />
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={isPrevDisabled}
            onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
            className="grid h-8 w-8 place-items-center rounded-full border border-black/15 text-ink transition hover:bg-black/5 disabled:opacity-30 disabled:pointer-events-none"
            aria-label={isHi ? "पिछला महीना" : "Previous month"}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
            className="grid h-8 w-8 place-items-center rounded-full border border-black/15 text-ink transition hover:bg-black/5"
            aria-label={isHi ? "अगला महीना" : "Next month"}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="mt-3 grid grid-cols-7 text-center text-xs font-semibold text-ink/50 uppercase tracking-wider">
        {WEEKDAYS[locale].map((wd, i) => (
          <div key={i} className="py-1">
            {wd}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="mt-1 grid grid-cols-7 gap-1">
        {daysGrid.map((cell, idx) => {
          if (!cell) {
            return <div key={`empty-${idx}`} className="aspect-square" />;
          }

          const { dateStr, dayNum } = cell;
          const isPast = dateStr < todayStr;
          const bookedSlots = bookedMap[dateStr] || [];
          const isBooked = bookedSlots.length > 0;
          const isSelected = selectedDate === dateStr;
          const isDisabled = isPast || isBooked;

          let bgClass = "hover:bg-[#FAF5EC] text-ink";
          if (isDisabled) {
            bgClass = isBooked
              ? "bg-red-50 text-red-400 line-through cursor-not-allowed border border-red-200/60 font-normal"
              : "text-ink/25 cursor-not-allowed";
          } else if (isSelected) {
            bgClass = "bg-[#3e0c16] text-white font-semibold shadow-xs";
          }

          return (
            <button
              key={dateStr}
              type="button"
              data-date={dateStr}
              disabled={isDisabled}
              onClick={() => onSelectDate(dateStr)}
              onKeyDown={(e) => handleKeyDown(e, dateStr)}
              aria-label={`${dateStr}${isBooked ? " (Booked / आरक्षित)" : ""}`}
              aria-pressed={isSelected}
              className={`relative aspect-square min-h-[40px] rounded-xl text-xs sm:text-sm transition-colors flex flex-col items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[#3e0c16] ${bgClass}`}
            >
              <span>{dayNum}</span>
              {isBooked && (
                <span className="absolute bottom-1 text-[8px] font-bold text-red-500 uppercase tracking-tighter scale-90">
                  Booked
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend & Availability Status */}
      <div className="mt-4 pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink/70">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-black/20 bg-white" />
            <span>{isHi ? "उपलब्ध (Available)" : "Available"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="text-red-700 font-medium">{isHi ? "आरक्षित (Booked)" : "Booked"}</span>
          </div>
        </div>

        {hasError && (
          <span className="text-[11px] text-amber-700">
            {isHi
              ? "उपलब्धता लोड नहीं हो सकी; हमारी टीम पुष्टि करेगी।"
              : "Availability could not be loaded; our team will confirm your dates."}
          </span>
        )}
      </div>

      <p className="mt-2 text-[11px] text-ink/55 text-center">
        {isHi
          ? "तारीखें हमारी टीम द्वारा आपसे संपर्क करने के बाद ही कन्फर्म की जाती हैं।"
          : "Dates are confirmed only after our team contacts you."}
      </p>
    </div>
  );
}
