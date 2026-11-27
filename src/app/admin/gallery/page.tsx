"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Image as ImageIcon,
  Plus,
  Upload,
  Trash2,
  Eye,
  EyeOff,
  Edit3,
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  Loader2,
  AlertCircle,
  Sparkles,
  ExternalLink,
} from "lucide-react";

type GalleryCategory = "entry" | "decor" | "dining";
type GalleryAspect = "portrait" | "landscape" | "square";

interface GalleryPhotoItem {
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

const CATEGORY_OPTIONS: Array<{ value: GalleryCategory; label: string; labelHi: string }> = [
  { value: "entry", label: "Grand Entry", labelHi: "प्रवेश द्वार" },
  { value: "decor", label: "Selfie & Decor", labelHi: "सेल्फी व सजावट" },
  { value: "dining", label: "Feast & Catering", labelHi: "खान-पान व डाइनिंग" },
];

const ASPECT_OPTIONS: Array<{ value: GalleryAspect; label: string }> = [
  { value: "portrait", label: "Standard / Portrait Card" },
  { value: "landscape", label: "Wide / Landscape Card" },
];

/**
 * Downscales large mobile camera images cleanly on canvas before upload
 * so uploads are fast and page loads stay snappy.
 */
async function optimizeImageBeforeUpload(
  file: File
): Promise<{ file: File; detectedAspect: GalleryAspect }> {
  return new Promise((resolve) => {
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      const { naturalWidth: w, naturalHeight: h } = img;
      const detectedAspect: GalleryAspect = w > h * 1.15 ? "landscape" : "portrait";

      const maxDim = 1800;
      const needsResize = w > maxDim || h > maxDim || file.size > 1.8 * 1024 * 1024;

      if (!needsResize) {
        URL.revokeObjectURL(objectUrl);
        resolve({ file, detectedAspect });
        return;
      }

      const scale = Math.min(1, maxDim / Math.max(w, h));
      const targetW = Math.round(w * scale);
      const targetH = Math.round(h * scale);

      const canvas = document.createElement("canvas");
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        URL.revokeObjectURL(objectUrl);
        resolve({ file, detectedAspect });
        return;
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(objectUrl);
          if (!blob) {
            resolve({ file, detectedAspect });
            return;
          }
          const baseName = file.name.replace(/\.[^.]+$/, "");
          const optimizedFile = new File([blob], `${baseName}.jpg`, {
            type: "image/jpeg",
          });
          resolve({ file: optimizedFile, detectedAspect });
        },
        "image/jpeg",
        0.85
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({ file, detectedAspect: "portrait" });
    };

    img.src = objectUrl;
  });
}

