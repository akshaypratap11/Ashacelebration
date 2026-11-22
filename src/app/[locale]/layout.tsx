import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBottomBar } from "@/components/layout/MobileStickyBottomBar";
import "../globals.css";

export const metadata: Metadata = {
  title: "Asha Celebration | Grand Marriage Lawn, Party Lawn & Hotel",
  description:
    "The premier royal venue for grand Indian weddings, Sangeet, and family celebrations with 65,000 sq.ft. lawns and 16 boutique AC hotel rooms.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#1D1A18] antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          <main className="flex-1 pb-16 lg:pb-0">{children}</main>
          <Footer />
          <MobileStickyBottomBar />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
