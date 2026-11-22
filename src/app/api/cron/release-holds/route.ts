import { NextResponse } from "next/server";
import { releaseExpiredHolds } from "@/lib/booking";

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    const cronSecret = process.env.CRON_SECRET;

    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const count = await releaseExpiredHolds();
    return NextResponse.json({ released: count });
  } catch (err) {
    console.error("[Cron Release Holds Error]:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
