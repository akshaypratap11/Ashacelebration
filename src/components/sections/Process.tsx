"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  MessageSquareText,
  Compass,
  SlidersHorizontal,
  Crown,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { processSteps, type Locale } from "@/content/site";
import { useRequestDialog } from "@/components/request/RequestDialogContext";

interface ProcessProps {
  locale: Locale;
}

const stepIcons = [
  MessageSquareText,
  Compass,
  SlidersHorizontal,
  Crown,
];

const stepBadges = {
  hi: [
    "चरण ०१ • सीधा संवाद",
    "चरण ०२ • स्थल मुआयना",
    "चरण ०३ • व्यक्तिगत योजना",
    "चरण ०४ • शाही उत्सव",
  ],
  en: [
    "Stage 01 • First Contact",
    "Stage 02 • Venue Tour",
    "Stage 03 • Curation",
    "Stage 04 • Grand Celebration",
  ],
};

const stepActionLabels = {
  hi: [
    "तारीख की उपलब्धता पूछें",
    "मुआयने का समय चुनें",
    "सजावट व पैकेज देखें",
    "आयोजन की शुरुआत करें",
  ],
  en: [
    "Check Availability",
    "Schedule Walkthrough",
    "Explore Decor & Layout",
    "Begin Your Celebration",
  ],
};

const stepHighlights = {
  hi: [
    ["तुरंत तारीख पुष्टि", "शून्य अग्रिम शुल्क", "सीधा ओनर से संवाद"],
    ["निःशुल्क स्थल मुआयना", "दोनों लॉन व एसी कमरे", "पार्किंग व स्टेज निरीक्षण"],
    ["मनपसंद सजावट व थीम", "कैटरिंग व सिटिंग लेआउट", "समर्पित कोऑर्डिनेटर"],
    ["शाही बारात स्वागत", "2,500+ मेहमानों का सत्कार", "अविस्मरणीय यादें"],
  ],
  en: [
    ["Instant Date Verification", "Zero Initial Booking Fee", "Direct Owner Concierge"],
    ["Complimentary Walkthrough", "Both Lawns & 16 AC Suites", "Stage & Parking Review"],
    ["Bespoke Floral Decor", "Feast & Seating Layout", "Dedicated Event Manager"],
    ["Regal Baraat Welcome", "2,500+ Guest Capacity", "Cherished Life Memories"],
  ],
};

// Container stagger animation variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// Card pop & float variants
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 24,
    },
  },
};

