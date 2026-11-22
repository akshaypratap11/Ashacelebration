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

  const field =
    "w-full bg-transparent px-4 py-3 text-ivory placeholder:text-ivory/60 outline-none focus-visible:ring-1 focus-visible:ring-gold-light";

  return (
    <form
      onSubmit={go}
      className="grid gap-px border border-gold/40 bg-gold/30 backdrop-blur-sm md:grid-cols-[1fr_1fr_1fr_auto]"
    >
      <label className="bg-maroon-dark/80">
        <span className="sr-only">{hi ? "इवेंट का प्रकार" : "Event type"}</span>
        <select className={field} value={type} onChange={(e) => setType(e.target.value)}>
          <option value="" className="text-ink">{hi ? "इवेंट का प्रकार" : "Event type"}</option>
          {TYPES[locale].map((t) => (
            <option key={t} value={t} className="text-ink">
              {t}
            </option>
          ))}
        </select>
      </label>
      <label className="bg-maroon-dark/80">
        <span className="sr-only">{hi ? "तारीख़" : "Date"}</span>
        <input
          type="date"
          min={today}
          className={field}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      <label className="bg-maroon-dark/80">
        <span className="sr-only">{hi ? "मेहमान" : "Guests"}</span>
        <input
          type="number"
          min={10}
          inputMode="numeric"
          placeholder={hi ? "मेहमानों की संख्या" : "Number of guests"}
          className={field}
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />
      </label>
      <button
        type="submit"
        className="min-h-12 bg-gold px-8 font-medium text-maroon-dark transition hover:bg-gold-light"
      >
        {hi ? "उपलब्धता देखें" : "Check availability"}
      </button>
    </form>
  );
}