export default function AdminGalleryPage() {
  const [items, setItems] = useState<GalleryPhotoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCat, setFilterCat] = useState<"all" | GalleryCategory>("all");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Add New Photo modal/drawer state
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [titleEn, setTitleEn] = useState("");
  const [titleHi, setTitleHi] = useState("");
  const [category, setCategory] = useState<GalleryCategory>("decor");
  const [aspect, setAspect] = useState<GalleryAspect>("portrait");
  const [uploading, setUploading] = useState(false);

  // Edit Photo modal state
  const [editingItem, setEditingItem] = useState<GalleryPhotoItem | null>(null);
  const [editTitleEn, setEditTitleEn] = useState("");
  const [editTitleHi, setEditTitleHi] = useState("");
  const [editCategory, setEditCategory] = useState<GalleryCategory>("decor");
  const [editAspect, setEditAspect] = useState<GalleryAspect>("portrait");
  const [savingEdit, setSavingEdit] = useState(false);

  const [busyId, setBusyId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadGallery = async () => {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/gallery", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load gallery");
      setItems(data.items || []);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to load gallery");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = async (file: File | null) => {
    if (!file) return;
    setErrorMsg("");
    if (previewUrl) URL.revokeObjectURL(previewUrl);

    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);

    const { file: optimized, detectedAspect } = await optimizeImageBeforeUpload(file);
    setSelectedFile(optimized);
    setAspect(detectedAspect);
  };

  const resetAddForm = () => {
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl("");
    setTitleEn("");
    setTitleHi("");
    setCategory("decor");
    setAspect("portrait");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleUploadPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setMessage("");

    if (!selectedFile) {
      setErrorMsg("कृपया पहले कोई फ़ोटो चुनें (Please select a photo).");
      return;
    }
    if (!titleEn.trim() && !titleHi.trim()) {
      setErrorMsg("कृपया फ़ोटो का नाम/विवरण लिखें (Please enter a title/caption).");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("titleEn", titleEn.trim() || titleHi.trim());
      formData.append("titleHi", titleHi.trim() || titleEn.trim());
      formData.append("category", category);
      formData.append("aspect", aspect);

      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      setItems(data.items || []);
      setMessage("नई फ़ोटो सफलतापूर्वक गैलरी में जोड़ दी गई है! (Photo added to gallery)");
      resetAddForm();
      setShowAddForm(false);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to upload photo");
    } finally {
      setUploading(false);
    }
  };

  const handleToggleActive = async (item: GalleryPhotoItem) => {
    setBusyId(item.id);
    setErrorMsg("");
    setMessage("");
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, active: !item.active }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setItems(data.items || []);
      setMessage(!item.active ? "फ़ोटो वेबसाइट पर लाइव कर दी गई।" : "फ़ोटो वेबसाइट से छिपा दी गई।");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to update visibility");
    } finally {
      setBusyId(null);
    }
  };

  const handleMove = async (id: string, direction: "up" | "down") => {
    setBusyId(id);
    setErrorMsg("");
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "move", direction }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Reorder failed");
      setItems(data.items || []);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to reorder");
    } finally {
      setBusyId(null);
    }
  };

  const openEditModal = (item: GalleryPhotoItem) => {
    setEditingItem(item);
    setEditTitleEn(item.alt.en);
    setEditTitleHi(item.alt.hi);
    setEditCategory(item.category);
    setEditAspect(item.aspect);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    setSavingEdit(true);
    setErrorMsg("");
    setMessage("");
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingItem.id,
          titleEn: editTitleEn.trim() || editTitleHi.trim(),
          titleHi: editTitleHi.trim() || editTitleEn.trim(),
          category: editCategory,
          aspect: editAspect,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setItems(data.items || []);
      setEditingItem(null);
      setMessage("फ़ोटो जानकारी अपडेट हो गई। (Photo updated)");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to update photo");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async (item: GalleryPhotoItem) => {
    const confirmed = window.confirm(
      `क्या आप वाकई "${item.alt.en}" फ़ोटो को हमेशा के लिए हटाना चाहते हैं?`
    );
    if (!confirmed) return;

    setBusyId(item.id);
    setErrorMsg("");
    setMessage("");
    try {
      const res = await fetch(`/api/admin/gallery?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Delete failed");
      setItems(data.items || []);
      setMessage("फ़ोटो गैलरी से हटा दी गई। (Photo deleted)");
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to delete photo");
    } finally {
      setBusyId(null);
    }
  };

  const filteredItems =
    filterCat === "all" ? items : items.filter((item) => item.category === filterCat);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b8893b] block">
            Website Showcase
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink flex items-center gap-2.5">
            <ImageIcon className="h-6 w-6 text-[#3e0c16]" />
            <span>Photo Gallery Manager</span>
          </h1>
          <p className="text-xs text-ink/60 mt-1">
            यहाँ से वेबसाइट की गैलरी में नई फ़ोटो जोड़ें, क्रम बदलें या हटाएँ।
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="/#gallery"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 bg-white px-4 py-2.5 text-xs font-semibold text-ink hover:bg-black/5 transition"
          >
            <span>Live Gallery देखें</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#3e0c16] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#5B1220] transition shadow-sm"
          >
            {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4 text-[#b8893b]" />}
            <span>{showAddForm ? "Close Form" : "नई फ़ोटो जोड़ें (Add Photo)"}</span>
          </button>
        </div>
      </div>

      {/* Feedback alerts */}
      {message && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-medium text-emerald-800 flex items-center gap-2">
          <Check className="h-4 w-4 shrink-0 text-emerald-700" />
          <span>{message}</span>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Upload / Add Photo Card */}
      {showAddForm && (
        <form
          onSubmit={handleUploadPhoto}
          className="rounded-2xl border border-[#b8893b]/40 bg-white p-5 sm:p-6 shadow-sm space-y-5 animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between border-b border-black/10 pb-3">
            <div>
              <h2 className="font-serif text-lg font-semibold text-ink">
                नई गैलरी फ़ोटो अपलोड करें (Upload New Photo)
              </h2>
              <p className="text-[11px] text-ink/60">
                फ़ोन या कंप्यूटर से फ़ोटो चुनें (JPG, PNG, WebP — Max 10MB)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: File Picker & Live Preview */}
            <div className="lg:col-span-5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,image/avif"
                onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                className="hidden"
                id="gallery-photo-upload"
              />

              <label
                htmlFor="gallery-photo-upload"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const dropped = e.dataTransfer.files?.[0] || null;
                  handleFileChange(dropped);
                }}
                className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed transition cursor-pointer overflow-hidden ${
                  previewUrl
                    ? "border-[#b8893b] bg-black/5 h-64"
                    : "border-black/20 bg-[#FAF5EC] hover:border-[#3e0c16]/50 h-64 p-6 text-center"
                }`}
              >
                {previewUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewUrl}
                      alt="Selected preview"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                      फ़ोटो बदलें (Change)
                    </span>
                  </>
                ) : (
                  <div className="space-y-2.5">
                    <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#3e0c16]/10 text-[#3e0c16]">
                      <Upload className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-semibold text-ink">
                      फ़ोटो चुनने के लिए यहाँ क्लिक करें
                    </p>
                    <p className="text-[11px] text-ink/55">
                      Tap to pick photo from gallery or drag & drop here
                    </p>
                  </div>
                )}
              </label>
            </div>

            {/* Right: Form Fields */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-ink/80 block mb-1.5">
                    Caption (English) *
                  </label>
                  <input
                    type="text"
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="e.g., Illuminated Wedding Mandap Stage"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm outline-none focus:border-[#3e0c16]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-ink/80 block mb-1.5">
                    शीर्षक (Hindi — Optional)
                  </label>
                  <input
                    type="text"
                    value={titleHi}
                    onChange={(e) => setTitleHi(e.target.value)}
                    placeholder="जैसे: सजा हुआ भव्य विवाह मंडप"
                    className="w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm outline-none focus:border-[#3e0c16]"
                  />
                </div>
              </div>

              {/* Category selector */}
              <div>
                <label className="text-xs font-semibold text-ink/80 block mb-1.5">
                  श्रेणी चुनें (Category)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {CATEGORY_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setCategory(opt.value)}
                      className={`rounded-xl border px-3 py-2.5 text-left transition ${
                        category === opt.value
                          ? "border-[#3e0c16] bg-[#3e0c16] text-white"
                          : "border-black/15 bg-[#FAF5EC]/50 text-ink hover:bg-[#FAF5EC]"
                      }`}
                    >
                      <span className="block text-xs font-semibold">{opt.label}</span>
                      <span
                        className={`block text-[10px] ${
                          category === opt.value ? "text-[#EFE0BE]" : "text-ink/55"
                        }`}
                      >
                        {opt.labelHi}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Aspect / Size selector */}
              <div>
                <label className="text-xs font-semibold text-ink/80 block mb-1.5">
                  कार्ड आकार (Card Size in Grid)
                </label>
                <div className="flex flex-wrap gap-2">
                  {ASPECT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setAspect(opt.value)}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                        aspect === opt.value
                          ? "border-[#b8893b] bg-[#FAF5EC] text-[#3e0c16] font-semibold"
                          : "border-black/15 bg-white text-ink/70 hover:bg-black/5"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    resetAddForm();
                    setShowAddForm(false);
                  }}
                  className="rounded-xl border border-black/15 px-4 py-2.5 text-xs font-semibold text-ink/70 hover:bg-black/5 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading || !selectedFile}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3e0c16] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5B1220] disabled:opacity-50 transition"
                >
                  {uploading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4 text-[#b8893b]" />
                  )}
                  <span>{uploading ? "Uploading..." : "गैलरी में जोड़ें (Publish Photo)"}</span>
                </button>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterCat("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              filterCat === "all"
                ? "bg-[#3e0c16] text-white"
                : "bg-[#FAF5EC] text-ink/75 hover:text-ink"
            }`}
          >
            All ({items.length})
          </button>
          {CATEGORY_OPTIONS.map((cat) => {
            const count = items.filter((i) => i.category === cat.value).length;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => setFilterCat(cat.value)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filterCat === cat.value
                    ? "bg-[#3e0c16] text-white"
                    : "bg-[#FAF5EC] text-ink/75 hover:text-ink"
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        <span className="text-[11px] text-ink/55">
          {items.filter((i) => i.active).length} visible on website
        </span>
      </div>

      {/* Photos Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20 text-ink/60 text-sm">
          <Loader2 className="h-5 w-5 animate-spin mr-2 text-[#b8893b]" />
          Loading gallery photos...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-black/15 bg-white p-12 text-center space-y-3">
          <ImageIcon className="h-10 w-10 text-ink/30 mx-auto" />
          <p className="text-sm font-semibold text-ink">कोई फ़ोटो नहीं मिली (No photos found)</p>
          <p className="text-xs text-ink/60">
            ऊपर &ldquo;नई फ़ोटो जोड़ें&rdquo; बटन पर क्लिक करके नई फ़ोटो अपलोड करें।
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const globalIndex = items.findIndex((i) => i.id === item.id);
            const catMeta = CATEGORY_OPTIONS.find((c) => c.value === item.category);
            const isBusy = busyId === item.id;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border bg-white overflow-hidden shadow-sm flex flex-col justify-between transition ${
                  item.active ? "border-black/10" : "border-amber-300 opacity-75"
                }`}
              >
                {/* Photo Thumbnail */}
                <div className="relative h-56 bg-[#FAF5EC] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.alt.en}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                      <Sparkles className="h-3 w-3 text-[#b8893b]" />
                      <span>{catMeta?.label || item.category}</span>
                    </span>

                    <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-ink uppercase">
                      {item.aspect === "landscape" ? "Wide" : "Portrait"}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                        item.active
                          ? "bg-emerald-600 text-white"
                          : "bg-amber-100 text-amber-800 border border-amber-300"
                      }`}
                    >
                      {item.active ? "Live" : "Hidden"}
                    </span>
                  </div>
                </div>

                {/* Captions */}
                <div className="p-4 space-y-1.5 flex-1">
                  <p className="text-sm font-semibold text-ink leading-snug line-clamp-2">
                    {item.alt.en}
                  </p>
                  <p className="text-xs text-ink/60 leading-snug line-clamp-2">
                    {item.alt.hi}
                  </p>
                </div>

                {/* Controls Footer */}
                <div className="border-t border-black/10 bg-[#FAF5EC]/50 px-3 py-2.5 flex items-center justify-between gap-2">
                  {/* Order Arrows */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={isBusy || globalIndex <= 0}
                      onClick={() => handleMove(item.id, "up")}
                      title="Move Earlier"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-black/10 bg-white text-ink/75 hover:bg-black/5 disabled:opacity-35 transition"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={isBusy || globalIndex === items.length - 1}
                      onClick={() => handleMove(item.id, "down")}
                      title="Move Later"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-black/10 bg-white text-ink/75 hover:bg-black/5 disabled:opacity-35 transition"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Show/Hide, Edit, Delete */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleToggleActive(item)}
                      title={item.active ? "Hide from website" : "Show on website"}
                      className="inline-flex items-center gap-1 rounded-lg border border-black/10 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-ink/80 hover:bg-black/5 transition"
                    >
                      {item.active ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5 text-amber-600" />
                          <span>Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5 text-emerald-600" />
                          <span>Show</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => openEditModal(item)}
                      title="Edit Caption / Category"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-black/10 bg-white text-ink/75 hover:bg-black/5 transition"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleDelete(item)}
                      title="Delete Photo"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 transition"
                    >
                      {isBusy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleSaveEdit}
            className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-xl space-y-4 animate-in fade-in zoom-in-95 duration-200"
          >
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <h3 className="font-serif text-lg font-semibold text-ink">
                Edit Photo Details
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="text-ink/50 hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label className="text-xs font-semibold text-ink/80 block mb-1">
                Caption (English)
              </label>
              <input
                type="text"
                required
                value={editTitleEn}
                onChange={(e) => setEditTitleEn(e.target.value)}
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm outline-none focus:border-[#3e0c16]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-ink/80 block mb-1">
                शीर्षक (Hindi)
              </label>
              <input
                type="text"
                value={editTitleHi}
                onChange={(e) => setEditTitleHi(e.target.value)}
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm outline-none focus:border-[#3e0c16]"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-ink/80 block mb-1">
                Category
              </label>
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value as GalleryCategory)}
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm bg-white outline-none focus:border-[#3e0c16]"
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label} ({c.labelHi})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-ink/80 block mb-1">
                Card Size
              </label>
              <select
                value={editAspect}
                onChange={(e) => setEditAspect(e.target.value as GalleryAspect)}
                className="w-full rounded-xl border border-black/15 px-3 py-2 text-sm bg-white outline-none focus:border-[#3e0c16]"
              >
                {ASPECT_OPTIONS.map((a) => (
                  <option key={a.value} value={a.value}>
                    {a.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-xl border border-black/15 px-4 py-2 text-xs font-semibold text-ink/70 hover:bg-black/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#3e0c16] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B1220] disabled:opacity-50"
              >
                {savingEdit && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Save Changes</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
