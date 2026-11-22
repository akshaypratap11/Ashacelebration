"use client";

import React, { useState } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Button } from "@/ui/Button";
import { Phone, Calendar, Menu, X, MessageCircle } from "lucide-react";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const tNav = useTranslations("nav");
  const tBrand = useTranslations("brand");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gold-300/40 bg-[#FAF7F2]/95 backdrop-blur-md transition-all">
        {/* Top announcement bar for mobile/desktop */}
        <div className="bg-[#1D1A18] text-[#F3EDE0] px-4 py-1 text-xs text-center flex items-center justify-between sm:justify-center gap-4">
          <span className="hidden sm:inline font-light tracking-wide text-gold-300">
            {tBrand("tagline")}
          </span>
          <div className="flex items-center gap-4 mx-auto sm:mx-0">
            <a
              href={`tel:${tBrand("phone")}`}
              className="flex items-center gap-1.5 hover:text-gold-300 transition-colors"
            >
              <Phone className="w-3 h-3 text-gold-400" />
              <span>{tBrand("phone")}</span>
            </a>
            <span className="text-gold-600/50 hidden sm:inline">•</span>
            <a
              href={`https://wa.me/${tBrand("whatsapp").replace(/[^0-9]/g, "")}?text=Namaste%20Asha%20Celebration,%20I%20am%20inquiring%20about%20booking%20dates.`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-green-400 hover:text-green-300 transition-colors"
            >
              <MessageCircle className="w-3 h-3" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full border border-gold-500/60 flex items-center justify-center bg-ivory-100 shadow-xs group-hover:border-gold-500 transition-colors">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-crimson-700"
              >
                <path
                  d="M12 2L15 8L21 9L16.5 13.5L18 20L12 16.5L6 20L7.5 13.5L3 9L9 8L12 2Z"
                  fill="#C59B27"
                  stroke="#751520"
                  strokeWidth="1"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-xl sm:text-2xl font-bold tracking-wider text-ink-900 group-hover:text-crimson-700 transition-colors">
                ASHA CELEBRATION
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-gold-700 font-semibold -mt-1">
                Lawn • Banquet • Hotel
              </span>
            </div>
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
              href="/packages"
              className="hover:text-crimson-700 transition-colors py-1"
            >
              {tNav("packages")}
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
