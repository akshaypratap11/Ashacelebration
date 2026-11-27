"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone, Crown } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Link, usePathname } from "@/i18n/navigation";
import { site, navigation, type Locale } from "@/content/site";
import { trackEvent } from "@/lib/analytics";
import { useRequestDialog } from "@/components/request/RequestDialogContext";

interface NavbarProps {
  locale: Locale;
  onOpenEnquiry?: (interest?: string) => void;
}

export function Navbar({ locale, onOpenEnquiry }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();
  const hi = locale === "hi";
  const { openRequest } = useRequestDialog();

  const triggerEnquiry = (interest?: string) => {
    if (onOpenEnquiry) {
      onOpenEnquiry(interest);
    } else {
      const kind =
        interest === "party-lawn" || interest === "party_lawn"
          ? "party_lawn"
          : interest === "hotel"
          ? "hotel"
          : interest === "marriage-lawn" || interest === "marriage_lawn"
          ? "marriage_lawn"
          : undefined;
      openRequest(kind ? { kind } : undefined);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Section spy
      const sections = ["venues", "experience", "gallery", "stay", "occasions", "contact"];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(`#${sectionId}`);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Trap focus & Escape key for mobile menu
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-3 left-0 right-0 z-40 mx-auto w-[calc(100%-24px)] max-w-[1240px] transition-all duration-300 ${
          scrolled
            ? "border border-black/10 bg-[#FAF5EC]/90 backdrop-blur-md shadow-none"
            : "border border-black/5 bg-[#FAF5EC]/70 backdrop-blur-sm"
        } rounded-full px-5 py-2.5 sm:px-6 sm:py-3`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Wordmark & Royal Emblem */}
          <a
            href="#"
            className="flex items-center gap-2.5 sm:gap-3 group select-none transition-transform hover:scale-[1.02]"
            aria-label="Asha Celebration Home"
          >
            {/* Gilded Crown Crest Emblem */}
            <span className="grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#FAF5EC] to-white border border-[#b8893b]/45 shadow-xs group-hover:border-[#b8893b] group-hover:bg-[#3e0c16] transition-all duration-300">
              <Crown className="h-4 w-4 sm:h-5 sm:w-5 text-[#b8893b] group-hover:text-[#FAF5EC] transition-colors duration-300" />
            </span>

            {/* Unique Large Royal Typography */}
            <div className="flex flex-col">
              <span className="font-cinzel text-xl sm:text-2xl md:text-[1.65rem] font-bold tracking-[0.14em] uppercase text-[#3e0c16] leading-none group-hover:text-[#5B1220] transition-colors">
                {hi ? "आशा" : "ASHA"}
              </span>
              <span className="font-sans text-[8.5px] sm:text-[9.5px] font-bold tracking-[0.34em] uppercase text-[#b8893b] leading-tight block mt-0.5">
                {hi ? "सेलिब्रेशन" : "CELEBRATION"}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main Navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  activeSection === item.href
                    ? "text-[#3e0c16] font-semibold"
                    : "text-ink/75 hover:text-ink"
                }`}
              >
                {item.label[locale]}
                {activeSection === item.href && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#3e0c16]" />
                )}
              </a>
            ))}
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center gap-3">
            {/* Language Switch */}
            <Link
              href={pathname || "/"}
              locale={hi ? "en" : "hi"}
              onClick={() => trackEvent("language_switch", { to: hi ? "en" : "hi" })}
              className="rounded-full border border-black/10 bg-white/60 px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-white focus:outline-none"
              aria-label="Switch Language"
            >
              {hi ? "EN" : "हिंदी"}
            </Link>

            {/* Plan Your Event Pill Button */}
            <button
              onClick={() => triggerEnquiry()}
              className="hidden sm:inline-flex rounded-full bg-[#3e0c16] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#5B1220] focus:ring-2 focus:ring-[#3e0c16]"
            >
              {hi ? "योजना बनाएं" : "Plan your event"}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="grid h-9 w-9 place-items-center rounded-full border border-black/10 text-ink lg:hidden"
              aria-expanded={open}
              aria-label="Toggle navigation menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Sheet */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF5EC] p-6 sm:p-8 animate-in fade-in duration-200 lg:hidden"
        >
          {/* Top Bar with Royal Brand and Close */}
          <div className="flex items-center justify-between border-b border-black/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#FAF5EC] to-white border border-[#b8893b]/45 text-[#b8893b]">
                <Crown className="h-4 w-4" />
              </span>
              <div className="flex flex-col">
                <span className="font-cinzel text-xl font-bold tracking-[0.14em] uppercase text-[#3e0c16] leading-none">
                  {hi ? "आशा" : "ASHA"}
                </span>
                <span className="font-sans text-[8.5px] font-bold tracking-[0.32em] uppercase text-[#b8893b] leading-tight block mt-0.5">
                  {hi ? "सेलिब्रेशन" : "CELEBRATION"}
                </span>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full border border-black/10 text-ink"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Large Staggered Nav Links */}
          <nav className="flex flex-col gap-5 py-8" aria-label="Mobile Navigation">
            {navigation.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-serif text-3xl sm:text-4xl font-normal text-ink transition hover:text-[#3e0c16]"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {item.label[locale]}
              </a>
            ))}
          </nav>

          {/* Bottom Actions */}
          <div className="space-y-4 pt-6 border-t border-black/10">
            <button
              onClick={() => {
                setOpen(false);
                triggerEnquiry();
              }}
              className="w-full rounded-full bg-[#3e0c16] py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#5B1220]"
            >
              {hi ? "समारोह की योजना बनाएं" : "Plan your event"}
            </button>

            <div className="flex items-center gap-3">
              <a
                href={`tel:+91${site.phone.replace(/[^0-9]/g, "")}`}
                className="flex-1 flex items-center justify-center gap-2 rounded-full border border-black/15 bg-white py-3 text-xs font-semibold text-ink"
              >
                <Phone className="h-4 w-4" />
                <span>{hi ? "कॉल करें" : "Call Us"}</span>
              </a>

              <a
                href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-xs font-semibold text-white"
              >
                <WhatsAppIcon className="h-4 w-4" size={18} />
                <span>{hi ? "व्हाट्सएप" : "WhatsApp"}</span>
              </a>
            </div>

            <div className="flex justify-center pt-2">
              <Link
                href={pathname || "/"}
                locale={hi ? "en" : "hi"}
                onClick={() => setOpen(false)}
                className="text-xs font-semibold uppercase tracking-wider text-ink/75 hover:text-ink underline"
              >
                {hi ? "Switch to English" : "हिंदी में देखें"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
