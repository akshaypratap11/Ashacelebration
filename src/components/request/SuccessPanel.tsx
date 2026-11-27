// src/components/request/SuccessPanel.tsx
"use client";

import React, { useState } from "react";
import { Check, Copy, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Link } from "@/i18n/routing";
import type { Locale } from "@/data/site-content";
import { site, isPlaceholder, pick } from "@/data/site-content";
import { trackEvent } from "@/lib/analytics";
import type { RequestFormData } from "./types";

interface SuccessPanelProps {
  locale: Locale;
  refNumber: string;
  formData: RequestFormData;
  onClose: () => void;
}

export function SuccessPanel({ locale, refNumber, formData, onClose }: SuccessPanelProps) {
  const isHi = locale === "hi";
  const [copied, setCopied] = useState(false);

  const copyRef = () => {
    navigator.clipboard.writeText(refNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const kindNames: Record<string, { en: string; hi: string }> = {
    marriage_lawn: { en: "Marriage Lawn", hi: "मैरिज लॉन" },
    party_lawn: { en: "Party Lawn", hi: "पार्टी लॉन" },
    hotel: { en: "Hotel & Guest Suites", hi: "होटल व कमरे" },
  };

  const hasPhone = !isPlaceholder(site.phone);
  const hasWhatsapp = !isPlaceholder(site.whatsapp);
  const cleanWhatsapp = site.whatsapp.replace(/\D/g, "");

  const hasResponseTime = !isPlaceholder(site.responseTime?.en);

  const spaceTitle = kindNames[formData.kind]?.[locale] || formData.kind;
  const last4 = formData.phone.slice(-4);

  return (
    <div className="space-y-6 py-4 animate-in fade-in zoom-in-95 duration-300">
      <div className="text-center space-y-2">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#3e0c16]/10 text-[#3e0c16] border border-[#3e0c16]/20">
          <Check className="h-7 w-7 stroke-[2.5]" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8893b]">
          {isHi ? "अनुरोध प्राप्त हुआ" : "Request Received"}
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
          {isHi ? "धन्यवाद, आपका अनुरोध दर्ज हो गया है" : "Thank You For Your Request"}
        </h3>
        <p className="text-xs sm:text-sm text-ink/70 max-w-sm mx-auto leading-relaxed">
          {isHi
            ? "हमारे प्रबंधक जल्द ही आपके अनुरोध की समीक्षा कर आपसे संपर्क करेंगे।"
            : "Our reservations manager has received your booking enquiry and will connect with you."}
        </p>
      </div>

      {/* Reference Card with Copy */}
      <div className="rounded-2xl border border-black/10 bg-white p-5 text-center space-y-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-ink/50">
          {isHi ? "अनुरोध संदर्भ कोड (Reference ID)" : "Booking Request Reference"}
        </span>
        <div className="flex items-center justify-center gap-3">
          <span className="font-mono text-2xl sm:text-3xl font-bold tracking-widest text-[#3e0c16]">
            {refNumber}
          </span>
          <button
            type="button"
            onClick={copyRef}
            className="grid h-9 w-9 place-items-center rounded-full border border-black/15 text-ink hover:bg-black/5 transition"
            aria-label={isHi ? "कोड कॉपी करें" : "Copy reference code"}
          >
            {copied ? <Check className="h-4 w-4 text-green-700" /> : <Copy className="h-4 w-4 text-ink/70" />}
          </button>
        </div>
        {copied && (
          <p className="text-[11px] font-medium text-green-700 animate-in fade-in">
            {isHi ? "संदर्भ कोड कॉपी हो गया!" : "Reference code copied to clipboard!"}
          </p>
        )}
      </div>

      {/* Summary Recap */}
      <div className="rounded-2xl border border-black/10 bg-[#FAF5EC] p-4 text-xs space-y-1 text-ink/80">
        <div className="flex justify-between py-0.5">
          <span className="text-ink/60">{isHi ? "परिसर:" : "Space:"}</span>
          <span className="font-semibold text-ink">{spaceTitle}</span>
        </div>
        <div className="flex justify-between py-0.5">
          <span className="text-ink/60">{isHi ? "तारीख / अवधि:" : "Date / Stay:"}</span>
          <span className="font-semibold text-ink">
            {formData.kind === "hotel"
              ? `${formData.checkIn} → ${formData.checkOut}`
              : formData.dateFlexible
              ? isHi
                ? "तारीख लचीली"
                : "Flexible Date"
              : `${formData.eventDate}`}
          </span>
        </div>
        <div className="flex justify-between py-0.5">
          <span className="text-ink/60">{isHi ? "संपर्क:" : "Contact:"}</span>
          <span className="font-semibold text-ink">+91 {formData.phone}</span>
        </div>
      </div>

      {/* Promised Response Time (if not placeholder) */}
      {hasResponseTime && (
        <div className="rounded-xl border border-[#b8893b]/30 bg-white p-3 text-center">
          <p className="text-xs text-ink/80">
            <span className="font-semibold text-[#3e0c16]">
              {isHi ? "प्रतिक्रिया समय: " : "Expected Response: "}
            </span>
            {pick(site.responseTime, locale)}
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-2.5 pt-2">
        {hasWhatsapp && (
          <a
            href={`https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
              `Namaste Asha Celebration, my booking request reference is ${refNumber} for ${spaceTitle}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { ref: refNumber, source: "success_panel" })}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-xs sm:text-sm font-semibold text-white transition hover:opacity-95"
          >
            <WhatsAppIcon className="h-4 w-4" size={20} />
            <span>{isHi ? "व्हाट्सएप पर तुरंत जुड़ें" : "Connect Instantly on WhatsApp"}</span>
          </a>
        )}

        <Link
          href={`/track?ref=${encodeURIComponent(refNumber)}&phone=${encodeURIComponent(last4)}`}
          onClick={onClose}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-xs sm:text-sm font-medium text-ink hover:bg-black/5 transition"
        >
          <span>{isHi ? "अनुरोध की स्थिति ट्रैक करें" : "Track My Request"}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        <button
          type="button"
          onClick={onClose}
          className="w-full text-center text-xs text-ink/60 hover:text-ink py-2"
        >
          {isHi ? "खिड़की बंद करें" : "Close Dialog"}
        </button>
      </div>
    </div>
  );
}
