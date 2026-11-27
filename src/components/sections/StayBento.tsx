"use client";

import Image from "next/image";
import { Bed, Clock, ShieldCheck, Check, ArrowUpRight } from "lucide-react";
import { hotelRooms, hotelTimings, type Locale } from "@/content/site";
import { useRequestDialog } from "@/components/request/RequestDialogContext";

interface StayBentoProps {
  locale: Locale;
  onOpenEnquiry?: (roomName?: string) => void;
}

export function StayBento({ locale, onOpenEnquiry }: StayBentoProps) {
  const hi = locale === "hi";
  const { openRequest } = useRequestDialog();

  const triggerEnquiry = (roomName?: string, roomId?: string) => {
    if (onOpenEnquiry) {
      onOpenEnquiry(roomName);
    } else {
      openRequest({
        kind: "hotel",
        roomSlug: roomId,
        message: roomName ? `Inquiry for ${roomName}` : undefined,
      });
    }
  };

  return (
    <section id="stay" className="bg-[#f4efe8] py-20 sm:py-28" aria-label="Hotel and Accommodations">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 max-w-2xl">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#b8893b]">
            <span className="h-px w-6 bg-[#b8893b]" />
            <span>{hi ? "अतिथि आवास" : "On-Premises Stay"}</span>
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.2rem)] font-semibold text-ink leading-tight">
            {hi ? "उत्सव के समीप सुखद व शांत विश्राम" : "Peaceful Rooms, Steps Away"}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed">
            {hi
              ? "विवाह में आए मेहमानों और परिजनों के लिए लॉन से चंद कदमों की दूरी पर आधुनिक वातानुकूलित कमरे उपलब्ध हैं।"
              : "Air-conditioned suites on premises ensuring elderly family, the bridal party, and outstation guests rest comfortably."}
          </p>
        </div>

        {/* Stay Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Room Cards (6 cols each on desktop) */}
          {hotelRooms.map((room) => (
            <div
              key={room.id}
              className="md:col-span-6 rounded-[28px] border border-black/10 bg-white p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="rounded-full bg-[#3e0c16]/10 px-3 py-1 text-xs font-semibold text-[#3e0c16]">
                    {room.tag[locale]}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-ink/70">
                    <Bed className="h-4 w-4 text-[#b8893b]" />
                    <span>{room.bedType[locale]}</span>
                  </div>
                </div>

                {room.image && (
                  <div className="relative mb-5 h-56 sm:h-64 w-full overflow-hidden rounded-2xl border border-black/10 bg-[#FAF5EC]">
                    <Image
                      src={room.image}
                      alt={room.name[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                    {room.gallery && room.gallery.length > 1 && (
                      <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-sm px-2.5 py-1 text-[11px] font-medium text-white">
                        <span>{room.gallery.length} {hi ? "फ़ोटो" : "Photos"}</span>
                      </div>
                    )}
                  </div>
                )}

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                  {room.name[locale]}
                </h3>

                <div className="mt-6 flex flex-wrap gap-2">
                  {room.amenities.map((amenity, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FAF5EC] px-3.5 py-1.5 text-xs font-medium text-ink/80"
                    >
                      <Check className="h-3 w-3 text-[#b8893b]" />
                      <span>{amenity[locale]}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-black/10 flex items-center justify-between">
                <span className="text-xs text-ink/60">
                  {hi ? "आरक्षण केवल सीधे संपर्क पर" : "Direct inquiry only · No online checkout"}
                </span>
                <button
                  onClick={() => triggerEnquiry(room.name.en, room.id)}
                  className="rounded-full bg-[#3e0c16] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#5B1220] flex items-center gap-1.5"
                >
                  <span>{hi ? "कमरा पूछताछ करें" : "Enquire for Room"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}

          {/* Check-in / Policy Bento Tile (6 cols) */}
          <div className="md:col-span-6 rounded-[28px] border border-black/10 bg-white p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#b8893b]/15 text-[#b8893b]">
                <Clock className="h-5 w-5" />
              </span>
              <h4 className="font-serif text-xl font-semibold text-ink">
                {hi ? "समय व दिशा-निर्देश" : "Check-in & Guest Convenience"}
              </h4>
              <div className="space-y-1.5 text-xs text-ink/75">
                <p className="font-semibold text-ink">{hotelTimings.checkIn[locale]}</p>
                <p className="font-semibold text-ink">{hotelTimings.checkOut[locale]}</p>
                <p className="leading-relaxed pt-1 text-ink/70">{hotelTimings.policy[locale]}</p>
              </div>
            </div>
          </div>

          {/* Amenities & Security Bento Tile (6 cols) */}
          <div className="md:col-span-6 rounded-[28px] border border-black/10 bg-white p-6 sm:p-7 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#3e0c16]/10 text-[#3e0c16]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h4 className="font-serif text-xl font-semibold text-ink">
                {hi ? "सुरक्षा व सुविधा" : "On-Site Security & Power"}
              </h4>
              <p className="text-xs text-ink/75 leading-relaxed">
                {hi
                  ? "24 घंटे पावर बैकअप, सुरक्षित परिसर और रात्रि सुरक्षा गार्डों की तैनाती से परिवार और कीमती सामान सुरक्षित रहते हैं।"
                  : "24-hour dedicated power backup generators, on-site security, and attentive service ensure full peace of mind."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
