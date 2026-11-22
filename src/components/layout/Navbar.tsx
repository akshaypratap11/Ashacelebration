"use client";

import React, { useState } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations, useLocale } from "next-intl";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Button } from "@/ui/Button";
import { Calendar, Menu, Phone, MessageCircle } from "lucide-react";
import { MobileMenu } from "./MobileMenu";
import { SITE_CONTENT, isPlaceholder } from "@/data/site-content";

export function Navbar() {
  const tNav = useTranslations("nav");
  const locale = useLocale() as "en" | "hi";
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { business } = SITE_CONTENT;

  const hasPhone = !isPlaceholder(business.phone);
  const hasWhatsapp = !isPlaceholder(business.whatsapp);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gold-300/40 bg-[#FAF7F2]/95 backdrop-blur-md transition-all">
        {/* Top announcement bar - only render contact info if real */}
        {(hasPhone || hasWhatsapp) && (
          <div className="bg-[#1D1A18] text-[#F3EDE0] px-4 py-1.5 text-xs text-center flex items-center justify-between sm:justify-center gap-4">
            <div className="flex items-center gap-4 mx-auto sm:mx-0">
              {hasPhone && (
                <a
                  href={`tel:${business.phone}`}
                  className="flex items-center gap-1.5 hover:text-gold-300 transition-colors"
                >
                  <Phone className="w-3 h-3 text-gold-400" />
                  <span>{business.phone}</span>
                </a>
              )}
              {hasPhone && hasWhatsapp && (
                <span className="text-gold-600/50 hidden sm:inline">•</span>
              )}
              {hasWhatsapp && (
                <a
                  href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-1.5 text-green-400 hover:text-green-300 transition-colors"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        )}

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Text-only Wordmark (Requirement 5) */}
          <Link href="/" className="flex flex-col group py-1">
            <span className="font-heading text-xl sm:text-2xl font-bold tracking-widest text-ink-900 group-hover:text-crimson-700 transition-colors">
              {business.wordmark.toUpperCase()}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-gold-700 font-semibold -mt-0.5">
              Marriage Lawn • Party Lawn • Hotel
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-ink-800">
            <Link
              href="/marriage-lawn"
              className="hover:text-crimson-700 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-crimson-700 hover:after:w-full after:transition-all"
            >
              {tNav("marriageLawn")}
            </Link>
            <Link
              href="/party-lawn"
              className="hover:text-crimson-700 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-crimson-700 hover:after:w-full after:transition-all"
            >
              {tNav("partyLawn")}
            </Link>
            <Link
              href="/hotel"
              className="hover:text-crimson-700 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-crimson-700 hover:after:w-full after:transition-all"
            >
              {tNav("hotel")}
            </Link>
            <Link
              href="/gallery"
              className="hover:text-crimson-700 transition-colors py-1"
            >
              {tNav("gallery")}
            </Link>
            <Link
              href="/contact"
              className="hover:text-crimson-700 transition-colors py-1"
            >
              {tNav("contact")}
            </Link>
          </nav>

          {/* Right Action: Language Switcher & Book Now CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <LanguageSwitcher />
            <Link href="/booking">
              <Button variant="default" size="default" className="gap-2 shadow-sm">
                <Calendar className="w-4 h-4 text-gold-300" />
                <span>{tNav("checkDates")}</span>
              </Button>
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <LanguageSwitcher />
            <button
              onClick={() => setIsMobileOpen(true)}
              className="p-2 rounded-sm text-ink-800 hover:bg-gold-100 transition-colors"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileMenu isOpen={isMobileOpen} onClose={() => setIsMobileOpen(false)} />
    </>
  );
}
