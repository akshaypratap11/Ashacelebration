// src/components/request/types.ts
import type { Locale } from "@/data/site-content";

export type RequestKind = "marriage_lawn" | "party_lawn" | "hotel";

export interface OpenRequestOptions {
  kind?: RequestKind;
  roomSlug?: string;
  eventType?: string;
  date?: string;
  guests?: number;
  message?: string;
}

export interface RequestFormData {
  kind: RequestKind;
  // Lawn fields
  eventType: string;
  eventDate: string;
  slot?: "day" | "night" | "full_day";
  guests?: number;
  dateFlexible: boolean;
  selectedAddons: string[];
  // Hotel fields
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
  roomTypeSlug?: string;
  // Contact fields
  name: string;
  phone: string;
  email?: string;
  message?: string;
  website?: string; // honeypot
  consent: boolean;
  turnstileToken?: string;
}

export type WizardStep = 1 | 2 | 3 | 4;
