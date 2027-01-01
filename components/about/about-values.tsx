import { MessagesSquare, Sparkles, Target, TrendingUp } from "lucide-react";

import { ReferenceSectionHead } from "@/components/reference/reference-ui";
import { ABOUT_VALUES, type AboutIconName } from "@/data/about";

const ABOUT_ICONS: Record<AboutIconName, typeof Target> = {
  target: Target,
  "trending-up": TrendingUp,
  "messages-square": MessagesSquare,
  sparkles: Sparkles,
};

export function AboutValues() {
  return (
    <div>
      <ReferenceSectionHead eyebrow="ارزش های ما" title="چه چیزی تک یار را می سازد" />
      <ul className="ref-grid-4 about-equal-grid">
        {ABOUT_VALUES.map(({ id, title, description, iconName }) => {
          const Icon = ABOUT_ICONS[iconName];
          return (
            <li key={id} className="ref-card">
              <div className="ref-card-head">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--red)_10%,transparent)] text-[var(--red)]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3>{title}</h3>
              </div>
              <p>{description}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
