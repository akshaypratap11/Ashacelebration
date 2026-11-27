import fs from "node:fs";
import path from "node:path";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Helper to load .env.local if not already in process.env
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

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !anonKey || !serviceRoleKey) {
  console.error("Missing required environment variables in .env.local");
  console.error({
    NEXT_PUBLIC_SUPABASE_URL: !!supabaseUrl,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: !!anonKey,
    SUPABASE_SERVICE_ROLE_KEY: !!serviceRoleKey,
  });
  process.exit(1);
}

const adminClient = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const anonClient = createClient(supabaseUrl, anonKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

function randomId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).substring(2, 9)}`;
}

async function runTests() {
  console.log("=========================================");
  console.log("       SUPABASE DATABASE TESTS           ");
  console.log("=========================================\n");

  const cleanupTasks: (() => Promise<void>)[] = [];

  try {
    // ----------------------------------------------------
    // TEST 1: RLS Verification
    // ----------------------------------------------------
    console.log("▶ TEST 1: RLS (Anon key cannot access or modify tables)");
    const tables = [
      "profiles",
      "room_types",
      "booking_requests",
      "blocked_dates",
      "request_notes",
      "activity_log",
      "app_settings",
      "rate_limits",
    ];

    for (const table of tables) {
      const { data, error } = await anonClient.from(table).select("*");
      if (error) {
        console.log(`  ✓ Table '${table}' select blocked with error: ${error.message}`);
      } else if (!data || data.length === 0) {
        console.log(`  ✓ Table '${table}' select returned 0 rows (RLS active)`);
      } else {
        throw new Error(`RLS breach: Anon user could read ${data.length} rows from table '${table}'`);
      }
    }

    const { error: insertError } = await anonClient.from("booking_requests").insert({
      ref: "LEAK-TEST",
      kind: "marriage_lawn",
      name: "Anon Hacker",
      phone: "9999999999",
      event_date: "2028-01-01",
      slot: "day",
    });

    if (insertError) {
      console.log(`  ✓ Anon insert into booking_requests blocked: ${insertError.message}`);
    } else {
      throw new Error("RLS breach: Anon user was able to insert into booking_requests!");
    }
    console.log("  ✅ TEST 1 PASSED: All tables secured with RLS against anon access.\n");

    // ----------------------------------------------------
    // Helper: Create temporary auth user with profile
    // ----------------------------------------------------
    async function createTempUser(role: "owner" | "manager" | "staff") {
      const email = `test_${role}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}@example.com`;
      const password = `TestPass@${Math.random().toString(36).slice(2, 8)}!`;
      const fullName = `Temp ${role.toUpperCase()}`;

      const { data: authUser, error: authErr } = await adminClient.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

      if (authErr || !authUser.user) {
        throw new Error(`Failed to create temp ${role} user: ${authErr?.message}`);
      }

      const uid = authUser.user.id;

      const { error: profErr } = await adminClient.from("profiles").upsert({
        id: uid,
        full_name: fullName,
        role,
        active: true,
      });

      if (profErr) {
        throw new Error(`Failed to create profile for temp ${role}: ${profErr.message}`);
      }

      cleanupTasks.push(async () => {
        await adminClient.from("profiles").delete().eq("id", uid);
        await adminClient.auth.admin.deleteUser(uid);
      });

      // Create an authenticated client for this user
      const userClient = createClient(supabaseUrl!, anonKey!, {
        auth: { autoRefreshToken: false, persistSession: false },
      });

      const { data: sessionData, error: signInErr } = await userClient.auth.signInWithPassword({
        email,
        password,
      });

      if (signInErr || !sessionData.session) {
        throw new Error(`Failed to sign in temp ${role}: ${signInErr?.message}`);
      }

      return { uid, email, client: userClient };
    }

    // ----------------------------------------------------
    // TEST 2: Lawn Race Condition (10 parallel confirms -> exactly 1 succeeds)
    // ----------------------------------------------------
    console.log("▶ TEST 2: Lawn Race Condition (10 parallel confirm_request -> exactly 1 succeeds)");
    const manager = await createTempUser("manager");
    const testDate = "2028-11-20";

    const requestIds: string[] = [];
    for (let i = 0; i < 10; i++) {
      const ref = randomId(`RACE${i}`);
      const { data, error } = await adminClient
        .from("booking_requests")
        .insert({
          ref,
          kind: "marriage_lawn",
          name: `Racer ${i}`,
          phone: "9876543210",
          event_date: testDate,
          slot: "day",
          status: "new",
        })
        .select()
        .single();

      if (error || !data) throw new Error(`Failed to seed race request: ${error?.message}`);
      requestIds.push(data.id);
    }

    cleanupTasks.push(async () => {
      await adminClient.from("booking_requests").delete().in("id", requestIds);
    });

    console.log("  Executing 10 simultaneous confirm_request calls with Manager client...");
    const results = await Promise.allSettled(
      requestIds.map((id) => manager.client.rpc("confirm_request", { p_id: id }))
    );

    let successes = 0;
    let failures = 0;

    for (const res of results) {
      if (res.status === "fulfilled" && !res.value.error) {
        successes++;
      } else {
        failures++;
      }
    }

    console.log(`  Results: ${successes} succeeded, ${failures} rejected`);
    if (successes !== 1 || failures !== 9) {
      throw new Error(`Race condition check failed! Expected exactly 1 success and 9 rejections, got ${successes} and ${failures}`);
    }
    console.log("  ✅ TEST 2 PASSED: Exactly 1 of 10 parallel confirmations succeeded.\n");

    // ----------------------------------------------------
    // TEST 3: Slot Rules (full_day vs day/night, day vs night)
    // ----------------------------------------------------
    console.log("▶ TEST 3: Slot Rules (full_day conflicts with day/night; day and night do not clash)");
    const dateSlot1 = "2028-11-21";
    const dateSlot2 = "2028-11-22";

    // Scenario A: FULL_DAY confirmed -> DAY and NIGHT must fail
    const { data: fullDayReq } = await adminClient
      .from("booking_requests")
      .insert({
        ref: randomId("FD"),
        kind: "marriage_lawn",
        name: "Full Day Client",
        phone: "9876543210",
        event_date: dateSlot1,
        slot: "full_day",
        status: "new",
      })
      .select()
      .single();

    const { data: dayReqA } = await adminClient
      .from("booking_requests")
      .insert({
        ref: randomId("DA"),
        kind: "marriage_lawn",
        name: "Day Client",
        phone: "9876543210",
        event_date: dateSlot1,
        slot: "day",
        status: "new",
      })
      .select()
      .single();

    const { data: nightReqA } = await adminClient
      .from("booking_requests")
      .insert({
        ref: randomId("NA"),
        kind: "marriage_lawn",
        name: "Night Client",
        phone: "9876543210",
        event_date: dateSlot1,
        slot: "night",
        status: "new",
      })
      .select()
      .single();

    cleanupTasks.push(async () => {
      await adminClient.from("booking_requests").delete().in("id", [fullDayReq.id, dayReqA.id, nightReqA.id]);
    });

    const confirmFD = await manager.client.rpc("confirm_request", { p_id: fullDayReq.id });
    if (confirmFD.error) throw new Error(`Failed to confirm FULL_DAY: ${confirmFD.error.message}`);

    const tryDayOnFD = await manager.client.rpc("confirm_request", { p_id: dayReqA.id });
    if (!tryDayOnFD.error) throw new Error("Day slot should clash with confirmed FULL_DAY!");

    const tryNightOnFD = await manager.client.rpc("confirm_request", { p_id: nightReqA.id });
    if (!tryNightOnFD.error) throw new Error("Night slot should clash with confirmed FULL_DAY!");
    console.log("  ✓ full_day correctly prevents both day and night bookings.");

    // Scenario B: DAY confirmed -> NIGHT succeeds, FULL_DAY fails
    const { data: dayReqB } = await adminClient
      .from("booking_requests")
      .insert({
        ref: randomId("DB"),
        kind: "marriage_lawn",
        name: "Day Client B",
        phone: "9876543210",
        event_date: dateSlot2,
        slot: "day",
        status: "new",
      })
      .select()
      .single();

    const { data: nightReqB } = await adminClient
      .from("booking_requests")
      .insert({
        ref: randomId("NB"),
        kind: "marriage_lawn",
        name: "Night Client B",
        phone: "9876543210",
        event_date: dateSlot2,
        slot: "night",
        status: "new",
      })
      .select()
      .single();

    const { data: fullDayReqB } = await adminClient
      .from("booking_requests")
      .insert({
        ref: randomId("FDB"),
        kind: "marriage_lawn",
        name: "Full Day Client B",
        phone: "9876543210",
        event_date: dateSlot2,
        slot: "full_day",
        status: "new",
      })
      .select()
      .single();

    cleanupTasks.push(async () => {
      await adminClient.from("booking_requests").delete().in("id", [dayReqB.id, nightReqB.id, fullDayReqB.id]);
    });

    const confirmDay = await manager.client.rpc("confirm_request", { p_id: dayReqB.id });
    if (confirmDay.error) throw new Error(`Failed to confirm Day B: ${confirmDay.error.message}`);

    const confirmNight = await manager.client.rpc("confirm_request", { p_id: nightReqB.id });
    if (confirmNight.error) throw new Error(`Night slot should be permitted alongside Day slot: ${confirmNight.error.message}`);

    const tryFDonDay = await manager.client.rpc("confirm_request", { p_id: fullDayReqB.id });
    if (!tryFDonDay.error) throw new Error("Full Day should clash with existing Day & Night slots!");
    console.log("  ✓ day and night co-exist peacefully on the same date.");
    console.log("  ✅ TEST 3 PASSED: Slot rules operate correctly.\n");

    // ----------------------------------------------------
    // TEST 4: Hotel Concurrency & Back-to-Back Stays
    // ----------------------------------------------------
    console.log("▶ TEST 4: Hotel Concurrency & Back-to-Back Stays");
    const { data: roomType, error: rtErr } = await adminClient
      .from("room_types")
      .insert({
        slug: randomId("suite"),
        total_rooms: 1,
        max_adults: 2,
        max_children: 1,
        active: true,
      })
      .select()
      .single();

    if (rtErr || !roomType) throw new Error(`Failed to create room type: ${rtErr?.message}`);
    cleanupTasks.push(async () => {
      await adminClient.from("room_types").delete().eq("id", roomType.id);
    });

    // 5 overlapping requests
    const hotelReqIds: string[] = [];
    for (let i = 0; i < 5; i++) {
      const { data: hReq } = await adminClient
        .from("booking_requests")
        .insert({
          ref: randomId(`H${i}`),
          kind: "hotel",
          room_type_id: roomType.id,
          name: `Guest ${i}`,
          phone: "9876543210",
          check_in: "2028-12-01",
          check_out: "2028-12-05",
          rooms_count: 1,
          status: "new",
        })
        .select()
        .single();
      hotelReqIds.push(hReq.id);
    }
    cleanupTasks.push(async () => {
      await adminClient.from("booking_requests").delete().in("id", hotelReqIds);
    });

    console.log("  Executing 5 simultaneous hotel confirm_request calls (total_rooms = 1)...");
    const hotelResults = await Promise.allSettled(
      hotelReqIds.map((id) => manager.client.rpc("confirm_request", { p_id: id }))
    );

    let hSuccess = 0;
    let hFail = 0;
    for (const res of hotelResults) {
      if (res.status === "fulfilled" && !res.value.error) hSuccess++;
      else hFail++;
    }

    console.log(`  Hotel Results: ${hSuccess} succeeded, ${hFail} rejected`);
    if (hSuccess !== 1 || hFail !== 4) {
      throw new Error(`Expected exactly 1 hotel success and 4 rejections, got ${hSuccess} and ${hFail}`);
    }

    // Back-to-back stays: Check-out date = Check-in date
    const { data: stay1 } = await adminClient
      .from("booking_requests")
      .insert({
        ref: randomId("STAY1"),
        kind: "hotel",
        room_type_id: roomType.id,
        name: "Stay 1",
        phone: "9876543210",
        check_in: "2028-12-10",
        check_out: "2028-12-12",
        rooms_count: 1,
        status: "new",
      })
      .select()
      .single();

    const { data: stay2 } = await adminClient
      .from("booking_requests")
      .insert({
        ref: randomId("STAY2"),
        kind: "hotel",
        room_type_id: roomType.id,
        name: "Stay 2",
        phone: "9876543210",
        check_in: "2028-12-12",
        check_out: "2028-12-15",
        rooms_count: 1,
        status: "new",
      })
      .select()
      .single();

    cleanupTasks.push(async () => {
      await adminClient.from("booking_requests").delete().in("id", [stay1.id, stay2.id]);
    });

    const confStay1 = await manager.client.rpc("confirm_request", { p_id: stay1.id });
    if (confStay1.error) throw new Error(`Stay 1 confirmation failed: ${confStay1.error.message}`);

    const confStay2 = await manager.client.rpc("confirm_request", { p_id: stay2.id });
    if (confStay2.error) throw new Error(`Stay 2 (back-to-back) confirmation should succeed: ${confStay2.error.message}`);

    console.log("  ✓ Back-to-back stays on same room confirmed successfully.");
    console.log("  ✅ TEST 4 PASSED: Hotel concurrency and back-to-back stays verified.\n");

    // ----------------------------------------------------
    // TEST 5: Staff Role Enforcement
    // ----------------------------------------------------
    console.log("▶ TEST 5: Staff Role Enforcement (Staff cannot confirm or call confirm_request)");
    const staff = await createTempUser("staff");

    const { data: staffTargetReq } = await adminClient
      .from("booking_requests")
      .insert({
        ref: randomId("STAFF_TEST"),
        kind: "marriage_lawn",
        name: "Staff Test Client",
        phone: "9876543210",
        event_date: "2028-11-25",
        slot: "day",
        status: "new",
      })
      .select()
      .single();

    cleanupTasks.push(async () => {
      await adminClient.from("booking_requests").delete().eq("id", staffTargetReq.id);
    });

    // Staff attempts direct update to 'confirmed'
    const { error: staffDirectErr } = await staff.client
      .from("booking_requests")
      .update({ status: "confirmed" })
      .eq("id", staffTargetReq.id);

    if (staffDirectErr) {
      console.log(`  ✓ Staff direct update to 'confirmed' blocked as expected: ${staffDirectErr.message}`);
    } else {
      throw new Error("Staff should not be allowed to directly update status to 'confirmed'!");
    }

    // Staff attempts RPC confirm_request
    const staffRpcRes = await staff.client.rpc("confirm_request", { p_id: staffTargetReq.id });
    if (staffRpcRes.error) {
      console.log(`  ✓ Staff rpc('confirm_request') blocked as expected: ${staffRpcRes.error.message}`);
    } else {
      throw new Error("Staff should not be allowed to execute confirm_request!");
    }
    console.log("  ✅ TEST 5 PASSED: Staff role restrictions properly enforced.\n");

    // ----------------------------------------------------
    // TEST 6: Direct Update Prevention
    // ----------------------------------------------------
    console.log("▶ TEST 6: Direct Update Prevention (Manager direct update to confirmed outside confirm_request must fail)");
    const { data: directTargetReq } = await adminClient
      .from("booking_requests")
      .insert({
        ref: randomId("DIRECT_TEST"),
        kind: "marriage_lawn",
        name: "Direct Update Client",
        phone: "9876543210",
        event_date: "2028-11-26",
        slot: "day",
        status: "new",
      })
      .select()
      .single();

    cleanupTasks.push(async () => {
      await adminClient.from("booking_requests").delete().eq("id", directTargetReq.id);
    });

    const { error: managerDirectErr } = await manager.client
      .from("booking_requests")
      .update({ status: "confirmed" })
      .eq("id", directTargetReq.id);

    if (managerDirectErr && managerDirectErr.message.includes("use_confirm_request")) {
      console.log(`  ✓ Manager direct update blocked: ${managerDirectErr.message}`);
    } else if (managerDirectErr) {
      console.log(`  ✓ Manager direct update blocked with error: ${managerDirectErr.message}`);
    } else {
      throw new Error("Manager direct update to 'confirmed' should have been blocked by trg_guard_request!");
    }
    console.log("  ✅ TEST 6 PASSED: Direct status update to confirmed strictly blocked.\n");

    console.log("=========================================");
    console.log("     ALL 6 DATABASE TESTS PASSED!        ");
    console.log("=========================================");
  } finally {
    console.log("\nCleaning up temporary test data...");
    for (const task of cleanupTasks.reverse()) {
      try {
        await task();
      } catch (err) {
        console.error("Cleanup error (ignored):", err);
      }
    }
    console.log("Cleanup completed.");
  }
}

runTests().catch((err) => {
  console.error("\n❌ TEST SUITE FAILED:", err);
  process.exit(1);
});
