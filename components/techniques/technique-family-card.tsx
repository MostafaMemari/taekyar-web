import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import type { TechniqueFamilyData } from "@/data/techniques";
import { TECHNIQUE_CARD_TEXT, TECHNIQUE_FAMILY_CARD_TITLES } from "@/data/techniques";
import { toFaDigits } from "@/lib/utils";

export function TechniqueFamilyCard({ family }: { family: TechniqueFamilyData }) {
  const unitLabel =
    family.group === TECHNIQUE_CARD_TEXT.formGroup
      ? TECHNIQUE_CARD_TEXT.formUnit
      : TECHNIQUE_CARD_TEXT.techniqueUnit;
  const examples = family.items.slice(0, 3).map((item) => item.name).join(" · ");
  const title = TECHNIQUE_FAMILY_CARD_TITLES[family.slug] ?? `${family.name} ${family.group}`;

  return (
    <Link href={`/techniques/${family.slug}`} className="ref-card ref-family-card h-full">
      <span className="flex items-start justify-between gap-3">
        <h2 className="ref-family-title" title={title}>{title}</h2>
        <span className="ref-tag shrink-0">
          {toFaDigits(family.items.length)} {unitLabel}
        </span>
      </span>
      <p title={family.description}>{family.description}</p>
      {examples ? (
        <span className="ref-family-examples" title={examples}>{examples}</span>
      ) : null}
      <span className="ref-family-action">
        {TECHNIQUE_CARD_TEXT.familyLinkLabel} {family.name}
        <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
      </span>
    </Link>
  );
}
