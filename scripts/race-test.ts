import { Slot } from "@prisma/client";
import { db } from "../src/lib/db";
import { holdDate } from "../src/lib/booking";
import { parseDay } from "../src/lib/dates";

async function main() {
  const venueSlug = "marriage-lawn";
  const testDate = "2027-02-14";
  const parsedDate = parseDay(testDate);

  console.log(`Starting race test on ${venueSlug} for ${testDate} (Slot: NIGHT)...`);

  // Ensure venue exists
  const venue = await db.venue.findFirst({ where: { slug: venueSlug } });
  if (!venue) {
    throw new Error(`Venue ${venueSlug} not found in database. Run seed first.`);
  }

  // Pre-clean any existing test records for this date
  await db.eventBooking.deleteMany({
    where: {
      venueId: venue.id,
      date: parsedDate,
    },
  });

  // Launch 10 parallel hold requests for the exact same slot
  const attempts = Array.from({ length: 10 }, (_, i) =>
    holdDate({
      venueSlug,
      date: testDate,
      slot: Slot.NIGHT,
      eventType: "Wedding",
      customerName: `Race Tester ${i + 1}`,
      customerPhone: "9876543210",
      customerEmail: `tester${i + 1}@example.com`,
      guests: 200,
    })
  );

  const results = await Promise.allSettled(attempts);

  const successes = results.filter((r) => r.status === "fulfilled");
  const rejections = results.filter((r) => r.status === "rejected");

  console.log(`success: ${successes.length} (expected 1)`);
  console.log(`rejected (expected 9): ${rejections.length}`);

  // Clean up all test bookings created
  const deleteResult = await db.eventBooking.deleteMany({
    where: {
      venueId: venue.id,
      date: parsedDate,
    },
  });
  console.log(`Cleaned up ${deleteResult.count} test booking(s).`);

  await db.$disconnect();

  if (successes.length !== 1) {
    console.error("Race condition test failed: expected exactly 1 hold to succeed.");
    process.exit(1);
  } else {
    console.log("Race condition test passed successfully!");
    process.exit(0);
  }
}

main().catch(async (e) => {
  console.error("Race test error:", e);
  await db.$disconnect();
  process.exit(1);
});
