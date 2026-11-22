import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { VenuePage } from "@/components/venue/VenuePage";
import { venues, pick, type Locale } from "@/data/site-content";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const v = venues["marriage-lawn"];
  return {
    title: `${pick(v.name, locale)} | Asha Celebration`,
    description: pick(v.tagline, locale),
  };
}

export default async function MarriageLawnPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <VenuePage v={venues["marriage-lawn"]} locale={locale} />;
}
