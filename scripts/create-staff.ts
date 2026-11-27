import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { createClient } from "@supabase/supabase-js";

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

// Helper to ask a question with regular visible input
function askQuestion(query: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(query, (ans) => {
      rl.close();
      resolve(ans.trim());
    });
  });
}

// Helper to prompt for password with HIDDEN input (does not echo to terminal)
function askHiddenPassword(query: string): Promise<string> {
  return new Promise((resolve) => {
    process.stdout.write(query);
    let password = "";

    const stdin = process.stdin;
    const isRaw = stdin.isRaw;
    if (stdin.isTTY) {
      stdin.setRawMode(true);
    }
    stdin.resume();
    stdin.setEncoding("utf8");

    const onData = (char: string) => {
      // Enter key (Carriage return or Line feed)
      if (char === "\n" || char === "\r" || char === "\u0004") {
        if (stdin.isTTY) {
          stdin.setRawMode(isRaw);
        }
        stdin.pause();
        stdin.removeListener("data", onData);
        process.stdout.write("\n");
        resolve(password);
      } else if (char === "\u0003") {
        // Ctrl+C
        process.stdout.write("\n");
        process.exit(1);
      } else if (char === "\b" || char === "\x7f") {
        // Backspace
        if (password.length > 0) {
          password = password.slice(0, -1);
        }
      } else {
        password += char;
      }
    };

    stdin.on("data", onData);
  });
}

async function main() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    console.error("Error: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set in .env.local");
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  console.log("\n=========================================");
  console.log("   CREATE STAFF / OWNER ACCOUNT         ");
  console.log("=========================================\n");

  const fullName = await askQuestion("Full Name: ");
  if (!fullName) {
    console.error("Error: Full Name is required.");
    process.exit(1);
  }

  const email = await askQuestion("Email: ");
  if (!email || !email.includes("@")) {
    console.error("Error: Valid Email is required.");
    process.exit(1);
  }

  const roleInput = (await askQuestion("Role (owner/manager/staff) [default: staff]: ")).toLowerCase() || "staff";
  if (!["owner", "manager", "staff"].includes(roleInput)) {
    console.error("Error: Invalid role. Must be 'owner', 'manager', or 'staff'.");
    process.exit(1);
  }
  const role = roleInput as "owner" | "manager" | "staff";

  const password = await askHiddenPassword("Password (hidden): ");
  if (!password || password.length < 6) {
    console.error("Error: Password must be at least 6 characters.");
    process.exit(1);
  }

  console.log("\nCreating Auth user in Supabase...");

  const { data: authData, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      full_name: fullName,
    },
  });

  if (authError || !authData.user) {
    console.error("Failed to create user in Supabase Auth:", authError?.message);
    process.exit(1);
  }

  const userId = authData.user.id;
  console.log(`Auth user created (${userId}). Creating profile with role '${role}'...`);

  const { error: profileError } = await supabase.from("profiles").upsert({
    id: userId,
    full_name: fullName,
    role,
    active: true,
  });

  if (profileError) {
    console.error("Failed to insert profile row:", profileError.message);
    process.exit(1);
  }

  console.log(`\n✅ Successfully created ${role.toUpperCase()} account for ${fullName} (${email})!\n`);
}

main().catch((err) => {
  console.error("Unexpected error:", err);
  process.exit(1);
});
