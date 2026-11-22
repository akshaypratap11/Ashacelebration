"use client";

import React from "react";
import { useLocale } from "next-intl";
import { SITE_CONTENT } from "@/data/site-content";

export function FaqSection() {
  const locale = useLocale() as "en" | "hi";
  const { faqs } = SITE_CONTENT;

  // RULE 3: "Sections with no real data must be hidden, not filled with fake text."
  if (!faqs || faqs.length === 0) {
    return null;
  }

  return null;
}
