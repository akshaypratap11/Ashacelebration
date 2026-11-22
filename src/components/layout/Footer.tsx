import React from "react";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { RoyalFlourish } from "@/ui/Ornament";
import { MapPin, Phone, Mail, Clock, ShieldCheck } from "lucide-react";

export async function Footer() {
  const t = await getTranslations("footer");
  const tBrand = await getTranslations("brand");
  const tNav = await getTranslations("nav");

  return (
    <footer className="bg-[#171513] text-[#FAF7EE] pt-16 pb-24 sm:pb-16 border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top brand ornament */}
        <div className="text-center mb-10">
          <RoyalFlourish className="opacity-75" />
          <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-widest text-gold-400 mt-2">
            ASHA CELEBRATION
          </h3>
          <p className="text-xs sm:text-sm text-gold-200/80 mt-1 max-w-md mx-auto">
            {t("tagline")}
          </p>
        </div>

        {/* 4-column footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-10 border-y border-gold-500/15">
          {/* Col 1: About & Location */}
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
                  {tNav("marriageLawn")} (800 - 2,000 Guests)
                </Link>
              </li>
              <li>
                <Link
                  href="/party-lawn"
                  className="hover:text-gold-300 transition-colors"
                >
                  {tNav("partyLawn")} (150 - 600 Guests)
                </Link>
              </li>
              <li>
                <Link
                  href="/hotel"
                  className="hover:text-gold-300 transition-colors"
                >
                  {tNav("hotel")} (16 Luxury Suites)
                </Link>
              </li>
              <li>
                <Link
                  href="/packages"
                  className="hover:text-gold-300 transition-colors"
                >
                  {tNav("packages")}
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
                <span>{tBrand("location")}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href={`tel:${tBrand("phone")}`}
                  className="hover:text-gold-300 transition-colors"
                >
                  {tBrand("phone")}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <span>{tBrand("email")}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span className="text-xs text-gold-200/90">{t("timings")}</span>
              </div>
            </div>
          </div>

          {/* Col 4: Exclusivity Guarantee */}
          <div className="space-y-4 bg-ink-800/60 p-5 rounded-sm border border-gold-500/20">
            <div className="flex items-center gap-2 text-gold-300">
              <ShieldCheck className="w-5 h-5" />
              <h4 className="font-heading text-sm font-semibold tracking-wider">
                100% Exclusivity Promise
              </h4>
            </div>
            <p className="text-xs text-ivory-200/80 leading-relaxed">
              We host only ONE wedding per day on the Grand Marriage Lawn. Your family enjoys undivided attention, dedicated catering pavilions, and private access to all suites.
            </p>
            <div className="pt-2">
              <Link
                href="/booking"
                className="inline-block text-xs font-semibold text-gold-400 hover:text-gold-300 underline underline-offset-4"
              >
                Reserve Date Online →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 pt-4 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory-200/60 gap-4">
          <p>© {new Date().getFullYear()} {t("rights")}</p>
          <div className="flex items-center gap-4">
            <span className="text-gold-500/80">Payments Secured by Razorpay & UPI</span>
            <span>•</span>
            <span>All Rates in INR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
