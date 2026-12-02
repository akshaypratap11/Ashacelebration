// supabase/functions/_shared/cors.ts

export function getCorsHeaders(req?: Request): HeadersInit {
  const allowed = (Deno.env.get("ALLOWED_ORIGINS") || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const origin = req?.headers.get("origin") || "";
  const isDev = (Deno.env.get("ENVIRONMENT") || "development") === "development";

  let allowOrigin = "*";
  if (origin) {
    if (
      allowed.includes(origin) ||
      origin.endsWith(".netlify.app") ||
      (isDev && (origin.startsWith("http://localhost:") || origin.startsWith("http://127.0.0.1:")))
    ) {
      allowOrigin = origin;
    } else if (allowed.length > 0) {
      allowOrigin = allowed[0];
    }
  }

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type, x-webhook-secret, x-cron-secret",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS, PUT, DELETE",
  };
}

export function handleCors(req: Request): Response | null {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: getCorsHeaders(req),
    });
  }
  return null;
}
