// supabase/functions/submit-request/index.ts
import { getCorsHeaders, handleCors } from "../_shared/cors.ts";
import { BookingRequestSchema } from "../_shared/schema.ts";
import { createAdminClient } from "../_shared/supabase.ts";
import { generateRef } from "../_shared/ref.ts";
import { extractIp, hashIp } from "../_shared/ip.ts";
import { verifyTurnstile } from "../_shared/turnstile.ts";
import { logEvent } from "../_shared/log.ts";

Deno.serve(async (req: Request) => {
  // 1. CORS Preflight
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
    let rawBody: Record<string, unknown>;
    try {
      rawBody = await req.json();
    } catch {
      return new Response(JSON.stringify({ error: "invalid_json" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 2. Honeypot Check: "website" must be empty
    if (rawBody.website && typeof rawBody.website === "string" && rawBody.website.trim().length > 0) {
      logEvent({ action: "submit-request", status: 400, errorType: "bot_detected" });
      return new Response(JSON.stringify({ error: "bot_detected" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // 3. IP Hash & Rate Limiting (5 requests per 10 minutes)
    const rawIp = extractIp(req);
    const salt = Deno.env.get("IP_HASH_SALT") || "default_salt_change_in_prod";
    const ipHash = await hashIp(rawIp, salt);

    const supabase = createAdminClient();

    const { data: isLimited, error: rpcErr } = await supabase.rpc("hit_rate_limit", {
      p_key: `req:${ipHash}`,
      p_max: 5,
      p_window: "10 minutes",
    });

    if (rpcErr) {
      console.error("Rate limit RPC error:", rpcErr);
    } else if (isLimited) {
      logEvent({ action: "submit-request", status: 429, errorType: "rate_limited" });
      return new Response(
        JSON.stringify({ error: "too_many_requests", message: "Rate limit exceeded. Try again later." }),
        {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // 4. Zod Schema Validation
    const parseResult = BookingRequestSchema.safeParse(rawBody);
    if (!parseResult.success) {
      logEvent({ action: "submit-request", status: 422, errorType: "validation_error" });
      return new Response(
        JSON.stringify({
          error: "validation_error",
          details: parseResult.error.flatten().fieldErrors,
        }),
        {
          status: 422,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const data = parseResult.data;

    // 5. Turnstile Verification
    const turnstileOk = await verifyTurnstile(data.turnstileToken, rawIp);
    if (!turnstileOk) {
      logEvent({ action: "submit-request", status: 400, errorType: "turnstile_failed" });
      return new Response(
        JSON.stringify({ error: "turnstile_failed", message: "Turnstile verification failed" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    let resolvedRoomTypeId: string | null = null;

    // 6. Availability Check
    if (data.kind === "marriage_lawn" || data.kind === "party_lawn") {
      if (!data.dateFlexible && data.eventDate && data.slot) {
        const conflictingSlots =
          data.slot === "full_day" ? ["day", "night", "full_day"] : [data.slot, "full_day"];

        // Check if ANY confirmed booking exists on this date for the lawn
        const { count: clashCount, error: clashErr } = await supabase
          .from("booking_requests")
          .select("*", { count: "exact", head: true })
          .eq("kind", data.kind)
          .eq("status", "confirmed")
          .eq("event_date", data.eventDate);

        if (clashErr) {
          console.error("Clash query error:", clashErr);
          throw clashErr;
        }

        if (clashCount && clashCount > 0) {
          logEvent({ action: "submit-request", status: 409, errorType: "not_available", kind: data.kind });
          return new Response(
            JSON.stringify({ error: "not_available", message: "यह तारीख पहले से बुक (आरक्षित) है। कृपया कोई अन्य तारीख चुनें।" }),
            {
              status: 409,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            }
          );
        }

        // Check blocked dates
        const { count: blockCount, error: blockErr } = await supabase
          .from("blocked_dates")
          .select("*", { count: "exact", head: true })
          .eq("kind", data.kind)
          .lte("date_from", data.eventDate)
          .gte("date_to", data.eventDate)
          .in("slot", conflictingSlots);

        if (blockErr) {
          console.error("Block query error:", blockErr);
          throw blockErr;
        }

        if (blockCount && blockCount > 0) {
          logEvent({ action: "submit-request", status: 409, errorType: "not_available", kind: data.kind });
          return new Response(
            JSON.stringify({ error: "not_available", message: "Selected date and slot are blocked." }),
            {
              status: 409,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            }
          );
        }
      }
    } else if (data.kind === "hotel") {
      // Hotel validation
      if (data.roomTypeSlug) {
        const { data: roomType, error: rtErr } = await supabase
          .from("room_types")
          .select("id, slug, total_rooms")
          .eq("slug", data.roomTypeSlug)
          .eq("active", true)
          .maybeSingle();

        if (rtErr || !roomType) {
          return new Response(
            JSON.stringify({ error: "not_available", message: "Requested room type is unavailable." }),
            {
              status: 409,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            }
          );
        }

        resolvedRoomTypeId = roomType.id;

        // Check every night between checkIn and checkOut
        const inDate = new Date(`${data.checkIn}T00:00:00Z`);
        const outDate = new Date(`${data.checkOut}T00:00:00Z`);

        for (let d = new Date(inDate); d < outDate; d.setUTCDate(d.getUTCDate() + 1)) {
          const dateStr = d.toISOString().slice(0, 10);

          // Sum confirmed bookings
          const { data: confirmedBookings } = await supabase
            .from("booking_requests")
            .select("rooms_count")
            .eq("kind", "hotel")
            .eq("status", "confirmed")
            .eq("room_type_id", roomType.id)
            .lte("check_in", dateStr)
            .gt("check_out", dateStr);

          const usedRooms = (confirmedBookings || []).reduce(
            (acc, r) => acc + (r.rooms_count || 1),
            0
          );

          // Sum blocked rooms
          const { data: blockedList } = await supabase
            .from("blocked_dates")
            .select("rooms_blocked")
            .eq("kind", "hotel")
            .eq("room_type_id", roomType.id)
            .lte("date_from", dateStr)
            .gte("date_to", dateStr);

          const blockedRooms = (blockedList || []).reduce(
            (acc, b) => acc + (b.rooms_blocked ?? roomType.total_rooms),
            0
          );

          if (usedRooms + blockedRooms + data.rooms > roomType.total_rooms) {
            logEvent({ action: "submit-request", status: 409, errorType: "not_available", kind: "hotel" });
            return new Response(
              JSON.stringify({ error: "not_available", message: "No rooms available for the selected dates." }),
              {
                status: 409,
                headers: { ...corsHeaders, "Content-Type": "application/json" },
              }
            );
          }
        }
      } else {
        // No specific room type requested: verify at least one active room type can satisfy the request
        const { data: allRoomTypes } = await supabase
          .from("room_types")
          .select("id, slug, total_rooms")
          .eq("active", true);

        if (!allRoomTypes || allRoomTypes.length === 0) {
          logEvent({ action: "submit-request", status: 409, errorType: "not_available", kind: "hotel" });
          return new Response(
            JSON.stringify({ error: "not_available", message: "No room types configured." }),
            {
              status: 409,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            }
          );
        }

        const inDate = new Date(`${data.checkIn}T00:00:00Z`);
        const outDate = new Date(`${data.checkOut}T00:00:00Z`);
        let hasAnyCapacity = false;

        for (const rt of allRoomTypes) {
          let canFit = true;
          for (let d = new Date(inDate); d < outDate; d.setUTCDate(d.getUTCDate() + 1)) {
            const dateStr = d.toISOString().slice(0, 10);

            const { data: conf } = await supabase
              .from("booking_requests")
              .select("rooms_count")
              .eq("kind", "hotel")
              .eq("status", "confirmed")
              .eq("room_type_id", rt.id)
              .lte("check_in", dateStr)
              .gt("check_out", dateStr);

            const used = (conf || []).reduce((acc, r) => acc + (r.rooms_count || 1), 0);

            const { data: blk } = await supabase
              .from("blocked_dates")
              .select("rooms_blocked")
              .eq("kind", "hotel")
              .eq("room_type_id", rt.id)
              .lte("date_from", dateStr)
              .gte("date_to", dateStr);

            const blocked = (blk || []).reduce((acc, b) => acc + (b.rooms_blocked ?? rt.total_rooms), 0);

            if (used + blocked + data.rooms > rt.total_rooms) {
              canFit = false;
              break;
            }
          }

          if (canFit) {
            hasAnyCapacity = true;
            resolvedRoomTypeId = rt.id;
            break;
          }
        }

        if (!hasAnyCapacity) {
          logEvent({ action: "submit-request", status: 409, errorType: "not_available", kind: "hotel" });
          return new Response(
            JSON.stringify({ error: "not_available", message: "No rooms available for the selected dates." }),
            {
              status: 409,
              headers: { ...corsHeaders, "Content-Type": "application/json" },
            }
          );
        }
      }
    }

    // 7. Insert Booking Request with Service Role (Retry on unique ref collision)
    let createdRef = "";
    let insertedRecord = null;

    for (let attempt = 0; attempt < 5; attempt++) {
      const candidateRef = generateRef(data.kind);

      const insertPayload = {
        ref: candidateRef,
        kind: data.kind,
        status: "new",
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        event_type: "eventType" in data ? (data.eventType || null) : null,
        event_date: "eventDate" in data ? (data.eventDate || null) : null,
        date_flexible: "dateFlexible" in data ? Boolean(data.dateFlexible) : false,
        slot: "slot" in data ? (data.slot || null) : null,
        guests: "guests" in data ? (data.guests || null) : null,
        room_type_id: resolvedRoomTypeId,
        check_in: "checkIn" in data ? (data.checkIn || null) : null,
        check_out: "checkOut" in data ? (data.checkOut || null) : null,
        adults: "adults" in data ? (data.adults || null) : null,
        children: "children" in data ? (data.children || null) : null,
        rooms_count: "rooms" in data ? (data.rooms || 1) : 1,
        message: data.message || null,
        locale: data.locale || "en",
        source: data.source || null,
        ip_hash: ipHash,
      };

      const { data: inserted, error: insertErr } = await supabase
        .from("booking_requests")
        .insert(insertPayload)
        .select("id, ref")
        .single();

      if (!insertErr && inserted) {
        createdRef = inserted.ref;
        insertedRecord = inserted;
        break;
      }

      // If duplicate ref, loop and retry
      if (insertErr && insertErr.code === "23505" && insertErr.message?.includes("ref")) {
        continue;
      }

      // Other database errors
      console.error("Database insert error:", insertErr);
      throw insertErr;
    }

    if (!insertedRecord) {
      throw new Error("Failed to generate unique booking reference after multiple attempts");
    }

    logEvent({ action: "submit-request", status: 200, ref: createdRef, kind: data.kind });

    return new Response(
      JSON.stringify({
        ok: true,
        ref: createdRef,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    const errorStack = err instanceof Error ? err.stack : undefined;
    console.error("Unexpected error in submit-request:", errorMsg);
    logEvent({ action: "submit-request", status: 500, errorType: "internal_error" });
    return new Response(
      JSON.stringify({
        error: "internal_error",
        message: errorMsg,
        stack: errorStack,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
