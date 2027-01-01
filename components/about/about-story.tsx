import { ABOUT_STORY } from "@/data/about";
import { MottoCard } from "@/components/about/motto-card";
import { ReferenceSectionHead } from "@/components/reference/reference-ui";

export function AboutStory() {
  return (
    <div className="ref-grid-2 about-story-grid">
      <div className="ref-card">
        <ReferenceSectionHead eyebrow={ABOUT_STORY.eyebrow} title={ABOUT_STORY.title} />
        <div className="ref-prose">
          {ABOUT_STORY.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>
      <MottoCard />
    </div>
  );
}
