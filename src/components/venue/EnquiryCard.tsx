// src/components/venue/EnquiryCard.tsx
"use client";

import React from "react";
import { CalendarCheck, Phone } from "lucide-react";
import { site, isPlaceholder, pick, type Locale, type Venue } from "@/data/site-content";
import { useRequestDialog } from "@/components/request/RequestDialogContext";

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
  const { openRequest } = useRequestDialog();
  const showPrice = !isPlaceholder(v.price);
  const showPhone = !isPlaceholder(site.phone);

  const kind = v.slug === "marriage-lawn" ? "marriage_lawn" : "party_lawn";

  const handleOpenBooking = () => {
    openRequest({
      kind,
      date,
    });
  };

  return (
    <aside
      className="rounded-3xl border border-black/10 bg-white p-6 shadow-none md:p-8"
      aria-label="Enquiry"
    >
      {showPrice && (
        <>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/60">
            {pick(v.priceNote, locale)}
          </p>
          <p className="mt-1 font-serif text-4xl font-semibold text-[#3e0c16]">{v.price}</p>
          <hr className="my-5 border-black/10" />
        </>
      )}

      <div className="space-y-4">
        <div>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
            {hi ? "तारीख व बुकिंग अनुरोध" : "Check Dates & Request Booking"}
          </h3>
          <p className="text-xs sm:text-sm text-ink/75 mt-1 leading-relaxed">
            {date
              ? hi
                ? `चयनित तारीख: ${date}। अनुरोध दर्ज करने हेतु नीचे क्लिक करें।`
                : `Selected Date: ${date}. Click below to proceed with your booking request.`
              : hi
              ? "कैलेंडर से अपनी पसंदीदा तिथि चुनें और बुकिंग अनुरोध दर्ज करें।"
              : "Select a date on the calendar or click below to verify availability."}
          </p>
        </div>

        {date && (
          <div className="rounded-xl border border-[#b8893b]/30 bg-[#FAF5EC] p-3 text-xs">
            <span className="text-ink/60">{hi ? "चयनित तिथि:" : "Chosen Date:"} </span>
            <strong className="text-[#3e0c16] font-mono text-sm">{date}</strong>
          </div>
        )}

        <button
          type="button"
          onClick={handleOpenBooking}
          className="w-full inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#3e0c16] px-7 font-semibold text-sm text-white transition hover:bg-[#5B1220] focus:ring-2 focus:ring-[#3e0c16]"
        >
          <CalendarCheck className="h-5 w-5" aria-hidden />
          <span>{hi ? "तारीख़ जाँचें और बुक करें" : "Check Dates & Request to Book"}</span>
        </button>

        <p className="text-[11px] text-center text-ink/60">
          {hi
            ? "शून्य ऑनलाइन भुगतान। हमारी टीम सीधे आपसे संपर्क करेगी।"
            : "No advance payment online. Our venue team contacts you directly."}
        </p>

        {showPhone && (
          <a
            href={`tel:+91${site.phone.replace(/\D/g, "")}`}
            className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-black/15 bg-white text-xs sm:text-sm font-semibold text-ink transition hover:bg-black/5"
          >
            <Phone className="h-4 w-4 text-[#3e0c16]" aria-hidden />
            <span>{hi ? "वेन्यू मैनेजर से बात करें" : "Speak with Venue Manager"}</span>
          </a>
        )}
      </div>
    </aside>
  );
}
