import { NextResponse } from "next/server";

export async function forwardToEdgeFunction(
  request: Request,
  functionName: string,
  options: { method?: "GET" | "POST"; queryString?: string } = {}
) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey) {
    return NextResponse.json(
      { error: "missing_configuration", message: "Missing Supabase server configuration" },
      { status: 500 }
    );
  }

  const method = options.method || (request.method === "GET" ? "GET" : "POST");
  const targetUrl = `${supabaseUrl}/functions/v1/${functionName}${
    options.queryString ? `?${options.queryString}` : ""
  }`;

  const headers: Record<string, string> = {
    apikey: anonKey,
    Authorization: `Bearer ${anonKey}`,
  };

  if (method === "POST") {
    headers["Content-Type"] = "application/json";
  }

  // Preserve client IP headers so Edge Function rate limiting stays accurate per visitor
  const forwardHeaderNames = [
    "x-forwarded-for",
    "x-real-ip",
    "x-nf-client-connection-ip",
    "cf-connecting-ip",
  ];
  for (const h of forwardHeaderNames) {
    const val = request.headers.get(h);
    if (val) headers[h] = val;
  }

  const body = method === "POST" ? await request.text() : undefined;

  const upstream = await fetch(targetUrl, {
    method,
    headers,
    ...(body !== undefined ? { body } : {}),
    cache: "no-store",
  });

  const text = await upstream.text();
  let parsed: unknown;
  try {
    parsed = text ? JSON.parse(text) : {};
  } catch {
    parsed = { message: text };
  }

  return NextResponse.json(parsed, {
    status: upstream.status,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
