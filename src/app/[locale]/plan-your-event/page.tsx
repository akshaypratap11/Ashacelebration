import React from "react";
import { Link } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { ContactSection } from "@/components/sections/ContactSection";
import { ArrowLeft } from "lucide-react";
import { type Locale } from "@/data/site-content";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function PlanYourEventPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isHi = locale === "hi";

  return (
    <div className="bg-ivory text-ink pt-28 sm:pt-36 pb-20">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-gold hover:text-maroon transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isHi ? "वापस मुख्य पृष्ठ" : "Back to Home"}</span>
        </Link>

        <div className="text-center max-w-3xl mx-auto space-y-3">
          <SectionHeading
            eyebrow={isHi ? "समारोह योजना" : "Event Planning Concierge"}
            title={isHi ? "अपने उत्सव की" : "Design Your Dream"}
            italicAccent={isHi ? "योजना बनाएं" : "Celebration"}
            intro={
              isHi
                ? "मैरिज लॉन, पार्टी लॉन और होटल कमरों के साथ अपने शुभ अवसर की संपूर्ण रूपरेखा तैयार करें।"
                : "Connect directly with our celebration advisors to organize wedding mandates, banquets, catering, and guest stays."
            }
            align="center"
          />
          <GoldDivider className="my-4 opacity-60" />
        </div>
      </div>

      <ContactSection />
    </div>
  );
}
