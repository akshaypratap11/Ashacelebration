"use client";

import React from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { Calendar, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site, isPlaceholder } from "@/data/site-content";

export function StickyMobileBar() {
  const locale = useLocale() as "en" | "hi";
  const pathname = usePathname();

  const showCall = !isPlaceholder(site.phone);
  const showWhatsapp = !isPlaceholder(site.whatsapp);

  const checkDatesText = locale === "hi" ? "तारीख देखें" : "Check Dates";
  const callText = locale === "hi" ? "कॉल करें" : "Call";
  const whatsappText = "WhatsApp";

  const isVenuePage =
    pathname.includes("marriage-lawn") || pathname.includes("party-lawn");

  return (
    <aside
      aria-label="Mobile quick actions"
      className="fixed bottom-0 inset-x-0 z-50 lg:hidden bg-white/95 backdrop-blur-md border-t border-black/10 shadow-[0_-4px_24px_rgba(0,0,0,0.06)] px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <div className="flex items-center gap-2.5 max-w-md mx-auto w-full">
        {/* Call Concierge - Hidden if placeholder */}
        {showCall && (
          <a
            href={`tel:+91${site.phone.replace(/\D/g, "")}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 h-11 px-3 border border-brand/30 text-brand bg-brand-soft hover:bg-brand/10 transition-colors rounded-full text-xs uppercase tracking-wider font-medium select-none active:scale-[0.98]"
            aria-label="Call Asha Celebration"
          >
            <Phone className="w-3.5 h-3.5 text-brand shrink-0" />
            <span>{callText}</span>
          </a>
        )}

        {/* WhatsApp - Hidden if placeholder */}
        {showWhatsapp && (
          <a
            href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 h-11 px-3 border border-[#25D366]/40 text-[#1B803E] bg-[#25D366]/10 hover:bg-[#25D366]/20 transition-colors rounded-full text-xs uppercase tracking-wider font-medium select-none active:scale-[0.98]"
            aria-label="WhatsApp Asha Celebration"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" size={16} />
            <span>{whatsappText}</span>
          </a>
        )}

        {/* Check Dates Button */}
        {isVenuePage ? (
          <a
            href="#availability"
            onClick={(e) => {
              const el = document.getElementById("availability");
              if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="flex-[2] inline-flex items-center justify-center gap-2 h-11 px-4 bg-brand text-white hover:bg-black transition-all rounded-full text-xs uppercase tracking-[0.14em] font-medium shadow-xs select-none active:scale-[0.98]"
          >
            <Calendar className="w-3.5 h-3.5 text-accent shrink-0" />
            <span>{checkDatesText}</span>
          </a>
        ) : (
          <Link
            href="/plan-your-event"
            className="flex-[2] inline-flex items-center justify-center gap-2 h-11 px-4 bg-brand text-white hover:bg-black transition-all rounded-full text-xs uppercase tracking-[0.14em] font-medium shadow-xs select-none active:scale-[0.98]"
          >
            <Calendar className="w-3.5 h-3.5 text-accent shrink-0" />
            <span>{checkDatesText}</span>
          </Link>
        )}
      </div>
    </aside>
  );
}
