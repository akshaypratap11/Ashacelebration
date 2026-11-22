"use client";

import React, { useState, useEffect, useTransition } from "react";
import { Link, useRouter, usePathname } from "@/i18n/routing";
import { useLocale } from "next-intl";
import { Menu, X, Calendar, ArrowRight } from "lucide-react";
import { Button } from "./Button";
import { site, hero, worlds } from "@/data/site-content";

export function Header() {
  const locale = useLocale() as "en" | "hi";
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Detect scroll to transition from transparent over hero to solid ivory
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Language switch handler
  const handleLanguageChange = (targetLocale: "en" | "hi") => {
    if (targetLocale === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: targetLocale });
    });
  };

  const navLinks = [
    {
      href: "/marriage-lawn",
      label: locale === "hi" ? "मैरिज लॉन" : "Marriage Lawn",
    },
    {
      href: "/party-lawn",
      label: locale === "hi" ? "पार्टी लॉन" : "Party Lawn",
    },
    {
      href: "/hotel",
      label: locale === "hi" ? "होटल और कमरे" : "Hotel & Rooms",
    },
    {
      href: "/gallery",
      label: locale === "hi" ? "गैलरी" : "Gallery",
    },
    {
      href: "/contact",
      label: locale === "hi" ? "संपर्क" : "Contact",
    },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-ivory/95 backdrop-blur-md border-b border-gold/20 shadow-xs py-3.5"
            : "bg-transparent border-b border-gold/15 py-5"
        }`}
      >
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Text-Only Wordmark */}
          <Link
            href="/"
            className="group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label={`${site.name} Home`}
          >
            <span
              className={`font-heading text-xl sm:text-2xl font-normal tracking-[0.06em] transition-colors ${
                isScrolled
                  ? "text-ink group-hover:text-maroon"
                  : "text-ivory group-hover:text-gold-light"
              }`}
            >
              {site.name}
            </span>
            <span
              className={`text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-medium -mt-1 select-none ${
                isScrolled ? "text-gold" : "text-gold-light"
              }`}
            >
              {locale === "hi" ? "विवाह · समारोह · आवास" : "Lawn · Banquets · Hotel"}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.14em]"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 transition-colors hover-gold-underline ${
                  isScrolled
                    ? "text-ink/85 hover:text-maroon"
                    : "text-ivory/90 hover:text-gold-light"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Action: Language Switch + Check Dates CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Language Switcher */}
            <div
              className={`inline-flex items-center border border-gold/40 rounded-[2px] p-0.5 text-xs font-medium ${
                isScrolled ? "bg-ivory-dark/70" : "bg-maroon-dark/60 text-ivory"
              }`}
              role="group"
              aria-label="Language selection"
            >
              <button
                type="button"
                onClick={() => handleLanguageChange("en")}
                disabled={isPending}
                className={`px-2.5 py-1 rounded-[2px] transition-all text-xs tracking-wider uppercase ${
                  locale === "en"
                    ? isScrolled
                      ? "bg-maroon text-ivory font-semibold shadow-2xs"
                      : "bg-gold text-maroon-dark font-semibold shadow-2xs"
                    : isScrolled
                    ? "text-ink/70 hover:text-ink"
                    : "text-ivory/80 hover:text-ivory"
                }`}
                aria-pressed={locale === "en"}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange("hi")}
                disabled={isPending}
                className={`px-2.5 py-1 rounded-[2px] font-hindi transition-all text-xs ${
                  locale === "hi"
                    ? isScrolled
                      ? "bg-maroon text-ivory font-semibold shadow-2xs"
                      : "bg-gold text-maroon-dark font-semibold shadow-2xs"
                    : isScrolled
                    ? "text-ink/70 hover:text-ink"
                    : "text-ivory/80 hover:text-ivory"
                }`}
                aria-pressed={locale === "hi"}
              >
                हिंदी
              </button>
            </div>

            {/* Check Dates Button */}
            <Button
              href="/booking"
              variant={isScrolled ? "primary" : "outline"}
              size="sm"
              className={`hidden lg:inline-flex ${
                !isScrolled ? "!border-gold-light/60 !text-ivory hover:!bg-gold-light/20" : ""
              }`}
            >
              <Calendar className="w-3.5 h-3.5 mr-1.5 text-gold-light" />
              <span>{locale === "hi" ? "तारीख देखें" : "Check Dates"}</span>
            </Button>
          </div>

          {/* Mobile Menu Trigger & Mobile Language Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile Lang Button */}
            <button
              type="button"
              onClick={() => handleLanguageChange(locale === "en" ? "hi" : "en")}
              disabled={isPending}
              className={`px-2 py-1 text-xs font-semibold uppercase tracking-wider border border-gold/40 rounded-[2px] ${
                isScrolled ? "bg-ivory-dark/70 text-ink" : "bg-maroon-dark/60 text-ivory"
              }`}
              aria-label="Switch language"
            >
              {locale === "en" ? "हिन्दी" : "EN"}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className={`inline-flex items-center justify-center p-2 min-h-[44px] min-w-[44px] rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                isScrolled ? "text-ink hover:text-maroon" : "text-ivory hover:text-gold-light"
              }`}
              aria-label="Open main menu"
              aria-expanded={isMobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay Drawer */}
      {isMobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-ivory text-ink flex flex-col justify-between p-6 sm:p-10 overflow-y-auto animate-in fade-in duration-200"
        >
          {/* Top Bar inside Menu */}
          <div className="flex items-center justify-between border-b border-gold/20 pb-5">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex flex-col"
            >
              <span className="font-heading text-2xl font-normal tracking-[0.06em] text-ink">
                {site.name}
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-gold font-medium">
                {locale === "hi" ? "विवाह · समारोह · आवास" : "Marriage Lawn · Party Lawn · Hotel"}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex items-center justify-center p-2 min-h-[44px] min-w-[44px] rounded-[2px] text-ink hover:text-maroon border border-gold/30 hover:bg-gold-pale/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links - Large Editorial Serif */}
          <nav className="py-8 space-y-4 my-auto">
            {navLinks.map((item) => (
              <div key={item.href} className="border-b border-gold/15 pb-3">
                <Link
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group flex items-center justify-between text-2xl sm:text-3xl font-heading text-ink hover:text-maroon transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-5 h-5 text-gold group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            ))}
          </nav>

          {/* Bottom Actions inside Menu */}
          <div className="space-y-4 pt-4 border-t border-gold/20">
            {/* Language Selection */}
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.16em] text-gold font-medium">
                Language / भाषा:
              </span>
              <div className="inline-flex border border-gold/40 rounded-[2px] bg-ivory-dark p-0.5">
                <button
                  type="button"
                  onClick={() => handleLanguageChange("en")}
                  className={`px-3 py-1.5 text-xs uppercase font-medium rounded-[2px] ${
                    locale === "en" ? "bg-maroon text-ivory font-semibold" : "text-ink"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange("hi")}
                  className={`px-3 py-1.5 text-xs font-hindi font-medium rounded-[2px] ${
                    locale === "hi" ? "bg-maroon text-ivory font-semibold" : "text-ink"
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            {/* Check Dates Primary Action */}
            <Button
              href="/booking"
              variant="primary"
              size="lg"
              className="w-full justify-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Calendar className="w-4 h-4 mr-2 text-gold-light" />
              <span>{locale === "hi" ? "तारीख देखें और बुक करें" : "Check Dates & Reserve"}</span>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