export function Process({ locale }: ProcessProps) {
  const hi = locale === "hi";
  const { openRequest } = useRequestDialog();

  const handleStepClick = (idx: number) => {
    if (idx === 0 || idx === 3) {
      openRequest();
    } else if (idx === 1) {
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      const el = document.getElementById("venues");
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else openRequest();
    }
  };

  return (
    <section
      id="process"
      className="bg-gradient-to-b from-[#f8f4ee] via-[#FAF5EC] to-[#f4efe8] py-24 sm:py-32 relative overflow-hidden"
      aria-label="Booking Process"
    >
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#b8893b]/30 to-transparent" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-[#b8893b]/15 to-transparent blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 relative z-10">
        {/* Animated Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#b8893b]/40 bg-white/80 backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#b8893b] shadow-sm mb-4">
            <Sparkles className="h-3.5 w-3.5 text-[#b8893b]" />
            <span>{hi ? "आयोजन की सरल रूपरेखा" : "Seamless Process"}</span>
          </div>

          <h2 className="font-serif text-[clamp(2.1rem,4vw,3.4rem)] font-semibold text-ink leading-tight">
            {hi ? "सरल चार चरणों में आयोजन की तैयारी" : "Four Simple Steps To Your Celebration"}
          </h2>
          <p className="mt-4 text-xs sm:text-sm md:text-base text-ink/75 leading-relaxed max-w-xl mx-auto font-light">
            {hi
              ? "पारदर्शी बातचीत, व्यक्तिगत दौरा और सहयोगी प्रबंधन के साथ हर रस्म को बनाएं अविस्मरणीय और तनावमुक्त।"
              : "Clear communication, personal venue tours, and attentive event management with zero ambiguity."}
          </p>
        </motion.div>

        {/* Desktop Connecting Timeline Bar with Milestones */}
        <div className="hidden lg:block absolute top-[280px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-[#b8893b]/20 via-[#b8893b]/60 to-[#b8893b]/20 pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#3e0c16]/30 to-transparent animate-pulse" />
        </div>

        {/* 4 Animated Process Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 relative z-10"
        >
          {processSteps.map((step, idx) => {
            const Icon = stepIcons[idx] || Crown;
            const badgeText = (stepBadges[locale] || stepBadges.en)[idx];
            const actionText = (stepActionLabels[locale] || stepActionLabels.en)[idx];
            const highlights = (stepHighlights[locale] || stepHighlights.en)[idx] || [];

            return (
              <motion.div
                key={step.number}
                variants={cardVariants}
                whileHover={{ y: -12, scale: 1.025 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleStepClick(idx)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[30px] border border-[#b8893b]/25 bg-white p-7 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-[#b8893b]/70 hover:shadow-[0_22px_45px_rgba(62,12,22,0.12)] cursor-pointer"
              >
                {/* Top Royal Gold Hairline Accent */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#b8893b]/70 to-transparent group-hover:h-1.5 transition-all duration-300" />

                {/* Subtle Hover Gradient Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FAF5EC]/80 via-transparent to-[#b8893b]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Giant Serif Watermark Number in Corner */}
                <span className="font-serif font-bold text-7xl sm:text-8xl text-black/[0.03] group-hover:text-[#b8893b]/15 transition-all duration-500 select-none pointer-events-none absolute -bottom-3 -right-2 leading-none">
                  {step.number}
                </span>

                {/* Card Header & Content */}
                <div className="relative z-10">
                  {/* Step Medallion & Number Pill */}
                  <div className="flex items-center justify-between mb-6">
                    {/* Royal Icon Medallion */}
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.12 }}
                      transition={{ type: "spring", stiffness: 350, damping: 15 }}
                      className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#FAF5EC] to-white border-2 border-[#b8893b]/35 text-[#3e0c16] shadow-sm group-hover:bg-[#3e0c16] group-hover:text-[#FAF5EC] group-hover:border-[#3e0c16] transition-all duration-300"
                    >
                      <Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
                    </motion.div>

                    {/* Step Number Badge */}
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF5EC] px-3.5 py-1 text-xs font-mono font-bold tracking-widest text-[#b8893b] border border-[#b8893b]/30 shadow-xs group-hover:border-[#b8893b]/60 transition-colors">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#b8893b] animate-ping" />
                      <span>{step.number}</span>
                    </div>
                  </div>

                  {/* Subtitle / Stage Tag */}
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#b8893b] mb-1.5">
                    {badgeText}
                  </span>

                  {/* Step Title */}
                  <h3 className="font-serif text-2xl font-semibold text-ink group-hover:text-[#3e0c16] transition-colors duration-200">
                    {step.title[locale]}
                  </h3>

                  {/* Step Description */}
                  <p className="mt-3 text-xs sm:text-[13px] text-ink/75 leading-relaxed font-light group-hover:text-ink/90 transition-colors duration-200">
                    {step.description[locale]}
                  </p>

                  {/* Curated Ceremonial Inclusions / Highlights */}
                  <ul className="mt-6 space-y-2 pt-4 border-t border-black/5">
                    {highlights.map((itemText, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-center gap-2 text-[12px] text-ink/70 font-medium group-hover:text-ink/85 transition-colors"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#b8893b]" />
                        <span>{itemText}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Action Footer with Interactive Pill */}
                <div className="relative z-10 mt-8 pt-4 border-t border-black/5">
                  <div className="flex items-center justify-between group-hover:translate-x-1 transition-transform duration-200">
                    <span className="text-xs font-semibold text-[#3e0c16] group-hover:text-[#b8893b] transition-colors">
                      {actionText}
                    </span>
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-[#FAF5EC] border border-black/10 text-ink group-hover:bg-[#3e0c16] group-hover:text-[#FAF5EC] group-hover:border-[#3e0c16] transition-all duration-200 shadow-xs">
                      <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition-transform duration-200" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
