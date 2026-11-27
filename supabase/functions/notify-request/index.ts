// supabase/functions/notify-request/index.ts
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { getCorsHeaders, handleCors } from "../_shared/cors.ts";
import { logEvent } from "../_shared/log.ts";

Deno.serve(async (req: Request) => {
  const corsResponse = handleCors(req);
  if (corsResponse) return corsResponse;

  const corsHeaders = getCorsHeaders(req);

  // 1. Secret Protection
  const expectedSecret = Deno.env.get("WEBHOOK_SECRET");
  const providedSecret =
    req.headers.get("x-webhook-secret") ||
    req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");

  if (expectedSecret && providedSecret !== expectedSecret) {
    logEvent({ action: "notify-request", status: 401, errorType: "unauthorized" });
    return new Response(JSON.stringify({ error: "unauthorized" }), {
      status: 401,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const payload = await req.json();
    const record = payload.record || payload;

    if (!record || !record.ref) {
      return new Response(JSON.stringify({ error: "invalid_payload" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const resendApiKey = Deno.env.get("RESEND_API_KEY");
    if (!resendApiKey) {
      console.log("email skipped (RESEND_API_KEY not configured)");
      logEvent({ action: "notify-request", status: 200, ref: record.ref });
      return new Response(JSON.stringify({ ok: true, status: "email_skipped" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const ownerEmail = Deno.env.get("OWNER_EMAIL") || "owner@ashacelebration.com";
    const managerEmails = (Deno.env.get("MANAGER_EMAILS") || "")
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean);

    const recipients = [ownerEmail, ...managerEmails];

    const offeringMap: Record<string, string> = {
      marriage_lawn: "Marriage Lawn",
      party_lawn: "Party Lawn",
      hotel: "Hotel Stay",
    };
    const offering = offeringMap[record.kind] || record.kind;

    const datesText =
      record.kind === "hotel"
        ? `${record.check_in || "TBD"} to ${record.check_out || "TBD"}`
        : `${record.event_date || "Date Flexible"} (${record.slot || "Slot TBD"})`;

    const waGreeting = `Namaste ${record.name}, thank you for your booking inquiry with Asha Celebration for ${offering} (Ref: ${record.ref}). Dates: ${datesText}. We would be delighted to assist you with your celebration.`;
    const waLink = `https://wa.me/91${record.phone}?text=${encodeURIComponent(waGreeting)}`;
    const adminLink = `https://ashacelebration.com/admin/requests/${record.id || record.ref}`;

    const htmlBody = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Booking Request</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #2A2320; background-color: #FAF5EC; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 30px; border: 1px solid #B8893B;">
    <h2 style="color: #5B1220; border-bottom: 2px solid #B8893B; padding-bottom: 8px;">
      New Request: ${record.ref} (${offering})
    </h2>
    <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
      <tr>
        <td style="padding: 8px 0; font-weight: bold; width: 140px;">Client Name:</td>
        <td style="padding: 8px 0;">${record.name}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
        <td style="padding: 8px 0;">
          <a href="tel:${record.phone}" style="color: #5B1220; font-weight: bold;">${record.phone}</a>
        </td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">Email:</td>
        <td style="padding: 8px 0;">${record.email || "Not provided"}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">Offering:</td>
        <td style="padding: 8px 0;">${offering}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">Dates / Slot:</td>
        <td style="padding: 8px 0;">${datesText}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">Guests / Rooms:</td>
        <td style="padding: 8px 0;">${record.guests ? `${record.guests} guests` : `${record.rooms_count || 1} room(s)`}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; font-weight: bold;">Message:</td>
        <td style="padding: 8px 0;">${record.message || "None"}</td>
      </tr>
    </table>

    <div style="margin-top: 25px; display: flex; gap: 15px;">
      <a href="${waLink}" style="background-color: #25D366; color: white; padding: 10px 18px; text-decoration: none; border-radius: 4px; font-weight: bold; display: inline-block;">
        Open WhatsApp Chat
      </a>
      &nbsp;&nbsp;
      <a href="${adminLink}" style="background-color: #5B1220; color: white; padding: 10px 18px; text-decoration: none; border-radius: 4px; font-weight: bold; display: inline-block;">
        View in Admin Portal
      </a>
    </div>
  </div>
</body>
</html>
    `.trim();

    // Send via Resend with 3 retries
    let attempt = 0;
    let sent = false;
    let lastError: Error | null = null;

    while (attempt < 3 && !sent) {
      attempt++;
      try {
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Asha Celebration <bookings@ashacelebration.com>",
            to: recipients,
            subject: `New request ${record.ref}: ${offering}`,
            html: htmlBody,
          }),
        });

        if (res.ok) {
          sent = true;
        } else {
          const errData = await res.text();
          throw new Error(`Resend API error (${res.status}): ${errData}`);
        }
      } catch (err: unknown) {
        lastError = err instanceof Error ? err : new Error(String(err));
        console.error(`Resend attempt ${attempt} failed:`, lastError.message);
        if (attempt < 3) {
          await new Promise((r) => setTimeout(r, 500 * Math.pow(2, attempt)));
        }
      }
    }

    if (!sent) {
      console.error("Failed to send email notification after 3 attempts:", lastError?.message);
      // Return 200 so webhook does not break caller
    }

    logEvent({ action: "notify-request", status: 200, ref: record.ref });

    return new Response(JSON.stringify({ ok: true, sent }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("notify-request error:", errorMsg);
    logEvent({ action: "notify-request", status: 500, errorType: "internal_error" });
    return new Response(JSON.stringify({ error: "internal_error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
