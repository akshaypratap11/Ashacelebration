import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Services } from "@/components/home/Services";
import { Worlds } from "@/components/home/Worlds";
import { Moments } from "@/components/home/Moments";
import { Stats } from "@/components/home/Stats";
import { HotelTeaser } from "@/components/home/HotelTeaser";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCTA } from "@/components/home/FinalCTA";
import { site, isPlaceholder, type Locale } from "@/data/site-content";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const hi = locale === "hi";
  return {
    title: hi
      ? `${site.name} | विवाह लॉन, पार्टी लॉन और होटल`
      : `${site.name} | Marriage Lawn, Party Lawn & Hotel`,
    description: hi
      ? "शादी, समारोह और ठहरने के लिए एक ही जगह।"
      : "Weddings, celebrations and stay, all at one address.",
    openGraph: { title: site.name, type: "website", locale: hi ? "hi_IN" : "en_IN" },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  // JSON-LD: placeholder wali fields chhod di jati hain
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "EventVenue", "Hotel"],
    name: site.name,
    ...(!isPlaceholder(site.phone) && { telephone: `+91${site.phone}` }),
    ...(!isPlaceholder(site.address) && { address: site.address }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero locale={locale} />
      <TrustStrip locale={locale} />
      <Services locale={locale} />
      <Worlds locale={locale} />
      <Moments locale={locale} />
      <Stats locale={locale} />
      <HotelTeaser locale={locale} />
      <Testimonials locale={locale} />
      <FinalCTA locale={locale} />
    </>
  );
}
