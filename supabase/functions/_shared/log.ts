// supabase/functions/_shared/log.ts

export function logEvent(data: {
  action: string;
  status: number;
  errorType?: string;
  ref?: string;
  kind?: string;
}) {
  // Never log names, phones, emails or messages
  console.log(
    JSON.stringify({
      timestamp: new Date().toISOString(),
      action: data.action,
      status: data.status,
      errorType: data.errorType || undefined,
      ref: data.ref || undefined,
      kind: data.kind || undefined,
    })
  );
}
