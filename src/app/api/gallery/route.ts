import { NextResponse } from "next/server";
import { readGalleryItems } from "@/lib/gallery-server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const allItems = await readGalleryItems();
    const activeItems = allItems.filter((item) => item.active !== false);

    return NextResponse.json(
      { items: activeItems },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to load gallery";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
