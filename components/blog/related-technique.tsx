import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ReferenceSectionHead } from "@/components/reference/reference-ui";
import { POST_LABELS } from "@/data/blog/post-config";
import type { BlogPost } from "@/lib/blog";
import type { TechniqueRecord } from "@/lib/techniques";

function normalize(value: string): string {
  return value
    .replaceAll("ي", "ی")
    .replaceAll("ك", "ک")
    .replaceAll("\u200c", " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function scoreRecord(post: BlogPost, record: TechniqueRecord, firstTokenOwners: Map<string, number>): number {
  const name = normalize(record.item.name);
  const latin = normalize(record.item.latin);
  const title = normalize(post.title);
  const excerpt = normalize(post.excerpt ?? "");
  const slug = normalize(post.slug);
  const tagNames = post.tags.map((tag) => normalize(tag.name));

  if (tagNames.includes(name)) return 100;
  if (title.includes(name)) return 90;
  if (slug.includes(record.item.slug)) return 80;
  if (latin && title.includes(latin)) return 70;
  if (excerpt.includes(name)) return 60;
  if (latin && excerpt.includes(latin)) return 50;

  const firstToken = record.item.slug.split("-")[0];
  if (
    firstToken.length >= 5 &&
    firstTokenOwners.get(firstToken) === 1 &&
    slug.split("-").includes(firstToken)
  ) {
    return 40;
  }

  return 0;
}

export function findRelatedTechnique(
  post: BlogPost,
  records: TechniqueRecord[],
): TechniqueRecord | null {
  const firstTokenOwners = new Map<string, number>();
  for (const record of records) {
    const firstToken = record.item.slug.split("-")[0];
    firstTokenOwners.set(firstToken, (firstTokenOwners.get(firstToken) ?? 0) + 1);
  }

  let best: TechniqueRecord | null = null;
  let bestScore = 0;
  for (const record of records) {
    const score = scoreRecord(post, record, firstTokenOwners);
    if (score > bestScore) {
      best = record;
      bestScore = score;
    }
  }

  return best;
}

export function RelatedTechnique({ record }: { record: TechniqueRecord }) {
  return (
    <section aria-label={POST_LABELS.techniqueTitle} className="mt-10">
      <ReferenceSectionHead
        eyebrow={POST_LABELS.techniqueEyebrow}
        title={POST_LABELS.techniqueTitle}
      />
      <Link href={record.href} className="ref-card ref-card-hover">
        <h3>{record.item.name}</h3>
        <span className="ref-kr-small" dir="ltr" aria-hidden="true">
          {record.item.korean}
        </span>
        <p>{record.item.hint}</p>
        <span className="ref-meta mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-2">
          <span>{record.family.name}</span>
          <span className="inline-flex items-center gap-1 font-extrabold text-[var(--red)]">
            {POST_LABELS.techniqueAction}
            <ArrowLeft aria-hidden="true" className="size-4" />
          </span>
        </span>
      </Link>
    </section>
  );
}
