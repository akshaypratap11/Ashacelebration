// In-memory rate limiter (replace with Upstash Redis in production)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function limited(key: string, max = 5, windowMs = 60000): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  if (entry.count >= max) {
    return true;
  }

  entry.count += 1;
  return false;
}
