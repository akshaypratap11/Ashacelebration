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
  { href: "/marriage-lawn", label: { en: "Celebration Lawns", hi: "मैरिज व पार्टी लॉन" } },
  { href: "/hotel",         label: { en: "Hotel Booking", hi: "होटल बुकिंग" } },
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
  phone: "6388859229",
  whatsapp: "916388859229",
  email: "TODO_EMAIL",
  address: "TODO_ADDRESS",
  city: "TODO_CITY",
  mapUrl: "https://goo.gl/maps/PuCsHFLiiREdGjKG6?g_st=ac",
  heroVideo: "" as string,   // e.g. "/videos/hero.mp4"
  heroPoster: "" as string,  // e.g. "/images/hero/poster.jpg"
  responseTime: {
    en: "We connect within 2–4 business hours",
    hi: "हम 2 से 4 कार्य घंटों के भीतर संपर्क करते हैं",
  },
};

export const rooms = [
  {
    slug: "deluxe-suite",
    name: { en: "Deluxe Guest Room", hi: "डीलक्स अतिथि कक्ष" },
    tag: { en: "Popular for Guests", hi: "मेहमानों के लिए उपयुक्त" },
    bedType: { en: "King Bed", hi: "किंग साइज बेड" },
    image: "/images/rooms/deluxe-suite-1.jpg",
    gallery: [
      "/images/rooms/deluxe-suite-1.jpg",
      "/images/rooms/deluxe-suite-2.webp",
      "/images/rooms/hotel-room-3.jpeg",
    ],
    maxAdults: 2,
    maxChildren: 1,
    amenities: [
      { en: "Air Conditioned", hi: "एसी युक्त" },
      { en: "Attached Washroom", hi: "अटैच्ड बाथरूम" },
      { en: "LED TV & WiFi", hi: "टीवी व वाईफाई" },
    ],
  },
  {
    slug: "bridal-suite",
    name: { en: "Bridal / Family Suite", hi: "वधु एवं पारिवारिक सुइट" },
    tag: { en: "Dedicated Dressing Area", hi: "तैयार होने हेतु विशेष व्यवस्था" },
    bedType: { en: "Spacious Suite", hi: "विशाल सुइट" },
    image: "/images/rooms/bridal-suite-1.jpg",
    gallery: [
      "/images/rooms/bridal-suite-1.jpg",
      "/images/rooms/bridal-suite-2.jpeg",
      "/images/rooms/hotel-interior.avif",
    ],
    maxAdults: 4,
    maxChildren: 2,
    amenities: [
      { en: "Full-Length Mirror", hi: "ड्रेसिंग आईना" },
      { en: "Lounge Seating", hi: "सिटिंग सोफा" },
      { en: "24/7 Room Service", hi: "24 घंटे सर्विस" },
    ],
  },
];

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
    image: "/images/rooms/deluxe-suite-1.jpg",
  },
];

// Sirf asli numbers daalo. Khali array = section hide.
export const stats: { value: number; suffix?: string; label: L }[] = [];

// Sirf asli reviews. Khali array = section hide.
export const testimonials: { quote: L; name: string; event: L }[] = [];

// Moments strip with authentic celebration photos
export const moments = [
  { label: { en: "The Mandap", hi: "मंडप" }, image: "/images/moments/mandap.jpg" },
  { label: { en: "Baraat Entry", hi: "बारात" }, image: "/images/moments/arrival.jpg" },
  { label: { en: "Haldi Ceremony", hi: "हल्दी समारोह" }, image: "/images/occasions/haldi.jpg" },
  { label: { en: "Dining", hi: "भोजन" }, image: "/images/moments/dining.jpg" },
  { label: { en: "Decor", hi: "सजावट" }, image: "/images/gallery/decor-1.jpg" },
  { label: { en: "Stay", hi: "आवास" }, image: "/images/rooms/deluxe-suite-1.jpg" },
];

export const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";

export type Slot = "DAY" | "NIGHT" | "FULL_DAY";
const soon: L = { en: "Description coming soon", hi: "जानकारी जल्द आ रही है" };

export type Venue = {
  slug: "marriage-lawn" | "party-lawn";
  name: L; tagline: L; intro: L;
  facts: { label: L; value: string }[];          // value "TBD" = hidden
  price: string; priceNote: L;                   // "₹ XX,XXX" = placeholder
  features: { title: L; text: L; placeholder?: boolean }[];
  gallery: { src: string; alt: L; category: "decor" | "stage" | "dining" | "events" }[];
  packages: { name: L; price: string; unit: L; inclusions: L[]; highlight?: boolean; placeholder?: boolean }[];
  faqs: { q: L; a: L; placeholder?: boolean }[];
  eventTypes: L[];
  booked: Record<string, Slot[]>;                // "2026-12-05": ["NIGHT"]
};

