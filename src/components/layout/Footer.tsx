import React from "react";
import { Link } from "@/i18n/routing";
import { getTranslations, getLocale } from "next-intl/server";
import { RoyalFlourish } from "@/ui/Ornament";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SITE_CONTENT, isPlaceholder } from "@/data/site-content";

export async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const locale = (await getLocale()) as "en" | "hi";
  const { business } = SITE_CONTENT;

  const hasPhone = !isPlaceholder(business.phone);
  const hasEmail = !isPlaceholder(business.email);
  const hasAddress = !isPlaceholder(business.address[locale]);

  return (
    <footer className="bg-[#171513] text-[#FAF7EE] pt-16 pb-24 sm:pb-16 border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top text-only wordmark (Requirement 5) */}
        <div className="text-center mb-10">
          <RoyalFlourish className="opacity-75" />
          <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-widest text-gold-400 mt-2">
            {business.wordmark.toUpperCase()}
          </h3>
          <p className="text-xs text-gold-200/80 mt-1 max-w-md mx-auto uppercase tracking-wider">
            Marriage Lawn • Party Lawn • Hotel
          </p>
        </div>

        {/* 3-column footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 py-10 border-y border-gold-500/15">
          {/* Col 1: Spaces */}
          <div className="space-y-4">
            <h4 className="font-heading text-base font-semibold text-gold-300 tracking-wider">
              {t("venues")}
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory-200/80">
              <li>
                <Link
                  href="/marriage-lawn"
                  className="hover:text-gold-300 transition-colors"
                >
                  {tNav("marriageLawn")}
                </Link>
              </li>
              <li>
                <Link
                  href="/party-lawn"
                  className="hover:text-gold-300 transition-colors"
                >
                  {tNav("partyLawn")}
                </Link>
              </li>
              <li>
                <Link
                  href="/hotel"
                  className="hover:text-gold-300 transition-colors"
                >
                  {tNav("hotel")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading text-base font-semibold text-gold-300 tracking-wider">
              {t("quickLinks")}
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory-200/80">
              <li>
                <Link href="/booking" className="hover:text-gold-300 transition-colors">
                  {tNav("checkDates")}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold-300 transition-colors">
                  {tNav("gallery")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-300 transition-colors">
                  {tNav("contact")}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-gold-300 transition-colors">
                  {tNav("admin")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="space-y-4">
            <h4 className="font-heading text-base font-semibold text-gold-300 tracking-wider">
              {t("contactInfo")}
            </h4>
            <div className="space-y-3 text-sm text-ivory-200/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>
                  {hasAddress ? business.address[locale] : "Address: TODO_ADDRESS"}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <span>
                  {hasPhone ? business.phone : "Phone: TODO_PHONE"}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>
                  {hasEmail ? business.email : "Email: TODO_EMAIL"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory-200/60 gap-4">
          <p>© {new Date().getFullYear()} {t("rights")}</p>
          <div className="flex items-center gap-4">
            <span className="text-gold-500/80">Secure Payments via UPI & Razorpay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
