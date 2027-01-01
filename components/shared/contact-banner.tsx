import { ReferenceCta } from "@/components/reference/reference-ui";

interface ContactBannerProps {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}

export function ContactBanner({ title, description, actionLabel, actionHref }: ContactBannerProps) {
  return (
    <ReferenceCta
      title={title}
      description={description}
      actionLabel={actionLabel}
      actionHref={actionHref}
    />
  );
}
