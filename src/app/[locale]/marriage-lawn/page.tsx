import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { VenuePage } from "@/components/venue/VenuePage";
import { venues, site, pick, type Locale } from "@/data/site-content";

type Props = { params: Promise<{ locale: Locale }> };
const v = venues["marriage-lawn"];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return { title: `${pick(v.name, locale)} | ${site.name}`, description: pick(v.tagline, locale) };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <VenuePage v={v} locale={locale} />;
}
