import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import type { TechniqueFamilyData } from "@/data/techniques";
import { TECHNIQUE_CARD_TEXT } from "@/data/techniques";
import { toFaDigits } from "@/lib/utils";
import { ReferenceName } from "@/components/reference/reference-ui";

export function TechniqueFamilyCard({ family }: { family: TechniqueFamilyData }) {
  const unitLabel =
    family.group === TECHNIQUE_CARD_TEXT.formGroup
      ? TECHNIQUE_CARD_TEXT.formUnit
      : TECHNIQUE_CARD_TEXT.techniqueUnit;

  return (
    <Link href={`/techniques/${family.slug}`} className="ref-card h-full">
      <span className="flex items-start justify-between gap-3">
        <ReferenceName as="h2" name={family.name} korean={family.korean} />
        <span className="ref-tag shrink-0">
          {toFaDigits(family.items.length)} {unitLabel}
        </span>
      </span>
      <span className="ref-meta">{family.group}</span>
      <p className="flex-1">{family.description}</p>
      {family.items.length > 0 ? (
        <span className="ref-chips">
          {family.items.slice(0, 4).map((item) => (
            <span key={item.slug} className="ref-tag">
              {item.name}
            </span>
          ))}
        </span>
      ) : null}
      <span className="mt-1 inline-flex items-center gap-1 font-extrabold text-[var(--red)]">
        {TECHNIQUE_CARD_TEXT.familyLinkLabel} {family.name}
        <ChevronLeft aria-hidden="true" className="size-4" />
      </span>
    </Link>
  );
}
