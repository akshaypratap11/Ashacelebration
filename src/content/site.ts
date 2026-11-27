export type L = { en: string; hi: string };
export type Locale = "en" | "hi";

export const pick = (l: L, locale: Locale): string => l[locale] ?? l.en;

// Checks whether a value is a placeholder marker (TODO, XX, TBD)
export const isPlaceholder = (v?: string | null): boolean =>
  !v || v.startsWith("TODO") || v.includes("XX") || v === "TBD";

export const hasRealContent = (l?: L, locale?: Locale): boolean => {
  if (!l) return false;
  const val = locale ? l[locale] : l.en || l.hi;
  return !isPlaceholder(val);
};

export const PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";

export const site = {
  name: "Asha Celebration",
  nameHi: "आशा सेलिब्रेशन",
  tagline: {
    en: "Marriage Lawn, Party Lawn & Hotel",
    hi: "विवाह लॉन, पार्टी लॉन और होटल",
  },
  phone: "6388859229",
  whatsapp: "916388859229",
  email: "TODO_EMAIL",
  address: {
    en: "Near Highway Crossing, Main Road",
    hi: "हाईवे क्रॉसिंग के पास, मुख्य मार्ग",
  },
  city: {
    en: "Uttar Pradesh",
    hi: "उत्तर प्रदेश",
  },
  openingHours: {
    en: "Monday to Sunday: 9:00 AM – 9:00 PM",
    hi: "सोमवार से रविवार: सुबह 9:00 बजे से रात 9:00 बजे तक",
  },
  mapUrl: "https://goo.gl/maps/PuCsHFLiiREdGjKG6?g_st=ac",
  heroVideo: "" as string,
  heroPoster: "/images/hero-poster.jpg",
};

export const navigation = [
  { href: "#venues", label: { en: "Celebration Lawns", hi: "मैरिज व पार्टी लॉन" } },
  { href: "#stay", label: { en: "Hotel Booking", hi: "होटल बुकिंग" } },
  { href: "#experience", label: { en: "Experience", hi: "अनुभव" } },
  { href: "#gallery", label: { en: "Gallery", hi: "गैलरी" } },
  { href: "#occasions", label: { en: "Occasions", hi: "अवसर" } },
  { href: "#contact", label: { en: "Contact", hi: "संपर्क" } },
];

export const hero = {
  eyebrow: {
    en: "Weddings · Celebrations · Stay",
    hi: "विवाह · समारोह · आवास",
  },
  titlePrefix: {
    en: "Where celebrations become",
    hi: "जहाँ शुरू होती है आपकी",
  },
  titleAccent: {
    en: "unforgettable",
    hi: "ज़िंदगी",
  },
  titleSuffix: {
    en: "memories",
    hi: "की नई कहानी",
  },
  sub: {
    en: "A grand marriage lawn, an intimate party lawn, and guest hotel rooms — harmoniously united at one tranquil address.",
    hi: "भव्य विवाह लॉन, सुंदर पार्टी लॉन और अतिथि होटल कमरे — सब एक ही शांत और सुसज्जित पते पर।",
  },
  primaryCta: {
    en: "Plan your event",
    hi: "समारोह की योजना बनाएं",
  },
  secondaryCta: {
    en: "Explore venues",
    hi: "परिसर देखें",
  },
  // Quiet facts only shown if real data provided
  facts: [] as Array<{ label: L; value: string }>,
};

export const statement = {
  en: "Asha Celebration was conceived as a tranquil sanctuary where grand Indian traditions meet modern refinement. From sacred mandap vows under the open sky to vibrant festive receptions and peaceful overnight suites, we curate an effortless canvas for your family's most cherished milestones.",
  hi: "आशा सेलिब्रेशन की कल्पना एक ऐसे शांत और गरिमामय परिसर के रूप में की गई है जहाँ भारतीय परंपराओं और आधुनिक सुख-सुविधाओं का संगम होता है। खुले आकाश के नीचे पवित्र फेरों से लेकर भव्य रिसेप्शन और आरामदायक कमरों तक, हम आपके परिवार के अनमोल पलों को यादगार बनाते हैं।",
};

