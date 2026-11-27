"use client";

import { useState } from "react";
import { Crown, Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/Button";
import { nav, site, pick, type Locale } from "@/data/site-content";

export function Header({ locale }: { locale?: Locale }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const activeLocale = useLocale() as Locale;
  const currentLocale = locale || activeLocale || "en";
  const hi = currentLocale === "hi";
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));

  return (
    <header className="relative z-40 border-b border-black/10 bg-white">
      {/* dark corner shape (desktop) */}
      <div
        aria-hidden
        className="absolute right-0 top-0 hidden h-full w-[26%] rounded-bl-[120px] bg-brand lg:block pointer-events-none"
      />

      <div className="relative mx-auto flex h-20 max-w-[1280px] items-center gap-8 px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Crown className="h-9 w-9 text-brand shrink-0" aria-hidden />
          <span className="leading-tight">
            <span className="block font-serif text-2xl font-semibold text-brand">{site.name}</span>
            <span className="block text-xs text-ink/70">{pick(home_tag, currentLocale)}</span>
          </span>
        </Link>

        <span aria-hidden className="hidden h-10 w-px bg-black/20 lg:block shrink-0" />

        <nav className="hidden flex-1 gap-8 lg:flex items-center" aria-label="Main">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`py-2 text-[15px] transition-colors ${
                active(n.href)
                  ? "border-b-2 border-brand font-medium text-brand"
                  : "text-ink/80 hover:text-brand"
              }`}
            >
              {pick(n.label, currentLocale)}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-4 lg:flex relative z-10">
          <Link
            href={path || "/"}
            locale={hi ? "en" : "hi"}
            className="text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            {hi ? "EN" : "हिंदी"}
          </Link>
          <Button
            href="/plan-your-event"
            variant="outline"
            className="!border-white !text-white hover:!bg-white hover:!text-brand"
          >
            {hi ? "बुक करें" : "Book Now"}
          </Button>
        </div>

        <button
          className="ml-auto p-2 text-ink lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-black/10 bg-white px-5 pb-6 lg:hidden animate-in fade-in duration-150">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block border-b border-black/5 py-4 text-lg ${
                active(n.href) ? "font-medium text-brand" : "text-ink/80 hover:text-brand"
              }`}
            >
              {pick(n.label, currentLocale)}
            </Link>
          ))}
          <div className="mt-5 flex items-center gap-3">
            <Button href="/plan-your-event" onClick={() => setOpen(false)}>
              {hi ? "बुक करें" : "Book Now"}
            </Button>
            <Link
              href={path || "/"}
              locale={hi ? "en" : "hi"}
              className="flex items-center px-4 py-2 text-sm font-medium text-ink hover:text-brand"
              onClick={() => setOpen(false)}
            >
              {hi ? "EN" : "हिंदी"}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

const home_tag = { en: "Lawn · Banquet · Hotel", hi: "लॉन · बैंक्वेट · होटल" };
