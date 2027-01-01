import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function PageHeader({ eyebrow, title, description, className }: PageHeaderProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {description ? <p className="lead">{description}</p> : null}
    </div>
  );
}
