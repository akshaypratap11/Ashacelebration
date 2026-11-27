"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Inbox,
  Calendar,
  Image as ImageIcon,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Shield,
  Clock,
} from "lucide-react";
import { useStaff } from "@/lib/auth/StaffContext";
import { Can } from "./Can";

const NAV_ITEMS = [
  { href: "/admin", label: "Requests Inbox", icon: Inbox, exact: true },
  { href: "/admin/calendar", label: "Availability Calendar", icon: Calendar, exact: false },
  { href: "/admin/gallery", label: "Photo Gallery", icon: ImageIcon, exact: false },
  { href: "/admin/staff", label: "Staff Team", icon: Users, exact: false, ownerOnly: true },
  { href: "/admin/settings", label: "Settings & Rooms", icon: Settings, exact: false, managerOnly: true },
];

export function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, profile, loading, signOut } = useStaff();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If on login page, render full-screen clean without admin chrome
  if (pathname === "/admin/login") {
    return <div className="min-h-screen bg-[#FAF5EC]">{children}</div>;
  }

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-[#F4EFE8] flex flex-col lg:flex-row text-ink">
      {/* Desktop Sidebar (Left Rail) */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col justify-between border-r border-black/10 bg-white p-5">
        <div className="space-y-6">
          {/* Brand Wordmark */}
          <div className="pb-4 border-b border-black/10">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b8893b] block">
              Staff Portal
            </span>
            <h1 className="font-serif text-xl font-semibold text-ink mt-0.5">
              Asha Celebration
            </h1>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1" aria-label="Admin Navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href, item.exact);
              const Icon = item.icon;

              const linkElement = (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#3e0c16] text-white"
                      : "text-ink/75 hover:bg-black/5 hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );

              if (item.ownerOnly) {
                return (
                  <Can key={item.href} role="owner">
                    {linkElement}
                  </Can>
                );
              }

              if (item.managerOnly) {
                return (
                  <Can key={item.href} role="manager">
                    {linkElement}
                  </Can>
                );
              }

              return linkElement;
            })}
          </nav>
        </div>

        {/* User Card & Bottom Actions */}
        <div className="pt-4 border-t border-black/10 space-y-3">
          {profile && (
            <div className="rounded-xl border border-black/10 bg-[#FAF5EC] p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ink truncate">
                  {profile.full_name || user?.email}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    profile.role === "owner"
                      ? "bg-[#b8893b]/20 text-[#b8893b] border border-[#b8893b]/30"
                      : profile.role === "manager"
                      ? "bg-[#3e0c16]/10 text-[#3e0c16] border border-[#3e0c16]/20"
                      : "bg-black/5 text-ink/70 border border-black/10"
                  }`}
                >
                  {profile.role}
                </span>
              </div>
              <p className="text-[11px] text-ink/60 truncate mt-0.5">{user?.email}</p>
            </div>
          )}

          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 text-xs text-ink/60 hover:text-ink transition py-1"
            >
              <span>View Site</span>
              <ExternalLink className="h-3 w-3" />
            </Link>

            <button
              onClick={() => signOut()}
              className="flex items-center gap-1.5 text-xs font-semibold text-red-700 hover:text-red-900 transition py-1 px-2 rounded-lg hover:bg-red-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header Bar */}
      <div className="lg:hidden flex items-center justify-between border-b border-black/10 bg-white px-5 py-3.5 sticky top-0 z-40">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b8893b] block">
            Staff Portal
          </span>
          <span className="font-serif text-lg font-semibold text-ink">Asha Celebration</span>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="grid h-9 w-9 place-items-center rounded-xl border border-black/10 text-ink"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[57px] bottom-0 z-50 bg-[#FAF5EC] p-5 flex flex-col justify-between animate-in fade-in duration-200">
          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href, item.exact);
              const Icon = item.icon;

              const linkElement = (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-[#3e0c16] text-white"
                      : "text-ink/80 hover:bg-black/5 hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              );

              if (item.ownerOnly) {
                return (
                  <Can key={item.href} role="owner">
                    {linkElement}
                  </Can>
                );
              }

              if (item.managerOnly) {
                return (
                  <Can key={item.href} role="manager">
                    {linkElement}
                  </Can>
                );
              }

              return linkElement;
            })}
          </nav>

          <div className="pt-4 border-t border-black/10 space-y-3">
            {profile && (
              <div className="rounded-xl border border-black/10 bg-white p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink">
                    {profile.full_name || user?.email}
                  </span>
                  <span className="rounded-full bg-[#b8893b]/20 px-2 py-0.5 text-[10px] font-bold uppercase text-[#b8893b]">
                    {profile.role}
                  </span>
                </div>
                <p className="text-xs text-ink/60 mt-0.5">{user?.email}</p>
              </div>
            )}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                signOut();
              }}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-red-50 border border-red-200 py-2.5 text-xs font-semibold text-red-800"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Pane */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  );
}
