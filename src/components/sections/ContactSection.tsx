"use client";

import React, { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Card } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { RoyalFlourish } from "@/ui/Ornament";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { submitInquiryAction } from "@/app/actions/booking";

export function ContactSection() {
  const tBrand = useTranslations("brand");
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      email: (formData.get("email") as string) || undefined,
      eventType: formData.get("eventType") as string,
      preferredDate: (formData.get("preferredDate") as string) || undefined,
      estimatedGuests: Number(formData.get("estimatedGuests")) || undefined,
      selectedVenueSlug: (formData.get("selectedVenueSlug") as string) || undefined,
      message: (formData.get("message") as string) || undefined,
    };

    startTransition(async () => {
      setErrorMsg("");
      const res = await submitInquiryAction(payload);
      if (res.success) {
        setSubmitted(true);
        form.reset();
      } else {
        setErrorMsg(res.error || "Failed to submit inquiry. Please try again.");
      }
    });
  };

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F2] text-ink-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="gold" className="mb-3">
            Connect With Our Concierge
          </Badge>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink-900">
            Visit & Plan Your Auspicious Day
          </h2>
          <RoyalFlourish className="my-3 opacity-80" />
          <p className="text-sm sm:text-base text-ink-600 leading-relaxed">
            Schedule an in-person walkthrough of our grand marriage lawn, lush party lawn, and suites, or discuss custom dates with our venue director.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact Info & Map Card */}
          <div className="space-y-6">
            <Card ornate className="bg-white">
              <h3 className="font-heading text-xl font-bold text-ink-900 mb-4">
                Asha Celebration Venue Office
              </h3>
              <div className="space-y-4 text-sm text-ink-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-crimson-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-ink-900">Venue Address</div>
                    <div>{tBrand("location")}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-ink-900">Direct Phone</div>
                    <a
                      href={`tel:${tBrand("phone")}`}
                      className="hover:text-crimson-700 font-medium"
                    >
                      {tBrand("phone")}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-ink-900">WhatsApp Official</div>
                    <a
                      href={`https://wa.me/${tBrand("whatsapp").replace(/[^0-9]/g, "")}?text=Namaste%20Asha%20Celebration,%20I%20would%20like%20to%20plan%20a%20visit.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-600 hover:underline font-medium"
                    >
                      Chat on WhatsApp Now →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-ink-900">Inspection & Office Timings</div>
                    <div>Monday to Sunday: 09:00 AM – 09:00 PM (IST)</div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-6 pt-6 border-t border-gold-200/50 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${tBrand("phone")}`}
                  className="flex-1"
                >
                  <Button variant="default" className="w-full gap-2">
                    <Phone className="w-4 h-4" />
                    <span>Call Venue Manager</span>
                  </Button>
                </a>
                <a
                  href={`https://wa.me/${tBrand("whatsapp").replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button variant="whatsapp" className="w-full gap-2">
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Concierge</span>
                  </Button>
                </a>
              </div>
            </Card>

            {/* Google Map Mock / Embed Container */}
            <div className="relative h-64 w-full rounded-sm overflow-hidden border border-[#E9DFCE] shadow-sm bg-ivory-200 flex items-center justify-center text-center p-6">
              <div>
                <MapPin className="w-8 h-8 text-crimson-700 mx-auto mb-2" />
                <h4 className="font-heading font-bold text-ink-900 text-base">
                  Convenient Prime Highway Location
                </h4>
                <p className="text-xs text-ink-600 max-w-sm mt-1">
                  Easily accessible with wide approach roads for Baraat processions, tour buses, and VIP valet parking.
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-3 text-xs font-semibold text-crimson-700 underline underline-offset-4 hover:text-crimson-800"
                >
                  Open in Google Maps Navigation →
                </a>
              </div>
            </div>
          </div>

          {/* Right: Quick Inquiry Form */}
          <Card ornate className="bg-white">
            <h3 className="font-heading text-xl font-bold text-ink-900 mb-1">
              Send an Event Inquiry
            </h3>
            <p className="text-xs text-ink-600 mb-6">
              Share your celebration details and our senior event coordinator will respond with a tailored proposal.
            </p>

            {submitted ? (
              <div className="p-8 text-center bg-forest-50 border border-forest-300 rounded-sm">
                <CheckCircle2 className="w-12 h-12 text-forest-700 mx-auto mb-3" />
                <h4 className="font-heading text-xl font-bold text-forest-900">
                  Inquiry Received!
                </h4>
                <p className="text-sm text-forest-800 mt-2">
                  Namaste! Our venue director will review your event details and reach out within 2 hours.
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  variant="outline"
                  size="sm"
                  className="mt-5 border-forest-400 text-forest-900"
                >
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 text-xs rounded-sm bg-crimson-50 text-crimson-800 border border-crimson-200">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Ramesh Verma"
                      className="w-full h-10 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                      WhatsApp Phone *
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      className="w-full h-10 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                      Event Occasion
                    </label>
                    <select
                      name="eventType"
                      className="w-full h-10 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500"
                    >
                      <option value="WEDDING">Wedding & Reception</option>
                      <option value="SANGEET_MEHENDI">Sangeet / Mehendi</option>
                      <option value="RING_CEREMONY">Ring Ceremony</option>
                      <option value="BIRTHDAY_PARTY">Birthday / Anniversary</option>
                      <option value="OTHER">Other Gathering</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                      Preferred Date
                    </label>
                    <input
                      name="preferredDate"
                      type="date"
                      min={new Date().toISOString().slice(0, 10)}
                      className="w-full h-10 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                      Preferred Venue Space
                    </label>
                    <select
                      name="selectedVenueSlug"
                      className="w-full h-10 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500"
                    >
                      <option value="marriage-lawn">Grand Marriage Lawn</option>
                      <option value="party-lawn">Emerald Party Lawn</option>
                      <option value="hotel-rooms">Hotel Rooms Only</option>
                      <option value="both-lawns">Both Lawns (Full Property)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                      Estimated Guests
                    </label>
                    <input
                      name="estimatedGuests"
                      type="number"
                      placeholder="e.g. 500"
                      className="w-full h-10 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                    Special Wishes or Requirements
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Tell us about your catering preferences, stage decor ideas, or room needs..."
                    className="w-full p-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isPending}
                  variant="gold"
                  className="w-full py-3 gap-2 font-semibold"
                >
                  <Send className="w-4 h-4" />
                  <span>{isPending ? "Sending Inquiry..." : "Submit Event Inquiry"}</span>
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
