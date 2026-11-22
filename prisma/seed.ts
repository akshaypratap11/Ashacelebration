import { PrismaClient, Role, VenueType } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL || "owner@example.com";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "change-me-now";

  // Upsert venues
  await prisma.venue.upsert({
    where: { slug: "marriage-lawn" },
    update: { type: VenueType.MARRIAGE_LAWN, active: true },
    create: {
      slug: "marriage-lawn",
      type: VenueType.MARRIAGE_LAWN,
      active: true,
    },
  });

  await prisma.venue.upsert({
    where: { slug: "party-lawn" },
    update: { type: VenueType.PARTY_LAWN, active: true },
    create: {
      slug: "party-lawn",
      type: VenueType.PARTY_LAWN,
      active: true,
    },
  });

  // Upsert OWNER user
  const hashedPassword = await bcrypt.hash(adminPassword, 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: "Owner",
      password: hashedPassword,
      role: Role.OWNER,
      active: true,
    },
    create: {
      email: adminEmail,
      name: "Owner",
      password: hashedPassword,
      role: Role.OWNER,
      active: true,
    },
  });

  console.log("Database seeded successfully with venues and owner user.");
}

main()
  .catch((e) => {
    console.error("Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
