import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import type { TechniqueItem } from "@/data/techniques";
import { TECHNIQUE_CARD_TEXT } from "@/data/techniques";
import { ReferenceName } from "@/components/reference/reference-ui";

export interface TechniqueCardItem {
  item: TechniqueItem;
  familySlug: string;
  familyName: string;
  familyGroup: string;
}

export function TechniqueCard({
  entry,
  showFamily = false,
}: {
  entry: TechniqueCardItem;
  showFamily?: boolean;
}) {
  const { item, familySlug, familyName, familyGroup } = entry;

  return (
    <Link href={`/techniques/${familySlug}/${item.slug}`} className="ref-card h-full">
      <span className="flex items-start justify-between gap-3">
        <ReferenceName name={item.name} korean={item.korean} />
        <span className="ref-tag shrink-0">{showFamily ? familyName : familyGroup}</span>
      </span>
      <span className="ref-meta">
        <span dir="ltr">{item.latin}</span>
        {" · "}
        {TECHNIQUE_CARD_TEXT.beltLabel} {item.belt}
        {" · "}
        {TECHNIQUE_CARD_TEXT.levelLabel} {item.level}
      </span>
      <p className="flex-1">{item.hint}</p>
      {item.uses.length > 0 ? (
        <span className="ref-chips">
          {item.uses.map((use) => (
            <span key={use} className="ref-tag">
              {use}
            </span>
          ))}
        </span>
      ) : null}
      <span className="mt-1 inline-flex items-center gap-1 font-extrabold text-[var(--red)]">
        {TECHNIQUE_CARD_TEXT.fullPageLabel}
        <ChevronLeft aria-hidden="true" className="size-4" />
      </span>
    </Link>
  );
}
