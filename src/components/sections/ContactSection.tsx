"use client";

import { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site, type Locale } from "@/content/site";
import { ENQUIRY_INTERESTS, EVENT_TYPES } from "@/lib/enquiry-schema";
import { trackEvent } from "@/lib/analytics";

interface ContactSectionProps {
  locale?: Locale;
}

export function ContactSection({ locale = "en" }: ContactSectionProps) {
  const hi = locale === "hi";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("marriage-lawn");
  const [eventType, setEventType] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guests, setGuests] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "rate_limited">("idle");
  const [refNumber, setRefNumber] = useState<string>("");

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      errs.name = hi ? "कृपया अपना नाम लिखें (कम से कम 2 अक्षर)" : "Please enter your name (min 2 chars)";
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      errs.phone = hi
        ? "मान्य 10-अंकों का मोबाइल नंबर दर्ज करें (6-9 से शुरू)"
        : "Enter a valid 10-digit Indian mobile number";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Silent bot discard
    if (!validate()) return;

    setStatus("submitting");
    trackEvent("enquiry_submit", { interest, eventType, source: "contact_section" });

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
      const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
      if (!supabaseUrl || !anonKey) {
        throw new Error("Missing Supabase configuration");
      }

      const mappedKind =
        interest === "hotel"
          ? "hotel"
          : interest === "party-lawn" || interest === "party_lawn"
          ? "party_lawn"
          : "marriage_lawn";

      const payload: Record<string, unknown> = {
        kind: mappedKind,
        name: name.trim(),
        phone: phone.trim(),
        locale,
        message: message.trim() || undefined,
        website: honeypot || undefined,
      };

      if (mappedKind === "marriage_lawn" || mappedKind === "party_lawn") {
        payload.eventType = eventType || (mappedKind === "marriage_lawn" ? "Wedding" : "Other");
        payload.dateFlexible = !eventDate;
        if (eventDate) {
          payload.eventDate = eventDate;
          payload.slot = "full_day";
        }
        if (guests) {
          payload.guests = Number(guests);
        }
      } else {
        const today = new Date().toISOString().slice(0, 10);
        const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
        payload.checkIn = eventDate || today;
        payload.checkOut = tomorrow > (payload.checkIn as string) ? tomorrow : new Date(new Date(payload.checkIn as string).getTime() + 86400000).toISOString().slice(0, 10);
        payload.adults = 2;
        payload.children = 0;
        payload.rooms = 1;
      }

      const res = await fetch(`${supabaseUrl}/functions/v1/submit-request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
        body: JSON.stringify(payload),
      });

      if (res.status === 429) {
        setStatus("rate_limited");
        trackEvent("enquiry_error", { reason: "rate_limited" });
        return;
      }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (data.errors) {
          const formatted: Record<string, string> = {};
          for (const [k, v] of Object.entries(data.errors)) {
            formatted[k] = Array.isArray(v) ? (v[0] as string) : String(v);
          }
          setErrors(formatted);
          setStatus("idle");
          return;
        }
        setStatus("error");
        trackEvent("enquiry_error", { reason: "server_error" });
        return;
      }

      const data = await res.json();
      setRefNumber(data.ref || `AC-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
      setStatus("success");
      trackEvent("enquiry_success", { ref: data.ref });
    } catch {
      setStatus("error");
      trackEvent("enquiry_error", { reason: "network_error" });
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-[1280px] px-5 sm:px-8 py-20 sm:py-28" aria-label="Contact and Enquiries">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Direct Contact & Static Map Placeholder */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#b8893b]">
              <span className="h-px w-6 bg-[#b8893b]" />
              <span>{hi ? "सीधा संपर्क" : "Get In Touch"}</span>
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.2rem)] font-semibold text-ink leading-tight">
              {hi ? "हमसे संपर्क करें या पधारें" : "Connect With Our Management"}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
              {hi
                ? "तारीख की उपलब्धता, पैकेज और व्यक्तिगत मुआयने के लिए फोन, व्हाट्सएप या फॉर्म द्वारा संपर्क करें।"
                : "Inquire about date availability, view package inclusions, or schedule your personal walkthrough."}
            </p>
          </div>

          {/* Contact Details List */}
          <div className="space-y-4 text-sm text-ink/85">
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3.5 group cursor-pointer hover:opacity-90 transition"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FAF5EC] border border-black/10 text-[#3e0c16] group-hover:bg-[#3e0c16] group-hover:text-white transition-colors">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-ink/60">
                  {hi ? "पता (गूगल मैप्स)" : "Address (Google Maps)"}
                </span>
                <span className="text-ink font-medium leading-relaxed group-hover:text-[#3e0c16] transition-colors">
                  {site.address[locale]}, {site.city[locale]}
                </span>
              </div>
            </a>

            <div className="flex items-start gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FAF5EC] border border-black/10 text-[#3e0c16]">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-ink/60">
                  {hi ? "कार्यालय समय" : "Visiting Hours"}
                </span>
                <span className="text-ink font-medium">{site.openingHours[locale]}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`tel:+91${site.phone.replace(/[^0-9]/g, "")}`}
                onClick={() => trackEvent("call_click")}
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs font-semibold text-ink transition hover:bg-[#FAF5EC]"
              >
                <Phone className="h-4 w-4 text-[#3e0c16]" />
                <span>{hi ? "कॉल करें" : "Call Directly"}</span>
              </a>

              <a
                href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                  "Namaste Asha Celebration, I would like to inquire about venue availability."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click")}
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold text-white transition hover:opacity-95"
              >
                <WhatsAppIcon className="h-4 w-4" size={18} />
                <span>{hi ? "व्हाट्सएप" : "WhatsApp"}</span>
              </a>
            </div>
          </div>

          {/* Static Map Image Placeholder (Avoids heavy scripts per PRD Section 5.13) */}
          <div className="overflow-hidden rounded-[24px] border border-black/10 bg-[#FAF5EC] relative h-48 sm:h-56">
            <Image
              src="/images/map-preview.jpg"
              alt="Map Location"
              fill
              className="object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <a
                href={site.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-xs font-semibold text-ink shadow-none border border-black/15 hover:bg-white transition"
              >
                <MapPin className="h-3.5 w-3.5 text-[#3e0c16]" />
                <span>{hi ? "गूगल मैप्स में खोलें" : "Open in Google Maps"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Enquiry Form */}
        <div className="lg:col-span-7 rounded-[28px] border border-black/10 bg-white p-7 sm:p-10">
          {status === "success" ? (
            <div className="space-y-6 py-12 text-center animate-in fade-in duration-300">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#3e0c16]/10 text-[#3e0c16]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                {hi ? "पूछताछ सफलतापूर्वक प्राप्त हुई" : "Enquiry Received With Thanks"}
              </h3>
              <p className="text-sm text-ink/75 max-w-md mx-auto leading-relaxed">
                {hi
                  ? "हमारा प्रबंधन दल शीघ्र ही आपसे संपर्क करेगा। आपका संदर्भ कोड:"
                  : "Our venue team will connect with you promptly. Your reference code:"}
              </p>
              <div className="rounded-xl border border-[#b8893b]/30 bg-[#FAF5EC] p-4 font-mono text-xl font-bold text-[#3e0c16] tracking-wider max-w-xs mx-auto">
                {refNumber}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
                <a
                  href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                    `Namaste Asha Celebration, my enquiry reference is ${refNumber}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-95"
                >
                  <WhatsAppIcon className="h-4 w-4" size={20} />
                  <span>{hi ? "व्हाट्सएप पर तुरंत पुष्टि करें" : "Confirm on WhatsApp"}</span>
                </a>

                <Link
                  href={`/track?ref=${encodeURIComponent(refNumber)}&phone=${encodeURIComponent(phone.slice(-4))}`}
                  className="flex-1 flex items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-black/5"
                >
                  <span>{hi ? "अनुरोध ट्रैक करें" : "Track Request"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  {hi ? "ऑनलाइन पूछताछ फॉर्म" : "Send Event Enquiry"}
                </h3>
                <p className="text-xs text-ink/65 mt-1">
                  {hi
                    ? "कोई ऑनलाइन भुगतान नहीं। हमारा दल तुरंत आपसे संपर्क करेगा।"
                    : "Zero booking payments required. Our manager connects directly."}
                </p>
              </div>

              {status === "rate_limited" && (
                <div className="flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-50 p-4 text-xs text-amber-900">
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    {hi
                      ? "कृपया कुछ मिनट प्रतीक्षा करें और फिर पुनः प्रयास करें।"
                      : "Too many submissions. Please wait a few minutes and try again."}
                  </span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-50 p-4 text-xs text-red-900">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                  <span>
                    {hi
                      ? "तकनीकी त्रुटि। कृपया सीधे कॉल या व्हाट्सएप करें।"
                      : "Something went wrong. Please connect with us directly via call or WhatsApp."}
                  </span>
                </div>
              )}

              {/* Honeypot field */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              {/* Name & Mobile Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                    {hi ? "आपका नाम" : "Your Name"} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={hi ? "उदा. राहुल शर्मा" : "e.g. Rahul Sharma"}
                    className={`w-full rounded-xl border bg-[#FAF5EC]/30 px-4 py-3 text-[15px] outline-none transition focus:border-[#3e0c16] focus:bg-white ${
                      errors.name ? "border-red-500" : "border-black/15"
                    }`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                    {hi ? "मोबाइल नंबर" : "Mobile Number"} <span className="text-red-500">*</span>
                  </label>
                  <div className="flex rounded-xl border border-black/15 bg-[#FAF5EC]/30 overflow-hidden focus-within:border-[#3e0c16] focus-within:bg-white">
                    <span className="grid place-items-center bg-[#FAF5EC] px-3.5 text-xs font-semibold text-ink/75 border-r border-black/10">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                      placeholder="9876543210"
                      className="w-full bg-transparent px-4 py-3 text-[15px] outline-none"
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>
              </div>

              {/* Interest Segmented Choice */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                  {hi ? "रुचि का क्षेत्र" : "Interested In"}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {ENQUIRY_INTERESTS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setInterest(item.value)}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                        interest === item.value
                          ? "border-[#3e0c16] bg-[#3e0c16] text-white"
                          : "border-black/10 bg-[#FAF5EC]/40 text-ink/80 hover:border-black/30"
                      }`}
                    >
                      {item.label[locale]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Event Type, Guests, and Date */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                    {hi ? "समारोह" : "Event Type"}
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF5EC]/30 px-3.5 py-3 text-sm outline-none focus:border-[#3e0c16] focus:bg-white"
                  >
                    <option value="">{hi ? "-- चुनें --" : "-- Select --"}</option>
                    {EVENT_TYPES.map((et) => (
                      <option key={et.value} value={et.value}>
                        {et.label[locale]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                    {hi ? "मेहमान संख्या" : "Guests"}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10000"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder="300"
                    className="w-full rounded-xl border border-black/15 bg-[#FAF5EC]/30 px-4 py-3 text-sm outline-none focus:border-[#3e0c16] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                    {hi ? "संभावित तारीख" : "Date"}
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().slice(0, 10)}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-[#FAF5EC]/30 px-3.5 py-3 text-sm outline-none focus:border-[#3e0c16] focus:bg-white"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
                  {hi ? "विशेष आवश्यकता या संदेश" : "Message or Questions"}
                </label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    hi
                      ? "सजावट, कमरे, कैटरिंग आदि से संबंधित कोई जानकारी..."
                      : "Any specific requirements regarding timing, rooms, or decoration..."
                  }
                  className="w-full rounded-xl border border-black/15 bg-[#FAF5EC]/30 px-4 py-3 text-sm outline-none focus:border-[#3e0c16] focus:bg-white"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full rounded-full bg-[#3e0c16] px-6 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-[#5B1220] focus:ring-2 focus:ring-[#3e0c16] disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{hi ? "भेजा जा रहा है..." : "Sending..."}</span>
                  </>
                ) : (
                  <span>{hi ? "पूछताछ भेजें" : "Submit Enquiry"}</span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
