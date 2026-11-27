"use client";

import { useEffect, useState } from "react";
import { Phone, Calendar } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site, type Locale } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { useRequestDialog } from "@/components/request/RequestDialogContext";

interface PersistentActionsProps {
  locale: Locale;
  onOpenEnquiry?: () => void;
}

export function PersistentActions({ locale, onOpenEnquiry }: PersistentActionsProps) {
  const [showDesktopPill, setShowDesktopPill] = useState(false);
  const [hideMobileBar, setHideMobileBar] = useState(false);
  const hi = locale === "hi";
  const { openRequest } = useRequestDialog();

  const triggerEnquiry = () => {
    if (onOpenEnquiry) {
      onOpenEnquiry();
    } else {
      openRequest();
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // Show desktop pill after scrolling past hero (approx 450px)
      setShowDesktopPill(window.scrollY > 450);

      // Hide mobile bar if contact form is in view to prevent UI clutter
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 150;
        setHideMobileBar(isInView);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Floating 'Enquire' Pill Button (Bottom Right) */}
      {showDesktopPill && (
        <aside
          aria-label="Quick Actions"
          className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300"
        >
          <a
            href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click")}
            className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-md border border-black/10 hover:scale-110 transition p-2.5 group"
            aria-label="Chat on WhatsApp"
          >
            <WhatsAppIcon className="h-full w-full object-contain group-hover:scale-105 transition-transform" size={32} />
          </a>

          <button
            onClick={triggerEnquiry}
            className="flex items-center gap-2 rounded-full bg-[#3e0c16] px-5 py-3 text-xs font-semibold text-white shadow-none border border-black/10 hover:bg-[#5B1220] transition"
          >
            <Calendar className="h-4 w-4 text-[#b8893b]" />
            <span>{hi ? "पूछताछ करें" : "Enquire"}</span>
          </button>
        </aside>
      )}

      {/* Mobile Sticky Bottom Bar (Call, WhatsApp, Enquire) */}
      {!hideMobileBar && (
        <aside
          aria-label="Mobile Quick Actions"
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-black/10 bg-[#FAF5EC]/95 backdrop-blur-md px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:hidden animate-in fade-in duration-200"
        >
          <div className="flex items-center gap-2">
            <a
              href={`tel:+91${site.phone.replace(/[^0-9]/g, "")}`}
              onClick={() => trackEvent("call_click")}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-full border border-black/15 bg-white py-2.5 text-xs font-semibold text-ink"
            >
              <Phone className="h-3.5 w-3.5 text-[#3e0c16]" />
              <span>{hi ? "कॉल" : "Call"}</span>
            </a>

            <a
              href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                "Namaste Asha Celebration, I want to inquire about lawn booking."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click")}
              className="flex-1 flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] py-2.5 text-xs font-semibold text-white"
            >
              <WhatsAppIcon className="h-4 w-4" size={18} />
              <span>{hi ? "व्हाट्सएप" : "WhatsApp"}</span>
            </a>

            <button
              onClick={triggerEnquiry}
              className="flex-[1.2] flex items-center justify-center gap-1.5 rounded-full bg-[#3e0c16] py-2.5 text-xs font-semibold text-white"
            >
              <Calendar className="h-3.5 w-3.5 text-[#b8893b]" />
              <span>{hi ? "पूछताछ" : "Enquire"}</span>
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
