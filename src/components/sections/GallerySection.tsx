import React from "react";
import { Link } from "@/i18n/routing";
import { RoyalFlourish } from "@/ui/Ornament";
import { PlaceholderImage } from "@/ui/PlaceholderImage";
import { Button } from "@/ui/Button";
import { Calendar } from "lucide-react";
import { SITE_CONTENT } from "@/data/site-content";

export async function GallerySection() {
  const { galleryPlaceholders } = SITE_CONTENT;

  return (
    <section className="py-16 sm:py-24 bg-[#181615] text-ivory-100 border-b border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-400 bg-gold-500/10 px-3 py-1 rounded-sm border border-gold-500/30">
            Venue Visuals
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF7EE] mt-3">
            Celebration Gallery
          </h2>
          <RoyalFlourish className="my-2.5 opacity-80 text-gold-400" />
          <p className="text-xs sm:text-sm text-ivory-200/80 leading-relaxed">
            Venue photographic previews for Asha Celebration.
          </p>
        </div>

        {/* Placeholder Image Grid (Requirement 4: Never use any external or old images) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryPlaceholders.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-sm">
              <PlaceholderImage
                label={item.label}
                sublabel="Asha Celebration"
                aspectRatio="aspect-[16/11]"
                className="bg-[#23201D] border-gold-500/30 text-ivory-100"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/booking">
            <Button variant="gold" size="lg" className="gap-2 font-bold shadow-lg">
              <Calendar className="w-4 h-4 text-ink-950" />
              <span>Check Date Availability</span>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
