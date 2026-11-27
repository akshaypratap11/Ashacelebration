"use client";

import React from "react";
import { useStaff, type StaffRole } from "@/lib/auth/StaffContext";

interface CanProps {
  role: StaffRole;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const ROLE_RANK: Record<StaffRole, number> = {
  owner: 3,
  manager: 2,
  staff: 1,
};

export function Can({ role, children, fallback = null }: CanProps) {
  const { profile, loading } = useStaff();

  if (loading || !profile || !profile.active) {
    return <>{fallback}</>;
  }

  const userRank = ROLE_RANK[profile.role] || 0;
  const requiredRank = ROLE_RANK[role] || 0;

  if (userRank >= requiredRank) {
    return <>{children}</>;
  }

  return <>{fallback}</>;
}
