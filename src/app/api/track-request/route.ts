import { NextResponse } from "next/server";
import { forwardToEdgeFunction } from "@/lib/supabase/edge-proxy";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    return await forwardToEdgeFunction(request, "track-request", { method: "POST" });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to track request";
    return NextResponse.json({ error: "proxy_error", message }, { status: 502 });
  }
}
