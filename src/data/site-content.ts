export type L = { en: string; hi: string };
export type Locale = "en" | "hi";

export const pick = (l: L, locale: Locale): string => l[locale] ?? l.en;

// Koi bhi value TODO ya XX se shuru/contain kare to placeholder maani jayegi
export const isPlaceholder = (v?: string | null): boolean =>
  !v || v.startsWith("TODO") || v.includes("XX") || v === "TBD";

export const hasRealContent = (l?: L, locale?: Locale): boolean => {
  if (!l) return false;
  const val = locale ? l[locale] : (l.en || l.hi);
  return !isPlaceholder(val);
};

export const nav = [
  { href: "/",             label: { en: "Home", hi: "होम" } },
  { href: "/marriage-lawn", label: { en: "Marriage Lawn", hi: "मैरिज लॉन" } },
  { href: "/party-lawn",    label: { en: "Party Lawn", hi: "पार्टी लॉन" } },
  { href: "/hotel",         label: { en: "Hotel", hi: "होटल" } },
  { href: "/gallery",       label: { en: "Gallery", hi: "गैलरी" } },
  { href: "/contact",       label: { en: "Contact", hi: "संपर्क" } },
];

export const home = {
  badge: { en: "Weddings · Celebrations · Stay", hi: "विवाह · समारोह · आवास" },
  subtitle: { en: "Marriage Lawn, Party Lawn & Hotel", hi: "मैरिज लॉन, पार्टी लॉन और होटल" },
  text: { en: "Description coming soon", hi: "जानकारी जल्द आ रही है" },
  features: [
    { icon: "heart",  label: { en: "Marriage Lawn", hi: "मैरिज लॉन" } },
    { icon: "party",  label: { en: "Party Lawn", hi: "पार्टी लॉन" } },
    { icon: "bed",    label: { en: "Hotel & Rooms", hi: "होटल और कमरे" } },
  ],
  services: {
    eyebrow: { en: "Our Services", hi: "हमारी सेवाएँ" },
    title: { en: "A place for every celebration", hi: "हर उत्सव के लिए एक जगह" },
    text: { en: "Description coming soon", hi: "जानकारी जल्द आ रही है" },
    items: [
      { icon: "heart",  label: { en: "Wedding Functions", hi: "विवाह समारोह" } },
      { icon: "cake",   label: { en: "Birthday Parties", hi: "जन्मदिन पार्टी" } },
      { icon: "brief",  label: { en: "Corporate Events", hi: "कॉर्पोरेट इवेंट" } },
      { icon: "users",  label: { en: "Social Gatherings", hi: "सामाजिक आयोजन" } },
    ],
  },
  stay: {
    eyebrow: { en: "Stay & Dine", hi: "आवास और भोजन" },
    title: { en: "Comfort for your guests", hi: "मेहमानों के लिए आराम" },
    text: { en: "Description coming soon", hi: "जानकारी जल्द आ रही है" },
    image: "",
  },
};

// Sirf asli baatein. Khali = strip me sirf CTA dikhega.
export const trust: { icon: "heart" | "star" | "smile"; label: L }[] = [];

export const site = {
  name: "Asha Celebration",
  phone: "TODO_PHONE",
  whatsapp: "TODO_PHONE",
  email: "TODO_EMAIL",
  address: "TODO_ADDRESS",
  city: "TODO_CITY",
  heroVideo: "" as string,   // e.g. "/videos/hero.mp4"
  heroPoster: "" as string,  // e.g. "/images/hero/poster.jpg"
};

export const hero = {
  eyebrow: { en: "Weddings · Celebrations · Stay", hi: "विवाह · समारोह · आवास" },
  titleBefore: { en: "Where your", hi: "जहाँ शुरू होती है" },
  titleAccent: { en: "forever", hi: "आपकी ज़िंदगी" },
  titleAfter: { en: "begins", hi: "की नई कहानी" },
  sub: {
    en: "A marriage lawn, a party lawn and a hotel, together at one address.",
    hi: "विवाह लॉन, पार्टी लॉन और होटल, सब एक ही जगह।",
  },
};

