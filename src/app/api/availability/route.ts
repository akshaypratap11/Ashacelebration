import { NextResponse } from "next/server";
import { forwardToEdgeFunction } from "@/lib/supabase/edge-proxy";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const queryString = url.searchParams.toString();
    return await forwardToEdgeFunction(request, "get-availability", {
      method: "GET",
      queryString,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch availability";
    return NextResponse.json({ error: "proxy_error", message }, { status: 502 });
  }
}
