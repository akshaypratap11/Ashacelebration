"use client";

import React from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Calendar, Phone, MessageCircle } from "lucide-react";
import { SITE_CONTENT, isPlaceholder } from "@/data/site-content";

export function MobileStickyBottomBar() {
  const tNav = useTranslations("nav");
  const { business } = SITE_CONTENT;

  const hasPhone = !isPlaceholder(business.phone);
  const hasWhatsapp = !isPlaceholder(business.whatsapp);

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#FAF7F2]/95 backdrop-blur-md border-t border-gold-300/40 px-3 py-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
      <div className="grid grid-cols-3 gap-2 items-center">
        {/* Call Concierge (Disabled if placeholder) */}
        {hasPhone ? (
          <a
            href={`tel:${business.phone}`}
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-sm bg-white border border-[#E9DFCE] text-ink-800 text-[11px] font-medium active:scale-95 transition-transform"
          >
            <Phone className="w-4 h-4 text-crimson-700 mb-0.5" />
            <span>Call</span>
          </a>
        ) : (
          <div className="flex flex-col items-center justify-center py-1.5 px-1 rounded-sm bg-ivory-100 border border-[#E9DFCE] text-ink-400 text-[11px]">
            <Phone className="w-4 h-4 mb-0.5 opacity-40" />
            <span>Call (TBD)</span>
          </div>
        )}

        {/* WhatsApp Direct */}
        {hasWhatsapp ? (
          <a
            href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-1.5 px-1 rounded-sm bg-[#25D366] text-white text-[11px] font-medium shadow-xs active:scale-95 transition-transform"
          >
            <MessageCircle className="w-4 h-4 mb-0.5" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <div className="flex flex-col items-center justify-center py-1.5 px-1 rounded-sm bg-ivory-100 border border-[#E9DFCE] text-ink-400 text-[11px]">
            <MessageCircle className="w-4 h-4 mb-0.5 opacity-40" />
            <span>WhatsApp (TBD)</span>
          </div>
        )}

        {/* Check Dates / Book */}
        <Link
          href="/booking"
          className="flex flex-col items-center justify-center py-1.5 px-1 rounded-sm bg-crimson-700 text-ivory-100 text-[11px] font-medium shadow-xs active:scale-95 transition-transform"
        >
          <Calendar className="w-4 h-4 text-gold-300 mb-0.5" />
          <span>{tNav("checkDates")}</span>
        </Link>
      </div>
    </div>
  );
}
