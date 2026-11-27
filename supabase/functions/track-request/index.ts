// supabase/functions/track-request/index.ts
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { getCorsHeaders, handleCors } from "../_shared/cors.ts";
import { createAdminClient } from "../_shared/supabase.ts";
import { extractIp, hashIp } from "../_shared/ip.ts";
import { logEvent } from "../_shared/log.ts";

Deno.serve(async (req: Request) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  const corsHeaders = getCorsHeaders(req);

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "method_not_allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    let body: { ref?: string; last4?: string };
    try {
      body = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "invalid_json" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { ref, last4 } = body;

    // Rate Limit: 10 per hour per IP hash
    const rawIp = extractIp(req);
    const salt = Deno.env.get("IP_HASH_SALT") || "default_salt_change_in_prod";
    const ipHash = await hashIp(rawIp, salt);

    const supabase = createAdminClient();

    const { data: isLimited, error: rpcErr } = await supabase.rpc("hit_rate_limit", {
      p_key: `track:${ipHash}`,
      p_max: 10,
      p_window: "1 hour",
    });

    if (rpcErr) {
      console.error("Rate limit error:", rpcErr);
    } else if (isLimited) {
      logEvent({ action: "track-request", status: 429, errorType: "rate_limited" });
      return new Response(
        JSON.stringify({ error: "too_many_requests", message: "Rate limit exceeded. Try again later." }),
        {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    if (!ref || typeof ref !== "string" || !last4 || typeof last4 !== "string" || !/^\d{4}$/.test(last4)) {
      // Return same generic 404
      return new Response(JSON.stringify({ error: "not_found", message: "Request not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: record, error: fetchErr } = await supabase
      .from("booking_requests")
      .select("status, kind, public_note, phone")
      .eq("ref", ref.trim().toUpperCase())
      .maybeSingle();

    if (fetchErr || !record || !record.phone || !record.phone.endsWith(last4.trim())) {
      logEvent({ action: "track-request", status: 404, errorType: "not_found" });
      // Generic 404 so refs cannot be guessed
      return new Response(JSON.stringify({ error: "not_found", message: "Request not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    logEvent({ action: "track-request", status: 200, ref: ref.trim().toUpperCase(), kind: record.kind });

    return new Response(
      JSON.stringify({
        status: record.status,
        kind: record.kind,
        publicNote: record.public_note || null,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("track-request error:", errorMsg);
    logEvent({ action: "track-request", status: 500, errorType: "internal_error" });
    return new Response(JSON.stringify({ error: "internal_error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
