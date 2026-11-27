"use client";

import React, { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Can } from "@/components/admin/Can";
import { useStaff, type StaffRole } from "@/lib/auth/StaffContext";
import {
  Users,
  UserPlus,
  Shield,
  CheckCircle,
  XCircle,
  Loader2,
  AlertCircle,
  Lock,
} from "lucide-react";

interface StaffRow {
  id: string;
  full_name: string;
  role: StaffRole;
  active: boolean;
  created_at: string;
}

export default function AdminStaffPage() {
  const { profile } = useStaff();
  const [staffList, setStaffList] = useState<StaffRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<StaffRole>("staff");
  const [creating, setCreating] = useState(false);
  const [formError, setFormError] = useState("");

  const supabase = createClient();

  const loadStaff = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: true });

      if (!error && data) {
        setStaffList(data as StaffRow[]);
      }
    } catch (err) {
      console.error("Error loading staff:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStaff();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleActive = async (targetId: string, currentStatus: boolean) => {
    if (targetId === profile?.id) {
      alert("You cannot deactivate your own account.");
      return;
    }

    try {
      const { error } = await supabase
        .from("profiles")
        .update({ active: !currentStatus })
        .eq("id", targetId);

      if (!error) {
        setStaffList((prev) =>
          prev.map((s) => (s.id === targetId ? { ...s, active: !currentStatus } : s))
        );
      }
    } catch (err) {
      console.error("Error toggling active status:", err);
    }
  };

  const handleCreateStaff = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setFormError("");

    try {
      const res = await fetch("/api/admin/staff", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password, role }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to create staff account.");
      }

      setModalOpen(false);
      setFullName("");
      setEmail("");
      setPassword("");
      setRole("staff");
      await loadStaff();
    } catch (err: any) {
      setFormError(err.message || "Something went wrong.");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
            Staff Team Management
          </h2>
          <p className="text-xs text-ink/70 mt-1">
            Manage owner, manager, and receptionist permissions and access.
          </p>
        </div>

        <Can role="owner">
          <button
            onClick={() => setModalOpen(true)}
            className="rounded-xl bg-[#3e0c16] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#5B1220] flex items-center gap-1.5 shadow-none"
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Add Staff Member</span>
          </button>
        </Can>
      </div>

      {/* Staff Table */}
      <div className="rounded-2xl border border-black/10 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF5EC] border-b border-black/10 text-[11px] uppercase tracking-wider text-ink/70">
              <tr>
                <th className="py-3 px-4 font-semibold">Full Name</th>
                <th className="py-3 px-4 font-semibold">Role</th>
                <th className="py-3 px-4 font-semibold">Account Status</th>
                <th className="py-3 px-4 font-semibold">Created Date</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-xs text-ink/60">
                    Loading staff profiles...
                  </td>
                </tr>
              ) : staffList.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-xs text-ink/60">
                    No staff members found.
                  </td>
                </tr>
              ) : (
                staffList.map((s) => {
                  const isCurrent = s.id === profile?.id;
                  return (
                    <tr key={s.id} className="hover:bg-[#FAF5EC]/40 h-10 transition">
                      <td className="py-3 px-4 font-semibold text-ink">
                        <span>{s.full_name}</span>
                        {isCurrent && (
                          <span className="ml-2 text-[10px] text-[#b8893b] font-normal">
                            (You)
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            s.role === "owner"
                              ? "bg-[#b8893b]/20 text-[#b8893b] border border-[#b8893b]/30"
                              : s.role === "manager"
                              ? "bg-[#3e0c16]/10 text-[#3e0c16] border border-[#3e0c16]/20"
                              : "bg-black/5 text-ink/70 border border-black/10"
                          }`}
                        >
                          {s.role}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {s.active ? (
                          <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold text-[11px]">
                            <CheckCircle className="h-3 w-3 text-emerald-600" />
                            <span>Active</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-zinc-500 font-semibold text-[11px]">
                            <XCircle className="h-3 w-3 text-zinc-400" />
                            <span>Disabled</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-ink/70">
                        {new Date(s.created_at).toLocaleDateString("en-IN")}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Can role="owner">
                          {!isCurrent && (
                            <button
                              onClick={() => handleToggleActive(s.id, s.active)}
                              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold border transition ${
                                s.active
                                  ? "border-red-200 text-red-700 hover:bg-red-50"
                                  : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                              }`}
                            >
                              {s.active ? "Deactivate" : "Activate"}
                            </button>
                          )}
                        </Can>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE STAFF MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-black/10 pb-3">
              <h3 className="font-serif text-lg font-semibold text-ink">
                Add New Staff Member
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-ink/60 hover:text-ink text-sm">
                ✕
              </button>
            </div>

            {formError && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleCreateStaff} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16]"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="rahul@ashacelebration.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16]"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  Initial Password
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16]"
                />
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-ink/75 mb-1">
                  Role & Permissions
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as StaffRole)}
                  className="w-full rounded-xl border border-black/15 p-2.5 outline-none focus:border-[#3e0c16]"
                >
                  <option value="staff">Staff (View requests, add notes, update workflow)</option>
                  <option value="manager">Manager (Can confirm bookings & block calendar)</option>
                  <option value="owner">Owner (Full administrative rights & manage staff)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-black/15 px-4 py-2 font-medium text-ink hover:bg-black/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="rounded-xl bg-[#3e0c16] px-5 py-2 font-semibold text-white hover:bg-[#5B1220] flex items-center gap-1.5 disabled:opacity-50"
                >
                  {creating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <UserPlus className="h-3.5 w-3.5" />}
                  <span>Create Account</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