export const worlds = [
  {
    slug: "marriage-lawn",
    title: { en: "Marriage Lawn", hi: "मैरिज लॉन" },
    text: { en: "Description coming soon", hi: "जानकारी जल्द आ रही है" },
    image: "" as string,
  },
  {
    slug: "party-lawn",
    title: { en: "Party Lawn", hi: "पार्टी लॉन" },
    text: { en: "Description coming soon", hi: "जानकारी जल्द आ रही है" },
    image: "" as string,
  },
  {
    slug: "hotel",
    title: { en: "Hotel & Rooms", hi: "होटल और कमरे" },
    text: { en: "Description coming soon", hi: "जानकारी जल्द आ रही है" },
    image: "" as string,
  },
];

// Sirf asli numbers daalo. Khali array = section hide.
export const stats: { value: number; suffix?: string; label: L }[] = [];

// Sirf asli reviews. Khali array = section hide.
export const testimonials: { quote: L; name: string; event: L }[] = [];

// Moments strip (photos aane par image bharo)
export const moments = [
  { label: { en: "The Mandap", hi: "मंडप" }, image: "" },
  { label: { en: "Baraat Entry", hi: "बारात" }, image: "" },
  { label: { en: "Dining", hi: "भोजन" }, image: "" },
  { label: { en: "Decor", hi: "सजावट" }, image: "" },
  { label: { en: "Stay", hi: "आवास" }, image: "" },
];

// Helper export for backwards compatibility where needed
export const SITE_CONTENT = {
  business: {
    wordmark: site.name,
    legalName: site.name,
    phone: site.phone,
    whatsapp: site.whatsapp,
    email: site.email,
    address: { en: site.address, hi: site.address },
    city: site.city,
    timings: { en: "TBD", hi: "TBD" },
  },
  hero: {
    eyebrow: hero.eyebrow,
    titleBefore: hero.titleBefore,
    titleAccent: hero.titleAccent,
    titleAfter: hero.titleAfter,
    sub: hero.sub,
    headingLine1: { en: hero.titleBefore.en + " " + hero.titleAccent.en, hi: hero.titleBefore.hi + " " + hero.titleAccent.hi },
    headingLine2: { en: hero.titleAfter.en, hi: hero.titleAfter.hi },
    subtitle: hero.sub,
    imagePlaceholderLabel: "Asha Celebration Venue Grounds",
  },
  venues: {
    marriageLawn: {
      slug: "marriage-lawn" as const,
      name: worlds[0].title,
      tag: { en: "TBD", hi: "TBD" },
      capacity: { en: "TBD", hi: "TBD" },
      size: { en: "TBD", hi: "TBD" },
      priceNote: { en: "₹ XX,XXX", hi: "₹ XX,XXX" },
      description: worlds[0].text,
      features: { en: [], hi: [] },
      imagePlaceholderLabel: "Grand Marriage Lawn",
    },
    partyLawn: {
      slug: "party-lawn" as const,
      name: worlds[1].title,
      tag: { en: "TBD", hi: "TBD" },
      capacity: { en: "TBD", hi: "TBD" },
      size: { en: "TBD", hi: "TBD" },
      priceNote: { en: "₹ XX,XXX", hi: "₹ XX,XXX" },
      description: worlds[1].text,
      features: { en: [], hi: [] },
      imagePlaceholderLabel: "Party Lawn Setting",
    },
    hotel: {
      slug: "hotel" as const,
      name: worlds[2].title,
      tag: { en: "TBD", hi: "TBD" },
      capacity: { en: "TBD", hi: "TBD" },
      size: { en: "TBD", hi: "TBD" },
      priceNote: { en: "₹ XX,XXX", hi: "₹ XX,XXX" },
      description: worlds[2].text,
      features: { en: [], hi: [] },
      imagePlaceholderLabel: "Hotel & Guest Suites",
    },
  },
  rooms: [] as Array<{
    id: string;
    imagePlaceholderLabel: string;
    name: L;
    category: L;
    price: L;
    description: L;
    amenities: { en: string[]; hi: string[] };
  }>,
  packages: [] as Array<{
    id: string;
    title: L;
    price: L;
    items: { en: string[]; hi: string[] };
  }>,
  faqs: [] as Array<{
    id: string;
    question: L;
    answer: L;
  }>,
  galleryPlaceholders: moments.map((m, i) => ({
    id: `moment-${i + 1}`,
    label: m.label.en,
  })),
};
