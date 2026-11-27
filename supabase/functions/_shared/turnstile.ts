// supabase/functions/_shared/turnstile.ts

export async function verifyTurnstile(
  token?: string,
  remoteIp?: string
): Promise<boolean> {
  const secret = Deno.env.get("TURNSTILE_SECRET_KEY");
  const env = (Deno.env.get("ENVIRONMENT") || "development").toLowerCase();

  // If secret is not set: skip only when environment is development, otherwise reject
  if (!secret) {
    if (env === "development") {
      return true;
    }
    return false;
  }

  if (!token) {
    return false;
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secret);
    formData.append("response", token);
    if (remoteIp) {
      formData.append("remoteip", remoteIp);
    }

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    });

    if (!res.ok) {
      return false;
    }

    const outcome = await res.json();
    return outcome.success === true;
  } catch (err) {
    console.error("Turnstile verification error:", err);
    return false;
  }
}
