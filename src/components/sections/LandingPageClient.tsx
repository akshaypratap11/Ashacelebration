// src/components/sections/LandingPageClient.tsx
"use client";

import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Statement } from "./Statement";
import { VenuesBento } from "./VenuesBento";
import { Experience } from "./Experience";
import { GallerySection } from "./GallerySection";
import { StayBento } from "./StayBento";
import { Occasions } from "./Occasions";
import { Process } from "./Process";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { PersistentActions } from "./PersistentActions";
import { useRequestDialog } from "@/components/request/RequestDialogContext";
import type { Locale } from "@/content/site";

interface LandingPageClientProps {
  locale: Locale;
}

export function LandingPageClient({ locale }: LandingPageClientProps) {
  const { openRequest } = useRequestDialog();

  return (
    <>
      {/* 1. Floating Pill Navigation */}
      <Navbar locale={locale} />

      {/* 2. Full-viewport Hero */}
      <Hero locale={locale} />

      {/* 3. Brand Statement (Scrubbed Reveal) */}
      <Statement locale={locale} />

      {/* 4. Venues Bento (12-column grid) */}
      <VenuesBento locale={locale} />

      {/* 5. Experience (Storytelling & 5 moments) */}
      <Experience
        locale={locale}
        onOpenEnquiry={() => openRequest()}
      />

      {/* 7. Gallery with Lightbox */}
      <GallerySection locale={locale} />

      {/* 8. Stay (Hotel Bento) */}
      <StayBento locale={locale} />

      {/* 9. Occasions Handled */}
      <Occasions locale={locale} />

      {/* 10. Process Timeline */}
      <Process locale={locale} />

      {/* 11. Contact & Direct Enquiry Form */}
      <ContactSection locale={locale} />

      {/* 14. Footer with Wordmark and Privacy Notice */}
      <Footer locale={locale} />

      {/* 15. Persistent Actions (Mobile Bar + Desktop Floating Pill) */}
      <PersistentActions locale={locale} />
    </>
  );
}
