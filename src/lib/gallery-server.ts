import { createClient as createSupabaseAdmin } from "@supabase/supabase-js";
import { createClient as createServerClient } from "@/lib/supabase/server";
import { galleryItems } from "@/content/site";

export type GalleryCategory = "entry" | "decor" | "dining";
export type GalleryAspect = "portrait" | "landscape" | "square";

export interface GalleryPhotoItem {
  id: string;
  src: string;
  storagePath?: string;
  alt: { en: string; hi: string };
  category: GalleryCategory;
  aspect: GalleryAspect;
  active: boolean;
  featured?: boolean;
  createdAt?: string;
}

const GALLERY_SETTINGS_KEY = "gallery_photos";
export const GALLERY_BUCKET = "gallery";
const MANIFEST_PATH = "manifest.json";

export function getDefaultGalleryItems(): GalleryPhotoItem[] {
  return galleryItems.map((item) => ({
    ...item,
    active: true,
  }));
}

export function getServiceSupabase() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Server configuration missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  }
  return createSupabaseAdmin(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function verifyActiveStaff() {
  const supabase = await createServerClient();
  const {
    data: { user },
    error: userErr,
  } = await supabase.auth.getUser();

  if (userErr || !user) return null;

  const { data: profile, error: profErr } = await supabase
    .from("profiles")
    .select("id, full_name, role, active")
    .eq("id", user.id)
    .single();

  if (
    profErr ||
    !profile ||
    !profile.active ||
    !["owner", "manager", "staff"].includes(profile.role)
  ) {
    return null;
  }

  return { user, profile };
}

export async function readGalleryItems(): Promise<GalleryPhotoItem[]> {
  try {
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (serviceRoleKey) {
      const admin = getServiceSupabase();
      const { data, error } = await admin
        .from("app_settings")
        .select("value")
        .eq("key", GALLERY_SETTINGS_KEY)
        .maybeSingle();

      if (!error && data?.value) {
        const parsed = JSON.parse(data.value);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => ({
            ...item,
            active: item.active !== false,
          }));
        }
      }
    }
  } catch (err) {
    console.error("Failed reading gallery from app_settings:", err);
  }

  // Fallback to public manifest.json in Supabase Storage
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (supabaseUrl) {
      const res = await fetch(
        `${supabaseUrl}/storage/v1/object/public/${GALLERY_BUCKET}/${MANIFEST_PATH}?t=${Date.now()}`,
        { cache: "no-store" }
      );
      if (res.ok) {
        const parsed = await res.json();
        if (Array.isArray(parsed)) {
          return parsed.map((item) => ({
            ...item,
            active: item.active !== false,
          }));
        }
      }
    }
  } catch {
    // Fallback cleanly to built-in default gallery items
  }

  return getDefaultGalleryItems();
}

export async function writeGalleryItems(items: GalleryPhotoItem[]): Promise<void> {
  const admin = getServiceSupabase();
  const serialized = JSON.stringify(items);

  const { error: dbError } = await admin
    .from("app_settings")
    .upsert({ key: GALLERY_SETTINGS_KEY, value: serialized }, { onConflict: "key" });

  if (dbError) {
    throw new Error(dbError.message);
  }

  // Also mirror manifest.json to public storage bucket for fast CDN fallback
  try {
    await ensureGalleryBucket(admin);
    await admin.storage
      .from(GALLERY_BUCKET)
      .upload(MANIFEST_PATH, Buffer.from(serialized, "utf-8"), {
        contentType: "application/json",
        cacheControl: "0",
        upsert: true,
      });
  } catch (err) {
    console.error("Warning syncing gallery manifest.json:", err);
  }
}

export async function ensureGalleryBucket(
  admin: ReturnType<typeof getServiceSupabase>
): Promise<void> {
  const { data: buckets } = await admin.storage.listBuckets();
  const exists = buckets?.some((b) => b.id === GALLERY_BUCKET || b.name === GALLERY_BUCKET);
  if (!exists) {
    await admin.storage.createBucket(GALLERY_BUCKET, {
      public: true,
      fileSizeLimit: 10485760,
      allowedMimeTypes: [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp",
        "image/avif",
        "application/json",
      ],
    });
  }
}