export const venues = [
  {
    slug: "marriage-lawn",
    name: { en: "Marriage Lawn", hi: "मैरिज लॉन" },
    eyebrow: { en: "Grand Celebrations", hi: "भव्य विवाह" },
    tagline: {
      en: "Sprawling lush green grounds crafted for grand weddings, royal mandaps, and lavish starlit banquets.",
      hi: "भव्य वैवाहिक समारोहों, भव्य मंडप और तारों की छांव में आयोजित प्रीतिभोज के लिए विशाल हरा-भरा लॉन।",
    },
    features: [
      { en: "Large central open lawn", hi: "विशाल खुला मुख्य लॉन" },
      { en: "Elevated stage area", hi: "सुसज्जित ऊँचा मुख्य मंच" },
      { en: "Dedicated dining section", hi: "अलग एवं विस्तृत भोजन क्षेत्र" },
      { en: "Private bridal room", hi: "निजी वधु कक्ष" },
    ],
    aspect: "tall", // 6x5 on desktop
  },
  {
    slug: "party-lawn",
    name: { en: "Party Lawn", hi: "पार्टी लॉन" },
    eyebrow: { en: "Intimate Occasions", hi: "विशेष उत्सव" },
    tagline: {
      en: "An atmospheric, beautifully landscaped open-air venue designed for sangeet nights, ring ceremonies, and birthdays.",
      hi: "संगीत संध्या, सगाई, जन्मदिन और पारिवारिक आयोजनों के लिए सुंदर और व्यवस्थित लॉन।",
    },
    features: [
      { en: "Ambient lighting setup", hi: "सुंदर डेकोरेटिव लाइटिंग" },
      { en: "Covered buffet terrace", hi: "कवर्ड बुफे एवं डाइनिंग स्पेस" },
      { en: "Integrated acoustic zones", hi: "संगीत व साउंड के अनुकूल स्थान" },
    ],
    aspect: "medium", // 6x3 on desktop
  },
  {
    slug: "hotel",
    name: { en: "Hotel & Guest Suites", hi: "होटल व कमरे" },
    eyebrow: { en: "On-Premises Stay", hi: "आवास" },
    tagline: {
      en: "Contemporary air-conditioned rooms allowing wedding parties and visiting guests to stay right on site.",
      hi: "विवाह में पधारे परिजनों और मेहमानों के लिए आयोजन स्थल पर ही वातानुकूलित आरामदायक कमरे।",
    },
    features: [
      { en: "Air-conditioned rooms", hi: "पूर्णतः वातानुकूलित कमरे" },
      { en: "Ensuite private bathrooms", hi: "अटैच्ड बाथरूम एवं गर्म पानी" },
      { en: "24-hour power backup", hi: "24 घंटे पावर बैकअप" },
    ],
    aspect: "compact", // 3x2 on desktop
  },
];

export const experienceMoments = [
  {
    step: "01",
    id: "arrival",
    title: { en: "The Grand Arrival", hi: "भव्य आगमन" },
    caption: {
      en: "A warm, royal reception with floral gates and spacious pathways designed for seamless baraat entries.",
      hi: "फूलों से सजे भव्य प्रवेश द्वार और बारात के स्वागत के लिए चौड़ा एवं सुगम मार्ग।",
    },
    image: "/images/moments/arrival.jpg",
  },
  {
    step: "02",
    id: "mandap",
    title: { en: "The Sacred Mandap", hi: "पवित्र मंडप" },
    caption: {
      en: "Traditional wedding vows framed by natural landscaping and bespoke ritual decor under the starlit sky.",
      hi: "प्रकृति की हरियाली और सितारों से सजे आकाश के नीचे फेरों के लिए तैयार पवित्र मंडप।",
    },
    image: "/images/moments/mandap.jpg",
  },
  {
    step: "03",
    id: "dining",
    title: { en: "The Feast & Dining", hi: "स्वादिष्ट प्रीतिभोज" },
    caption: {
      en: "Broad dining walkways and food courts tailored for generous buffet setups and authentic hospitality.",
      hi: "विशाल डाइनिंग स्पेस जहाँ मेहमान निश्चिंत होकर स्वादिष्ट व्यंजनों और भोजन का आनंद लेते हैं।",
    },
    image: "/images/moments/dining.jpg",
  },
  {
    step: "04",
    id: "celebration",
    title: { en: "The Celebration", hi: "आनंदोत्सव" },
    caption: {
      en: "Vibrant music, lively dance, and laughter under twinkling fairylights that keep the mood festive till late.",
      hi: "मनमोहक रोशनी, संगीत और उल्लास से भरा वातावरण जो हर उत्सव को अविस्मरणीय बनाता है।",
    },
    image: "/images/moments/celebration.jpg",
  },
  {
    step: "05",
    id: "stay",
    title: { en: "Restful Night Stay", hi: "सुखद विश्राम" },
    caption: {
      en: "Peaceful retreat just steps away from the lawns, letting family members rest comfortably after ceremonies.",
      hi: "समारोह स्थल के ठीक पास स्थित कमरे, जहाँ उत्सव के बाद परिवार आराम से विश्राम कर सकता है।",
    },
    image: "/images/moments/stay.jpg",
  },
];

