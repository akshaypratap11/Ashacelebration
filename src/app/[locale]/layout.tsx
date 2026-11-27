import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { cormorant, cinzel, dmSans, tiroHindi } from "@/app/fonts";
import { RequestDialogProvider } from "@/components/request/RequestDialogContext";
import type { Locale } from "@/data/site-content";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ashacelebration.com"),
  title: "Asha Celebration | Marriage Lawn, Party Lawn & Hotel",
  description:
    "Asha Celebration — a marriage lawn, a party lawn and a hotel, together at one address.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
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
      className={`scroll-smooth ${cormorant.variable} ${cinzel.variable} ${dmSans.variable} ${tiroHindi.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF5EC] text-ink antialiased selection:bg-[#EFE0BE] selection:text-[#3e0c16]">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <RequestDialogProvider locale={locale as Locale}>
            <main className="flex-1 flex flex-col min-h-screen">{children}</main>
          </RequestDialogProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
