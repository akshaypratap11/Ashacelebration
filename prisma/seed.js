const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌸 Starting seed for Asha Celebration...");

  // 1. Seed Admin User
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash("AshaAdmin@2026!", salt);

  const admin = await prisma.user.upsert({
    where: { email: "admin@ashacelebration.com" },
    update: {
      passwordHash,
      name: "Asha Celebration General Manager",
      role: "SUPER_ADMIN",
    },
    create: {
      name: "Asha Celebration General Manager",
      email: "admin@ashacelebration.com",
      passwordHash,
      role: "SUPER_ADMIN",
    },
  });
  console.log("✔ Admin user created:", admin.email);

  // 2. Seed Venues
  const marriageLawn = await prisma.venue.upsert({
    where: { slug: "marriage-lawn" },
    update: {},
    create: {
      slug: "marriage-lawn",
      nameEn: "The Grand Marriage Lawn",
      nameHi: "भव्य विवाह लॉन",
      tagEn: "Sprawling 45,000 sq.ft. Royal Wedding Grounds",
      tagHi: "45,000 वर्ग फुट का विशाल शाही विवाह परिसर",
      capacityMin: 800,
      capacityMax: 2000,
      sqFt: 45000,
      basePricePaise: 18000000, // ₹1,80,000
      descriptionEn:
        "The jewel of Asha Celebration. Specially designed for royal Hindu & traditional Indian weddings with an elevated Mandap pavilion, 120-ft grand Baraat walkway, two bridal AC suites, and full 250 kVA generator backup.",
      descriptionHi:
        "आशा सेलिब्रेशन का गौरवशाली मुख्य परिसर। भव्य मंडप स्टेज, 120 फुट लंबी बाराती व वरमाला वॉकवे, 2 ब्राइडल वातानुकूलित सूट्स एवं 100% जनरेटर बैकअप से सुसज्जित।",
      featuresEn: [
        "Elevated ceremonial Mandap stage with 360-degree visibility",
        "Accommodates up to 40 simultaneous banquet live food counters",
        "Two luxury bridal preparation suites with attached washrooms",
        "Dedicated 250 kVA silent DG power backup generator",
        "Valet parking court for 250+ vehicles with security guards",
      ],
      featuresHi: [
        "360-डिग्री दर्शन हेतु ऊंचा भव्य मंडप स्टेज",
        "40 से अधिक लाइव फ़ूड काउंटर्स हेतु विशाल डाइनिंग कोर्ट",
        "2 वातानुकूलित ब्राइडल सूट्स मय अटैच्ड वॉशरूम",
        "250 kVA का साइलेंट डीज़ल जनरेटर बैकअप",
        "250+ कारों हेतु वैलेट पार्किंग व सुरक्षा गार्ड्स",
      ],
      images: [
        "/images/hero/hero-wide.jpeg",
        "/images/gallery/gallery-01.jpeg",
        "/images/gallery/gallery-04.jpeg",
        "/images/gallery/gallery-08.jpeg",
      ],
      isActive: true,
    },
  });

  const partyLawn = await prisma.venue.upsert({
    where: { slug: "party-lawn" },
    update: {},
    create: {
      slug: "party-lawn",
      nameEn: "The Emerald Party Lawn",
      nameHi: "एमराल्ड पार्टी लॉन",
      tagEn: "Enchanting 20,000 sq.ft. Garden for Sangeet & Cocktails",
      tagHi: "संगीत, मेहंदी व कॉकटेल हेतु 20,000 वर्ग फुट सुरम्य लॉन",
      capacityMin: 150,
      capacityMax: 600,
      sqFt: 20000,
      basePricePaise: 7500000, // ₹75,000
      descriptionEn:
        "Intimate, manicured lawns shaded by ornamental palms and canopy fairy lights. The premier choice for energetic Sangeet nights, vibrant Haldi-Mehendi celebrations, ring ceremonies, and milestone anniversaries.",
      descriptionHi:
        "हरे-भरे ताड़ के वृक्षों व एम्बर फेयरी लाइट्स से जगमगाता लॉन। संगीत, मेहंदी, हल्दी, सगाई और सालगिरह के उत्सवों हेतु अत्यंत मनमोहक स्थल।",
      featuresEn: [
        "Built-in performance stage for high-octane Sangeet dance battles",
        "Fairy-light canopy & amber mood illumination integrated in trees",
        "Live beverage bar & appetiser cabana setups with stone pathways",
        "Flexible morning, afternoon, or evening slot selection",
        "Direct patio transition connecting to guest suites",
      ],
      featuresHi: [
        "संगीत डांस परफॉर्मेंस हेतु विशेष निर्मित स्टेज",
        "वृक्षों पर सजी मनमोहक एम्बर फेयरी कैनोपी",
        "कॉकटेल बार व लाइव स्नैक्स काउंटर्स हेतु कबाना सेटअप",
        "सुबह, दोपहर या शाम का स्लॉट चुनने की सुविधा",
        "गेस्ट सूट्स से जुड़ा सुगम आवागमन मार्ग",
      ],
      images: [
        "/images/gallery/gallery-09.jpeg",
        "/images/gallery/gallery-07.jpeg",
        "/images/gallery/gallery-06.jpeg",
        "/images/gallery/gallery-03.jpeg",
      ],
      isActive: true,
    },
  });

  console.log("✔ Venues created:", marriageLawn.nameEn, "|", partyLawn.nameEn);

  // 3. Seed 16 Boutique Hotel Rooms
  const roomData = [
    {
      roomNumber: "101",
      category: "BRIDAL_SUITE",
      nameEn: "Maharaja Bridal Suite A",
      nameHi: "महाराजा ब्राइडल सूट A",
      floor: 1,
      maxGuests: 4,
      pricePerNightPaise: 650000, // ₹6,500
      amenitiesEn: [
        "Hollywood Vanity Makeup Mirror",
        "Full Length Dressing Mirrors",
        "King Bed + Velvet Divan",
        "Separate Bride Lounge",
        "Jacuzzi Bath & Rainfall Shower",
      ],
      amenitiesHi: [
        "हॉलीवुड वैनिटी मेकअप मिरर",
        "फुल लेंथ ड्रेसिंग ग्लास",
        "किंग बेड + मखमली दीवान",
        "अलग ब्राइडल लाउंज बैठक",
        "जकूज़ी बाथ व आधुनिक शॉवर",
      ],
      images: ["/images/gallery/gallery-02.jpeg"],
    },
    {
      roomNumber: "102",
      category: "BRIDAL_SUITE",
      nameEn: "Maharaja Bridal Suite B",
      nameHi: "महाराजा ब्राइडल सूट B",
      floor: 1,
      maxGuests: 4,
      pricePerNightPaise: 650000,
      amenitiesEn: [
        "Hollywood Vanity Makeup Mirror",
        "Groom Dressing Wardrobes",
        "King Bed + Lounge Seating",
        "High-Speed Wi-Fi & Smart TV",
      ],
      amenitiesHi: [
        "हॉलीवुड मेकअप वैनिटी",
        "दूल्हा ड्रेसिंग वॉर्डरोब",
        "किंग बेड + सिटिंग लाउंज",
        "हाई-स्पीड वाईफाई व टीवी",
      ],
      images: ["/images/gallery/gallery-02.jpeg"],
    },
    {
      roomNumber: "103",
      category: "EXECUTIVE_SUITE",
      nameEn: "Royal Executive Suite 103",
      nameHi: "रॉयल एग्जीक्यूटिव सूट 103",
      floor: 1,
      maxGuests: 3,
      pricePerNightPaise: 450000, // ₹4,500
      amenitiesEn: ["King Bed", "Private Balcony", "Tea/Coffee Maker", "AC"],
      amenitiesHi: ["किंग बेड", "प्राइवेट बालकनी", "टी/कॉफी मेकर", "AC"],
      images: ["/images/gallery/gallery-05.jpeg"],
    },
    {
      roomNumber: "104",
      category: "EXECUTIVE_SUITE",
      nameEn: "Royal Executive Suite 104",
      nameHi: "रॉयल एग्जीक्यूटिव सूट 104",
      floor: 1,
      maxGuests: 3,
      pricePerNightPaise: 450000,
      amenitiesEn: ["King Bed", "Private Balcony", "Tea/Coffee Maker", "AC"],
      amenitiesHi: ["किंग बेड", "प्राइवेट बालकनी", "टी/कॉफी मेकर", "AC"],
      images: ["/images/gallery/gallery-05.jpeg"],
    },
    {
      roomNumber: "105",
      category: "FAMILY_ROOM",
      nameEn: "Baraat Family Quad 105",
      nameHi: "बारात फैमिली रूम 105",
      floor: 1,
      maxGuests: 5,
      pricePerNightPaise: 500000, // ₹5,000
      amenitiesEn: [
        "2 Queen Beds",
        "Luggage Storage Trunks",
        "Extra Bathroom Mirrors",
      ],
      amenitiesHi: [
        "2 क्वीन बेड",
        "सामान रखने हेतु बड़ी अलमारी",
        "अतिरिक्त वॉश बेसिन",
      ],
      images: ["/images/gallery/gallery-05.jpeg"],
    },
  ];

  // Add 11 Deluxe AC Rooms (201-211)
  for (let i = 1; i <= 11; i++) {
    const num = (200 + i).toString();
    roomData.push({
      roomNumber: num,
      category: "DELUXE_AC",
      nameEn: `Deluxe AC Room ${num}`,
      nameHi: `डीलक्स AC रूम ${num}`,
      floor: 2,
      maxGuests: 3,
      pricePerNightPaise: 350000, // ₹3,500
      amenitiesEn: [
        "Queen Bed",
        "Air Conditioner",
        "Geyser & Hot Water",
        "Daily Housekeeping",
      ],
      amenitiesHi: [
        "क्वीन बेड",
        "एयर कंडीशनर",
        "गीज़र व गर्म पानी",
        "दैनिक हाउसकीपिंग",
      ],
      images: ["/images/gallery/gallery-05.jpeg"],
    });
  }

  for (const r of roomData) {
    await prisma.room.upsert({
      where: { roomNumber: r.roomNumber },
      update: {},
      create: r,
    });
  }
  console.log(`✔ Seeded 16 Boutique Hotel Rooms`);

  // 4. Seed sample confirmed bookings for testing availability & admin dashboard
  // Today + 7 days
  const futureDate1 = new Date();
  futureDate1.setDate(futureDate1.getDate() + 7);
  futureDate1.setUTCHours(0, 0, 0, 0);

  const existingBooking = await prisma.venueBooking.findFirst({
    where: { bookingRef: "ASHA-2026-DEMO1" },
  });

  if (!existingBooking) {
    await prisma.venueBooking.create({
      data: {
        bookingRef: "ASHA-2026-DEMO1",
        venueId: marriageLawn.id,
        eventDate: futureDate1,
        slot: "FULL_DAY",
        eventType: "WEDDING",
        clientName: "Vikramaditya & Ananya Sharma",
        clientPhone: "+91 9876543210",
        clientEmail: "vikram@example.com",
        clientCity: "Lucknow",
        guestCount: 1200,
        baseAmountPaise: 18000000,
        decorAmountPaise: 5000000,
        cateringAmountPaise: 12000000,
        roomsAmountPaise: 2500000,
        taxAmountPaise: 0,
        totalAmountPaise: 37500000, // ₹3,75,000
        advancePaidPaise: 10000000, // ₹1,00,000
        balanceDuePaise: 27500000,
        status: "CONFIRMED",
        isOffline: false,
        notes: "Grand royal entry with elephant and traditional shehnai.",
        payments: {
          create: {
            paymentRef: "PAY-2026-INIT01",
            amountPaise: 10000000,
            currency: "INR",
            method: "RAZORPAY",
            status: "SUCCESS",
            razorpayPaymentId: "pay_test_seeded1001",
            razorpayOrderId: "order_test_seeded1001",
          },
        },
      },
    });
    console.log("✔ Seeded demo confirmed booking for Marriage Lawn");
  }

  console.log("✨ Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
