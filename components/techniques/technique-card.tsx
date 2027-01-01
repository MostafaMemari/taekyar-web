import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import type { TechniqueItem } from "@/data/techniques";
import { TECHNIQUE_CARD_TEXT } from "@/data/techniques";
import { ReferenceName } from "@/components/reference/reference-ui";

function shortBeltLabel(value: string): string {
  const dan = value.match(/مشکی دان [۰-۹0-9]+/);
  if (dan) return dan[0];
  return ["سفید", "زرد", "سبز", "آبی", "قرمز", "مشکی"].find((belt) => value.includes(belt)) ?? value;
}

export interface TechniqueCardItem {
  item: TechniqueItem;
  familySlug: string;
  familyName: string;
  familyGroup: string;
}

export function TechniqueCard({
  entry,
  isNew = false,
}: {
  entry: TechniqueCardItem;
  isNew?: boolean;
}) {
  const { item, familySlug } = entry;

  return (
    <Link href={`/techniques/${familySlug}/${item.slug}`} className="ref-card technique-card h-full">
      {isNew ? <span className="technique-new-ribbon">جدید</span> : null}
      <ReferenceName name={item.name} />
      <span className="ref-meta">
        <span dir="ltr">{item.latin}</span>
        {" · "}
        {TECHNIQUE_CARD_TEXT.beltLabel} {shortBeltLabel(item.belt)}
        {" · "}
        {TECHNIQUE_CARD_TEXT.levelLabel} {item.level}
      </span>
      <p>{item.hint}</p>
      <span className="technique-card-action inline-flex items-center gap-1 font-extrabold text-[var(--red)]">
        {TECHNIQUE_CARD_TEXT.fullPageLabel}
        <ChevronLeft aria-hidden="true" className="size-4" />
      </span>
    </Link>
  );
}
