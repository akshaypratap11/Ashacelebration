"use client";

import { Plus } from "lucide-react";
import { faqs, type Locale } from "@/content/site";

interface FaqSectionProps {
  locale?: Locale;
}

export function FaqSection({ locale = "en" }: FaqSectionProps) {
  const hi = locale === "hi";

  // FAQPage JSON-LD schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q[locale],
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a[locale],
      },
    })),
  };

  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 sm:px-8 py-20 sm:py-28" aria-label="Frequently Asked Questions">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#b8893b]">
          <span className="h-px w-6 bg-[#b8893b]" />
          <span>{hi ? "सामान्य प्रश्न" : "Clear Answers"}</span>
          <span className="h-px w-6 bg-[#b8893b]" />
        </p>
        <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.2rem)] font-semibold text-ink leading-tight">
          {hi ? "अक्सर पूछे जाने वाले सवाल" : "Frequently Asked Questions"}
        </h2>
        <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
          {hi
            ? "परिसर, खान-पान, कैटरिंग, समय और बुकिंग से जुड़े आवश्यक प्रश्नों के उत्तर।"
            : "Clear facts regarding catering flexibility, room facilities, timings, and site booking."}
        </p>
      </div>

      <div className="divide-y divide-black/10 border-y border-black/10">
        {faqs.map((faq, idx) => (
          <details key={idx} className="group py-5 sm:py-6 cursor-pointer">
            <summary className="flex list-none items-center justify-between gap-4 font-serif text-lg sm:text-xl font-medium text-ink focus:outline-none">
              <span>{faq.q[locale]}</span>
              <Plus className="h-5 w-5 shrink-0 text-[#b8893b] transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="mt-3.5 text-sm sm:text-base text-ink/75 leading-relaxed font-light">
              {faq.a[locale]}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
