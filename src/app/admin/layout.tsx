"use client";

import React, { useState } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { OfflineBookingModal } from "@/components/admin/OfflineBookingModal";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [offlineModalOpen, setOfflineModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-ink-900 flex flex-col md:flex-row">
      <AdminSidebar onOpenOfflineModal={() => setOfflineModalOpen(true)} />

      <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full overflow-y-auto">
        {children}
      </main>

      <OfflineBookingModal
        isOpen={offlineModalOpen}
        onClose={() => setOfflineModalOpen(false)}
      />
    </div>
  );
}
