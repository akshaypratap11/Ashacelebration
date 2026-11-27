import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LandingPageClient } from "@/components/sections/LandingPageClient";
import { site, isPlaceholder, type Locale } from "@/content/site";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const hi = locale === "hi";
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ashacelebration.com";

  return {
    metadataBase: new URL(baseUrl),
    title: hi
      ? `${site.nameHi} | विवाह लॉन, पार्टी लॉन और होटल`
      : `${site.name} | Marriage Lawn, Party Lawn & Hotel`,
    description: hi
      ? "विवाह, पार्टी एवं होटल आवास का सुसज्जित एकल परिसर। अपने विशेष उत्सव की योजना बनाएं।"
      : "A grand marriage lawn, an intimate party lawn, and guest hotel rooms — united at one address.",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        hi: "/hi",
      },
    },
    openGraph: {
      title: hi ? site.nameHi : site.name,
      description: hi
        ? "विवाह, पार्टी एवं होटल आवास का सुसज्जित एकल परिसर।"
        : "A marriage lawn, a party lawn, and a hotel, together at one address.",
      type: "website",
      locale: hi ? "hi_IN" : "en_IN",
      url: `${baseUrl}/${locale}`,
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ashacelebration.com";

  // Structured Data (JSON-LD) omitting placeholder fields per PRD Section 9.9
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "EventVenue"],
        name: site.name,
        description: site.tagline.en,
        url: baseUrl,
        ...(!isPlaceholder(site.phone) && { telephone: `+91${site.phone}` }),
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.en,
          addressRegion: site.city.en,
          addressCountry: "IN",
        },
      },
      {
        "@type": "Hotel",
        name: `${site.name} Guest Suites`,
        description: "On-premises guest accommodations for wedding parties and events.",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.en,
          addressRegion: site.city.en,
          addressCountry: "IN",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPageClient locale={locale} />
    </>
  );
}
