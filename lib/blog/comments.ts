import { CACHE_TAGS, cachedPublicData } from "@/lib/cache/server-cache";
import { prisma } from "@/lib/prisma";
import type { PostComment } from "@/data/blog/comments";
import { normalizePersianValue } from "@/lib/text/normalize";

export const getPostComments = cachedPublicData(
  "blog-post-comments-v1",
  async (slug: string): Promise<PostComment[]> => {
      const post = await prisma.post.findFirst({
        where: { slug, status: "PUBLISHED", deletedAt: null },
        select: { id: true },
      });
      if (!post) return [];

      const comments = await prisma.comment.findMany({
        where: { postId: post.id, parentId: null, status: "APPROVED" },
        orderBy: { createdAt: "asc" },
        include: {
          replies: {
            where: { status: "APPROVED" },
            orderBy: { createdAt: "asc" },
          },
        },
      });

      return normalizePersianValue(comments.map((comment) => ({
        id: comment.id,
        author: comment.author,
        role: comment.role,
        isTeamAuthor: comment.isTeamAuthor,
        date: comment.date,
        message: comment.message,
        replies: comment.replies.map((reply) => ({
          id: reply.id,
          author: reply.author,
          role: reply.role,
          isTeamAuthor: reply.isTeamAuthor,
          date: reply.date,
          message: reply.message,
        })),
      })));
  },
  { tags: [CACHE_TAGS.comments, CACHE_TAGS.posts], revalidate: 60, fallback: [] },
);
