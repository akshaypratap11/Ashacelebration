"use client";

import React, { useState, useTransition } from "react";
import { useLocale } from "next-intl";
import { Card } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { RoyalFlourish } from "@/ui/Ornament";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { submitInquiryAction } from "@/app/actions/booking";
import { SITE_CONTENT, isPlaceholder } from "@/data/site-content";

export function ContactSection() {
  const locale = useLocale() as "en" | "hi";
  const { business } = SITE_CONTENT;

  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const hasPhone = !isPlaceholder(business.phone);
  const hasWhatsapp = !isPlaceholder(business.whatsapp);
  const hasAddress = !isPlaceholder(business.address[locale]);
  const hasEmail = !isPlaceholder(business.email);
  const hasTimings = !isPlaceholder(business.timings[locale]);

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
    <section className="py-16 sm:py-24 bg-[#FAF7F2] text-ink-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold-800 bg-gold-100 px-3 py-1 rounded-sm border border-gold-300/50">
            Contact & Inquiries
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-ink-900 mt-3">
            Connect With Us
          </h2>
          <RoyalFlourish className="my-2.5 opacity-80" />
          <p className="text-xs sm:text-sm text-ink-600 leading-relaxed">
            Inquire about marriage lawn, party lawn, or hotel room availability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left: Contact Info Card */}
          <div className="space-y-6">
            <Card ornate className="bg-white">
              <h3 className="font-heading text-xl font-bold text-ink-900 mb-4">
                {business.wordmark} Office
              </h3>
              <div className="space-y-4 text-sm text-ink-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-crimson-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-ink-900">Venue Address</div>
                    <div className={hasAddress ? "text-ink-800" : "text-ink-400 font-mono text-xs"}>
                      {hasAddress ? business.address[locale] : "TODO_ADDRESS"}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-ink-900">Phone</div>
                    {hasPhone ? (
                      <a
                        href={`tel:${business.phone}`}
                        className="hover:text-crimson-700 font-medium"
                      >
                        {business.phone}
                      </a>
                    ) : (
                      <div className="text-ink-400 font-mono text-xs">TODO_PHONE</div>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-ink-900">Email</div>
                    <div className={hasEmail ? "text-ink-800" : "text-ink-400 font-mono text-xs"}>
                      {hasEmail ? business.email : "TODO_EMAIL"}
                    </div>
                  </div>
                </div>

                {hasTimings && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-ink-900">Office Timings</div>
                      <div>{business.timings[locale]}</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action buttons (only enabled if real contact details exist) */}
              {(hasPhone || hasWhatsapp) && (
                <div className="mt-6 pt-6 border-t border-gold-200/50 flex flex-col sm:flex-row gap-3">
                  {hasPhone && (
                    <a href={`tel:${business.phone}`} className="flex-1">
                      <Button variant="default" className="w-full gap-2">
                        <Phone className="w-4 h-4" />
                        <span>Call Venue</span>
                      </Button>
                    </a>
                  )}
                  {hasWhatsapp && (
                    <a
                      href={`https://wa.me/${business.whatsapp.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button variant="whatsapp" className="w-full gap-2">
                        <span>WhatsApp</span>
                      </Button>
                    </a>
                  )}
                </div>
              )}
            </Card>

            {/* Location Notice */}
            <div className="p-6 rounded-sm border border-[#E9DFCE] bg-white text-center">
              <MapPin className="w-7 h-7 text-crimson-700 mx-auto mb-2 opacity-80" />
              <h4 className="font-heading font-bold text-ink-900 text-sm">
                Location & Directions
              </h4>
              <p className="text-xs text-ink-500 mt-1">
                Official Google Maps navigation coordinates and landmark guidance will be published once verified.
              </p>
            </div>
          </div>

          {/* Right: Event Inquiry Form */}
          <Card ornate className="bg-white">
            <h3 className="font-heading text-xl font-bold text-ink-900 mb-1">
              Send an Event Inquiry
            </h3>
            <p className="text-xs text-ink-600 mb-6">
              Fill in your celebration requirements and our management will contact you.
            </p>

            {submitted ? (
              <div className="p-8 text-center bg-forest-50 border border-forest-300 rounded-sm">
                <CheckCircle2 className="w-12 h-12 text-forest-700 mx-auto mb-3" />
                <h4 className="font-heading text-lg font-bold text-forest-900">
                  Inquiry Received!
                </h4>
                <p className="text-xs text-forest-800 mt-2">
                  Thank you! Our venue team will get in touch regarding your requested date.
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
                      placeholder="Your Name"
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
                      placeholder="10-digit mobile number"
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
                      Preferred Space
                    </label>
                    <select
                      name="selectedVenueSlug"
                      className="w-full h-10 px-3 text-sm rounded-sm border border-[#E9DFCE] bg-ivory-50 text-ink-900 focus:outline-none focus:border-gold-500"
                    >
                      <option value="marriage-lawn">Marriage Lawn</option>
                      <option value="party-lawn">Party Lawn</option>
                      <option value="hotel">Hotel with Rooms</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-ink-700 mb-1">
                      Estimated Guests
                    </label>
                    <input
                      name="estimatedGuests"
                      type="number"
                      placeholder="Approximate count"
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
                    placeholder="Enter any additional requirements or questions..."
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
                  <span>{isPending ? "Submitting..." : "Submit Inquiry"}</span>
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
