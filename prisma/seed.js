const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌸 Seeding canonical structure for Asha Celebration...");

  // 1. Seed Admin User
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash("AshaAdmin@2026!", salt);

  const admin = await prisma.user.upsert({
    where: { email: "admin@ashacelebration.com" },
    update: {
      passwordHash,
      name: "Asha Celebration Manager",
      role: "SUPER_ADMIN",
    },
    create: {
      name: "Asha Celebration Manager",
      email: "admin@ashacelebration.com",
      passwordHash,
      role: "SUPER_ADMIN",
    },
  });
  console.log("✔ Admin user created:", admin.email);

  // 2. Clean existing demo bookings and rooms from leftover data
  await prisma.payment.deleteMany({});
  await prisma.roomBooking.deleteMany({});
  await prisma.venueBooking.deleteMany({});
  await prisma.room.deleteMany({});

  // 3. Seed Venues with clean placeholders
  const marriageLawn = await prisma.venue.upsert({
    where: { slug: "marriage-lawn" },
    update: {
      nameEn: "Marriage Lawn",
      nameHi: "विवाह लॉन",
      tagEn: "TBD",
      tagHi: "TBD",
      capacityMin: 0,
      capacityMax: 0,
      sqFt: 0,
      basePricePaise: 0,
      descriptionEn: "Description coming soon",
      descriptionHi: "विवरण जल्द उपलब्ध होगा",
      featuresEn: [],
      featuresHi: [],
      images: [],
    },
    create: {
      slug: "marriage-lawn",
      nameEn: "Marriage Lawn",
      nameHi: "विवाह लॉन",
      tagEn: "TBD",
      tagHi: "TBD",
      capacityMin: 0,
      capacityMax: 0,
      sqFt: 0,
      basePricePaise: 0,
      descriptionEn: "Description coming soon",
      descriptionHi: "विवरण जल्द उपलब्ध होगा",
      featuresEn: [],
      featuresHi: [],
      images: [],
      isActive: true,
    },
  });

  const partyLawn = await prisma.venue.upsert({
    where: { slug: "party-lawn" },
    update: {
      nameEn: "Party Lawn",
      nameHi: "पार्टी लॉन",
      tagEn: "TBD",
      tagHi: "TBD",
      capacityMin: 0,
      capacityMax: 0,
      sqFt: 0,
      basePricePaise: 0,
      descriptionEn: "Description coming soon",
      descriptionHi: "विवरण जल्द उपलब्ध होगा",
      featuresEn: [],
      featuresHi: [],
      images: [],
    },
    create: {
      slug: "party-lawn",
      nameEn: "Party Lawn",
      nameHi: "पार्टी लॉन",
      tagEn: "TBD",
      tagHi: "TBD",
      capacityMin: 0,
      capacityMax: 0,
      sqFt: 0,
      basePricePaise: 0,
      descriptionEn: "Description coming soon",
      descriptionHi: "विवरण जल्द उपलब्ध होगा",
      featuresEn: [],
      featuresHi: [],
      images: [],
      isActive: true,
    },
  });

  console.log("✔ Venues updated with clean placeholders:", marriageLawn.nameEn, "|", partyLawn.nameEn);
  console.log("✨ Clean seed completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