export const galleryCategories = [
  { id: "all", label: { en: "All", hi: "सभी" } },
  { id: "video", label: { en: "Live Video", hi: "जीवंत वीडियो" } },
  { id: "entry", label: { en: "Grand Entry", hi: "प्रवेश द्वार" } },
  { id: "decor", label: { en: "Selfie & Decor", hi: "सेल्फी व सजावट" } },
  { id: "dining", label: { en: "Feast & Catering", hi: "खान-पान व डाइनिंग" } },
] as const;

export const galleryItems: Array<{
  id: string;
  src: string;
  alt: L;
  category: "entry" | "decor" | "dining";
  aspect: "landscape" | "portrait" | "square";
  featured?: boolean;
}> = [
  {
    id: "g-entry-1",
    src: "/images/gallery/entrance-gate.jpg",
    alt: {
      en: "Grand starting entry gate with illuminated floral arches",
      hi: "भव्य मुख्य प्रवेश द्वार एवं मनमोहक रोशनी से सजा तोरण",
    },
    category: "entry",
    aspect: "portrait",
  },
  {
    id: "g-entry-2",
    src: "/images/gallery/entry-passage.jpg",
    alt: {
      en: "Baraat welcome aisle and decorative floral pathway",
      hi: "बारात स्वागत गलियारा एवं पुष्प सज्जा युक्त मार्ग",
    },
    category: "entry",
    aspect: "portrait",
  },
  {
    id: "g-selfie",
    src: "/images/gallery/selfie-point.jpg",
    alt: {
      en: "Celebration selfie point and memory photo booth",
      hi: "सेल्फी पॉइंट एवं पारिवारिक यादों के लिए सुसज्जित कॉर्नर",
    },
    category: "decor",
    aspect: "portrait",
  },
  {
    id: "g-counters",
    src: "/images/gallery/buffet-counters.jpg",
    alt: {
      en: "Royal banquet buffet counter and catering setup",
      hi: "शाही खान-पान काउंटर एवं सुरुचिपूर्ण कैटरिंग प्रबंध",
    },
    category: "dining",
    aspect: "portrait",
  },
  {
    id: "g-stage",
    src: "/images/gallery/wedding-stage.jpg",
    alt: {
      en: "Royal wedding Varmala stage and celebratory floral backdrop",
      hi: "शाही जयमाला स्टेज एवं सुसज्जित उत्सव बैकड्रॉप",
    },
    category: "decor",
    aspect: "portrait",
    featured: true,
  },
  {
    id: "g-dining-wide",
    src: "/images/gallery/grand-dining.jpg",
    alt: {
      en: "Grand dining hall and feast pavilion layout",
      hi: "विस्तृत डाइनिंग पवेलियन एवं सुव्यवस्थित भोजन स्थल",
    },
    category: "dining",
    aspect: "landscape",
    featured: true,
  },
];

