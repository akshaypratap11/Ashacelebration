import React from "react";
import { setRequestLocale } from "next-intl/server";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { SITE_CONTENT } from "@/data/site-content";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function PackagesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { packages } = SITE_CONTENT;
  const isHi = locale === "hi";

  return (
    <div className="bg-ivory text-ink pt-28 sm:pt-36 pb-20">
      {packages.length > 0 ? (
        <PackagesSection />
      ) : (
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
          <SectionHeading
            eyebrow={isHi ? "समारोह पैकेज" : "Celebration Packages"}
            title={isHi ? "अनुकूलित" : "Customized Celebration"}
            italicAccent={isHi ? "पैकेज" : "Proposals"}
            intro={
              isHi
                ? "हमारी विशेष आयोजन दरें और पैकेज आपकी अतिथि संख्या और सेवाओं के अनुसार तैयार किए जाते हैं। कृपया परामर्श के लिए संपर्क करें।"
                : "Celebration proposals and custom venue arrangements are shaped according to your guest count and chosen services. Inquire below for a personalized quote."
            }
            align="center"
          />
          <GoldDivider className="my-6 opacity-60" />
        </div>
      )}
      <ContactSection />
    </div>
  );
}
