"use client";

import React, { useState, useTransition } from "react";
import { useLocale } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import { submitInquiryAction } from "@/app/actions/booking";
import { site, isPlaceholder } from "@/data/site-content";

export function ContactSection() {
  const locale = useLocale() as "en" | "hi";
  const isHi = locale === "hi";

  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const hasPhone = !isPlaceholder(site.phone);
  const hasWhatsapp = !isPlaceholder(site.whatsapp);
  const hasAddress = !isPlaceholder(site.address);
  const hasEmail = !isPlaceholder(site.email);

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
        setErrorMsg(res.error || (isHi ? "पूछताछ दर्ज करने में असमर्थ। कृपया पुनः प्रयास करें।" : "Failed to submit inquiry. Please try again."));
      }
    });
  };

  return (
    <section className="py-20 sm:py-32 bg-ivory text-ink">
      <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Heading */}
        <SectionHeading
          eyebrow={isHi ? "संपर्क एवं पूछताछ" : "Concierge & Inquiries"}
          title={isHi ? "हमसे संपर्क" : "Plan Your Royal"}
          italicAccent={isHi ? "करें" : "Celebration"}
          intro={
            isHi
              ? "मैरिज लॉन, पार्टी लॉन अथवा होटल कमरों के संबंध में हमारे विशेष परामर्शदाता से संपर्क करें।"
              : "Inquire about dates, venue layouts, or guest accommodations with our dedicated wedding concierge."
          }
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Inquiries Details (only show real data!) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-gold/30 bg-ivory-dark/30 rounded-[2px] p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-eyebrow font-medium text-gold uppercase tracking-[0.22em] block">
                  {site.name}
                </span>
                <h3 className="text-h3 font-heading font-normal text-ink mt-1">
                  {isHi ? "कार्यालय एवं परामर्श" : "Venue Concierge Desk"}
                </h3>
              </div>

              <GoldDivider className="justify-start opacity-60" />

              <div className="space-y-4 text-sm text-ink/80 font-light">
                {hasAddress && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                    <div>
                      <div className="font-medium text-xs uppercase tracking-wider text-gold mb-0.5">
                        {isHi ? "स्थान" : "Address"}
                      </div>
                      <p>{site.address}{!isPlaceholder(site.city) ? `, ${site.city}` : ""}</p>
                    </div>
                  </div>
                )}

                {hasPhone && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-gold shrink-0 mt-1" />
                    <div>
                      <div className="font-medium text-xs uppercase tracking-wider text-gold mb-0.5">
                        {isHi ? "दूरभाष" : "Phone"}
                      </div>
                      <a href={`tel:${site.phone}`} className="hover:text-maroon transition-colors">
                        {site.phone}
                      </a>
                    </div>
                  </div>
                )}

                {hasEmail && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-gold shrink-0 mt-1" />
                    <div>
                      <div className="font-medium text-xs uppercase tracking-wider text-gold mb-0.5">
                        {isHi ? "ईमेल" : "Email"}
                      </div>
                      <a href={`mailto:${site.email}`} className="hover:text-maroon transition-colors">
                        {site.email}
                      </a>
                    </div>
                  </div>
                )}

                {!hasAddress && !hasPhone && !hasEmail && (
                  <div className="text-xs text-ink/70 leading-relaxed font-light">
                    <p>
                      {isHi
                        ? "हमारी टीम सभी ऑनलाइन पूछताछ का 24 घंटे के भीतर उत्तर देती है। कृपया अपनी आवश्यकताएं नीचे दिए गए फॉर्म में साझा करें।"
                        : "Our dedicated concierge responds to all online inquiries within 24 hours. Please share your event preferences in the inquiry form."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-gold/30 bg-ivory-dark/30 rounded-[2px] p-6 sm:p-10">
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-forest mx-auto" />
                  <h3 className="text-h3 font-heading font-normal text-ink">
                    {isHi ? "पूछताछ सफलतापूर्वक प्राप्त हुई" : "Inquiry Received with Warmth"}
                  </h3>
                  <p className="text-small font-light text-ink/75 max-w-md mx-auto leading-relaxed">
                    {isHi
                      ? "धन्यवाद। हमारे उत्सव परामर्शदाता शीघ्र ही आपसे संपर्क करेंगे।"
                      : "Thank you. Our celebration concierge has received your request and will reach out to you shortly."}
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    size="sm"
                    className="mt-4"
                  >
                    {isHi ? "एक और संदेश भेजें" : "Submit Another Inquiry"}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1">
                        {isHi ? "आपका नाम *" : "Your Full Name *"}
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="w-full h-11 px-3.5 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                        placeholder={isHi ? "नाम दर्ज करें" : "e.g. Priya Sharma"}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1">
                        {isHi ? "फोन नंबर *" : "Phone Number *"}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="w-full h-11 px-3.5 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                        placeholder={isHi ? "10 अंकों का फोन नंबर" : "+91 98765 43210"}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1">
                        {isHi ? "ईमेल पता" : "Email Address"}
                      </label>
                      <input
                        type="email"
                        name="email"
                        className="w-full h-11 px-3.5 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                        placeholder="you@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1">
                        {isHi ? "समारोह का प्रकार" : "Event Type"}
                      </label>
                      <select
                        name="eventType"
                        className="w-full h-11 px-3.5 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold uppercase tracking-wider"
                      >
                        <option value="Wedding">{isHi ? "विवाह समारोह (Wedding)" : "Wedding"}</option>
                        <option value="Reception">{isHi ? "प्रीतिभोज (Reception)" : "Reception"}</option>
                        <option value="Sangeet">{isHi ? "संगीत / मेहंदी" : "Sangeet / Mehendi"}</option>
                        <option value="Anniversary">{isHi ? "वर्षगांठ / पारिवारिक उत्सव" : "Anniversary"}</option>
                        <option value="Corporate">{isHi ? "व्यावसायिक बैठक" : "Corporate Meeting"}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1">
                        {isHi ? "अनुमानित अतिथि संख्या" : "Estimated Guests"}
                      </label>
                      <input
                        type="number"
                        name="estimatedGuests"
                        min="20"
                        max="3000"
                        className="w-full h-11 px-3.5 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                        placeholder="e.g. 500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1">
                        {isHi ? "पसंदीदा स्थल" : "Preferred Sanctuary"}
                      </label>
                      <select
                        name="selectedVenueSlug"
                        className="w-full h-11 px-3.5 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold uppercase tracking-wider"
                      >
                        <option value="marriage-lawn">{isHi ? "मैरिज लॉन" : "Marriage Lawn"}</option>
                        <option value="party-lawn">{isHi ? "पार्टी लॉन" : "Party Lawn"}</option>
                        <option value="hotel">{isHi ? "होटल और कमरे" : "Hotel & Rooms"}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-gold mb-1">
                      {isHi ? "समारोह विवरण / संदेश" : "Celebration Notes & Inquiries"}
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      className="w-full p-3.5 text-xs rounded-[2px] border border-gold/30 bg-ivory text-ink focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold"
                      placeholder={isHi ? "अपनी विशेष आवश्यकताएं यहाँ लिखें..." : "Share any specific decor, catering, or accommodation requirements..."}
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs text-maroon font-medium">{errorMsg}</p>
                  )}

                  <Button
                    type="submit"
                    disabled={isPending}
                    variant="primary"
                    size="lg"
                    className="w-full justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5 text-gold-light" />
                    <span>{isPending ? (isHi ? "भेज रहे हैं..." : "Sending...") : (isHi ? "पूछताछ भेजें" : "Transmit Inquiry")}</span>
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
