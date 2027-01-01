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
  showFamily = false,
  isNew = false,
  hideKorean = false,
  hideUses = false,
  hideGroup = false,
}: {
  entry: TechniqueCardItem;
  showFamily?: boolean;
  isNew?: boolean;
  hideKorean?: boolean;
  hideUses?: boolean;
  hideGroup?: boolean;
}) {
  const { item, familySlug, familyName, familyGroup } = entry;

  return (
    <Link href={`/techniques/${familySlug}/${item.slug}`} className="ref-card technique-card h-full">
      {isNew ? <span className="technique-new-ribbon">جدید</span> : null}
      <span className="flex items-start justify-between gap-3">
        <ReferenceName name={item.name} korean={hideKorean ? undefined : item.korean} />
        {hideGroup ? null : (
          <span className="flex shrink-0 items-center gap-2">
            <span className="ref-tag">{showFamily ? familyName : familyGroup}</span>
          </span>
        )}
      </span>
      <span className="ref-meta">
        <span dir="ltr">{item.latin}</span>
        {" · "}
        {TECHNIQUE_CARD_TEXT.beltLabel} {shortBeltLabel(item.belt)}
        {" · "}
        {TECHNIQUE_CARD_TEXT.levelLabel} {item.level}
      </span>
      <p className="flex-1">{item.hint}</p>
      {!hideUses && item.uses.length > 0 ? (
        <span className="ref-chips">
          {item.uses.slice(0, 3).map((use) => (
            <span key={use} className="ref-tag">
              {use}
            </span>
          ))}
        </span>
      ) : null}
      <span className="technique-card-action mt-auto inline-flex min-h-11 items-center gap-1 pt-2 font-extrabold text-[var(--red)]">
        {TECHNIQUE_CARD_TEXT.fullPageLabel}
        <ChevronLeft aria-hidden="true" className="size-4" />
      </span>
    </Link>
  );
}
