import React from "react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { RoyalFlourish } from "@/ui/Ornament";
import { Camera, ArrowRight } from "lucide-react";

export async function GallerySection() {
  const tNav = await getTranslations("nav");

  const images = [
    {
      src: "/images/hero/hero-wide.jpeg",
      alt: "Asha Celebration Marriage Lawn Night Illumination",
      caption: "Grand Entrance & Royal Lawn Courtyard",
      span: "col-span-1 md:col-span-2 row-span-2 h-96 md:h-full",
    },
    {
      src: "/images/gallery/gallery-01.jpeg",
      alt: "Mandap stage and banquet floral decoration",
      caption: "Elevated Ceremonial Mandap",
      span: "col-span-1 h-64 md:h-72",
    },
    {
      src: "/images/gallery/gallery-08.jpeg",
      alt: "Passage styled with red drapes and flowers",
      caption: "Illuminated Baraat Walkway",
      span: "col-span-1 h-64 md:h-72",
    },
    {
      src: "/images/gallery/gallery-09.jpeg",
      alt: "Outdoor lawn reception setup",
      caption: "Emerald Party Lawn Twilight Ambience",
      span: "col-span-1 h-64 md:h-72",
    },
    {
      src: "/images/gallery/gallery-07.jpeg",
      alt: "Wedding walkway with circular glowing arches",
      caption: "Royal Passage & Floral Arches",
      span: "col-span-1 h-64 md:h-72",
    },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#181615] text-ivory-100 border-b border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="bg-gold-500/20 text-gold-300 border-gold-400/40 mb-3">
            Visual Splendor
          </Badge>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#FAF7EE]">
            Moments of Royal Splendor
          </h2>
          <RoyalFlourish className="my-3 opacity-80 text-gold-400" />
          <p className="text-sm sm:text-base text-ivory-200/80 leading-relaxed">
            Immerse yourself in real celebrations held at Asha Celebration. From celestial mandap stages to vibrant Sangeet dances under the stars.
          </p>
        </div>

        {/* Editorial Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <div
              key={idx}
              className={`relative overflow-hidden rounded-sm group border border-gold-500/30 ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-300 block mb-1">
                  Asha Celebration
                </span>
                <p className="font-heading text-base sm:text-lg font-bold text-white leading-tight">
                  {img.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Gallery CTA */}
        <div className="mt-12 text-center">
          <Link href="/gallery">
            <Button variant="outline" size="lg" className="border-gold-400/60 text-gold-300 hover:bg-gold-500/10 gap-2">
              <Camera className="w-4 h-4" />
              <span>View Complete 50+ Photo Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