export const hotelRooms = [
  {
    id: "deluxe-suite",
    name: { en: "Deluxe Guest Room", hi: "डीलक्स अतिथि कक्ष" },
    bedType: { en: "King Bed", hi: "किंग साइज बेड" },
    image: "/images/rooms/deluxe-suite-1.jpg",
    gallery: [
      "/images/rooms/deluxe-suite-1.jpg",
      "/images/rooms/deluxe-suite-2.webp",
      "/images/rooms/hotel-room-3.jpeg",
    ],
    amenities: [
      { en: "Air Conditioned", hi: "एसी युक्त" },
      { en: "Attached Washroom", hi: "अटैच्ड बाथरूम" },
      { en: "LED TV & WiFi", hi: "टीवी व वाईफाई" },
    ],
    tag: { en: "Popular for Guests", hi: "मेहमानों के लिए उपयुक्त" },
  },
  {
    id: "bridal-suite",
    name: { en: "Bridal / Family Suite", hi: "वधु एवं पारिवारिक सुइट" },
    bedType: { en: "Spacious Suite", hi: "विशाल सुइट" },
    image: "/images/rooms/bridal-suite-1.jpg",
    gallery: [
      "/images/rooms/bridal-suite-1.jpg",
      "/images/rooms/bridal-suite-2.jpeg",
      "/images/rooms/hotel-interior.avif",
    ],
    amenities: [
      { en: "Full-Length Mirror", hi: "ड्रेसिंग आईना" },
      { en: "Lounge Seating", hi: "सिटिंग सोफा" },
      { en: "24/7 Room Service", hi: "24 घंटे सर्विस" },
    ],
    tag: { en: "Dedicated Dressing Area", hi: "तैयार होने हेतु विशेष व्यवस्था" },
  },
];

export const hotelTimings = {
  checkIn: { en: "Check-in: 12:00 PM", hi: "चेक-इन: दोपहर 12:00 बजे" },
  checkOut: { en: "Check-out: 11:00 AM", hi: "चेक-आउट: सुबह 11:00 बजे" },
  policy: {
    en: "Early check-in and luggage assistance available for wedding parties on advance request.",
    hi: "विवाह समारोहों के लिए पहले से सूचना देने पर शीघ्र चेक-इन की सुविधा उपलब्ध है।",
  },
};

export const occasions = [
  {
    id: "wedding",
    name: { en: "Weddings & Vows", hi: "विवाह एवं फेरे" },
    description: {
      en: "From morning haldi rituals to starlit baraat entries, exchange vows in a setting that reflects your dignity and traditions.",
      hi: "हल्दी, संगीत से लेकर बारात और फेरों तक, अपनी संस्कृति और गरिमा के अनुरूप भव्य वैवाहिक समारोह संपन्न करें।",
    },
    idealVenue: { en: "Marriage Lawn", hi: "मैरिज लॉन" },
    image: "/images/occasions/wedding.jpg",
  },
  {
    id: "haldi",
    name: { en: "Haldi & Sangeet Ceremonies", hi: "हल्दी व संगीत समारोह" },
    description: {
      en: "Golden marigolds, traditional ritual seating, and vibrant music for spirited pre-wedding celebrations.",
      hi: "गेंदे के पीले फूलों की सजावट, पारंपरिक रीति-रिवाजों और लोक संगीत के साथ हल्दी व संगीत का आनंद लें।",
    },
    idealVenue: { en: "Party Lawn", hi: "पार्टी लॉन" },
    image: "/images/occasions/haldi.jpg",
  },
  {
    id: "engagement",
    name: { en: "Engagements & Ring Ceremonies", hi: "सगाई एवं रिंग सेरेमनी" },
    description: {
      en: "Intimate and elegant gatherings where both families celebrate the first promise of union.",
      hi: "पारिवारिक रिश्तों की नई शुरुआत का उत्सव, सुंदर सजावट और आत्मीय वातावरण के साथ।",
    },
    idealVenue: { en: "Party Lawn", hi: "पार्टी लॉन" },
    image: "/images/occasions/engagement.jpg",
  },
  {
    id: "reception",
    name: { en: "Grand Receptions", hi: "भव्य रिसेप्शन" },
    description: {
      en: "Spacious seating, elevated banquet stages, and sweeping illumination tailored for welcoming hundreds of guests.",
      hi: "सैकड़ों मेहमानों के सत्कार के लिए सुसज्जित भव्य मंच, विशाल बैठक व्यवस्था और रोशनी।",
    },
    idealVenue: { en: "Marriage Lawn", hi: "मैरिज लॉन" },
    image: "/images/occasions/reception.jpg",
  },
  {
    id: "birthday",
    name: { en: "Birthdays & Anniversaries", hi: "जन्मदिन व सालगिरह" },
    description: {
      en: "Celebrate milestones with loved ones in a lively open-air garden with custom lighting and dining areas.",
      hi: "परिवार और मित्रों के साथ जन्मदिन या सालगिरह का उत्सव खुले लॉन में उल्लास के साथ मनाएं।",
    },
    idealVenue: { en: "Party Lawn", hi: "पार्टी लॉन" },
    image: "/images/occasions/birthday.jpg",
  },
  {
    id: "corporate",
    name: { en: "Corporate Events & Seminars", hi: "कॉर्पोरेट व सामाजिक कार्यक्रम" },
    description: {
      en: "Well-structured open spaces suitable for annual meets, business celebrations, and executive dinners.",
      hi: "व्यावसायिक वार्षिक सम्मेलनों, बैठकों और सम्मान समारोहों के लिए व्यवस्थित एवं शांत परिसर।",
    },
    idealVenue: { en: "Party Lawn / Hotel", hi: "पार्टी लॉन / होटल" },
    image: "/images/occasions/corporate.jpg",
  },
];

