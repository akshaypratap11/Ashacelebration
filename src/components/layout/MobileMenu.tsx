"use client";

import React from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { X, Calendar, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/ui/Button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const tNav = useTranslations("nav");
  const tBrand = useTranslations("brand");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink-900/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div className="fixed inset-y-0 right-0 w-full max-w-xs sm:max-w-sm bg-[#FDFBF7] shadow-2xl flex flex-col justify-between border-l border-gold-300/40 p-6 overflow-y-auto">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-gold-300/30">
            <div>
              <span className="font-heading text-lg font-bold tracking-wide text-ink-900">
                ASHA CELEBRATION
              </span>
              <p className="text-xs text-gold-700">Royal Venue & Hotel</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-sm text-ink-600 hover:text-ink-900 hover:bg-ivory-200 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Venue Highlights Links */}
          <div className="py-6 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-800">
              Our Royal Spaces
            </p>
            <div className="space-y-2">
              <Link
                href="/marriage-lawn"
                onClick={onClose}
                className="flex items-center justify-between p-3 rounded-sm bg-ivory-100 border border-gold-200/80 hover:bg-gold-50 transition-colors"
              >
                <div>
                  <div className="font-heading font-semibold text-ink-900">
                    {tNav("marriageLawn")}
                  </div>
                  <div className="text-xs text-ink-500">800 - 2,000 Guests</div>
                </div>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>

              <Link
                href="/party-lawn"
                onClick={onClose}
                className="flex items-center justify-between p-3 rounded-sm bg-ivory-100 border border-gold-200/80 hover:bg-gold-50 transition-colors"
              >
                <div>
                  <div className="font-heading font-semibold text-ink-900">
                    {tNav("partyLawn")}
                  </div>
                  <div className="text-xs text-ink-500">150 - 600 Guests</div>
                </div>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>

              <Link
                href="/hotel"
                onClick={onClose}
                className="flex items-center justify-between p-3 rounded-sm bg-ivory-100 border border-gold-200/80 hover:bg-gold-50 transition-colors"
              >
                <div>
                  <div className="font-heading font-semibold text-ink-900">
                    {tNav("hotel")}
                  </div>
                  <div className="text-xs text-ink-500">16 Luxury Rooms</div>
                </div>
                <ArrowRight className="w-4 h-4 text-gold-600" />
              </Link>
            </div>

            {/* General links */}
            <div className="pt-4 border-t border-gold-200/60 space-y-3 text-sm font-medium text-ink-800">
              <Link
                href="/packages"
                onClick={onClose}
                className="block py-1 hover:text-crimson-700 transition-colors"
              >
                {tNav("packages")}
              </Link>
              <Link
                href="/gallery"
                onClick={onClose}
                className="block py-1 hover:text-crimson-700 transition-colors"
              >
                {tNav("gallery")}
              </Link>
              <Link
                href="/contact"
                onClick={onClose}
                className="block py-1 hover:text-crimson-700 transition-colors"
              >
                {tNav("contact")}
              </Link>
              <Link
                href="/admin"
                onClick={onClose}
                className="block py-1 text-xs text-gold-800 hover:text-gold-900 transition-colors"
              >
                {tNav("admin")}
              </Link>
            </div>
          </div>
        </div>

        {/* Footer CTAs */}
        <div className="pt-6 border-t border-gold-300/30 space-y-3">
          <Link href="/booking" onClick={onClose} className="block w-full">
            <Button variant="default" className="w-full gap-2 py-3">
              <Calendar className="w-4 h-4 text-gold-300" />
              <span>{tNav("checkDates")}</span>
            </Button>
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${tBrand("phone")}`}
              className="flex items-center justify-center gap-1.5 p-2.5 rounded-sm border border-gold-400 bg-white text-xs font-semibold text-ink-900 shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 text-crimson-700" />
              <span>Call Us</span>
            </a>
            <a
              href={`https://wa.me/${tBrand("whatsapp").replace(/[^0-9]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 p-2.5 rounded-sm bg-[#25D366] text-white text-xs font-semibold shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
