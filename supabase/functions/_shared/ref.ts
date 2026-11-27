// supabase/functions/_shared/ref.ts

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateRef(kind: string): string {
  const prefix = kind === "hotel" ? "AR-" : "AC-";
  let random = "";
  for (let i = 0; i < 6; i++) {
    random += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
  }
  return `${prefix}${random}`;
}
