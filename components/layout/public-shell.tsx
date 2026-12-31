"use client";

import { usePathname } from "next/navigation";

export function PublicShell({
  header,
  footer,
  readingProgress,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  readingProgress: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const spacePage = pathname === "/" || pathname === "/techniques/chagi/dollyo-chagi";
  if (spacePage) return <>{children}</>;
  return (
    <>
      {readingProgress}
      <div className="flex min-h-full flex-1 flex-col">
        {header}
        <main className="theme-light flex-1 text-foreground">{children}</main>
      </div>
      {footer}
    </>
  );
}
