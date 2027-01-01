"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Pencil } from "lucide-react";
import useSWR from "swr";

import { getAdminBarEditContext } from "@/lib/admin-actions";
import type { AdminBarEdit } from "@/lib/admin/admin-bar-context";
import { swrKeys } from "@/lib/client-cache/swr-keys";

interface AdminBarContextLinkProps {
  initialPathname: string;
  initialEdit: AdminBarEdit | null;
}

export function AdminBarContextLink({ initialPathname, initialEdit }: AdminBarContextLinkProps) {
  const pathname = usePathname();
  const { data: edit, isLoading } = useSWR(
    swrKeys.adminBarEdit(pathname),
    ([, currentPathname]) => getAdminBarEditContext(currentPathname),
    {
      fallbackData: pathname === initialPathname ? initialEdit : undefined,
      revalidateOnMount: pathname !== initialPathname,
    },
  );

  if (isLoading || !edit) return null;

  return (
    <Link
      href={edit.href}
      className="inline-flex min-h-7 items-center gap-1.5 rounded-md px-2 py-1 font-bold text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 motion-reduce:transition-none"
    >
      <Pencil className="size-3.5 shrink-0" aria-hidden="true" />
      {edit.label}
    </Link>
  );
}
