"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  BookmarkCheck,
  BedDouble,
  LogOut,
  ExternalLink,
  PlusCircle,
} from "lucide-react";
import { signOut } from "next-auth/react";

interface AdminSidebarProps {
  onOpenOfflineModal?: () => void;
}

export function AdminSidebar({ onOpenOfflineModal }: AdminSidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Bookings & Requests", href: "/admin/bookings", icon: BookmarkCheck },
    { label: "Venue Calendar", href: "/admin/calendar", icon: CalendarDays },
    { label: "Hotel Rooms (16)", href: "/admin/rooms", icon: BedDouble },
  ];

  return (
    <aside className="w-64 bg-[#181615] text-[#FAF7EE] flex flex-col justify-between border-r border-gold-500/20 shrink-0 min-h-screen">
      <div>
        {/* Brand header */}
        <div className="p-6 border-b border-gold-500/20">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full border border-gold-400 flex items-center justify-center bg-gold-500/10 text-gold-400 font-bold text-sm">
              AC
            </div>
            <div>
              <div className="font-heading text-base font-bold text-gold-300">
                Asha Celebration
              </div>
              <div className="text-[10px] uppercase tracking-wider text-gold-500 font-semibold">
                Staff Admin Portal
              </div>
            </div>
          </Link>
        </div>

        {/* Offline Quick Action Button */}
        {onOpenOfflineModal && (
          <div className="px-4 pt-5">
            <button
              onClick={onOpenOfflineModal}
              className="w-full flex items-center justify-center gap-2 p-2.5 rounded-sm bg-gradient-to-r from-gold-600 to-gold-500 text-ink-950 font-bold text-xs shadow-md hover:from-gold-500 hover:to-gold-400 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Offline Walk-in Booking</span>
            </button>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="p-4 space-y-1.5 mt-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-sm text-xs font-semibold tracking-wide transition-all ${
                  isActive
                    ? "bg-gold-500/15 text-gold-300 border-l-2 border-gold-400"
                    : "text-ivory-200/70 hover:text-gold-200 hover:bg-white/5"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-gold-400" : "text-ivory-200/50"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Tools */}
      <div className="p-4 border-t border-gold-500/20 space-y-2">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 text-xs text-ivory-200/60 hover:text-gold-300 transition-colors"
        >
          <span>View Public Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-crimson-400 hover:bg-crimson-950/40 rounded-sm transition-colors text-left font-medium"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
