import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { StickyMobileBar } from "@/components/ui/StickyMobileBar";
import { cormorant, dmSans, tiroHindi } from "@/app/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Asha Celebration | Marriage Lawn, Party Lawn & Hotel",
  description:
    "Asha Celebration — a marriage lawn, a party lawn and a hotel, together at one address.",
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
    <html
      lang={locale}
      className={`scroll-smooth ${cormorant.variable} ${dmSans.variable} ${tiroHindi.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-ink antialiased selection:bg-gold-pale selection:text-maroon-dark">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <StickyMobileBar />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
