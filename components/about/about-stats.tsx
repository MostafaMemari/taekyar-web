import { ABOUT_STATS_META, type AboutStatId } from "@/data/about";
import { toFaDigits } from "@/lib/utils";

export function AboutStats({ values }: { values: Record<AboutStatId, number> }) {
  return (
    <ul className="ref-grid-4 about-equal-grid">
      {ABOUT_STATS_META.map((stat) => (
        <li key={stat.id} className="ref-card">
          <span className="text-[1.7rem] font-black leading-[1.2] text-[var(--red)]">
            {toFaDigits(values[stat.id])}
          </span>
          <h2 className="text-[1.05rem]">{stat.label}</h2>
          <p>{stat.hint}</p>
        </li>
      ))}
    </ul>
  );
}
