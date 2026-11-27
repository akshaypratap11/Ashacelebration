"use client";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import type { Locale, Venue } from "@/data/site-content";

type Slot = "DAY" | "NIGHT" | "FULL_DAY";
const key = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;

export function AvailabilityCalendar({
  v,
  locale,
  onPick,
}: {
  v: Venue;
  locale: Locale;
  onPick?: (date: string) => void;
}) {
  const hi = locale === "hi";
  const [cursor, setCursor] = useState(() => {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), 1);
  });
  const [selected, setSelected] = useState<string | null>(null);
  const [booked, setBooked] = useState<Record<string, Slot[]>>({});
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState(false);

  const todayKey = key(new Date());

  // Fetch availability from Supabase Edge Function on month change
  useEffect(() => {
    const controller = new AbortController();
    const monthStr = `${cursor.getFullYear()}-${String(
      cursor.getMonth() + 1
    ).padStart(2, "0")}`;

    setLoading(true);
    setFetchError(false);

    const kind = v.slug === "marriage-lawn" ? "marriage_lawn" : "party_lawn";
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
    if (!supabaseUrl || !anonKey) {
      setLoading(false);
      return;
    }

    fetch(
      `${supabaseUrl}/functions/v1/get-availability?kind=${kind}&month=${monthStr}`,
      {
        signal: controller.signal,
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
      }
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load availability");
        return res.json();
      })
      .then((data) => {
        const rawBooked = data.booked || {};
        const normalized: Record<string, Slot[]> = {};
        for (const [d, slots] of Object.entries(rawBooked)) {
          normalized[d] = (slots as string[]).map((s) => s.toUpperCase() as Slot);
        }
        setBooked(normalized);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setBooked({});
        setFetchError(true);
        setLoading(false);
      });

    return () => controller.abort();
  }, [v.slug, cursor]);

  const days = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const count = new Date(
      cursor.getFullYear(),
      cursor.getMonth() + 1,
      0
    ).getDate();
    return [
      ...Array(first.getDay()).fill(null),
      ...Array.from(
        { length: count },
        (_, i) => new Date(cursor.getFullYear(), cursor.getMonth(), i + 1)
      ),
    ];
  }, [cursor]);

  const status = (k: string): "free" | "partial" | "booked" | "past" => {
    if (k < todayKey) return "past";
    const s: Slot[] = booked[k] ?? [];
    if (s.includes("FULL_DAY") || (s.includes("DAY") && s.includes("NIGHT")))
      return "booked";
    return s.length ? "partial" : "free";
  };

  const monthName = cursor.toLocaleDateString(hi ? "hi-IN" : "en-IN", {
    month: "long",
    year: "numeric",
  });
  const wd = hi
    ? ["र", "सो", "मं", "बु", "गु", "शु", "श"]
    : ["S", "M", "T", "W", "T", "F", "S"];
  const cls = {
    free: "hover:bg-brand-soft",
    partial: "bg-accent/20",
    booked: "bg-brand/10 text-ink/30 line-through",
    past: "text-ink/25",
  };

  return (
    <div
      aria-busy={loading}
      className="relative rounded-3xl border border-black/10 bg-white p-5 md:p-7"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold flex items-center gap-2">
          <span>{monthName}</span>
          {loading && (
            <Loader2 className="h-4 w-4 animate-spin text-ink/40" aria-label="Loading availability" />
          )}
        </h3>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous month"
            className="grid h-10 w-10 place-items-center rounded-full border border-black/15 transition hover:bg-brand-soft"
            onClick={() =>
              setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))
            }
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next month"
            className="grid h-10 w-10 place-items-center rounded-full border border-black/15 transition hover:bg-brand-soft"
            onClick={() =>
              setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))
            }
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-1 text-center text-xs text-ink/50">
        {wd.map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-1">
        {days.map((d, i) => {
          if (!d) return <span key={i} />;
          const k = key(d),
            s = status(k),
            disabled = s === "booked" || s === "past";
          return (
            <button
              type="button"
              key={k}
              disabled={disabled}
              aria-pressed={selected === k}
              onClick={() => {
                setSelected(k);
                onPick?.(k);
              }}
              className={`aspect-square rounded-xl text-sm transition ${cls[s]} ${
                selected === k ? "!bg-brand !text-white" : ""
              }`}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-ink/70">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li className="flex items-center gap-2">
            <i className="h-3 w-3 rounded bg-white ring-1 ring-black/20" />
            {hi ? "उपलब्ध" : "Available"}
          </li>
          <li className="flex items-center gap-2">
            <i className="h-3 w-3 rounded bg-accent/30" />
            {hi ? "एक स्लॉट बुक" : "One slot booked"}
          </li>
          <li className="flex items-center gap-2">
            <i className="h-3 w-3 rounded bg-brand/15" />
            {hi ? "बुक" : "Booked"}
          </li>
        </ul>

        {fetchError && (
          <span className="text-xs text-amber-700 font-medium">
            {hi
              ? "उपलब्धता लोड नहीं हो सकी।"
              : "Could not load availability."}
          </span>
        )}
      </div>
    </div>
  );
}
