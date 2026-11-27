"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Maximize2,
  Sparkles,
  Camera,
  Film,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react";
import { galleryCategories, galleryItems, type Locale } from "@/content/site";
import { Lightbox } from "@/components/ui/Lightbox";
import { trackEvent } from "@/lib/analytics";

interface GallerySectionProps {
  locale: Locale;
}

interface GalleryPhoto {
  id: string;
  src: string;
  alt: { en: string; hi: string };
  category: "entry" | "decor" | "dining";
  aspect: "landscape" | "portrait" | "square";
  active?: boolean;
  featured?: boolean;
}

export function GallerySection({ locale }: GallerySectionProps) {
  const [items, setItems] = useState<GalleryPhoto[]>(galleryItems);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hi = locale === "hi";

  useEffect(() => {
    let cancelled = false;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";

    async function loadDynamicGallery() {
      try {
        const res = await fetch("/api/gallery", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && Array.isArray(data.items) && data.items.length > 0) {
            setItems(data.items);
            return;
          }
        }
      } catch {
        // Fallback to public CDN manifest
      }

      if (!supabaseUrl) return;

      try {
        const cdnRes = await fetch(
          `${supabaseUrl}/storage/v1/object/public/gallery/manifest.json?t=${Date.now()}`,
          { cache: "no-store" }
        );
        if (cdnRes.ok) {
          const parsed = await cdnRes.json();
          if (!cancelled && Array.isArray(parsed) && parsed.length > 0) {
            setItems(parsed.filter((p: GalleryPhoto) => p.active !== false));
          }
        }
      } catch {
        // Keep built-in galleryItems fallback
      }
    }

    loadDynamicGallery();
    return () => {
      cancelled = true;
    };
  }, []);

  const showVideo = activeCategory === "all" || activeCategory === "video";
  const showPhotos = activeCategory !== "video";

  const filteredItems =
    activeCategory === "all" || activeCategory === "video"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleSound = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    trackEvent("gallery_open", { index, category: activeCategory });
  };

  return (
    <section
      id="gallery"
      className="mx-auto max-w-[1280px] px-5 sm:px-8 py-20 sm:py-28"
      aria-label="Photo and Video Gallery"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#b8893b]/30 bg-[#FAF5EC] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#b8893b]">
            <Camera className="h-3.5 w-3.5 text-[#b8893b]" />
            <span>{hi ? "वास्तविक झलकियाँ" : "On-Site Captures"}</span>
          </div>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-semibold text-ink leading-tight">
            {hi ? "सुंदर झलकियाँ एवं सजावट" : "Memories Captured In Frame"}
          </h2>
          <p className="text-xs sm:text-sm text-ink/70 max-w-xl">
            {hi
              ? "आशा सेलिब्रेशन में आयोजित समारोहों, भव्य प्रवेश द्वारों, सेल्फी पॉइंट्स और कैटरिंग पवेलियन की वास्तविक तस्वीरें और लाइव वीडियो।"
              : "Authentic glimpses of grand illuminated entrance gates, celebratory photo points, feast pavilions and real video walkthroughs."}
          </p>
        </motion.div>

        {/* Animated Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-2"
        >
          {galleryCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 ${
                  isSelected ? "text-white" : "text-ink/75 hover:text-ink bg-white border border-black/10"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="galleryFilterPill"
                    className="absolute inset-0 rounded-full bg-[#3e0c16]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label[locale]}</span>
              </button>
            );
          })}
        </motion.div>
      </div>

      {/* Featured Video Frame (Autoplay Loop Walkthrough) */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 overflow-hidden rounded-[32px] border border-[#b8893b]/40 bg-gradient-to-b from-[#2A2320] via-black to-[#2A2320] p-3 sm:p-5 shadow-2xl relative"
          >
            {/* Background Ambient Video for Soft Lighting on Wide Screens */}
            <video
              src="/videos/venue-walkthrough.mp4"
              autoPlay
              loop
              muted
              playsInline
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover blur-3xl opacity-35 scale-125 pointer-events-none"
            />

            {/* Video Container Frame */}
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 min-h-[380px] sm:min-h-[460px]">
              {/* Left/Center: Vertical Cinema Frame */}
              <div className="relative w-full md:w-auto flex justify-center py-2">
                <div className="relative overflow-hidden rounded-[24px] border-2 border-[#b8893b]/50 shadow-[0_12px_40px_rgba(0,0,0,0.8)] bg-black max-w-[280px] sm:max-w-[320px] aspect-[9/16]">
                  <video
                    ref={videoRef}
                    src="/videos/venue-walkthrough.mp4"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    poster="/images/gallery/entrance-gate.jpg"
                    className="h-full w-full object-cover"
                  />

                  {/* On-video Live Badge */}
                  <div className="absolute top-3 left-3 z-20">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold text-white/95 backdrop-blur-md border border-white/20">
                      <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                      <span>{hi ? "लाइव वीडियो" : "Live Reel"}</span>
                    </span>
                  </div>

                  {/* Sound & Play Overlay Controls */}
                  <div className="absolute bottom-3 inset-x-3 z-20 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause Video" : "Play Video"}
                      className="grid h-9 w-9 place-items-center rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 transition-transform hover:scale-110"
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                    </button>

                    <button
                      type="button"
                      onClick={toggleSound}
                      aria-label={isMuted ? "Unmute Video" : "Mute Video"}
                      className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 backdrop-blur-md text-white text-xs font-medium border border-white/20 transition-transform hover:scale-105"
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="h-3.5 w-3.5 text-white/80" />
                          <span className="text-[11px]">{hi ? "आवाज़ खोलें" : "Unmute"}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="h-3.5 w-3.5 text-[#b8893b]" />
                          <span className="text-[11px]">{hi ? "म्यूट करें" : "Muted"}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Editorial Information & Walkthrough Description */}
              <div className="flex-1 space-y-4 px-2 sm:px-6 text-white text-center md:text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF5EC]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#EFE0BE] border border-white/10">
                  <Film className="h-3.5 w-3.5 text-[#b8893b]" />
                  <span>{hi ? "परिसर का वास्तविक भ्रमण" : "Atmospheric Walkthrough"}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight text-white">
                  {hi ? (
                    <>
                      आशा सेलिब्रेशन की{" "}
                      <span className="italic text-[#EFE0BE] font-normal">जीवंत भव्यता</span>
                    </>
                  ) : (
                    <>
                      Experience The Ambiance{" "}
                      <span className="italic text-[#EFE0BE] font-normal">In Motion</span>
                    </>
                  )}
                </h3>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-lg mx-auto md:mx-0">
                  {hi
                    ? "हमारे खूबसूरत प्रवेश द्वार, जगमगाती रोशनी, विस्तृत लॉन और आकर्षक सेल्फी कॉर्नर की वास्तविक वीडियो झलक। आपके खास दिन की सजावट और भव्यता का साक्षात अनुभव करें।"
                    : "A continuous live capture showcasing our illuminated welcome arches, expansive manicured grounds, and royal banquet decor in motion."}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs text-white/90 border border-white/15">
                    <Sparkles className="h-3 w-3 text-[#b8893b]" />
                    <span>{hi ? "सुंदर रोशनी व सज्जा" : "Illuminated Decor"}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs text-white/90 border border-white/15">
                    <Sparkles className="h-3 w-3 text-[#b8893b]" />
                    <span>{hi ? "निरंतर लूप वीडियो" : "Continuous Loop"}</span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Photo Cards Bento Grid */}
      {showPhotos && (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const isWide = item.aspect === "landscape";
              let colSpan = "lg:col-span-4 h-80 sm:h-96";
              if (isWide) {
                colSpan = "lg:col-span-8 h-80 sm:h-96";
              } else if (
                filteredItems.length === 6 &&
                filteredItems[5]?.aspect === "landscape"
              ) {
                colSpan = idx < 4 ? "lg:col-span-3 h-80 sm:h-96" : "lg:col-span-4 h-80 sm:h-96";
              } else if (filteredItems.length === 2 && !isWide) {
                colSpan = "lg:col-span-6 h-80 sm:h-96";
              } else if (filteredItems.length === 1) {
                colSpan = "lg:col-span-12 h-80 sm:h-96";
              }

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 25 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 15 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.06, 0.35),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -6 }}
                  onClick={() => openLightbox(idx)}
                  className={`group relative overflow-hidden rounded-[26px] border border-black/10 bg-[#FAF5EC] cursor-pointer ${colSpan}`}
                >
                  {/* Image with subtle zoom on hover */}
                  <Image
                    src={item.src}
                    alt={item.alt[locale] || item.alt.en}
                    fill
                    unoptimized={item.src.startsWith("http")}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                  {/* Top Category Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1 text-[11px] font-semibold text-white/90 backdrop-blur-md border border-white/15">
                      <Sparkles className="h-3 w-3 text-[#b8893b]" />
                      <span>
                        {item.category === "entry"
                          ? hi
                            ? "प्रवेश द्वार"
                            : "Grand Entry"
                          : item.category === "decor"
                          ? item.id.includes("stage")
                            ? hi
                              ? "शाही स्टेज"
                              : "Royal Stage"
                            : hi
                            ? "सेल्फी कॉर्नर"
                            : "Selfie Decor"
                          : hi
                          ? "खान-पान व्यवस्था"
                          : "Dining Feast"}
                      </span>
                    </span>
                  </div>

                  {/* Bottom Caption and Interactive Expand Icon */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 z-10 flex items-end justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-serif text-lg sm:text-xl font-medium text-white leading-snug drop-shadow-sm">
                        {item.alt[locale]}
                      </p>
                      <span className="text-[11px] text-[#EFE0BE] font-medium block">
                        {hi ? "क्लिक करके बड़ा देखें" : "Tap to expand view"}
                      </span>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 90 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20 transition-colors group-hover:bg-[#b8893b] group-hover:text-white"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Lightbox Dialog */}
      <Lightbox
        isOpen={lightboxIndex !== null}
        currentIndex={lightboxIndex || 0}
        items={filteredItems}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
        locale={locale}
      />
    </section>
  );
}
