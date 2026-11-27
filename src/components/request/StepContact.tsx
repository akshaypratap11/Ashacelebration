// src/components/request/StepContact.tsx
"use client";

import React from "react";
import { AlertCircle } from "lucide-react";
import type { Locale } from "@/data/site-content";
import type { RequestFormData } from "./types";

interface StepContactProps {
  locale: Locale;
  formData: RequestFormData;
  updateFormData: (data: Partial<RequestFormData>) => void;
  errors: Record<string, string>;
  onBlurField?: (field: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepContact({
  locale,
  formData,
  updateFormData,
  errors,
  onBlurField,
  onNext,
  onBack,
}: StepContactProps) {
  const isHi = locale === "hi";

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b8893b]">
          {isHi ? "चरण 3: संपर्क विवरण" : "Step 3: Contact Information"}
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ink mt-1">
          {isHi ? "हम आपसे कैसे संपर्क करें?" : "How should our team reach you?"}
        </h3>
        <p className="text-sm text-ink/70 mt-1">
          {isHi
            ? "बुकिंग पुष्टि और दर सूची साझा करने हेतु कृपया सही विवरण दर्ज करें।"
            : "We will use these details solely to share date availability and answer your request."}
        </p>
      </div>

      <div className="space-y-4">
        {/* Hidden Honeypot Field */}
        <input
          type="text"
          name="website"
          value={formData.website || ""}
          onChange={(e) => updateFormData({ website: e.target.value })}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        {/* Name */}
        <div>
          <label htmlFor="req-name" className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
            {isHi ? "आपका पूरा नाम" : "Full Name"} <span className="text-red-500">*</span>
          </label>
          <input
            id="req-name"
            type="text"
            required
            maxLength={80}
            value={formData.name}
            onChange={(e) => updateFormData({ name: e.target.value })}
            onBlur={() => onBlurField?.("name")}
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
            placeholder={isHi ? "उदा. राहुल शर्मा" : "e.g. Rahul Sharma"}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3e0c16] ${
              errors.name ? "border-red-500 ring-1 ring-red-500/30" : "border-black/15"
            }`}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="h-3 w-3 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label htmlFor="req-phone" className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
            {isHi ? "मोबाइल नंबर (10 अंक)" : "Mobile Number (10 digits)"} <span className="text-red-500">*</span>
          </label>
          <div
            className={`flex rounded-xl border bg-white overflow-hidden transition focus-within:border-[#3e0c16] ${
              errors.phone ? "border-red-500 ring-1 ring-red-500/30" : "border-black/15"
            }`}
          >
            <span className="grid place-items-center bg-[#FAF5EC] px-3.5 text-xs font-semibold text-ink/75 border-r border-black/10 select-none">
              +91
            </span>
            <input
              id="req-phone"
              type="tel"
              required
              maxLength={10}
              value={formData.phone}
              onChange={(e) => updateFormData({ phone: e.target.value.replace(/\D/g, "") })}
              onBlur={() => onBlurField?.("phone")}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              aria-invalid={Boolean(errors.phone)}
              placeholder="9876543210"
              className="w-full bg-transparent px-4 py-3 text-sm outline-none font-mono tracking-wider"
            />
          </div>
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="h-3 w-3 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="req-email" className="block text-xs font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
            {isHi ? "ईमेल पता (वैकल्पिक)" : "Email Address (Optional)"}
          </label>
          <input
            id="req-email"
            type="email"
            value={formData.email || ""}
            onChange={(e) => updateFormData({ email: e.target.value })}
            onBlur={() => onBlurField?.("email")}
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
            placeholder="name@example.com"
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3e0c16] ${
              errors.email ? "border-red-500 ring-1 ring-red-500/30" : "border-black/15"
            }`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="h-3 w-3 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Message / Special Requests */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="req-message" className="block text-xs font-semibold uppercase tracking-wider text-ink/75">
              {isHi ? "विशेष आवश्यकता या संदेश (वैकल्पिक)" : "Message or Special Requirements (Optional)"}
            </label>
            <span className="text-[11px] text-ink/50">
              {(formData.message || "").length}/1000
            </span>
          </div>
          <textarea
            id="req-message"
            rows={3}
            maxLength={1000}
            value={formData.message || ""}
            onChange={(e) => updateFormData({ message: e.target.value })}
            placeholder={
              isHi
                ? "सजावट, मंडप, कैटरिंग, समय या अन्य कोई विशेष जानकारी..."
                : "Any specific notes regarding decor, rituals, food preferences..."
            }
            className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#3e0c16]"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="pt-4 border-t border-black/10 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="rounded-full border border-black/15 bg-white px-6 py-3 text-xs sm:text-sm font-medium text-ink hover:bg-black/5 transition"
        >
          {isHi ? "पीछे जाएं" : "Back"}
        </button>

        <button
          type="button"
          onClick={onNext}
          className="rounded-full bg-[#3e0c16] px-8 py-3 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#5B1220] focus:ring-2 focus:ring-[#3e0c16]"
        >
          {isHi ? "आगे: समीक्षा करें" : "Next: Review & Submit"}
        </button>
      </div>
    </div>
  );
}
