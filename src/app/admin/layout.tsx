import React from "react";
import type { Metadata } from "next";
import { StaffProvider } from "@/lib/auth/StaffContext";
import { AdminLayoutClient } from "@/components/admin/AdminLayoutClient";
import { cormorant, dmSans } from "@/app/fonts";
import "@/app/globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Staff Portal | Asha Celebration",
  description: "Staff management dashboard for booking requests and scheduling.",
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF5EC] text-ink antialiased selection:bg-[#EFE0BE] selection:text-[#3e0c16]">
        <StaffProvider>
          <AdminLayoutClient>{children}</AdminLayoutClient>
        </StaffProvider>
      </body>
    </html>
  );
}
