import { CONTACT_PAGE_INTRO } from "@/data/contact";
import { ReferenceHero } from "@/components/reference/reference-ui";

export function ContactHeader({ aside }: { aside?: React.ReactNode }) {
  return (
    <ReferenceHero
      eyebrow={CONTACT_PAGE_INTRO.eyebrow}
      title={CONTACT_PAGE_INTRO.title}
      description={CONTACT_PAGE_INTRO.description}
      crumbs={[{ name: "خانه", path: "/" }, { name: "تماس با ما" }]}
      aside={aside}
    />
  );
}
