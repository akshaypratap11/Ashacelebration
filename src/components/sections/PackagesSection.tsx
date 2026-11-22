import React from "react";
import { Link } from "@/i18n/routing";
import { getLocale } from "next-intl/server";
import { Card } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { RoyalFlourish } from "@/ui/Ornament";
import { Check } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";

export async function PackagesSection() {
  const locale = (await getLocale()) as "en" | "hi";
  const { packages } = SITE_CONTENT;

  // RULE 3: "Sections with no real data must be hidden, not filled with fake text."
  if (!packages || packages.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-24 bg-[#FDFBF7] text-ink-900 border-b border-gold-300/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-800 bg-gold-100 px-3 py-1 rounded-sm border border-gold-300/50">
            Celebration Offerings
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 mt-3">
            Packages
          </h2>
          <RoyalFlourish className="my-2.5 opacity-80" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg: any) => (
            <Card key={pkg.id} className="flex flex-col justify-between p-6 bg-white">
              <div>
                <h3 className="font-heading text-xl font-bold text-ink-900">
                  {pkg.title[locale]}
                </h3>
                <div className="font-heading text-2xl font-bold text-crimson-700 my-4">
                  {pkg.price[locale]}
                </div>
                {pkg.items[locale].length > 0 && (
                  <ul className="space-y-2.5 text-xs text-ink-700 mb-6">
                    {pkg.items[locale].map((item: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <Link href={`/booking?package=${pkg.id}`} className="block w-full">
                <Button variant="outline" className="w-full">
                  Select Package
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
