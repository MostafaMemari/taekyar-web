import { ABOUT_INTRO } from "@/data/about";
import { ReferenceHero } from "@/components/reference/reference-ui";
import { FAMILY_IMAGES } from "@/lib/media/reference-images";

export function AboutHeader() {
  return (
    <ReferenceHero
      eyebrow={ABOUT_INTRO.eyebrow}
      title={ABOUT_INTRO.title}
      description={ABOUT_INTRO.description}
      korean="태권도"
      crumbs={[{ name: "خانه", path: "/" }, { name: "درباره ما" }]}
      image={FAMILY_IMAGES.poomsae}
    />
  );
}
