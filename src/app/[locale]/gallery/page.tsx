import React from "react";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { Badge } from "@/ui/Badge";
import { RoyalFlourish } from "@/ui/Ornament";
import { Button } from "@/ui/Button";
import { Link } from "@/i18n/routing";
import { Calendar } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function GalleryPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const images = [
    { src: "/images/hero/hero-wide.jpeg", title: "Marriage Lawn Night View" },
    { src: "/images/gallery/gallery-01.jpeg", title: "Mandap Platform & Stage" },
    { src: "/images/gallery/gallery-02.jpeg", title: "Boutique Hotel & Bridal Suite" },
    { src: "/images/gallery/gallery-03.jpeg", title: "Lawn Garden & Walkways" },
    { src: "/images/gallery/gallery-04.jpeg", title: "Grand Banquet Table Layout" },
    { src: "/images/gallery/gallery-05.jpeg", title: "Deluxe AC Guest Rooms" },
    { src: "/images/gallery/gallery-06.jpeg", title: "Cocktail Cabana & Seating" },
    { src: "/images/gallery/gallery-07.jpeg", title: "Illuminated Floral Archway" },
    { src: "/images/gallery/gallery-08.jpeg", title: "Grand Baraat Arrival Passage" },
    { src: "/images/gallery/gallery-09.jpeg", title: "Party Lawn Sunset Ambience" },
    { src: "/images/gallery/gallery-10.jpeg", title: "Dining Pavilion & Buffets" },
  ];

  return (
    <div className="bg-[#FAF7F2] text-ink-900 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-3">
            Photo Archive
          </Badge>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-ink-900">
            Celebration Gallery
          </h1>
          <RoyalFlourish className="my-3 opacity-80" />
          <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
            Authentic photographs of weddings, Sangeet galas, mandap ceremonies, and hospitality suites at Asha Celebration.
          </p>
        </div>

        {/* Masonry Image Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative h-72 rounded-sm overflow-hidden border border-[#E9DFCE] group shadow-sm hover:shadow-md transition-all duration-300"
            >
              <Image
                src={img.src}
                alt={img.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="font-heading text-sm font-bold text-white">
                  {img.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link href="/booking">
            <Button variant="gold" size="lg" className="gap-2 font-bold shadow-lg">
              <Calendar className="w-5 h-5 text-ink-900" />
              <span>Reserve Your Wedding Date Now</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
