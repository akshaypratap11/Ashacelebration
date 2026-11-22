import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { VenuePage } from "@/components/venue/VenuePage";
import { venues, site, pick, isPlaceholder, type Locale } from "@/data/site-content";

type Props = { params: Promise<{ locale: Locale }> };
const v = venues["marriage-lawn"];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: `${pick(v.name, locale)} | ${site.name}`,
    description: pick(v.tagline, locale),
    openGraph: {
      title: `${pick(v.name, locale)} | ${site.name}`,
      description: pick(v.tagline, locale),
      type: "website",
      locale: locale === "hi" ? "hi_IN" : "en_IN",
    },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  // JSON-LD EventVenue: omit placeholder fields
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: `${pick(v.name, locale)} - ${site.name}`,
    description: pick(v.tagline, locale),
    ...(!isPlaceholder(site.phone) && { telephone: `+91${site.phone}` }),
    ...(!isPlaceholder(site.address) && { address: site.address }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <VenuePage v={v} locale={locale} />
    </>
  );
}
