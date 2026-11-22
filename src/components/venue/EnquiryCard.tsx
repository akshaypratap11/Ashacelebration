"use client";
import { useState } from "react";
import { CalendarCheck, Phone } from "lucide-react";
import { site, isPlaceholder, pick, type Locale, type Venue } from "@/data/site-content";

export function EnquiryCard({
  v,
  locale,
  date,
}: {
  v: Venue;
  locale: Locale;
  date?: string;
}) {
  const hi = locale === "hi";
  const [state, setState] = useState<"idle" | "sending" | "done" | "error" | "rate_limited">("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const showPrice = !isPlaceholder(v.price);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return; // honeypot
    setState("sending");
    setFieldErrors({});

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(f), venue: v.slug }),
      });

      if (res.status === 429) {
        setState("rate_limited");
        return;
      }

      if (res.status === 422) {
        const errorData = await res.json();
        setFieldErrors(errorData.errors || {});
        setState("error");
        return;
      }

      if (res.ok) {
        setState("done");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  const inp =
    "w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[15px] outline-none focus-visible:border-brand focus-visible:ring-1 focus-visible:ring-brand";

  return (
    <aside
      className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm md:p-8"
      aria-label="Enquiry"
    >
      {showPrice && (
        <>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/60">
            {pick(v.priceNote, locale)}
          </p>
          <p className="mt-1 font-serif text-4xl font-semibold text-brand">{v.price}</p>
          <hr className="my-5 border-black/10" />
        </>
      )}

      {state === "done" ? (
        <p role="status" className="py-8 text-center text-ink/90 font-medium">
          {hi
            ? "धन्यवाद! हम जल्द ही आपसे संपर्क करेंगे।"
            : "Thank you! We will contact you shortly."}
        </p>
      ) : (
        <form onSubmit={submit} className="grid gap-3">
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden
          />

          <div>
            <label>
              <span className="sr-only">{hi ? "नाम" : "Name"}</span>
              <input
                name="name"
                required
                minLength={2}
                maxLength={80}
                placeholder={hi ? "आपका नाम" : "Your name"}
                className={inp}
              />
            </label>
            {fieldErrors.name && (
              <p className="mt-1 text-xs text-red-700">
                {hi ? "कृपया वैध नाम दर्ज करें (कम से कम 2 अक्षर)।" : fieldErrors.name[0]}
              </p>
            )}
          </div>

          <div>
            <label>
              <span className="sr-only">Phone</span>
              <input
                name="phone"
                required
                inputMode="numeric"
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                placeholder={hi ? "मोबाइल नंबर (10 अंक)" : "Mobile number (10 digits)"}
                className={inp}
              />
            </label>
            {fieldErrors.phone && (
              <p className="mt-1 text-xs text-red-700">
                {hi
                  ? "कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें (6-9 से शुरू)।"
                  : fieldErrors.phone[0]}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label>
                <span className="sr-only">Date</span>
                <input
                  type="date"
                  name="eventDate"
                  key={date}
                  defaultValue={date}
                  className={inp}
                />
              </label>
              {fieldErrors.eventDate && (
                <p className="mt-1 text-xs text-red-700">
                  {hi ? "अमान्य तारीख़।" : fieldErrors.eventDate[0]}
                </p>
              )}
            </div>

            <div>
              <label>
                <span className="sr-only">Guests</span>
                <input
                  type="number"
                  name="guests"
                  min={1}
                  max={10000}
                  inputMode="numeric"
                  placeholder={hi ? "मेहमान" : "Guests"}
                  className={inp}
                />
              </label>
              {fieldErrors.guests && (
                <p className="mt-1 text-xs text-red-700">
                  {hi ? "मेहमानों की संख्या 1-10000 होनी चाहिए।" : fieldErrors.guests[0]}
                </p>
              )}
            </div>
          </div>

          <div>
            <label>
              <span className="sr-only">Event type</span>
              <select name="eventType" className={inp} defaultValue="">
                <option value="" disabled>
                  {hi ? "इवेंट का प्रकार" : "Event type"}
                </option>
                {v.eventTypes.map((t, i) => (
                  <option key={i} value={t.en}>
                    {pick(t, locale)}
                  </option>
                ))}
              </select>
            </label>
            {fieldErrors.eventType && (
              <p className="mt-1 text-xs text-red-700">
                {hi ? "इवेंट का प्रकार चुनें।" : fieldErrors.eventType[0]}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={state === "sending"}
            className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 font-medium text-white transition hover:bg-black disabled:opacity-60"
          >
            <CalendarCheck className="h-5 w-5" aria-hidden />
            {state === "sending"
              ? hi
                ? "भेज रहे हैं…"
                : "Sending…"
              : hi
              ? "तारीख़ जाँचें और बुक करें"
              : "Check Dates & Book"}
          </button>

          {state === "rate_limited" && (
            <p role="alert" className="text-sm text-amber-700">
              {hi
                ? "कृपया एक मिनट प्रतीक्षा करें और पुनः प्रयास करें।"
                : "Please wait a minute and try again."}
            </p>
          )}

          {state === "error" && Object.keys(fieldErrors).length === 0 && (
            <p role="alert" className="text-sm text-red-700">
              {hi
                ? "कुछ गड़बड़ हुई, दोबारा कोशिश करें।"
                : "Something went wrong. Please try again."}
            </p>
          )}
        </form>
      )}

      {!isPlaceholder(site.phone) && (
        <a
          href={`tel:+91${site.phone}`}
          className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-brand/70 text-brand transition hover:bg-brand hover:text-white"
        >
          <Phone className="h-4 w-4" aria-hidden />{" "}
          {hi ? "वेन्यू मैनेजर से बात करें" : "Speak with Venue Manager"}
        </a>
      )}
    </aside>
  );
}
