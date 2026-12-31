import Link from "next/link";
import { ArrowLeft, MessagesSquare } from "lucide-react";

import { Button } from "@/components/ui/button";

interface ContactBannerProps {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}

export function ContactBanner({
  title,
  description,
  actionLabel,
  actionHref,
}: ContactBannerProps) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-4 rounded-2xl bg-belt-black p-6 lg:flex lg:items-center lg:gap-6 lg:p-7">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#CD2E3A]/15 text-[#A61E2B] ring-1 ring-[#CD2E3A]/25">
        <MessagesSquare className="!size-6" />
      </span>

      <div className="contents lg:block lg:min-w-0 lg:flex-1">
        <h3 className="font-heading text-xl leading-snug text-white sm:text-2xl">{title}</h3>
        <p className="col-span-full mt-1.5 text-sm leading-7 text-white/75">{description}</p>
      </div>

      <span
        aria-hidden="true"
        className="hidden h-10 w-px shrink-0 bg-white/15 lg:block"
      />

      <Button
        asChild
        size="lg"
        className="col-span-full h-11 w-full shrink-0 gap-2 rounded-xl bg-gradient-to-bl from-[#CD2E3A] via-[#B42332] to-[#8F1D2C] px-6 text-[15px] font-extrabold text-[#FFFFFF] shadow-lg shadow-[#8F1D2C]/25 hover:from-[#D93A46] hover:via-[#B42332] hover:to-[#8F1D2C] lg:w-auto"
      >
        <Link href={actionHref}>
          {actionLabel}
          <ArrowLeft className="!size-4" />
        </Link>
      </Button>
    </div>
  );
}
