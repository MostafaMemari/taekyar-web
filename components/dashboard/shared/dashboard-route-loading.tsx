"use client";

import { usePathname } from "next/navigation";
import {
  DashboardFormSkeleton,
  DashboardListSkeleton,
} from "@/components/dashboard/shared/dashboard-list-skeleton";

export function DashboardRouteLoading() {
  const pathname = usePathname();
  const isForm =
    pathname === "/dashboard/settings" ||
    pathname === "/dashboard/belts" ||
    pathname === "/dashboard/techniques/families" ||
    pathname.endsWith("/new") ||
    pathname.endsWith("/edit");
  return isForm ? <DashboardFormSkeleton /> : <DashboardListSkeleton />;
}