export const venues: Record<Venue["slug"], Venue> = {
  "marriage-lawn": {
    slug: "marriage-lawn",
    name: { en: "Marriage Lawn", hi: "मैरिज लॉन" },
    tagline: { en: "For weddings and grand ceremonies", hi: "विवाह और भव्य समारोहों के लिए" },
    intro: soon,
    facts: [
      { label: { en: "Capacity", hi: "क्षमता" }, value: "TBD" },
      { label: { en: "Lawn area", hi: "लॉन क्षेत्र" }, value: "TBD" },
      { label: { en: "Parking", hi: "पार्किंग" }, value: "TBD" },
    ],
    price: "₹ XX,XXX",
    priceNote: { en: "Starting price", hi: "शुरुआती दर" },
    features: [
      { title: { en: "Feature coming soon", hi: "जल्द आ रहा है" }, text: soon, placeholder: true },
      { title: { en: "Feature coming soon", hi: "जल्द आ रहा है" }, text: soon, placeholder: true },
      { title: { en: "Feature coming soon", hi: "जल्द आ रहा है" }, text: soon, placeholder: true },
      { title: { en: "Feature coming soon", hi: "जल्द आ रहा है" }, text: soon, placeholder: true },
    ],
    gallery: [
      {
        src: "/images/venues/marriage-lawn.jpg",
        alt: { en: "Grand Marriage Lawn", hi: "विशाल विवाह लॉन" },
        category: "decor",
      },
      {
        src: "/images/gallery/mandap-1.jpg",
        alt: { en: "Royal Mandap Setup", hi: "शाही मंडप व्यवस्था" },
        category: "decor",
      },
      {
        src: "/images/gallery/stage-1.jpg",
        alt: { en: "Elevated Couple Stage", hi: "सुसज्जित वर-वधू मंच" },
        category: "stage",
      },
      {
        src: "/images/gallery/dining-1.jpg",
        alt: { en: "Banquet Dining Pavilion", hi: "विस्तृत भोजन क्षेत्र" },
        category: "dining",
      },
    ],
    packages: [
      { name: { en: "Package 1", hi: "पैकेज 1" }, price: "₹ XX,XXX", unit: { en: "per plate", hi: "प्रति प्लेट" }, inclusions: [soon], placeholder: true },
      { name: { en: "Package 2", hi: "पैकेज 2" }, price: "₹ XX,XXX", unit: { en: "per plate", hi: "प्रति प्लेट" }, inclusions: [soon], highlight: true, placeholder: true },
      { name: { en: "Package 3", hi: "पैकेज 3" }, price: "₹ XX,XXX", unit: { en: "per plate", hi: "प्रति प्लेट" }, inclusions: [soon], placeholder: true },
    ],
    faqs: [{ q: { en: "Question coming soon", hi: "प्रश्न जल्द" }, a: soon, placeholder: true }],
    eventTypes: [
      { en: "Wedding", hi: "शादी" }, { en: "Engagement", hi: "सगाई" },
      { en: "Reception", hi: "रिसेप्शन" }, { en: "Sangeet / Haldi", hi: "संगीत / हल्दी" },
    ],
    booked: {},
  },
  "party-lawn": {
    slug: "party-lawn",
    name: { en: "Party Lawn", hi: "पार्टी लॉन" },
    tagline: { en: "For birthdays, parties and gatherings", hi: "जन्मदिन, पार्टी और मेल-मिलाप के लिए" },
    intro: soon,
    facts: [
      { label: { en: "Capacity", hi: "क्षमता" }, value: "TBD" },
      { label: { en: "Booking", hi: "बुकिंग" }, value: "TBD" },
    ],
    price: "₹ XX,XXX",
    priceNote: { en: "Starting price", hi: "शुरुआती दर" },
    features: [
      { title: { en: "Feature coming soon", hi: "जल्द आ रहा है" }, text: soon, placeholder: true },
      { title: { en: "Feature coming soon", hi: "जल्द आ रहा है" }, text: soon, placeholder: true },
      { title: { en: "Feature coming soon", hi: "जल्द आ रहा है" }, text: soon, placeholder: true },
    ],
    gallery: [
      {
        src: "/images/venues/party-lawn.jpg",
        alt: { en: "Party Lawn Evening Celebration", hi: "पार्टी लॉन संध्या उत्सव" },
        category: "decor",
      },
      {
        src: "/images/occasions/haldi.jpg",
        alt: { en: "Haldi & Sangeet Celebration", hi: "हल्दी एवं संगीत समारोह" },
        category: "events",
      },
      {
        src: "/images/gallery/stage-1.jpg",
        alt: { en: "Ambient Stage Lighting", hi: "सुंदर स्टेज लाइटिंग" },
        category: "stage",
      },
    ],
    packages: [
      { name: { en: "Package 1", hi: "पैकेज 1" }, price: "₹ XX,XXX", unit: { en: "per event", hi: "प्रति इवेंट" }, inclusions: [soon], placeholder: true },
      { name: { en: "Package 2", hi: "पैकेज 2" }, price: "₹ XX,XXX", unit: { en: "per event", hi: "प्रति इवेंट" }, inclusions: [soon], placeholder: true },
    ],
    faqs: [{ q: { en: "Question coming soon", hi: "प्रश्न जल्द" }, a: soon, placeholder: true }],
    eventTypes: [
      { en: "Birthday", hi: "जन्मदिन" }, { en: "Anniversary", hi: "सालगिरह" },
      { en: "Kitty party", hi: "किटी पार्टी" }, { en: "Corporate", hi: "कॉर्पोरेट" },
      { en: "Baby shower", hi: "बेबी शॉवर" },
    ],
    booked: {},
  },
};

// Section tabhi dikhao jab real item ho (ya PREVIEW on ho)
export const hasReal = <T extends { placeholder?: boolean }>(items: T[]) =>
  items.length > 0 && (PREVIEW || items.some((i) => !i.placeholder));
export const realOnly = <T extends { placeholder?: boolean }>(items: T[]) =>
  PREVIEW ? items : items.filter((i) => !i.placeholder);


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
