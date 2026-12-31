"use client";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";

export function DownloadAppButton({ href, external = true }: { href: string; external?: boolean }) {
  return (
    <Button asChild className="hidden h-11 gap-2 rounded-xl bg-gradient-to-bl from-[#CD2E3A] via-[#B42332] to-[#8F1D2C] px-5 text-sm font-extrabold text-[#FFFFFF] shadow-sm shadow-[#8F1D2C]/30 transition-all duration-200 hover:-translate-y-px hover:from-[#D93A46] hover:via-[#B42332] hover:to-[#8F1D2C] hover:shadow-md hover:shadow-[#8F1D2C]/40 md:inline-flex">
      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        <Download className="!size-4" />
        دانلود اپ تک‌یار
      </a>
    </Button>
  );
}
