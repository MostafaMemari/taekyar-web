import { AlertTriangle, CheckCircle2, ClipboardList, Lightbulb, Zap } from "lucide-react";

import type { ArticleExtras } from "@/lib/blog/types";

function lines(value: string | null): string[] {
  return (value ?? "").split("\n").map((item) => item.trim()).filter(Boolean);
}

export function ArticleQuickSummary({ post }: { post: ArticleExtras }) {
  if (!post.quickSummary) return null;
  return (
    <aside className="article-extra article-extra-summary" aria-label="خلاصه سریع مقاله">
      <span className="article-extra-icon"><Zap aria-hidden="true" className="size-5" /></span>
      <div>
        <h2>خلاصه سریع</h2>
        <p>{post.quickSummary}</p>
      </div>
    </aside>
  );
}

export function ArticleExtrasSection({ post }: { post: ArticleExtras }) {
  const practice = lines(post.practicePlan);
  const hasExtras = post.coachTip || post.keyPoints.length > 0 || post.safetyNote || practice.length > 0;
  if (!hasExtras) return null;

  return (
    <section className="article-extras" aria-label="نکته ها و تمرین مقاله">
      {post.keyPoints.length > 0 ? (
        <div className="article-extra article-extra-keys">
          <span className="article-extra-icon"><CheckCircle2 aria-hidden="true" className="size-5" /></span>
          <div>
            <h2>نکته های کلیدی</h2>
            <ul>{post.keyPoints.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      ) : null}
      {post.coachTip ? (
        <aside className="article-extra article-extra-coach">
          <span className="article-extra-icon"><Lightbulb aria-hidden="true" className="size-5" /></span>
          <div><h2>نکته مربی</h2><p>{post.coachTip}</p></div>
        </aside>
      ) : null}
      {post.safetyNote ? (
        <aside className="article-extra article-extra-safety">
          <span className="article-extra-icon"><AlertTriangle aria-hidden="true" className="size-5" /></span>
          <div><h2>هشدار ایمنی</h2><p>{post.safetyNote}</p></div>
        </aside>
      ) : null}
      {practice.length > 0 ? (
        <div className="article-extra article-extra-practice">
          <span className="article-extra-icon"><ClipboardList aria-hidden="true" className="size-5" /></span>
          <div>
            <h2>تمرین پیشنهادی</h2>
            <ol>{practice.map((item) => <li key={item}>{item}</li>)}</ol>
          </div>
        </div>
      ) : null}
    </section>
  );
}
