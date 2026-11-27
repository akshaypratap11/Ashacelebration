import { NextResponse } from "next/server";
import { createClient as createServerClient } from "@/lib/supabase/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    // 1. Verify caller session with server client
    const supabase = await createServerClient();
    const {
      data: { user },
      error: userErr,
    } = await supabase.auth.getUser();

    if (userErr || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Verify caller has 'owner' role in profiles
    const { data: profile, error: profErr } = await supabase
      .from("profiles")
      .select("role, active")
      .eq("id", user.id)
      .single();

    if (profErr || !profile || !profile.active || profile.role !== "owner") {
      return NextResponse.json(
        { error: "Forbidden: Only the Owner can create staff accounts." },
        { status: 403 }
      );
    }

    // 3. Parse request payload
    const body = await request.json();
    const { email, password, fullName, role } = body;

    if (!email || !password || !fullName || !role) {
      return NextResponse.json(
        { error: "Missing required fields (email, password, fullName, role)" },
        { status: 400 }
      );
    }

    if (!["owner", "manager", "staff"].includes(role)) {
      return NextResponse.json({ error: "Invalid role specified" }, { status: 400 });
    }

    // 4. Use server-only service role client to create auth user & profile
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

    if (!serviceRoleKey || !supabaseUrl) {
      return NextResponse.json(
        { error: "Server configuration missing service role key" },
        { status: 500 }
      );
    }

    const adminSupabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data: newUser, error: createErr } = await adminSupabase.auth.admin.createUser({
      email: email.trim(),
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName.trim() },
    });

    if (createErr || !newUser.user) {
      return NextResponse.json({ error: createErr?.message || "Failed to create user" }, { status: 400 });
    }

    // 5. Create or upsert profile
    const { error: profileErr } = await adminSupabase.from("profiles").upsert({
      id: newUser.user.id,
      full_name: fullName.trim(),
      role,
      active: true,
    });

    if (profileErr) {
      return NextResponse.json({ error: profileErr.message }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      user: { id: newUser.user.id, email: newUser.user.email, role, fullName },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Internal server error" }, { status: 500 });
  }
}
