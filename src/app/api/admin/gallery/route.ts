import { NextResponse } from "next/server";
import {
  ensureGalleryBucket,
  GALLERY_BUCKET,
  getServiceSupabase,
  readGalleryItems,
  verifyActiveStaff,
  writeGalleryItems,
  type GalleryAspect,
  type GalleryCategory,
  type GalleryPhotoItem,
} from "@/lib/gallery-server";

export const dynamic = "force-dynamic";

const ALLOWED_CATEGORIES: GalleryCategory[] = ["entry", "decor", "dining"];
const ALLOWED_ASPECTS: GalleryAspect[] = ["portrait", "landscape", "square"];
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

function getFileExtension(fileName: string, mimeType: string): string {
  const fromMime: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/avif": "avif",
  };
  if (fromMime[mimeType]) return fromMime[mimeType];
  const parts = fileName.split(".");
  return parts.length > 1 ? parts.pop()!.toLowerCase().replace(/[^a-z0-9]/g, "") : "jpg";
}

export async function GET() {
  try {
    const staff = await verifyActiveStaff();
    if (!staff) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const items = await readGalleryItems();
    return NextResponse.json({ items }, { headers: { "Cache-Control": "no-store" } });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const staff = await verifyActiveStaff();
    if (!staff) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const contentType = request.headers.get("content-type") || "";
    const admin = getServiceSupabase();

    let src = "";
    let storagePath: string | undefined;
    let titleEn = "";
    let titleHi = "";
    let category: GalleryCategory = "decor";
    let aspect: GalleryAspect = "portrait";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file") as File | null;
      titleEn = String(formData.get("titleEn") || "").trim();
      titleHi = String(formData.get("titleHi") || "").trim();
      const rawCategory = String(formData.get("category") || "decor") as GalleryCategory;
      const rawAspect = String(formData.get("aspect") || "portrait") as GalleryAspect;

      if (ALLOWED_CATEGORIES.includes(rawCategory)) category = rawCategory;
      if (ALLOWED_ASPECTS.includes(rawAspect)) aspect = rawAspect;

      if (!file || file.size === 0) {
        return NextResponse.json({ error: "Please select a photo to upload." }, { status: 400 });
      }
      if (!ALLOWED_MIME_TYPES.has(file.type)) {
        return NextResponse.json(
          { error: "Unsupported format. Please upload JPG, PNG, WebP, or AVIF." },
          { status: 400 }
        );
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        return NextResponse.json(
          { error: "File is too large. Maximum size is 10MB." },
          { status: 400 }
        );
      }

      await ensureGalleryBucket(admin);
      const ext = getFileExtension(file.name, file.type);
      const uniqueName = `photos/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const arrayBuffer = await file.arrayBuffer();

      const { error: uploadErr } = await admin.storage
        .from(GALLERY_BUCKET)
        .upload(uniqueName, Buffer.from(arrayBuffer), {
          contentType: file.type,
          cacheControl: "31536000",
          upsert: false,
        });

      if (uploadErr) {
        return NextResponse.json(
          { error: uploadErr.message || "Failed to upload photo to storage." },
          { status: 500 }
        );
      }

      const { data: pubData } = admin.storage.from(GALLERY_BUCKET).getPublicUrl(uniqueName);
      src = pubData.publicUrl;
      storagePath = uniqueName;
    } else {
      const body = await request.json();
      src = String(body.src || "").trim();
      titleEn = String(body.titleEn || "").trim();
      titleHi = String(body.titleHi || "").trim();
      if (ALLOWED_CATEGORIES.includes(body.category)) category = body.category;
      if (ALLOWED_ASPECTS.includes(body.aspect)) aspect = body.aspect;

      if (!src) {
        return NextResponse.json({ error: "Image source is required." }, { status: 400 });
      }
    }

    if (!titleEn && !titleHi) {
      return NextResponse.json(
        { error: "Please enter a photo title or caption." },
        { status: 400 }
      );
    }

    const newItem: GalleryPhotoItem = {
      id: `g-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      src,
      ...(storagePath ? { storagePath } : {}),
      alt: {
        en: titleEn || titleHi,
        hi: titleHi || titleEn,
      },
      category,
      aspect,
      active: true,
      createdAt: new Date().toISOString(),
    };

    const currentItems = await readGalleryItems();
    const updatedItems = [newItem, ...currentItems];
    await writeGalleryItems(updatedItems);

    return NextResponse.json({ item: newItem, items: updatedItems }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to add gallery photo";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const staff = await verifyActiveStaff();
    if (!staff) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { id, action } = body;
    if (!id) {
      return NextResponse.json({ error: "Photo id is required." }, { status: 400 });
    }

    const currentItems = await readGalleryItems();
    const idx = currentItems.findIndex((item) => item.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Photo not found." }, { status: 404 });
    }

    const updatedItems = [...currentItems];

    if (action === "move" && (body.direction === "up" || body.direction === "down")) {
      const targetIdx = body.direction === "up" ? idx - 1 : idx + 1;
      if (targetIdx >= 0 && targetIdx < updatedItems.length) {
        const [moved] = updatedItems.splice(idx, 1);
        updatedItems.splice(targetIdx, 0, moved);
      }
    } else {
      const existing = updatedItems[idx];
      const nextEn =
        typeof body.titleEn === "string" ? body.titleEn.trim() : existing.alt.en;
      const nextHi =
        typeof body.titleHi === "string" ? body.titleHi.trim() : existing.alt.hi;

      updatedItems[idx] = {
        ...existing,
        alt: {
          en: nextEn || nextHi || existing.alt.en,
          hi: nextHi || nextEn || existing.alt.hi,
        },
        category: ALLOWED_CATEGORIES.includes(body.category)
          ? body.category
          : existing.category,
        aspect: ALLOWED_ASPECTS.includes(body.aspect) ? body.aspect : existing.aspect,
        active: typeof body.active === "boolean" ? body.active : existing.active,
      };
    }

    await writeGalleryItems(updatedItems);
    return NextResponse.json({ items: updatedItems });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update gallery photo";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const staff = await verifyActiveStaff();
    if (!staff) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(request.url);
    let id = url.searchParams.get("id");
    if (!id) {
      const body = await request.json().catch(() => ({}));
      id = body.id;
    }

    if (!id) {
      return NextResponse.json({ error: "Photo id is required." }, { status: 400 });
    }

    const currentItems = await readGalleryItems();
    const target = currentItems.find((item) => item.id === id);
    if (!target) {
      return NextResponse.json({ error: "Photo not found." }, { status: 404 });
    }

    if (target.storagePath) {
      try {
        const admin = getServiceSupabase();
        await admin.storage.from(GALLERY_BUCKET).remove([target.storagePath]);
      } catch (err) {
        console.error("Failed removing file from storage:", err);
      }
    }

    const updatedItems = currentItems.filter((item) => item.id !== id);
    await writeGalleryItems(updatedItems);

    return NextResponse.json({ items: updatedItems });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to delete gallery photo";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
