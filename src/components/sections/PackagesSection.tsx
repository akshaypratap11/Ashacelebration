import React from "react";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { Card } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { RoyalFlourish } from "@/ui/Ornament";
import { Check, Crown, Sparkles, Star } from "lucide-react";

export async function PackagesSection() {
  const t = await getTranslations("packages");

  const packages = [
    {
      id: "lawn-exclusivity",
      title: t("pkg1Title"),
      tag: t("pkg1Tag"),
      price: t("pkg1Price"),
      priceSub: "Inclusive of lawn, 3 suites & power backup",
      highlight: false,
      items: [
        "Exclusive 24-hr access to Grand Marriage Lawn",
        "Complimentary Bridal Maharaja Suite + 2 Guest AC Rooms",
        "Full 250 kVA DG Generator Power Backup",
        "Valet parking staff & dedicated security guards",
        "Venue cleaning & waste clearance crew",
      ],
      cta: "Select Lawn Package",
      icon: Crown,
    },
    {
      id: "grand-celebration",
      title: t("pkg2Title"),
      tag: t("pkg2Tag"),
      price: t("pkg2Price"),
      priceSub: "Our flagship comprehensive wedding package",
      highlight: true,
      badgeText: "MOST CELEBRATED",
      items: [
        "Both Marriage Lawn & Party Lawn for multi-day ceremonies",
        "10 AC Hotel Rooms for immediate family & baraat",
        "Signature entrance floral gateway & royal mandap truss",
        "Complete ambient festival lighting & chandeliers",
        "Dedicated venue manager & coordinator on site",
      ],
      cta: "Reserve Grand Package",
      icon: Sparkles,
    },
    {
      id: "maharaja-imperial",
      title: t("pkg3Title"),
      tag: t("pkg3Tag"),
      price: t("pkg3Price"),
      priceSub: "Bespoke full property buyout for 3 days",
      highlight: false,
      items: [
        "Complete 3-day property buyout (All Lawns + All 16 Hotel Rooms)",
        "Bespoke themed floral & fabric decor by master artisans",
        "Curated multi-cuisine banquet setup & live counters",
        "Baraat elephant/horse coordination & DJ sound setup",
        "VIP bridal concierge service & luggage handling",
      ],
      cta: "Request Bespoke Quote",
      icon: Star,
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#FDFBF7] text-ink-900 border-b border-gold-300/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-3">
            {t("badge")}
          </Badge>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink-900">
            {t("title")}
          </h2>
          <RoyalFlourish className="my-3 opacity-80" />
          <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <Card
                key={pkg.id}
                className={`flex flex-col justify-between p-8 relative transition-all duration-300 ${
                  pkg.highlight
                    ? "bg-[#FCF9F2] border-2 border-gold-500 shadow-xl lg:-translate-y-2"
                    : "bg-white border border-[#E9DFCE] shadow-sm hover:border-gold-400"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-crimson-700 text-ivory-100 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full shadow-md border border-gold-400/50">
                      {pkg.badgeText}
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`p-2.5 rounded-sm ${
                        pkg.highlight
                          ? "bg-gold-500 text-ink-900"
                          : "bg-gold-100 text-gold-700"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-bold text-ink-900">
                        {pkg.title}
                      </h3>
                      <p className="text-xs text-ink-500">{pkg.tag}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="my-6 pb-6 border-b border-gold-200/60">
                    <div className="font-heading text-3xl sm:text-4xl font-extrabold text-crimson-700">
                      {pkg.price}
                    </div>
                    <div className="text-xs text-ink-500 mt-1">
                      {pkg.priceSub}
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-3.5 text-xs sm:text-sm text-ink-700 mb-8">
                    {pkg.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <div>
                  <Link href={`/booking?package=${pkg.id}`} className="block w-full">
                    <Button
                      variant={pkg.highlight ? "gold" : "outline"}
                      className="w-full text-sm font-semibold py-3"
                    >
                      {pkg.cta}
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
