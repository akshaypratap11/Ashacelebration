"use client";

import React, { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Can } from "@/components/admin/Can";
import { Settings, Bed, Clock, ShieldCheck, Check, Loader2, AlertCircle } from "lucide-react";

interface RoomType {
  id: string;
  slug: string;
  total_rooms: number;
  max_adults: number;
  max_children: number;
  active: boolean;
}

export default function AdminSettingsPage() {
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([]);
  const [lapseDays, setLapseDays] = useState("30");
  const [loading, setLoading] = useState(true);
  const [savingRooms, setSavingRooms] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const supabase = createClient();

  const loadSettingsData = async () => {
    setLoading(true);
    try {
      // 1. Fetch room types
      const { data: rtData } = await supabase.from("room_types").select("*");
      if (rtData) setRoomTypes(rtData as RoomType[]);

      // 2. Fetch lapse days
      const { data: setRow } = await supabase
        .from("app_settings")
        .select("value")
        .eq("key", "lapse_days")
        .single();
      if (setRow) setLapseDays(setRow.value);
    } catch (err) {
      console.error("Error loading settings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettingsData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUpdateRoom = async (slug: string, field: keyof RoomType, value: any) => {
    setRoomTypes((prev) =>
      prev.map((r) => (r.slug === slug ? { ...r, [field]: value } : r))
    );
  };

  const handleSaveRooms = async () => {
    setSavingRooms(true);
    setMessage("");
    setErrorMsg("");

    try {
      for (const r of roomTypes) {
        const { error } = await supabase
          .from("room_types")
          .update({
            total_rooms: r.total_rooms,
            max_adults: r.max_adults,
            max_children: r.max_children,
            active: r.active,
          })
          .eq("slug", r.slug);

        if (error) throw error;
      }
      setMessage("Room inventory successfully updated.");
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to update rooms.");
    } finally {
      setSavingRooms(false);
    }
  };

  const handleSaveLapseDays = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setMessage("");
    setErrorMsg("");

    try {
      const { error } = await supabase
        .from("app_settings")
        .upsert({ key: "lapse_days", value: lapseDays });

      if (error) throw error;
      setMessage("General settings updated.");
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to update settings.");
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
          Property Settings & Rooms
        </h2>
        <p className="text-xs text-ink/70 mt-1">
          Configure room inventory capacities and general auto-lapse parameters.
        </p>
      </div>

      {message && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-800 flex items-center gap-2">
          <Check className="h-4 w-4 text-emerald-600" />
          <span>{message}</span>
        </div>
      )}

      {errorMsg && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Room Inventory Bento */}
      <div className="rounded-2xl border border-black/10 bg-white p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <div>
            <h3 className="font-serif text-lg font-semibold text-ink flex items-center gap-2">
              <Bed className="h-5 w-5 text-[#b8893b]" />
              <span>Hotel Room Inventory</span>
            </h3>
            <p className="text-xs text-ink/60 mt-0.5">
              Defines concurrency limits for online hotel room booking requests.
            </p>
          </div>

          <Can role="manager">
            <button
              onClick={handleSaveRooms}
              disabled={savingRooms || loading}
              className="rounded-xl bg-[#3e0c16] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B1220] transition disabled:opacity-50 flex items-center gap-1.5"
            >
              {savingRooms ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
              <span>Save Room Inventory</span>
            </button>
          </Can>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roomTypes.map((rt) => (
            <div key={rt.slug} className="rounded-xl border border-black/10 bg-[#FAF5EC]/50 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-serif text-base font-semibold text-ink capitalize">
                  {rt.slug.replace("-", " ")}
                </span>
                <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rt.active}
                    onChange={(e) => handleUpdateRoom(rt.slug, "active", e.target.checked)}
                    className="rounded border-black/20 text-[#3e0c16] focus:ring-0"
                  />
                  <span>Active</span>
                </label>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-xs">
                <div>
                  <label className="block text-[11px] font-semibold text-ink/70 mb-1">
                    Total Rooms
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={rt.total_rooms}
                    onChange={(e) =>
                      handleUpdateRoom(rt.slug, "total_rooms", parseInt(e.target.value) || 0)
                    }
                    className="w-full rounded-lg border border-black/15 bg-white p-2 text-xs outline-none focus:border-[#3e0c16]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-ink/70 mb-1">
                    Max Adults
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={rt.max_adults}
                    onChange={(e) =>
                      handleUpdateRoom(rt.slug, "max_adults", parseInt(e.target.value) || 1)
                    }
                    className="w-full rounded-lg border border-black/15 bg-white p-2 text-xs outline-none focus:border-[#3e0c16]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-ink/70 mb-1">
                    Max Children
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={rt.max_children}
                    onChange={(e) =>
                      handleUpdateRoom(rt.slug, "max_children", parseInt(e.target.value) || 0)
                    }
                    className="w-full rounded-lg border border-black/15 bg-white p-2 text-xs outline-none focus:border-[#3e0c16]"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* General Settings Bento */}
      <div className="rounded-2xl border border-black/10 bg-white p-6 space-y-4">
        <h3 className="font-serif text-lg font-semibold text-ink border-b border-black/10 pb-3 flex items-center gap-2">
          <Clock className="h-5 w-5 text-[#b8893b]" />
          <span>Auto-Lapse Policy</span>
        </h3>

        <form onSubmit={handleSaveLapseDays} className="space-y-4 max-w-md text-xs">
          <div>
            <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1.5">
              Unconfirmed Request Lapse Period (Days)
            </label>
            <input
              type="number"
              min={1}
              max={365}
              value={lapseDays}
              onChange={(e) => setLapseDays(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-white p-2.5 outline-none focus:border-[#3e0c16]"
            />
            <p className="text-[11px] text-ink/60 mt-1">
              Requests that remain unconfirmed for this many days will automatically transition to &apos;lapsed&apos;.
            </p>
          </div>

          <Can role="manager">
            <button
              type="submit"
              disabled={savingSettings || loading}
              className="rounded-xl bg-[#3e0c16] px-5 py-2 text-xs font-semibold text-white hover:bg-[#5B1220] transition disabled:opacity-50 flex items-center gap-1.5"
            >
              {savingSettings ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
              <span>Save Policy</span>
            </button>
          </Can>
        </form>
      </div>
    </div>
  );
}
