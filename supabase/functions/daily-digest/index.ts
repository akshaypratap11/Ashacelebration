// supabase/functions/daily-digest/index.ts
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { getCorsHeaders, handleCors } from "../_shared/cors.ts";
import { createAdminClient } from "../_shared/supabase.ts";
import { logEvent } from "../_shared/log.ts";

Deno.serve(async (req: Request) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  const corsHeaders = getCorsHeaders(req);

  // 1. Secret Protection
  const expectedSecret = Deno.env.get("CRON_SECRET");
  const providedSecret =
    req.headers.get("x-cron-secret") ||
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");

  if (expectedSecret && providedSecret !== expectedSecret) {
    logEvent({ action: "daily-digest", status: 401, errorType: "unauthorized" });
    return new Response(JSON.stringify({ error: "unauthorized" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const supabase = createAdminClient();

    // 2. Lapse old requests: 'new' or 'contacted' older than lapse_days (default 30)
    let lapseDays = 30;
    const { data: settingRow } = await supabase
      .from("app_settings")
      .select("value")
      .eq("key", "lapse_days")
      .maybeSingle();

    if (settingRow && settingRow.value) {
      const parsed = parseInt(settingRow.value, 10);
      if (!isNaN(parsed) && parsed > 0) {
        lapseDays = parsed;
      }
    }

    const lapseCutoff = new Date(Date.now() - lapseDays * 24 * 3600 * 1000).toISOString();

    const { data: lapsedRecords, error: lapseErr } = await supabase
      .from("booking_requests")
      .update({ status: "lapsed" })
      .in("status", ["new", "contacted"])
      .lt("created_at", lapseCutoff)
      .select("id, ref");

    if (lapseErr) {
      console.error("Lapse update error:", lapseErr);
    }
    const lapsedCount = lapsedRecords?.length || 0;

    // 3. Collect Daily Digest Stats
    const now = new Date();
    const past24h = new Date(now.getTime() - 24 * 3600 * 1000).toISOString();

    // New requests in last 24h
    const { data: newLast24h } = await supabase
      .from("booking_requests")
      .select("id, ref, kind, name, phone, created_at")
      .gte("created_at", past24h)
      .order("created_at", { ascending: false });

    // Requests with no contact for > 24 hours
    const { data: uncontactedOver24h } = await supabase
      .from("booking_requests")
      .select("id, ref, kind, name, phone, created_at")
      .eq("status", "new")
      .lt("created_at", past24h)
      .order("created_at", { ascending: true });

    // Follow-ups due today in Asia/Kolkata
    const utcTime = now.getTime() + now.getTimezoneOffset() * 60000;
    const istNow = new Date(utcTime + 5.5 * 3600000);
    const istDateStr = istNow.toISOString().slice(0, 10);

    const todayStartIST = new Date(`${istDateStr}T00:00:00+05:30`).toISOString();
    const todayEndIST = new Date(`${istDateStr}T23:59:59+05:30`).toISOString();

    const { data: followUpsToday } = await supabase
      .from("booking_requests")
      .select("id, ref, kind, name, phone, follow_up_at")
      .gte("follow_up_at", todayStartIST)
      .lte("follow_up_at", todayEndIST)
      .order("follow_up_at", { ascending: true });

    const stats = {
      newInLast24h: newLast24h?.length || 0,
      uncontactedOver24h: uncontactedOver24h?.length || 0,
      followUpsDueToday: followUpsToday?.length || 0,
      markedLapsed: lapsedCount,
    };

    // 4. Send Email to Owner
    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.log("email skipped (RESEND_API_KEY not configured)");
      logEvent({ action: "daily-digest", status: 200 });
      return new Response(JSON.stringify({ ok: true, stats, emailSkipped: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const ownerEmail = Deno.env.get("OWNER_EMAIL") || "owner@ashacelebration.com";

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Asha Celebration - Daily Digest</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #2A2320; background-color: #FAF5EC; padding: 20px;">
  <div style="max-width: 650px; margin: 0 auto; background: #ffffff; padding: 30px; border: 1px solid #B8893B;">
    <h2 style="color: #5B1220; border-bottom: 2px solid #B8893B; padding-bottom: 8px;">
      Daily Digest - Asha Celebration (${istDateStr})
    </h2>

    <div style="display: flex; gap: 15px; margin: 20px 0;">
      <div style="flex: 1; padding: 15px; background: #FAF5EC; border: 1px solid #EFE0BE; text-align: center;">
        <div style="font-size: 24px; font-weight: bold; color: #5B1220;">${stats.newInLast24h}</div>
        <div style="font-size: 13px; color: #2A2320;">New (24h)</div>
      </div>
      <div style="flex: 1; padding: 15px; background: #FAF5EC; border: 1px solid #EFE0BE; text-align: center;">
        <div style="font-size: 24px; font-weight: bold; color: #B8893B;">${stats.uncontactedOver24h}</div>
        <div style="font-size: 13px; color: #2A2320;">No Contact (&gt;24h)</div>
      </div>
      <div style="flex: 1; padding: 15px; background: #FAF5EC; border: 1px solid #EFE0BE; text-align: center;">
        <div style="font-size: 24px; font-weight: bold; color: #5B1220;">${stats.followUpsDueToday}</div>
        <div style="font-size: 13px; color: #2A2320;">Follow-ups Today</div>
      </div>
      <div style="flex: 1; padding: 15px; background: #FAF5EC; border: 1px solid #EFE0BE; text-align: center;">
        <div style="font-size: 24px; font-weight: bold; color: #666666;">${stats.markedLapsed}</div>
        <div style="font-size: 13px; color: #2A2320;">Marked Lapsed</div>
      </div>
    </div>

    ${
      uncontactedOver24h && uncontactedOver24h.length > 0
        ? `
    <h3 style="color: #5B1220; margin-top: 25px;">Pending Inquiries Without Contact (&gt;24 Hours)</h3>
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <thead>
        <tr style="background: #F0E7D6; text-align: left;">
          <th style="padding: 8px; border: 1px solid #EFE0BE;">Ref</th>
          <th style="padding: 8px; border: 1px solid #EFE0BE;">Name</th>
          <th style="padding: 8px; border: 1px solid #EFE0BE;">Phone</th>
          <th style="padding: 8px; border: 1px solid #EFE0BE;">Offering</th>
        </tr>
      </thead>
      <tbody>
        ${uncontactedOver24h
          .map(
            (r) => `
        <tr>
          <td style="padding: 8px; border: 1px solid #EFE0BE;">
            <a href="https://ashacelebration.com/admin/requests/${r.id}" style="color: #5B1220; font-weight: bold;">${r.ref}</a>
          </td>
          <td style="padding: 8px; border: 1px solid #EFE0BE;">${r.name}</td>
          <td style="padding: 8px; border: 1px solid #EFE0BE;"><a href="tel:${r.phone}">${r.phone}</a></td>
          <td style="padding: 8px; border: 1px solid #EFE0BE;">${r.kind}</td>
        </tr>
        `
          )
          .join("")}
      </tbody>
    </table>
    `
        : ""
    }

    <div style="margin-top: 30px; text-align: center;">
      <a href="https://ashacelebration.com/admin" style="background: #5B1220; color: #FAF5EC; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold; display: inline-block;">
        Open Admin Portal
      </a>
    </div>
  </div>
</body>
</html>
    `.trim();

    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Asha Celebration <digest@ashacelebration.com>",
          to: [ownerEmail],
          subject: `Daily Digest ${istDateStr}: ${stats.newInLast24h} new, ${stats.uncontactedOver24h} pending`,
          html: htmlBody,
        }),
      });
    } catch (sendErr) {
      console.error("Resend error in daily digest:", sendErr);
    }

    logEvent({ action: "daily-digest", status: 200 });

    return new Response(JSON.stringify({ ok: true, stats }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("daily-digest error:", errorMsg);
    logEvent({ action: "daily-digest", status: 500, errorType: "internal_error" });
    return new Response(JSON.stringify({ error: "internal_error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
