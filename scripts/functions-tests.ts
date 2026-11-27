// scripts/functions-tests.ts
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnv() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, "utf-8");
    for (const line of content.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIdx = trimmed.indexOf("=");
      if (eqIdx !== -1) {
        const key = trimmed.slice(0, eqIdx).trim();
        const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
    }
  }
}

loadEnv();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const webhookSecret = process.env.WEBHOOK_SECRET || "";
const cronSecret = process.env.CRON_SECRET || "";

if (!supabaseUrl || !anonKey || !serviceRoleKey || !webhookSecret || !cronSecret) {
  console.error("Missing required environment variables in .env.local (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, WEBHOOK_SECRET, CRON_SECRET)");
  process.exit(1);
}

const adminClient = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const functionsBase = `${supabaseUrl}/functions/v1`;

function randomPhone() {
  return "9" + Math.floor(100000000 + Math.random() * 900000000).toString();
}

async function runFunctionTests() {
  console.log("==================================================");
  console.log("       SUPABASE EDGE FUNCTIONS TEST SUITE         ");
  console.log("==================================================\n");

  // Clear rate limits before test run
  await adminClient.from("rate_limits").delete().neq("key", "");

  const cleanupRefs: string[] = [];
  const cleanupRequestIds: string[] = [];

  try {
    // ----------------------------------------------------
    // TEST 1: Valid lawn request returns 200 and ref; row exists; clean up
    // ----------------------------------------------------
    console.log("▶ TEST 1: Valid lawn request returns 200 and a ref; row exists in DB");
    const testPhone1 = randomPhone();
    const testDate1 = "2028-10-15";

    const res1 = await fetch(`${functionsBase}/submit-request`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: anonKey,
      },
      body: JSON.stringify({
        kind: "marriage_lawn",
        name: "Rohan Sharma",
        phone: testPhone1,
        email: "rohan@example.com",
        eventType: "Wedding",
        eventDate: testDate1,
        slot: "day",
        guests: 500,
        message: "Grand celebration booking inquiry",
      }),
    });

    const body1 = await res1.json();
    if (res1.status !== 200 || !body1.ok || !body1.ref) {
      throw new Error(`Test 1 Failed: Expected 200 with ref, got status ${res1.status}: ${JSON.stringify(body1)}`);
    }

    cleanupRefs.push(body1.ref);

    // Verify row exists in DB
    const { data: row1, error: row1Err } = await adminClient
      .from("booking_requests")
      .select("id, ref, name, phone, status, event_date, slot")
      .eq("ref", body1.ref)
      .single();

    if (row1Err || !row1) {
      throw new Error(`Test 1 Failed: Row not found in database for ref ${body1.ref}: ${row1Err?.message}`);
    }

    if (row1.phone !== testPhone1 || row1.status !== "new") {
      throw new Error(`Test 1 Failed: Row data mismatch: ${JSON.stringify(row1)}`);
    }
    console.log(`  ✓ Valid request returned 200 with ref '${body1.ref}' and row confirmed in database.\n`);

    // ----------------------------------------------------
    // TEST 2: Honeypot filled: rejected, nothing stored
    // ----------------------------------------------------
    console.log("▶ TEST 2: Honeypot filled: rejected, nothing stored");
    const spamPhone = randomPhone();
    const res2 = await fetch(`${functionsBase}/submit-request`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: anonKey,
      },
      body: JSON.stringify({
        kind: "marriage_lawn",
        name: "Bot Spammer",
        phone: spamPhone,
        eventType: "Spam",
        eventDate: "2028-10-16",
        slot: "night",
        website: "http://bot-spam-link.ru", // Honeypot filled!
      }),
    });

    const body2 = await res2.json();
    if (res2.status !== 400 || body2.error !== "bot_detected") {
      throw new Error(`Test 2 Failed: Expected 400 bot_detected, got ${res2.status}: ${JSON.stringify(body2)}`);
    }

    // Verify nothing stored
    const { count: spamCount } = await adminClient
      .from("booking_requests")
      .select("*", { count: "exact", head: true })
      .eq("phone", spamPhone);

    if (spamCount && spamCount > 0) {
      throw new Error("Test 2 Failed: Row was inserted into DB despite honeypot trigger!");
    }
    console.log("  ✓ Honeypot submission returned 400 and nothing was stored in database.\n");

    // ----------------------------------------------------
    // TEST 3: Invalid phone: 422 with field errors
    // ----------------------------------------------------
    console.log("▶ TEST 3: Invalid phone: 422 with field errors");
    const res3 = await fetch(`${functionsBase}/submit-request`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: anonKey,
      },
      body: JSON.stringify({
        kind: "marriage_lawn",
        name: "Invalid Phone Client",
        phone: "12345", // Invalid!
        eventType: "Reception",
        eventDate: "2028-10-17",
        slot: "day",
      }),
    });

    const body3 = await res3.json();
    if (res3.status !== 422 || !body3.details?.phone) {
      throw new Error(`Test 3 Failed: Expected 422 with phone error, got ${res3.status}: ${JSON.stringify(body3)}`);
    }
    console.log(`  ✓ Invalid phone returned 422 with field error: "${body3.details.phone[0]}".\n`);

    // ----------------------------------------------------
    // TEST 4: 6th call within 10 minutes: 429
    // ----------------------------------------------------
    console.log("▶ TEST 4: Rate Limiting (6th call within 10 minutes returns 429)");
    // Reset rate limit counter for clean test
    await adminClient.from("rate_limits").delete().like("key", "req:%");

    let got429 = false;

    for (let i = 1; i <= 6; i++) {
      const res4 = await fetch(`${functionsBase}/submit-request`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: anonKey,
        },
        body: JSON.stringify({
          kind: "marriage_lawn",
          name: `Rate Test ${i}`,
          phone: randomPhone(),
          eventType: "Party",
          eventDate: `2028-11-${String(i).padStart(2, "0")}`,
          slot: "day",
        }),
      });

      const body4 = await res4.json();
      if (body4.ref) cleanupRefs.push(body4.ref);

      if (i <= 5) {
        if (res4.status !== 200) {
          throw new Error(`Test 4 Failed: Call ${i} should succeed, got ${res4.status}: ${JSON.stringify(body4)}`);
        }
      } else {
        // 6th call
        if (res4.status === 429 && body4.error === "too_many_requests") {
          got429 = true;
        } else {
          throw new Error(`Test 4 Failed: 6th call should return 429, got ${res4.status}: ${JSON.stringify(body4)}`);
        }
      }
    }

    if (!got429) {
      throw new Error("Test 4 Failed: Rate limit 429 was not triggered on 6th request!");
    }
    console.log("  ✓ 5 calls succeeded, 6th call within 10 minutes correctly returned 429.\n");

    // Clear rate limit after test so remaining tests can proceed
    await adminClient.from("rate_limits").delete().like("key", "req:%");

    // ----------------------------------------------------
    // TEST 5: Confirmed slot returns 409; Pending slot is still accepted
    // ----------------------------------------------------
    console.log("▶ TEST 5: Confirmed slot returns 409; Pending slot is still accepted");
    const clashDateConfirmed = "2028-10-25";
    const clashDatePending = "2028-10-26";

    // Setup: Create a CONFIRMED request
    const { data: confirmedReq, error: confErr } = await adminClient
      .from("booking_requests")
      .insert({
        ref: "AC-CONFIRMED1",
        kind: "marriage_lawn",
        status: "confirmed",
        name: "Existing Confirmed Client",
        phone: "9876543210",
        event_date: clashDateConfirmed,
        slot: "day",
      })
      .select("id, ref")
      .single();

    if (confErr) throw confErr;
    cleanupRefs.push(confirmedReq.ref);

    // Attempt to book same date & slot -> MUST return 409
    const res5Clash = await fetch(`${functionsBase}/submit-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: anonKey },
      body: JSON.stringify({
        kind: "marriage_lawn",
        name: "Clashing Client",
        phone: randomPhone(),
        eventType: "Wedding",
        eventDate: clashDateConfirmed,
        slot: "day",
      }),
    });

    const body5Clash = await res5Clash.json();
    if (res5Clash.status !== 409 || body5Clash.error !== "not_available") {
      throw new Error(`Test 5 Failed: Expected 409 not_available for confirmed slot, got ${res5Clash.status}: ${JSON.stringify(body5Clash)}`);
    }
    console.log("  ✓ Request on confirmed slot correctly rejected with 409 'not_available'.");

    // Setup: Create a PENDING request ('new')
    const { data: pendingReq, error: pendErr } = await adminClient
      .from("booking_requests")
      .insert({
        ref: "AC-PENDING1",
        kind: "marriage_lawn",
        status: "new",
        name: "Existing Pending Client",
        phone: "9876543210",
        event_date: clashDatePending,
        slot: "day",
      })
      .select("id, ref")
      .single();

    if (pendErr) throw pendErr;
    cleanupRefs.push(pendingReq.ref);

    // Attempt to book same date & slot as pending -> MUST BE ACCEPTED (200)
    const res5Pending = await fetch(`${functionsBase}/submit-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: anonKey },
      body: JSON.stringify({
        kind: "marriage_lawn",
        name: "Second Client for Same Date",
        phone: randomPhone(),
        eventType: "Reception",
        eventDate: clashDatePending,
        slot: "day",
      }),
    });

    const body5Pending = await res5Pending.json();
    if (res5Pending.status !== 200 || !body5Pending.ok || !body5Pending.ref) {
      throw new Error(`Test 5 Failed: Pending request should not block others, got ${res5Pending.status}: ${JSON.stringify(body5Pending)}`);
    }
    cleanupRefs.push(body5Pending.ref);
    console.log("  ✓ Request on pending slot accepted with 200 (pending requests do not block).\n");

    // ----------------------------------------------------
    // TEST 6: get-availability contains no personal fields
    // ----------------------------------------------------
    console.log("▶ TEST 6: get-availability contains no personal fields");
    const res6 = await fetch(`${functionsBase}/get-availability?kind=marriage_lawn&month=2028-10`, {
      method: "GET",
      headers: { apikey: anonKey },
    });

    if (res6.status !== 200) {
      throw new Error(`Test 6 Failed: Expected 200 from get-availability, got ${res6.status}`);
    }

    const cacheHeader = res6.headers.get("cache-control");
    if (!cacheHeader || !cacheHeader.includes("s-maxage=60")) {
      throw new Error(`Test 6 Failed: Cache-Control missing s-maxage=60: ${cacheHeader}`);
    }

    const body6 = await res6.json();
    const rawText6 = JSON.stringify(body6);

    const forbiddenFields = ["name", "phone", "email", "message", "client", "guest", "id", "ref"];
    for (const field of forbiddenFields) {
      if (rawText6.includes(`"${field}"`)) {
        throw new Error(`Test 6 Failed: Personal field '${field}' found in availability response: ${rawText6}`);
      }
    }

    if (!body6.booked || typeof body6.booked !== "object") {
      throw new Error(`Test 6 Failed: Response missing 'booked' object: ${rawText6}`);
    }

    // Check confirmed booking is in booked map
    if (!body6.booked[clashDateConfirmed] || !body6.booked[clashDateConfirmed].includes("day")) {
      throw new Error(`Test 6 Failed: Confirmed booking on ${clashDateConfirmed} missing from booked map: ${rawText6}`);
    }
    console.log("  ✓ get-availability returned 200 with Cache-Control: s-maxage=60 and 0 personal fields.\n");

    // ----------------------------------------------------
    // TEST 7: track-request: wrong last4 and unknown ref give the same 404
    // ----------------------------------------------------
    console.log("▶ TEST 7: track-request: wrong last4 and unknown ref give the exact same 404");
    // Create a known request
    const trackRef = "AC-TRACKTEST1";
    const trackPhone = "9876541234";
    const { error: trackInsertErr } = await adminClient.from("booking_requests").insert({
      ref: trackRef,
      kind: "marriage_lawn",
      name: "Tracker User",
      phone: trackPhone,
      date_flexible: true,
      status: "visit_scheduled",
      public_note: "Site visit scheduled for Sunday 11am",
    });
    if (trackInsertErr) throw trackInsertErr;
    cleanupRefs.push(trackRef);

    // Case 1: Unknown ref
    const res7Unknown = await fetch(`${functionsBase}/track-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: anonKey },
      body: JSON.stringify({ ref: "AC-NONEXISTENT", last4: "1234" }),
    });
    const body7Unknown = await res7Unknown.json();

    // Case 2: Known ref, wrong last4
    const res7WrongLast4 = await fetch(`${functionsBase}/track-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: anonKey },
      body: JSON.stringify({ ref: trackRef, last4: "9999" }),
    });
    const body7WrongLast4 = await res7WrongLast4.json();

    if (res7Unknown.status !== 404 || res7WrongLast4.status !== 404) {
      throw new Error(`Test 7 Failed: Expected 404 for both, got ${res7Unknown.status} and ${res7WrongLast4.status}`);
    }

    if (JSON.stringify(body7Unknown) !== JSON.stringify(body7WrongLast4)) {
      throw new Error(`Test 7 Failed: Response body differed! Unknown: ${JSON.stringify(body7Unknown)}, Wrong last4: ${JSON.stringify(body7WrongLast4)}`);
    }

    // Case 3: Correct ref and last4
    const res7Success = await fetch(`${functionsBase}/track-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: anonKey },
      body: JSON.stringify({ ref: trackRef, last4: "1234" }),
    });
    const body7Success = await res7Success.json();

    if (res7Success.status !== 200 || body7Success.status !== "visit_scheduled" || body7Success.publicNote !== "Site visit scheduled for Sunday 11am") {
      throw new Error(`Test 7 Failed: Expected 200 with status & note, got ${res7Success.status}: ${JSON.stringify(body7Success)}`);
    }
    console.log("  ✓ Unknown ref and wrong last4 gave identical 404 responses; valid track returned status & publicNote.\n");

    // ----------------------------------------------------
    // TEST 8: notify-request without the secret header returns 401
    // ----------------------------------------------------
    console.log("▶ TEST 8: notify-request without the secret header returns 401");
    const res8NoAuth = await fetch(`${functionsBase}/notify-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ record: { ref: "AC-123456", name: "Test", phone: "9876543210", kind: "marriage_lawn" } }),
    });

    const body8NoAuth = await res8NoAuth.json();
    if (res8NoAuth.status !== 401 || body8NoAuth.error !== "unauthorized") {
      throw new Error(`Test 8 Failed: Expected 401 unauthorized without secret, got ${res8NoAuth.status}: ${JSON.stringify(body8NoAuth)}`);
    }

    // Test with valid secret
    const res8WithAuth = await fetch(`${functionsBase}/notify-request`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-webhook-secret": webhookSecret,
      },
      body: JSON.stringify({
        record: {
          id: "test-id",
          ref: "AC-NOTIFYTEST",
          name: "Test Notified User",
          phone: "9876543210",
          kind: "marriage_lawn",
          event_date: "2028-11-10",
          slot: "day",
          guests: 300,
        },
      }),
    });

    const body8WithAuth = await res8WithAuth.json();
    if (res8WithAuth.status !== 200 || !body8WithAuth.ok) {
      throw new Error(`Test 8 Failed: Expected 200 with valid secret, got ${res8WithAuth.status}: ${JSON.stringify(body8WithAuth)}`);
    }
    console.log("  ✓ notify-request rejected unauthenticated call with 401, accepted valid secret with 200.\n");

    console.log("==================================================");
    console.log("     ALL 8 EDGE FUNCTIONS TESTS PASSED! 🎉        ");
    console.log("==================================================");
  } finally {
    console.log("\nCleaning up temporary test records from database...");
    if (cleanupRefs.length > 0) {
      await adminClient.from("booking_requests").delete().in("ref", cleanupRefs);
    }
    console.log(`Cleaned up ${cleanupRefs.length} test records.`);
  }
}

runFunctionTests().catch((err) => {
  console.error("\n❌ EDGE FUNCTION TESTS FAILED:", err);
  process.exit(1);
});
