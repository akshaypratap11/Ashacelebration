"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Locale } from "@/data/site-content";

const TYPES = {
  en: ["Wedding", "Engagement", "Birthday", "Anniversary", "Corporate", "Hotel stay"],
  hi: ["शादी", "सगाई", "जन्मदिन", "सालगिरह", "कॉर्पोरेट", "होटल स्टे"],
};

export function QuickCheck({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const hi = locale === "hi";
  const today = new Date().toISOString().split("T")[0];

  function go(e: React.FormEvent) {
    e.preventDefault();
    const q = new URLSearchParams();
    if (type) q.set("type", type);
    if (date) q.set("date", date);
    if (guests) q.set("guests", guests);
    const bookingPath = locale === "hi" ? "/hi/booking" : "/booking";
    router.push(q.toString() ? `${bookingPath}?${q.toString()}` : bookingPath);
  }

  return (
    <form
      onSubmit={go}
      className="border-t border-gold/30 pt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.2fr_1fr_1fr_auto] gap-5 md:gap-6 items-end"
    >
      <label className="block">
        <span className="block text-[11px] uppercase tracking-[0.2em] text-gold-light/90 mb-1.5 font-medium">
          {hi ? "इवेंट का प्रकार" : "Event Type"}
        </span>
        <select
          className="w-full bg-transparent border-b border-ivory/25 py-2 text-ivory outline-none focus:border-gold-light transition text-sm md:text-base cursor-pointer"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="" className="text-ink bg-ivory">
            {hi ? "प्रकार चुनें..." : "Select type..."}
          </option>
          {TYPES[locale].map((t) => (
            <option key={t} value={t} className="text-ink bg-ivory">
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="block text-[11px] uppercase tracking-[0.2em] text-gold-light/90 mb-1.5 font-medium">
          {hi ? "तारीख़" : "Celebration Date"}
        </span>
        <input
          type="date"
          min={today}
          className="w-full bg-transparent border-b border-ivory/25 py-2 text-ivory outline-none focus:border-gold-light transition text-sm md:text-base"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>

      <label className="block">
        <span className="block text-[11px] uppercase tracking-[0.2em] text-gold-light/90 mb-1.5 font-medium">
          {hi ? "मेहमानों की संख्या" : "Guest Count"}
        </span>
        <input
          type="number"
          min={10}
          inputMode="numeric"
          placeholder={hi ? "उदा. 250" : "e.g. 250"}
          className="w-full bg-transparent border-b border-ivory/25 py-2 text-ivory placeholder:text-ivory/40 outline-none focus:border-gold-light transition text-sm md:text-base"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />
      </label>

      <button
        type="submit"
        className="min-h-[44px] bg-gold px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium text-maroon-dark hover:bg-gold-light transition duration-300 w-full sm:w-auto"
      >
        {hi ? "उपलब्धता देखें" : "Check Availability"}
      </button>
    </form>
  );
}
