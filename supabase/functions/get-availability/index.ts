// supabase/functions/get-availability/index.ts
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { getCorsHeaders, handleCors } from "../_shared/cors.ts";
import { createAdminClient } from "../_shared/supabase.ts";
import { logEvent } from "../_shared/log.ts";

Deno.serve(async (req: Request) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  const corsHeaders = getCorsHeaders(req);

  if (req.method !== "GET") {
    return new Response(JSON.stringify({ error: "method_not_allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const url = new URL(req.url);
    const kind = url.searchParams.get("kind");

    if (!kind || !["marriage_lawn", "party_lawn", "hotel"].includes(kind)) {
      return new Response(
        JSON.stringify({ error: "invalid_kind", message: "kind must be marriage_lawn, party_lawn, or hotel" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const supabase = createAdminClient();

    if (kind === "marriage_lawn" || kind === "party_lawn") {
      const month = url.searchParams.get("month");
      if (!month || !/^\d{4}-\d{2}$/.test(month)) {
        return new Response(
          JSON.stringify({ error: "invalid_month", message: "month must be in YYYY-MM format" }),
          {
            status: 400,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      const [yearStr, monthStr] = month.split("-");
      const year = parseInt(yearStr, 10);
      const monthNum = parseInt(monthStr, 10);

      const startDate = `${month}-01`;
      const lastDay = new Date(year, monthNum, 0).getDate();
      const endDate = `${month}-${String(lastDay).padStart(2, "0")}`;

      // 1. Fetch confirmed requests
      const { data: confirmedRequests, error: reqErr } = await supabase
        .from("booking_requests")
        .select("event_date, slot")
        .eq("kind", kind)
        .eq("status", "confirmed")
        .gte("event_date", startDate)
        .lte("event_date", endDate);

      if (reqErr) throw reqErr;

      // 2. Fetch blocked dates
      const { data: blockedList, error: blkErr } = await supabase
        .from("blocked_dates")
        .select("date_from, date_to, slot")
        .eq("kind", kind)
        .lte("date_from", endDate)
        .gte("date_to", startDate);

      if (blkErr) throw blkErr;

      const booked: Record<string, string[]> = {};

      function addSlot(date: string, slot: string) {
        if (!booked[date]) booked[date] = [];
        if (!booked[date].includes(slot)) {
          booked[date].push(slot);
        }
      }

      for (const r of confirmedRequests || []) {
        if (r.event_date) {
          // Entire lawn is reserved for the booked date
          addSlot(r.event_date, "full_day");
          addSlot(r.event_date, "day");
          addSlot(r.event_date, "night");
        }
      }

      for (const b of blockedList || []) {
        const start = new Date(b.date_from < startDate ? startDate : b.date_from);
        const end = new Date(b.date_to > endDate ? endDate : b.date_to);

        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
          const dateKey = d.toISOString().slice(0, 10);
          addSlot(dateKey, b.slot || "full_day");
        }
      }

      logEvent({ action: "get-availability", status: 200, kind });

      return new Response(JSON.stringify({ booked }), {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
          "Cache-Control": "public, s-maxage=60",
        },
      });
    }

    // Hotel
    const checkIn = url.searchParams.get("checkIn");
    const checkOut = url.searchParams.get("checkOut");

    if (!checkIn || !checkOut || !/^\d{4}-\d{2}-\d{2}$/.test(checkIn) || !/^\d{4}-\d{2}-\d{2}$/.test(checkOut)) {
      return new Response(
        JSON.stringify({ error: "invalid_dates", message: "checkIn and checkOut must be YYYY-MM-DD" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    if (checkOut <= checkIn) {
      return new Response(
        JSON.stringify({ error: "invalid_dates", message: "checkOut must be after checkIn" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const { data: roomTypes, error: rtErr } = await supabase
      .from("room_types")
      .select("id, slug, total_rooms")
      .eq("active", true);

    if (rtErr) throw rtErr;

    const inDate = new Date(`${checkIn}T00:00:00Z`);
    const outDate = new Date(`${checkOut}T00:00:00Z`);

    const availabilityResult: { slug: string; status: "available" | "limited" | "unavailable" }[] = [];

    for (const rt of roomTypes || []) {
      let minRemaining = rt.total_rooms;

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
        const remaining = rt.total_rooms - (used + blocked);

        if (remaining < minRemaining) {
          minRemaining = remaining;
        }
      }

      let status: "available" | "limited" | "unavailable" = "available";
      if (minRemaining <= 0) {
        status = "unavailable";
      } else if (minRemaining <= 2) {
        status = "limited";
      }

      availabilityResult.push({
        slug: rt.slug,
        status,
      });
    }

    logEvent({ action: "get-availability", status: 200, kind: "hotel" });

    return new Response(JSON.stringify(availabilityResult), {
      status: 200,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "Cache-Control": "public, s-maxage=60",
      },
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("get-availability error:", errorMsg);
    logEvent({ action: "get-availability", status: 500, errorType: "internal_error" });
    return new Response(JSON.stringify({ error: "internal_error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
