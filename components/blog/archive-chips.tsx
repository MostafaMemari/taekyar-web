import { ReferenceChip } from "@/components/reference/reference-ui";

export interface ArchiveChip {
  name: string;
  path: string;
  active?: boolean;
}

export function ArchiveChips({ label, chips }: { label: string; chips: ArchiveChip[] }) {
  if (chips.length === 0) return null;

  return (
    <nav aria-label={label} className="ref-chips">
      {chips.map((chip) => (
        <ReferenceChip key={chip.path} href={chip.path} active={chip.active}>
          {chip.name}
        </ReferenceChip>
      ))}
    </nav>
  );
}
