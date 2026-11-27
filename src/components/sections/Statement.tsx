"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Crown,
  Sparkles,
  ArrowUpRight,
  Users,
  Building2,
  BedDouble,
  ShieldCheck,
  Utensils,
  Check,
  ChevronRight,
  Flame,
  HeartHandshake,
} from "lucide-react";
import { statement, type Locale } from "@/content/site";
import { useRequestDialog } from "@/components/request/RequestDialogContext";

interface StatementProps {
  locale: Locale;
}

export function Statement({ locale }: StatementProps) {
  const hi = locale === "hi";
  const { openRequest } = useRequestDialog();
  const [activePillar, setActivePillar] = useState(0);

  // 3 Primary Spaces with authentic images and prefill kinds
  const spaces = [
    {
      id: "marriage_lawn",
      name: hi ? "विशाल विवाह लॉन" : "Grand Marriage Lawn",
      tagline: hi
        ? "शाही विवाह, भव्य मंडप एवं तारों की छांव में प्रीतिभोज"
        : "Royal Mandaps, Stately Stage & Grand Receptions",
      capacity: hi ? "1,200+ अतिथि" : "1,200+ Guests",
      image: "/images/venues/marriage-lawn.jpg",
      actionLabel: hi ? "विवाह लॉन चुनें" : "Plan Wedding Lawn",
      badges: [
        hi ? "विशाल खुला मुख्य लॉन" : "Central Open Lawn",
        hi ? "ऊँचा मुख्य मंच" : "Elevated Stage",
        hi ? "निजी वधु कक्ष" : "Bridal Dressing Suite",
      ],
    },
    {
      id: "party_lawn",
      name: hi ? "पार्टी लॉन" : "Intimate Party Lawn",
      tagline: hi
        ? "हल्दी, मेहंदी, संगीत संध्या एवं विशेष पारिवारिक समारोह"
        : "Haldi, Sangeet Nights, Cocktails & Anniversaries",
      capacity: hi ? "350+ अतिथि" : "350+ Guests",
      image: "/images/venues/party-lawn.jpg",
      actionLabel: hi ? "पार्टी लॉन चुनें" : "Plan Party Lawn",
      badges: [
        hi ? "सुंदर डेकोरेटिव लाइटिंग" : "Fairylight Canopy",
        hi ? "कवर्ड बुफे लाउंज" : "Covered Buffet Lounge",
        hi ? "लाइव एकॉस्टिक ज़ोन" : "Acoustic Setup",
      ],
    },
    {
      id: "hotel",
      name: hi ? "होटल व सुइट्स" : "Luxury Hotel & Suites",
      tagline: hi
        ? "आयोजन स्थल पर ही परिजनों और मेहमानों के लिए आरामदायक विश्राम"
        : "24 Air-Conditioned Guest Rooms & Bridal Suites on Site",
      capacity: hi ? "24 वातानुकूलित कमरे" : "24 AC Suites",
      image: "/images/rooms/bridal-suite-1.jpg",
      actionLabel: hi ? "कमरे बुक करें" : "Reserve Guest Rooms",
      badges: [
        hi ? "पूर्णतः वातानुकूलित कमरे" : "Air-Conditioned",
        hi ? "अटैच्ड बाथरूम व गर्म पानी" : "Ensuite Bathrooms",
        hi ? "24 घंटे पावर बैकअप" : "24/7 Power Backup",
      ],
    },
  ];

  // 4 Interactive Experience Pillars
  const pillars = [
    {
      id: "commute",
      title: hi ? "एक ही परिसर, शून्य भागदौड़" : "Zero Commute Convenience",
      shortTitle: hi ? "एक ही परिसर" : "One Address",
      icon: Crown,
      description: hi
        ? "विवाह मंडप, रिसेप्शन स्टेज, पार्टी लॉन और अतिथियों के कमरे एक ही चारदीवारी में स्थित हैं। बारात और परिजनों को अलग-अलग जगह दौड़ने की कोई जरूरत नहीं।"
        : "Every ceremony, from sacred vows and open-air receptions to late-night family stays, unfolds seamlessly inside one single, secure gated address.",
      highlight: hi ? "बारात, समारोह और आवास एक साथ" : "Ceremony, Reception & Hotel Together",
    },
    {
      id: "mandap",
      title: hi ? "शाही मंडप एवं दिव्य मंच" : "Grand Mandap & Royal Stage",
      shortTitle: hi ? "शाही सज्जा" : "Royal Decor",
      icon: Sparkles,
      description: hi
        ? "खुले आसमान और तारों की छांव में पारंपरिक वैदिक फेरों के लिए सुसज्जित मंडप, पुष्प सज्जा और भव्य वधु-वर मंच हर तस्वीर को यादगार बनाते हैं।"
        : "Architecturally framed open-sky mandaps, majestic floral entry aisles, and elevated couple stages crafted to honor time-tested traditions.",
      highlight: hi ? "परंपरा और आधुनिक भव्यता का संगम" : "Traditional Rituals with Royal Aesthetics",
    },
    {
      id: "dining",
      title: hi ? "विस्तृत डाइनिंग एवं कैटरिंग स्पेस" : "Dedicated Feast & Dining Pavilion",
      shortTitle: hi ? "डाइनिंग स्पेस" : "Feast Pavilion",
      icon: Utensils,
      description: hi
        ? "मुख्य लॉन से जुड़ा हुआ विशाल और सुव्यवस्थित डाइनing क्षेत्र, जहाँ मेहमान बिना किसी भीड़भाड़ के स्वादिष्ट खान-पान और आवभगत का आनंद ले सकते हैं।"
        : "A spacious dining terrace engineered for generous multi-cuisine buffet spreads, uninterrupted catering logistics, and leisurely family feasts.",
      highlight: hi ? "स्वच्छ, विस्तृत और सुव्यवस्थित व्यवस्था" : "Hygienic, Organized & Fluid Flow",
    },
    {
      id: "hospitality",
      title: hi ? "समर्पित सहायता एवं पूर्ण सुरक्षा" : "Dedicated Concierge & Security",
      shortTitle: hi ? "समर्पित सेवा" : "Full Concierge",
      icon: ShieldCheck,
      description: hi
        ? "24 घंटे पूर्ण पावर बैकअप, सुरक्षित पार्किंग, और एक समर्पित ऑन-ग्राउंड टीम जो आपके उत्सव के हर पल को तनावमुक्त और सुखद बनाती है।"
        : "Round-the-clock power redundancy, secure parking facilities, and dedicated venue supervisors making your family's experience effortless.",
      highlight: hi ? "100% पावर बैकअप व ऑन-साइट टीम" : "100% Power Redundancy & Ground Support",
    },
  ];

  // 4 Stat Counters
  const metrics = [
    {
      value: "45,000+",
      label: hi ? "वर्ग फुट क्षेत्रफल" : "Sq. Ft. Landscaped Grounds",
      icon: Building2,
    },
    {
      value: "1,200+",
      label: hi ? "अधिकतम अतिथि क्षमता" : "Peak Guest Capacity",
      icon: Users,
    },
    {
      value: "24",
      label: hi ? "सुसज्जित एसी कमरे" : "Luxury On-Site Suites",
      icon: BedDouble,
    },
    {
      value: "100%",
      label: hi ? "पावर बैकअप व सुरक्षा" : "Power Backup & Safety",
      icon: ShieldCheck,
    },
  ];

  return (
    <section
      id="statement"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#2A2320]/5 via-[#FAF5EC] to-[#FAF5EC] pt-20 sm:pt-28 pb-20 sm:pb-32 border-b border-black/10"
      aria-label="The Asha Celebration Experience"
    >
      {/* Background Subtle Luxury Accents */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#2A2320]/10 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-[#b8893b]/5 blur-3xl" />
      <div className="absolute left-0 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-[#3e0c16]/5 blur-3xl" />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* 1. Header & Brand Philosophy */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          {/* Animated Royal Emblem Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#b8893b]/30 bg-[#FAF5EC] px-4 py-1.5 shadow-none"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            >
              <Crown className="h-4 w-4 text-[#b8893b]" />
            </motion.div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b8893b]">
              {hi ? "त्रि-आयामी उत्सव परिसर" : "The Triad Celebration Experience"}
            </span>
          </motion.div>

          {/* Staggered Royal Statement Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2rem,4.5vw,3.6rem)] font-normal leading-[1.18] tracking-tight text-ink"
          >
            {hi ? (
              <>
                विवाह लॉन, पार्टी लॉन और सुइट्स —{" "}
                <span className="italic text-[#b8893b] font-normal">एक ही पते पर</span> सब कुछ।
              </>
            ) : (
              <>
                Where Sacred Vows Meet{" "}
                <span className="italic text-[#b8893b] font-normal">Effortless Comfort</span>
              </>
            )}
          </motion.h2>

          {/* Subtitle / Philosophy paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-ink/75 leading-relaxed max-w-2xl mx-auto"
          >
            {statement[locale] || statement.en}
          </motion.p>
        </div>

        {/* 2. Three Interactive Spaces Cards (Animated Staggered Cards) */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {spaces.map((space, index) => (
            <motion.div
              key={space.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] border border-black/10 bg-white transition-all duration-300 hover:border-[#b8893b]/40 hover:shadow-[0_12px_32px_rgba(42,35,32,0.06)]"
            >
              {/* Image Container with Smooth Zoom on Hover */}
              <div className="relative h-60 w-full overflow-hidden bg-black/5">
                <Image
                  src={space.image}
                  alt={space.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Top Capacity Pill */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-ink backdrop-blur-md border border-white/20">
                    <Users className="h-3 w-3 text-[#b8893b]" />
                    <span>{space.capacity}</span>
                  </span>
                </div>

                {/* Floating Bottom Name on Image */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EFE0BE] block">
                    {hi ? "परिसर 0" + (index + 1) : "Space 0" + (index + 1)}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white mt-0.5">
                    {space.name}
                  </h3>
                </div>
              </div>

              {/* Content Description & Key Badges */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed min-h-[40px]">
                    {space.tagline}
                  </p>

                  {/* Feature Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {space.badges.map((badge, bIdx) => (
                      <span
                        key={bIdx}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FAF5EC] px-2.5 py-1 text-[11px] font-medium text-ink/80 border border-black/5"
                      >
                        <Check className="h-2.5 w-2.5 text-[#b8893b]" />
                        <span>{badge}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Action Trigger */}
                <button
                  type="button"
                  onClick={() => openRequest({ kind: space.id as any })}
                  className="w-full inline-flex items-center justify-between rounded-full bg-[#FAF5EC] px-4 py-3 text-xs font-semibold text-ink border border-black/10 transition-colors duration-200 group-hover:bg-[#3e0c16] group-hover:text-white group-hover:border-[#3e0c16]"
                >
                  <span>{space.actionLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3. Interactive Experience Pillars (Framer Motion Animated Tabs) */}
        <div className="mt-16 sm:mt-24 rounded-[30px] border border-black/10 bg-white p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-black/10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8893b]">
                {hi ? "आशा सेलिब्रेशन की विशेषताएँ" : "Why Families Choose Asha"}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
                {hi ? "उत्सव का हर पहलू, एक ही परिसर में" : "Crafted For Flawless Celebrations"}
              </h3>
            </div>

            {/* Pillar Tab Buttons with Motion Layout */}
            <div className="flex flex-wrap gap-2">
              {pillars.map((pillar, pIdx) => {
                const Icon = pillar.icon;
                const isSelected = activePillar === pIdx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(pIdx)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
                      isSelected
                        ? "text-white bg-[#3e0c16]"
                        : "text-ink/70 bg-[#FAF5EC] hover:text-ink hover:bg-black/5"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{pillar.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Active Pillar Content */}
          <div className="pt-6 sm:pt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
              >
                <div className="md:col-span-8 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF5EC] px-3 py-1 text-xs font-semibold text-[#b8893b] border border-black/5">
                    <Sparkles className="h-3 w-3" />
                    <span>{pillars[activePillar].highlight}</span>
                  </div>
                  <h4 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                    {pillars[activePillar].title}
                  </h4>
                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed max-w-2xl">
                    {pillars[activePillar].description}
                  </p>
                </div>

                <div className="md:col-span-4 flex justify-start md:justify-end">
                  <button
                    type="button"
                    onClick={() => openRequest()}
                    className="inline-flex items-center gap-2 rounded-full bg-[#b8893b] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-[#a6792f]"
                  >
                    <span>{hi ? "समारोह की तारीखें जांचें" : "Check Your Event Dates"}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 4. Animated Metric Ribbon (4 Key Counters) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="mt-12 sm:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {metrics.map((metric, mIdx) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={mIdx}
                variants={{
                  hidden: { opacity: 0, y: 20, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 20 } },
                }}
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: "spring" as const, stiffness: 350, damping: 20 }}
                className="group rounded-2xl border border-black/10 bg-white p-5 text-center transition-all duration-300 hover:border-[#b8893b]/40 hover:shadow-[0_10px_25px_rgba(184,137,59,0.08)]"
              >
                <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF5EC] text-[#b8893b] group-hover:scale-110 group-hover:bg-[#3e0c16] group-hover:text-white transition-all duration-300">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="font-serif text-2xl sm:text-3xl font-semibold text-ink group-hover:text-[#3e0c16] transition-colors">
                  {metric.value}
                </div>
                <div className="text-[11px] sm:text-xs text-ink/65 mt-1 font-medium">
                  {metric.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
