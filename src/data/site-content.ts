/**
 * Asha Celebration - Canonical Site Content
 *
 * CRITICAL RULE: This file is the ONLY place for all business details.
 * Every field must use clear placeholders until provided by the client:
 * "TODO_PHONE", "₹ XX,XXX", "TBD", "Description coming soon".
 * Do NOT invent any data.
 */

export interface LocalizedString {
  en: string;
  hi: string;
}

export interface VenueDetail {
  slug: "marriage-lawn" | "party-lawn" | "hotel";
  name: LocalizedString;
  tag: LocalizedString;
  capacity: LocalizedString;
  size: LocalizedString;
  priceNote: LocalizedString;
  description: LocalizedString;
  features: {
    en: string[];
    hi: string[];
  };
  imagePlaceholderLabel: string;
}

export interface RoomDetail {
  id: string;
  name: LocalizedString;
  category: LocalizedString;
  price: LocalizedString;
  description: LocalizedString;
  amenities: {
    en: string[];
    hi: string[];
  };
  imagePlaceholderLabel: string;
}

export interface PackageDetail {
  id: string;
  title: LocalizedString;
  tag: LocalizedString;
  price: LocalizedString;
  items: {
    en: string[];
    hi: string[];
  };
}

export interface FaqItem {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface SiteContent {
  business: {
    wordmark: string;
    legalName: string;
    tagline: LocalizedString;
    phone: string;
    whatsapp: string;
    email: string;
    address: LocalizedString;
    googleMapsUrl?: string;
    timings: LocalizedString;
  };
  hero: {
    badge: LocalizedString;
    headingLine1: LocalizedString;
    headingLine2: LocalizedString;
    subtitle: LocalizedString;
    imagePlaceholderLabel: string;
  };
  venues: {
    marriageLawn: VenueDetail;
    partyLawn: VenueDetail;
    hotel: VenueDetail;
  };
  rooms: RoomDetail[];
  packages: PackageDetail[];
  faqs: FaqItem[];
  galleryPlaceholders: {
    id: string;
    label: string;
  }[];
}

export const SITE_CONTENT: SiteContent = {
  business: {
    wordmark: "Asha Celebration",
    legalName: "Asha Celebration",
    tagline: {
      en: "TBD",
      hi: "TBD",
    },
    phone: "TODO_PHONE",
    whatsapp: "TODO_PHONE",
    email: "TODO_EMAIL",
    address: {
      en: "TODO_ADDRESS",
      hi: "TODO_ADDRESS",
    },
    googleMapsUrl: undefined,
    timings: {
      en: "TBD",
      hi: "TBD",
    },
  },
  hero: {
    badge: {
      en: "TBD",
      hi: "TBD",
    },
    headingLine1: {
      en: "Asha Celebration",
      hi: "आशा सेलिब्रेशन",
    },
    headingLine2: {
      en: "Marriage Lawn • Party Lawn • Hotel",
      hi: "विवाह लॉन • पार्टी लॉन • होटल",
    },
    subtitle: {
      en: "Description coming soon",
      hi: "विवरण जल्द उपलब्ध होगा",
    },
    imagePlaceholderLabel: "Asha Celebration Main Entrance & Grounds",
  },
  venues: {
    marriageLawn: {
      slug: "marriage-lawn",
      name: {
        en: "Marriage Lawn",
        hi: "विवाह लॉन",
      },
      tag: {
        en: "TBD",
        hi: "TBD",
      },
      capacity: {
        en: "TBD",
        hi: "TBD",
      },
      size: {
        en: "TBD",
        hi: "TBD",
      },
      priceNote: {
        en: "₹ XX,XXX",
        hi: "₹ XX,XXX",
      },
      description: {
        en: "Description coming soon",
        hi: "विवरण जल्द उपलब्ध होगा",
      },
      features: {
        en: [],
        hi: [],
      },
      imagePlaceholderLabel: "Grand Marriage Lawn Grounds",
    },
    partyLawn: {
      slug: "party-lawn",
      name: {
        en: "Party Lawn",
        hi: "पार्टी लॉन",
      },
      tag: {
        en: "TBD",
        hi: "TBD",
      },
      capacity: {
        en: "TBD",
        hi: "TBD",
      },
      size: {
        en: "TBD",
        hi: "TBD",
      },
      priceNote: {
        en: "₹ XX,XXX",
        hi: "₹ XX,XXX",
      },
      description: {
        en: "Description coming soon",
        hi: "विवरण जल्द उपलब्ध होगा",
      },
      features: {
        en: [],
        hi: [],
      },
      imagePlaceholderLabel: "Party Lawn Celebration Setting",
    },
    hotel: {
      slug: "hotel",
      name: {
        en: "Hotel with Rooms",
        hi: "होटल व कमरे",
      },
      tag: {
        en: "TBD",
        hi: "TBD",
      },
      capacity: {
        en: "TBD",
        hi: "TBD",
      },
      size: {
        en: "TBD",
        hi: "TBD",
      },
      priceNote: {
        en: "₹ XX,XXX",
        hi: "₹ XX,XXX",
      },
      description: {
        en: "Description coming soon",
        hi: "विवरण जल्द उपलब्ध होगा",
      },
      features: {
        en: [],
        hi: [],
      },
      imagePlaceholderLabel: "Boutique Hotel & Guest Rooms",
    },
  },
  // All specific room configurations, packages, and FAQs are empty until real client details arrive
  rooms: [],
  packages: [],
  faqs: [],
  galleryPlaceholders: [
    { id: "img-1", label: "Marriage Lawn Ceremonial Setup" },
    { id: "img-2", label: "Party Lawn Evening Setting" },
    { id: "img-3", label: "Hotel Room Interior" },
    { id: "img-4", label: "Dining & Banquet Area" },
    { id: "img-5", label: "Entrance & Frontage" },
    { id: "img-6", label: "Lawn Landscaping & Pathways" },
  ],
};

/**
 * Checks if a string value is an unfilled placeholder.
 * Used across components to hide or disable unverified data per project rules.
 */
export function isPlaceholder(val?: string | null): boolean {
  if (!val) return true;
  const clean = val.trim().toUpperCase();
  return (
    clean === "TODO_PHONE" ||
    clean === "TODO_EMAIL" ||
    clean === "TODO_ADDRESS" ||
    clean === "TBD" ||
    clean === "₹ XX,XXX" ||
    clean === "DESCRIPTION COMING SOON" ||
    clean === "विवरण जल्द उपलब्ध होगा" ||
    clean === "IMAGE TO BE PROVIDED" ||
    clean.includes("TODO_") ||
    clean.includes("XX,XXX")
  );
}

/**
 * Helper to check if a localized field has real client content
 */
export function hasRealContent(val?: LocalizedString | null, locale: "en" | "hi" = "en"): boolean {
  if (!val) return false;
  return !isPlaceholder(val[locale]);
}
