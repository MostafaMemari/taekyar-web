import type { BlogPost } from "./types";

export function scoreRelatedPost(current: BlogPost, candidate: BlogPost): number {
  const categoryIds = new Set(current.categories.map((category) => category.id));
  const tagIds = new Set(current.tags.map((tag) => tag.id));
  const sharedCategories = candidate.categories.filter((category) =>
    categoryIds.has(category.id),
  ).length;
  const sharedTags = candidate.tags.filter((tag) => tagIds.has(tag.id)).length;
  return sharedCategories * 3 + sharedTags * 2;
}

export function rankRelatedPosts(
  current: BlogPost,
  candidates: BlogPost[],
  count: number,
): BlogPost[] {
  return candidates
    .filter((candidate) => candidate.id !== current.id)
    .map((candidate) => ({ candidate, score: scoreRelatedPost(current, candidate) }))
    .sort(
      (first, second) =>
        second.score - first.score ||
        second.candidate.createdAt.getTime() - first.candidate.createdAt.getTime() ||
        second.candidate.id - first.candidate.id,
    )
    .slice(0, count)
    .map(({ candidate }) => candidate);
}
