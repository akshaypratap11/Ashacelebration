"use client";

import { useState } from "react";
import NextLink from "next/link";
import { Phone, Mail, MapPin, ArrowUp, Crown, Shield } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Link } from "@/i18n/routing";
import { site, navigation, type Locale } from "@/content/site";
import { PrivacyModal } from "@/components/ui/PrivacyModal";
import { useRequestDialog } from "@/components/request/RequestDialogContext";

interface FooterProps {
  locale: Locale;
  onOpenEnquiry?: () => void;
}

export function Footer({ locale, onOpenEnquiry }: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const hi = locale === "hi";
  const { openRequest } = useRequestDialog();

  const triggerEnquiry = () => {
    if (onOpenEnquiry) {
      onOpenEnquiry();
    } else {
      openRequest();
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-[#2A2320] text-white pt-20 pb-24 sm:pb-14 border-t border-white/10" aria-label="Site Footer">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          {/* Large Wordmark Reveal */}
          <div className="border-b border-white/10 pb-12 mb-14 overflow-hidden">
            <div className="flex items-center gap-4 sm:gap-6 mb-4">
              <span className="grid h-14 w-14 sm:h-18 sm:w-18 place-items-center rounded-full bg-white/5 border border-[#b8893b]/40 text-[#b8893b] shrink-0">
                <Crown className="h-7 w-7 sm:h-9 sm:w-9 text-[#b8893b]" />
              </span>
              <div className="flex flex-col">
                <span className="font-cinzel text-[clamp(2.5rem,7vw,5.5rem)] font-bold tracking-[0.14em] uppercase text-white/95 leading-none">
                  {hi ? "आशा" : "ASHA"}
                </span>
                <span className="font-sans text-xs sm:text-sm md:text-base font-semibold tracking-[0.38em] uppercase text-[#b8893b] mt-2">
                  {hi ? "सेलिब्रेशन • विवाह लॉन, पार्टी लॉन और होटल" : "CELEBRATION • MARRIAGE LAWN, PARTY LAWN & HOTEL"}
                </span>
              </div>
            </div>
            <span className="block text-sm text-white/60 mt-3 font-light tracking-wide">
              {site.tagline[locale]}
            </span>
          </div>

          {/* Four-Column Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 pb-14 border-b border-white/10 text-xs sm:text-sm">
            {/* Col 1: Brand Ethos */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-white">
                {hi ? "आशा सेलिब्रेशन" : "About Asha Celebration"}
              </h4>
              <p className="text-white/70 leading-relaxed font-light">
                {hi
                  ? "विवाह, पार्टी एवं होटल आवास का सुसज्जित एकल परिसर। हम आपके पारिवारिक उत्सवों को अविस्मरणीय बनाते हैं।"
                  : "A distinguished destination bringing together grand lawns and guest hospitality for landmark celebrations."}
              </p>
              <button
                onClick={triggerEnquiry}
                className="inline-flex rounded-full bg-[#b8893b] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#a6792f]"
              >
                {hi ? "तारीख की पूछताछ करें" : "Plan Your Event"}
              </button>
            </div>

            {/* Col 2: Navigation Links */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-white">
                {hi ? "परिसर व सेवाएं" : "Venues & Spaces"}
              </h4>
              <ul className="space-y-2.5 text-white/70">
                {navigation.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="hover:text-white transition">
                      {n.label[locale]}
                    </a>
                  </li>
                ))}
                <li>
                  <Link href="/track" className="hover:text-[#b8893b] transition text-[#b8893b]">
                    {hi ? "अनुरोध ट्रैक करें" : "Track My Request"} &rarr;
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Direct Contact */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-white">
                {hi ? "संपर्क सूत्र" : "Direct Contact"}
              </h4>
              <ul className="space-y-3 text-white/70">
                <li>
                  <a
                    href={site.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 hover:text-white transition group"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#b8893b] mt-0.5 group-hover:scale-110 transition-transform" />
                    <span>{site.address[locale]}, {site.city[locale]}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:+91${site.phone.replace(/[^0-9]/g, "")}`}
                    className="flex items-center gap-2.5 hover:text-white transition"
                  >
                    <Phone className="h-4 w-4 text-[#b8893b]" />
                    <span>+91 {site.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${site.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-white transition"
                  >
                    <WhatsAppIcon className="h-4 w-4" size={18} />
                    <span>WhatsApp</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-2.5 hover:text-white transition"
                  >
                    <Mail className="h-4 w-4 text-[#b8893b]" />
                    <span>{site.email}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Timings & Guidance */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-white">
                {hi ? "कार्यालय समय" : "Office Hours"}
              </h4>
              <p className="text-white/70 leading-relaxed font-light">
                {site.openingHours[locale]}
              </p>
              <p className="text-xs text-white/50 leading-relaxed pt-2">
                {hi
                  ? "परिसर के व्यक्तिगत दौरे के लिए पूर्व सूचना या फोन करना श्रेयस्कर है।"
                  : "Advance appointments are recommended for dedicated venue walkthroughs."}
              </p>
            </div>
          </div>

          {/* Bottom Legal Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p>
              &copy; {new Date().getFullYear()} {site.name}. {hi ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <button
                onClick={() => setPrivacyOpen(true)}
                className="hover:text-white transition underline"
              >
                {hi ? "गोपनीयता नीति" : "Privacy Policy"}
              </button>

              <NextLink
                href="/admin"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#b8893b]/40 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#EFE0BE] hover:bg-[#b8893b] hover:text-white transition"
              >
                <Shield className="h-3.5 w-3.5" />
                <span>{hi ? "एडमिन पैनल" : "Admin"}</span>
              </NextLink>

              <button
                onClick={scrollToTop}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-white/80 hover:bg-white hover:text-black transition"
                aria-label="Back to top"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        locale={locale}
      />
    </>
  );
}
