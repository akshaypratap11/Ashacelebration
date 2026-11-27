import React from "react";
import { Link } from "@/i18n/routing";
import { getLocale } from "next-intl/server";
import { site, hero, worlds, pick, isPlaceholder, type Locale } from "@/data/site-content";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";

export async function Footer() {
  const currentLocale = (await getLocale()) as Locale;
  const isHi = currentLocale === "hi";

  const hasPhone = !isPlaceholder(site.phone);
  const hasEmail = !isPlaceholder(site.email);
  const hasAddress = !isPlaceholder(site.address);
  const hasCity = !isPlaceholder(site.city);

  return (
    <footer className="bg-maroon-dark text-ivory pt-20 pb-28 lg:pb-16 border-t border-gold/30">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4-Column Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14">
          {/* Col 1: Wordmark & Tagline (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="space-y-1">
              <span className="block text-eyebrow font-medium text-gold uppercase tracking-[0.22em]">
                {pick(hero.eyebrow, currentLocale)}
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-normal tracking-[0.06em] text-ivory">
                {site.name}
              </h3>
            </div>

            <p className="text-body font-light text-ivory-dark/75 leading-relaxed max-w-sm">
              {pick(hero.sub, currentLocale)}
            </p>

            <div className="pt-2">
              <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-gold/80 font-medium">
                {isHi ? "शाही सत्कार और परंपरा" : "Royal Warmth & Celebrations"}
              </span>
            </div>
          </div>

          {/* Col 2: The Worlds / Sanctuaries (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs uppercase tracking-[0.22em] text-gold font-medium">
              {isHi ? "स्थल" : "The Sanctuaries"}
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory-dark/80 font-light">
              {worlds.map((world) => (
                <li key={world.slug}>
                  <Link
                    href={`/${world.slug}`}
                    className="hover:text-gold-light transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{pick(world.title, currentLocale)}</span>
                    <ArrowUpRight className="w-3 h-3 text-gold/60 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation & Reservations (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs uppercase tracking-[0.22em] text-gold font-medium">
              {isHi ? "नेविगेशन" : "Explore"}
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory-dark/80 font-light">
              <li>
                <Link
                  href="/plan-your-event"
                  className="hover:text-gold-light transition-colors"
                >
                  {isHi ? "तारीख देखें" : "Check Dates"}
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-gold-light transition-colors"
                >
                  {isHi ? "गैलरी" : "Gallery"}
                </Link>
              </li>
              <li>
                <Link
                  href="/track"
                  className="hover:text-gold-light transition-colors text-gold font-medium"
                >
                  {isHi ? "अनुरोध ट्रैक करें" : "Track Request"}
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-gold-light transition-colors"
                >
                  {isHi ? "संपर्क" : "Contact"}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="hover:text-gold-light transition-colors text-ivory-dark/50"
                >
                  {isHi ? "प्रबंधन" : "Management"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Inquiries (3 cols - all from site-content) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs uppercase tracking-[0.22em] text-gold font-medium">
              {isHi ? "संपर्क और पूछताछ" : "Inquiries"}
            </h4>

            {hasAddress || hasPhone || hasEmail ? (
              <div className="space-y-3 text-sm text-ivory-dark/80 font-light">
                {hasAddress && (
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>
                      {site.address}
                      {hasCity ? `, ${site.city}` : ""}
                    </span>
                  </div>
                )}
                {hasPhone && (
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-gold shrink-0" />
                    <a
                      href={`tel:+91${site.phone.replace(/\D/g, "")}`}
                      className="hover:text-gold-light transition-colors"
                    >
                      +91 {site.phone}
                    </a>
                  </div>
                )}
                {hasEmail && (
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-gold shrink-0" />
                    <a
                      href={`mailto:${site.email}`}
                      className="hover:text-gold-light transition-colors"
                    >
                      {site.email}
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2 text-xs text-ivory-dark/70 font-light leading-relaxed">
                <p>
                  {isHi
                    ? "तारीखों की उपलब्धता और बुकिंग विवरण ऑनलाइन डेस्क के माध्यम से प्राप्त किए जा सकते हैं।"
                    : "Reservation inquiries and venue availability are managed directly through our concierge desk."}
                </p>
                <Link
                  href="/contact"
                  className="inline-block text-gold text-xs uppercase tracking-wider underline hover:text-gold-light"
                >
                  {isHi ? "संदेश भेजें" : "Submit Inquiry"}
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar: Copyright & Editorial Note */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory-dark/60 font-light gap-3">
          <p>
            © {new Date().getFullYear()} {site.name}. {isHi ? "सर्वाधिकार सुरक्षित।" : "All rights reserved."}
          </p>
          <p className="text-gold/70 text-[11px] tracking-wider uppercase font-medium">
            {isHi ? "शाही गरिमा · अविस्मरणीय उत्सव" : "Royal Warmth · Handcrafted Celebrations"}
          </p>
        </div>
      </div>
    </footer>
  );
}
