import Image from "next/image";
import { Newspaper } from "lucide-react";

import type { BlogPost } from "@/lib/blog";
import { r2PublicUrl } from "@/lib/media/r2-url";

export function PostCover({ post }: { post: BlogPost }) {
  const cover = post.coverImage ?? post.categoryImage;

  return (
    <figure className="ref-cover">
      {cover ? (
        <Image
          src={r2PublicUrl(cover)}
          alt={post.coverImageAlt || post.title}
          width={1280}
          height={672}
          priority
          unoptimized
          sizes="(max-width: 1024px) 92vw, 980px"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/8.4] w-full flex-col items-center justify-center gap-3 bg-[var(--surface2)] text-[var(--muted-text)]"
        >
          <Newspaper className="size-14" />
          {post.category ? <span className="ref-meta">{post.category}</span> : null}
        </div>
      )}
    </figure>
  );
}