export const processSteps = [
  {
    number: "01",
    title: { en: "Enquire", hi: "पूछताछ" },
    description: {
      en: "Send your preferred event dates and expected guest count through our quick form, WhatsApp, or phone call.",
      hi: "अपनी मनपसंद तिथि और मेहमानों की संभावित संख्या वेबसाइट फॉर्म, व्हाट्सएप या फोन द्वारा हमें बताएं।",
    },
  },
  {
    number: "02",
    title: { en: "Visit", hi: "परिसर का दौरा" },
    description: {
      en: "Visit the venue in person. Walk through the marriage lawn, party lawn, and hotel suites alongside our manager.",
      hi: "परिसर आकर दोनों लॉन, स्टेज क्षेत्र और होटल के कमरों का प्रत्यक्ष मुआयना करें।",
    },
  },
  {
    number: "03",
    title: { en: "Plan", hi: "योजना व समन्वय" },
    description: {
      en: "Finalise your decor themes, catering vendor access, seating layouts, and schedule for each ceremony.",
      hi: "सजावट, खान-पान, कैटरिंग व्यवस्था और समय-सारणी पर हमारे सहयोगियों के साथ अंतिम योजना तय करें।",
    },
  },
  {
    number: "04",
    title: { en: "Celebrate", hi: "उल्लासमय समारोह" },
    description: {
      en: "Enjoy an uninterrupted celebration backed by dedicated on-premises power backup and staff assistance.",
      hi: "पावर बैकअप और समर्पित सहयोगियों के साथ बिना किसी परेशानी के अपने उत्सव का भरपूर आनंद लें।",
    },
  },
];

