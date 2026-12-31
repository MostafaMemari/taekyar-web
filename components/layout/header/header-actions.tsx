"use client";

import type { ReactNode } from "react";

import Link from "next/link";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { DownloadAppButton } from "./download-app-button";
import { MobileMenu } from "./mobile-menu";
import type { NavItemView } from "./nav-link-item";

interface HeaderActionsProps {
  appDownloadUrl: string | null;
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
  siteName?: string;
  logoImage?: string | null;
  logoImageAlt?: string | null;
  mobileNavItems: NavItemView[];
  children?: ReactNode;
}

export function HeaderActions({
  appDownloadUrl,
  menuOpen,
  onMenuOpenChange,
  siteName,
  logoImage,
  logoImageAlt,
  mobileNavItems,
  children,
}: HeaderActionsProps) {
  return (
    <div className="flex items-center gap-1.5 max-md:col-start-1 max-md:row-start-1 md:gap-3">
      {children}
      <Button asChild variant="ghost" size="icon" className="size-10 rounded-xl text-slate-700 hover:bg-slate-100">
        <Link href="/#technique-search" aria-label="جستجوی فن">
          <Search aria-hidden="true" className="size-5" />
        </Link>
      </Button>
      <DownloadAppButton href={appDownloadUrl ?? "/#download"} external={Boolean(appDownloadUrl)} />
      <MobileMenu
        open={menuOpen}
        onOpenChange={onMenuOpenChange}
        appDownloadUrl={appDownloadUrl}
        siteName={siteName}
        logoImage={logoImage}
        logoImageAlt={logoImageAlt}
        navItems={mobileNavItems}
      />
    </div>
  );
}
