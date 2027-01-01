import { CONTACT_PAGE_INTRO } from "@/data/contact";
import { ReferenceHero } from "@/components/reference/reference-ui";

export function ContactHeader() {
  return (
    <ReferenceHero
      eyebrow={CONTACT_PAGE_INTRO.eyebrow}
      title={CONTACT_PAGE_INTRO.title}
      description={CONTACT_PAGE_INTRO.description}
      korean="연락"
      crumbs={[{ name: "خانه", path: "/" }, { name: "تماس با ما" }]}
    />
  );
}
