"use client";

import { usePathname } from "next/navigation";
import { SpaceShell } from "@/components/reference/space-shell";

export function PublicShell({
  appDownloadUrl,
  children,
}: {
  appDownloadUrl: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const ownShell = pathname === "/" || /^\/techniques\/[^/]+\/[^/]+$/.test(pathname);
  if (ownShell) return <>{children}</>;
  return (
    <SpaceShell appDownloadUrl={appDownloadUrl}>
      <main>{children}</main>
    </SpaceShell>
  );
}
