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
  const examples = family.items.slice(0, 3).map((item) => item.name).join(" · ");

  return (
    <Link href={`/techniques/${family.slug}`} className="ref-card ref-family-card h-full">
      <span className="flex items-start justify-between gap-3">
        <ReferenceName as="h2" name={family.name} korean={family.korean} />
        <span className="ref-tag shrink-0">
          {toFaDigits(family.items.length)} {unitLabel}
        </span>
      </span>
      <span className="ref-meta" title={family.group}>{family.group}</span>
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
