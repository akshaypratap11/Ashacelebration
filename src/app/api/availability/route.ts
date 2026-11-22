import { NextResponse } from "next/server";
import { z } from "zod";
import { bookedMap } from "@/lib/booking";

const availabilityQuerySchema = z.object({
  venue: z.string().min(1, "Venue is required"),
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, "Invalid month format. Expected YYYY-MM."),
});

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const parseResult = availabilityQuerySchema.safeParse({
      venue: searchParams.get("venue"),
      month: searchParams.get("month"),
    });

    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Invalid parameters", details: parseResult.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { venue, month } = parseResult.data;
    const [yearStr, monthStr] = month.split("-");
    const year = parseInt(yearStr, 10);
    const monthNum = parseInt(monthStr, 10);

    const fromDay = `${month}-01`;
    const lastDayOfMonth = new Date(year, monthNum, 0).getDate();
    const toDay = `${month}-${String(lastDayOfMonth).padStart(2, "0")}`;

    const booked = await bookedMap(venue, fromDay, toDay);

    return NextResponse.json(
      { booked },
      {
        headers: {
          "Cache-Control": "s-maxage=30, stale-while-revalidate=60",
        },
      }
    );
  } catch (err) {
    console.error("[Availability API Error]:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