export const faqs = [
  {
    q: {
      en: "What venues are available at Asha Celebration?",
      hi: "आशा सेलिब्रेशन में कौन-कौन से परिसर उपलब्ध हैं?",
    },
    a: {
      en: "We offer three interconnected spaces at one single address: our grand Marriage Lawn for weddings and receptions, our scenic Party Lawn for sangeet and birthdays, and on-premises air-conditioned Hotel suites for visiting guests.",
      hi: "हमारे यहाँ एक ही परिसर में तीन सुविधाएं हैं: वैवाहिक समारोहों के लिए भव्य मैरिज लॉन, छोटे व मध्यम आयोजनों के लिए पार्टी लॉन, और मेहमानों के ठहरने हेतु वातानुकूलित होटल कमरे।",
    },
  },
  {
    q: {
      en: "Can we hire our own caterer and decoration team?",
      hi: "क्या हम अपनी पसंद का कैटरर और डेकोरेशन ला सकते हैं?",
    },
    a: {
      en: "Yes, you have full flexibility to bring your preferred catering and decor vendors. We provide dedicated kitchen prep space, water supply, and electrical connections for seamless service.",
      hi: "हाँ, आप अपनी पसंद का कैटरर और डेकोरेशन टीम ला सकते हैं। हम रसोई तैयारी, जल आपूर्ति और बिजली कनेक्शन की पूरी व्यवस्था प्रदान करते हैं।",
    },
  },
  {
    q: {
      en: "Is there vehicle parking available on premises?",
      hi: "क्या यहाँ वाहन पार्किंग की व्यवस्था है?",
    },
    a: {
      en: "Yes, we have dedicated on-site vehicle parking to ensure safe and convenient parking for cars and two-wheelers during your functions.",
      hi: "हाँ, हमारे परिसर में चौपहिया और दोपहिया वाहनों के लिए सुरक्षित और पर्याप्त पार्किंग स्थल उपलब्ध है।",
    },
  },
  {
    q: {
      en: "How many hotel rooms are available for wedding guests?",
      hi: "शादी में आने वाले मेहमानों के लिए कितने कमरे उपलब्ध हैं?",
    },
    a: {
      en: "We provide well-maintained air-conditioned hotel suites right within the premises, ideal for the bride, groom, immediate family, and outstation guests.",
      hi: "हमारे परिसर में ही सुसज्जित एसी कमरे उपलब्ध हैं, जो वधु, वर, नजदीकी परिजनों और बाहर से आने वाले मेहमानों के ठहरने के लिए अत्यंत सुविधाजनक हैं।",
    },
  },
  {
    q: {
      en: "Is there continuous power backup during events?",
      hi: "क्या आयोजन के दौरान निरंतर बिजली/पावर बैकअप उपलब्ध है?",
    },
    a: {
      en: "Yes, we maintain heavy-duty commercial generator backup to ensure uninterrupted lighting, music, and air-conditioning throughout your functions.",
      hi: "हाँ, सभी आयोजनों के दौरान बिना किसी रुकावट के लाइट, पंखे, एसी और साउंड जारी रखने के लिए जनरेटर पावर बैकअप उपलब्ध रहता है।",
    },
  },
  {
    q: {
      en: "How do we schedule a site visit or check availability?",
      hi: "परिसर देखने या तारीख की उपलब्धता जानने के लिए क्या करें?",
    },
    a: {
      en: "You can send an enquiry using our website form, call us directly, or tap our WhatsApp link. Our venue manager will promptly confirm date status and coordinate your personal tour.",
      hi: "आप वेबसाइट पर फॉर्म भरकर, फोन करके या व्हाट्सएप पर संदेश भेजकर तारीख पता कर सकते हैं। हमारे मैनेजर आपसे तुरंत संपर्क कर विजिट का समय तय कर देंगे।",
    },
  },
  {
    q: {
      en: "What are the music and sound timing guidelines?",
      hi: "संगीत और साउंड के समय के क्या नियम हैं?",
    },
    a: {
      en: "In accordance with local district guidelines, outdoor DJ and brass bands can play until the permitted evening hour, after which soft ambient acoustic music can continue.",
      hi: "स्थानीय प्रशासनिक नियमों के तहत लाउडस्पीकर/डीजे निर्धारित समय तक बजाए जा सकते हैं, जिसके बाद शांत व धीमी ध्वनि में संगीत जारी रखा जा सकता है।",
    },
  },
  {
    q: {
      en: "What is the procedure for booking and cancellation?",
      hi: "बुकिंग करने और रद्दीकरण की क्या प्रक्रिया है?",
    },
    a: {
      en: "Bookings are confirmed with an advance token deposit upon agreement of terms. Dates are blocked exclusively for your event. Details regarding adjustments can be discussed with management.",
      hi: "शर्तों पर सहमति और टोकन अग्रिम राशि जमा होने पर तारीख आपके नाम बुक कर दी जाती है। रद्दीकरण या तारीख बदलने से संबंधित नियम मैनेजर से समझे जा सकते हैं।",
    },
  },
];

export const privacyPolicy = {
  title: { en: "Privacy & Data Protection Notice", hi: "गोपनीयता नीति एवं डेटा संरक्षण" },
  body: {
    en: "At Asha Celebration, we respect the privacy of our visitors and patrons. Information collected through our enquiry form (such as your name, mobile phone number, preferred dates, and occasion details) is strictly utilized by our management team to check availability and respond to your booking inquiry. We never sell, lease, or share your contact details with third-party marketing brokers. Your enquiry information is maintained securely for up to 12 months for record-keeping and booking management. You may at any time request the deletion or correction of your contact details by contacting us via phone or WhatsApp.",
    hi: "आशा सेलिब्रेशन में हम अपने ग्राहकों की गोपनीयता का सम्मान करते हैं। वेबसाइट फॉर्म के माध्यम से प्राप्त जानकारी (जैसे आपका नाम, फोन नंबर, उत्सव की तारीख और आवश्यकताएं) का उपयोग केवल तारीख की उपलब्धता बताने और आपसे संपर्क करने के लिए किया जाता है। हम आपका डेटा किसी भी बाहरी मार्केटिंग कंपनी को नहीं बेचते या साझा करते हैं। आपकी जानकारी 12 महीने तक सुरक्षित रखी जाती है। आप कभी भी हमें संपर्क करके अपना डेटा हटाने का अनुरोध कर सकते हैं।",
  },
};
