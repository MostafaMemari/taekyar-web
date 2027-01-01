import type { Prisma, PrismaClient } from "@prisma/client";

import { ARTICLE_EXTRAS, SEED_ARTICLES, type SeedArticle } from "./seed-data/articles.ts";

const ARTICLE_SEED_VERSION = 4;
const VERSION_PATTERN = /(?:^|,)taekyar-article-seed-v(\d+)(?=,|$)/;

const ARTICLE_SLUG = "dollyo-chagi-complete-guide";

const ARTICLE_CONTENT = `<p>دولیو چاگی، ضربه دورانی پا، یکی از شناخته شده ترین فن های تکواندو و ستون اصلی بسیاری از ترکیب های کیوروگی است. قدرت این ضربه فقط از پا نمی آید؛ از چرخش پای اتکا، انتقال لگن، زمان بندی و بازگشت سریع به گارد ساخته می شود. اگر این زنجیره درست کنار هم قرار بگیرد، ضربه هم سریع می شود، هم دقیق و هم برای زانوی شما امن تر.</p>
<h2>دولیو چاگی دقیقا چیست؟</h2>
<p>در دولیو چاگی زانو ابتدا بالا می آید، لگن به سمت هدف می چرخد و ساق پا مثل شلاق باز می شود. در کیوروگی و تمرین با میت، برخورد معمولا با روی پا انجام می شود؛ در بعضی اجراهای پومسه و شکستن، پنجه پا هم سطح برخورد است و در قوانین کیوروگی ورلد تکواندو، ضربه پا به تنه دو امتیاز و به سر سه امتیاز دارد. تفاوت اجرای خوب و متوسط در لحظه قبل از باز شدن ساق مشخص می شود: وقتی لگن هنوز نچرخیده و پا زود باز می شود، ضربه به هل دادن تبدیل می شود و تعادل از بین می رود.</p>
<h2>اجرای گام به گام</h2>
<ol>
<li><strong>از گارد شروع کنید:</strong> وزن را سبک روی پنجه ها نگه دارید و نگاه روی هدف بماند.</li>
<li><strong>زانو را بالا بیاورید:</strong> زانوی پای ضربه زن را به سمت هدف هدایت کنید، نه اینکه از همان ابتدا پا را به پهلو پرتاب کنید.</li>
<li><strong>پای اتکا را بچرخانید:</strong> پاشنه پای زمین بلند می شود و پنجه به سمت بیرون می چرخد تا لگن آزاد شود.</li>
<li><strong>لگن را جلو بیاورید:</strong> چرخش لگن باید قبل از باز شدن کامل ساق اتفاق بیفتد.</li>
<li><strong>ساق را شلاقی باز کنید:</strong> در نقطه برخورد، مچ پا کشیده و بدن در یک خط کنترل شده است.</li>
<li><strong>سریع برگردید:</strong> زانو را جمع کنید و بدون افتادن روی پا به گارد برگردید؛ بازگشت بخشی از فن است.</li>
</ol>
<p>برای دیدن فازها، دوز تمرین و چک لیست تسلط، صفحه کامل <a href="/techniques/chagi/dollyo-chagi">آموزش دولیو چاگی در مرجع تک یار</a> را ببینید.</p>
<h2>چهار اشتباه رایج</h2>
<h3>۱. باز کردن زودهنگام ساق</h3>
<p>وقتی ساق قبل از چرخش لگن باز می شود، مسیر ضربه بزرگ و کند می شود. تمرین اصلاحی: سه ست شش تایی فقط بالا آوردن زانو و چرخش لگن، بدون باز کردن ساق.</p>
<h3>۲. ثابت ماندن پای اتکا</h3>
<p>اگر پنجه پای زمین نچرخد، فشار به زانو منتقل می شود و لگن قفل می ماند. روی زمین یک علامت بگذارید و در هر تکرار جهت پنجه را بعد از چرخش بررسی کنید.</p>
<h3>۳. خم شدن زیاد بالاتنه</h3>
<p>خم شدن به عقب برای بلندتر نشان دادن ضربه، قدرت و تعادل را کم می کند. ارتفاع را از انعطاف و چرخش لگن بگیرید، نه از فرار بالاتنه.</p>
<h3>۴. فرود بدون کنترل</h3>
<p>بسیاری از امتیازها بعد از ضربه از دست می رود، چون ورزشکار روی پای جلو می افتد. بعد از هر ضربه دو ثانیه در گارد مکث کنید تا بازگشت به عادت تبدیل شود.</p>
<h2>برنامه پیشنهادی تمرین چهار هفته ای</h2>
<ul>
<li><strong>هفته اول:</strong> اجرای آهسته با مکث در بالا آوردن زانو و چرخش لگن؛ سه جلسه، هر جلسه چهار ست هشت تایی هر سمت.</li>
<li><strong>هفته دوم:</strong> ضربه به میت با سرعت متوسط و تمرکز روی صدای برخورد و بازگشت؛ پنج ست ده تایی هر سمت.</li>
<li><strong>هفته سوم:</strong> ترکیب دولیو با جابه جایی و گام عقب؛ سرعت بالا فقط وقتی فرم ثابت ماند.</li>
<li><strong>هفته چهارم:</strong> تمرین موقعیتی با مربی یا هم تمرینی؛ انتخاب لحظه و فاصله به اندازه خود ضربه مهم است.</li>
</ul>
<h2>چطور پیشرفت را بسنجیم؟</h2>
<p>هر هفته یک ویدیوی کوتاه از روبه رو و پهلو بگیرید. سه چیز را بررسی کنید: جهت پنجه پای اتکا، زمان چرخش لگن و کیفیت بازگشت به گارد. اگر هر سه بهتر شدند، سرعت و ارتفاع را کم کم بالا ببرید. درد تیز زانو یا کشاله نشانه ادامه دادن نیست؛ دامنه را کم کنید و با مربی یا پزشک مشورت کنید.</p>
<h2>جمع بندی</h2>
<p>دولیو چاگی خوب، ضربه ای نیست که فقط بلند زده شود؛ ضربه ای است که در لحظه درست، با لگن چرخیده و بازگشت سریع اجرا شود. فرم را آهسته بسازید، اشتباه ها را یکی یکی اصلاح کنید و بعد سرعت را اضافه کنید. مسیر یادگیری و ترکیب های کاربردی این فن در <a href="/techniques/chagi/dollyo-chagi">صفحه دولیو چاگی</a> آماده است.</p>
<p>منابع بررسی این مقاله: کتاب آموزشی کوکی وان، راهنمای داوری پومسه ورلد تکواندو و قوانین مسابقه کیوروگی ورلد تکواندو. برنامه تمرینی بالا پیشنهاد عمومی است و جای برنامه مربی شما را نمی گیرد.</p>`;

const LEGACY_ARTICLE = {
  slug: ARTICLE_SLUG,
  title: "آموزش دولیو چاگی؛ اجرای درست، اشتباه های رایج و برنامه تمرین",
  excerpt: "دولیو چاگی را اصولی یاد بگیرید: اجرای گام به گام، چرخش لگن، چهار اشتباه رایج، تمرین اصلاحی و برنامه چهار هفته ای برای سرعت و دقت بیشتر.",
  content: ARTICLE_CONTENT,
  readTimeMinutes: 6,
  coverImage: "uploads/2027/01/article-dollyo-chagi.webp",
  coverImageAlt: "تکواندوکار در حال اجرای دولیو چاگی به میت",
  categories: [
    { name: "تکنیک ها", slug: "techniques", path: "techniques", description: "آموزش گام به گام فن های تکواندو، اشتباه های رایج و تمرین های اصلاحی." },
    { name: "چاگی", slug: "chagi", path: "techniques/chagi", parentName: "تکنیک ها", description: "آموزش ضربات پا در تکواندو؛ از اجرای فنی تا ترکیب های کاربردی." },
  ],
  tags: ["دولیو چاگی", "آموزش تکواندو"],
  seoTitle: "آموزش دولیو چاگی | اجرای درست و برنامه تمرین تک یار",
  seoDescription: "آموزش کامل دولیو چاگی در تکواندو با اجرای گام به گام، اشتباه های رایج، تمرین اصلاحی و برنامه چهار هفته ای.",
  keywords: "دولیو چاگی, آموزش دولیو چاگی, ضربه دورانی تکواندو, آموزش تکواندو",
} satisfies SeedArticle;


function isGenericCover(value: string | null | undefined): boolean {
  return !value || value.startsWith("space:") || /(?:^|\/)space-\d+\.(?:webp|jpe?g|png)(?:\?.*)?$/i.test(value);
}

function cleanText(value: string): string {
  return value
    .replace(/&zwnj;/gi, " ")
    .replace(/[ \t]*\u200c[ \t]*/g, " ")
    .replaceAll("\u0647\u0654", "\u0647")
    .replaceAll("\u0627\u064b", "\u0627");
}

function versionMarker(): string {
  return `taekyar-article-seed-v${ARTICLE_SEED_VERSION}`;
}

function seededVersion(robotsTags: string | null | undefined): number | null {
  const match = robotsTags?.match(VERSION_PATTERN);
  return match ? Number(match[1]) : null;
}

function withVersionMarker(robotsTags: string | null | undefined): string {
  const parts = (robotsTags ?? "")
    .split(",")
    .map((part) => part.trim())
    .filter((part) => part && !part.startsWith("taekyar-article-seed-v"));
  return [...parts, versionMarker()].join(",");
}

function tagSlug(name: string): string {
  return name.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
}

async function ensureCategories(prisma: PrismaClient, article: SeedArticle) {
  const ids = new Map<string, number>();
  const pending = [...article.categories];
  while (pending.length > 0) {
    const index = pending.findIndex((category) => !category.parentName || ids.has(category.parentName));
    if (index < 0) throw new Error(`Category parent missing for ${article.slug}`);
    const [category] = pending.splice(index, 1);
    const existing =
      (await prisma.category.findUnique({ where: { path: category.path } })) ??
      (await prisma.category.findUnique({ where: { slug: category.slug } })) ??
      (await prisma.category.findUnique({ where: { name: category.name } }));
    const parentId = category.parentName ? ids.get(category.parentName) : undefined;
    const row = existing ?? (await prisma.category.create({
      data: {
        name: cleanText(category.name),
        slug: category.slug,
        path: category.path,
        parentId,
        description: cleanText(category.description),
      },
    }));
    ids.set(category.name, row.id);
  }
  return [...ids.values()];
}

async function ensureTags(prisma: PrismaClient, article: SeedArticle) {
  const ids: number[] = [];
  for (const name of article.tags) {
    const existing = await prisma.tag.findUnique({ where: { name } });
    const row = existing ?? (await prisma.tag.create({ data: { name: cleanText(name), slug: tagSlug(name) } }));
    ids.push(row.id);
  }
  return ids;
}

async function fillArticleExtras(prisma: PrismaClient, postId: number, article: SeedArticle) {
  const extras = ARTICLE_EXTRAS[article.slug] ?? article;
  const existing = await prisma.post.findUnique({
    where: { id: postId },
    select: { quickSummary: true, coachTip: true, keyPoints: true, safetyNote: true, practicePlan: true, faqs: { select: { id: true } } },
  });
  if (!existing) return;
  const data: Prisma.PostUpdateInput = {};
  if (!existing.quickSummary && extras.quickSummary) data.quickSummary = cleanText(extras.quickSummary);
  if (!existing.coachTip && extras.coachTip) data.coachTip = cleanText(extras.coachTip);
  if ((!Array.isArray(existing.keyPoints) || existing.keyPoints.length === 0) && extras.keyPoints?.length) data.keyPoints = extras.keyPoints.map(cleanText);
  if (!existing.safetyNote && extras.safetyNote) data.safetyNote = cleanText(extras.safetyNote);
  if (!existing.practicePlan && extras.practicePlan) data.practicePlan = cleanText(extras.practicePlan);
  if (Object.keys(data).length > 0) await prisma.post.update({ where: { id: postId }, data });
  if (existing.faqs.length === 0 && extras.faqs?.length) {
    await prisma.faq.createMany({
      data: extras.faqs.map((faq, index) => ({ question: cleanText(faq.question), answer: cleanText(faq.answer), location: "BLOG" as const, postId, order: index, isActive: true })),
    });
  }
}

async function seedArticle(prisma: PrismaClient, article: SeedArticle) {
  const existing = await prisma.post.findUnique({
    where: { slug: article.slug },
    select: { id: true, slug: true, title: true, excerpt: true, content: true, coverImage: true, coverImageAlt: true, seo: { select: { robotsTags: true } } },
  });
  if (existing) {
    const version = seededVersion(existing.seo?.robotsTags);
    if (version === null || version >= ARTICLE_SEED_VERSION) {
      const data: { title?: string; excerpt?: string | null; content?: string; coverImage?: string; coverImageAlt?: string } = {};
      if (typeof existing.content === "string") {
        const title = cleanText(existing.title);
        const excerpt = existing.excerpt ? cleanText(existing.excerpt) : null;
        const content = cleanText(existing.content);
        if (title !== existing.title) data.title = title;
        if (excerpt !== existing.excerpt) data.excerpt = excerpt;
        if (content !== existing.content) data.content = content;
      }
      if (isGenericCover(existing.coverImage)) {
        data.coverImage = article.coverImage;
        data.coverImageAlt = article.coverImageAlt;
      }
      if (Object.keys(data).length > 0) {
        await prisma.post.update({ where: { id: existing.id }, data });
      }
      await fillArticleExtras(prisma, existing.id, article);
      return { id: existing.id, slug: existing.slug };
    }
  }
  const categoryIds = await ensureCategories(prisma, article);
  const tagIds = await ensureTags(prisma, article);
  const now = new Date();
  const fields = {
    title: cleanText(article.title),
    excerpt: cleanText(article.excerpt),
    content: cleanText(article.content),
    readTimeMinutes: article.readTimeMinutes,
    coverImage: existing?.coverImage && !isGenericCover(existing.coverImage) ? existing.coverImage : article.coverImage,
    coverImageAlt: existing?.coverImage && !isGenericCover(existing.coverImage) ? existing.coverImageAlt : article.coverImageAlt,
    status: "PUBLISHED" as const,
    deletedAt: null,
  };
  const post = existing
    ? await prisma.post.update({
        where: { id: existing.id },
        data: { ...fields, categories: { set: categoryIds.map((id) => ({ id })) }, tags: { set: tagIds.map((id) => ({ id })) } },
        select: { id: true, slug: true },
      })
    : await prisma.post.create({
        data: { ...fields, slug: article.slug, date: now, createdAt: now, updatedAt: now, categories: { connect: categoryIds.map((id) => ({ id })) }, tags: { connect: tagIds.map((id) => ({ id })) } },
        select: { id: true, slug: true },
      });
  await prisma.seoMetadata.upsert({
    where: { postId: post.id },
    update: {
      seoTitle: cleanText(article.seoTitle),
      seoDescription: cleanText(article.seoDescription),
      keywords: cleanText(article.keywords),
      canonical: `/blog/${article.slug}`,
      robotsTags: withVersionMarker(existing?.seo?.robotsTags),
    },
    create: {
      postId: post.id,
      seoTitle: cleanText(article.seoTitle),
      seoDescription: cleanText(article.seoDescription),
      keywords: cleanText(article.keywords),
      canonical: `/blog/${article.slug}`,
      robotsTags: versionMarker(),
    },
  });
  await fillArticleExtras(prisma, post.id, article);
  return post;
}

async function mergeTechniqueCategories(prisma: PrismaClient) {
  const variants = await prisma.category.findMany({
    where: { OR: [{ slug: "techniques" }, { path: "techniques" }, { name: { in: ["تکنیک ها", "تکنیکها", "تکنیک ها"] } }] },
    include: { posts: { select: { id: true } }, children: { select: { id: true } }, seo: { select: { id: true } }, menuItems: { select: { id: true } } },
    orderBy: { id: "asc" },
  });
  if (variants.length === 0) return;
  const canonical = variants.find((category) => category.slug === "techniques" && category.path === "techniques") ?? variants[0];
  for (const duplicate of variants) {
    if (duplicate.id === canonical.id) continue;
    for (const post of duplicate.posts) {
      await prisma.post.update({ where: { id: post.id }, data: { categories: { connect: { id: canonical.id }, disconnect: { id: duplicate.id } } } });
    }
    if (duplicate.children.length > 0) {
      await prisma.category.updateMany({ where: { parentId: duplicate.id }, data: { parentId: canonical.id } });
    }
    if (duplicate.menuItems.length > 0) {
      await prisma.menuItem.updateMany({ where: { categoryId: duplicate.id }, data: { categoryId: canonical.id } });
    }
    if (duplicate.seo && !canonical.seo) {
      await prisma.seoMetadata.update({ where: { id: duplicate.seo.id }, data: { categoryId: canonical.id } });
    } else if (duplicate.seo) {
      await prisma.seoMetadata.delete({ where: { id: duplicate.seo.id } });
    }
    await prisma.category.delete({ where: { id: duplicate.id } });
  }
  await prisma.category.update({
    where: { id: canonical.id },
    data: { name: "تکنیک ها", slug: "techniques", path: "techniques", parentId: null },
  });
}

const LEGACY_ARTICLE_COVERS: Record<string, { coverImage: string; coverImageAlt: string }> = {
  "dollyo-chagki-common-mistakes": {
    coverImage: "uploads/2027/01/article-dollyo-mistakes.webp",
    coverImageAlt: "تمرین اصلاح دولیو چاگی با مربی و میت",
  },
  "poomsae-taeguk-one-guide": {
    coverImage: "uploads/2027/01/article-poomsae-taegeuk-one.webp",
    coverImageAlt: "تکواندوکار در حال اجرای تگوک ایل جانگ",
  },
  "olympic-rules-2026-changes": {
    coverImage: "uploads/2027/01/article-olympic-rules.webp",
    coverImageAlt: "مسابقه رسمی تکواندو با داور کنار تشک",
  },
  "home-flexibility-routine": {
    coverImage: "uploads/2027/01/article-home-flexibility.webp",
    coverImageAlt: "تکواندوکار در تمرین کشش و انعطاف در خانه",
  },
  "competition-mindset-stress-control": {
    coverImage: "uploads/2027/01/article-competition-mindset.webp",
    coverImageAlt: "تکواندوکار آرام و متمرکز پیش از مسابقه",
  },
  "belt-test-week-nutrition-plan": {
    coverImage: "uploads/2027/01/article-belt-test-nutrition.webp",
    coverImageAlt: "تکواندوکار کنار میز غذای سالم پیش از آزمون کمربند",
  },
};

async function fillLegacyArticleCovers(prisma: PrismaClient) {
  for (const [slug, cover] of Object.entries(LEGACY_ARTICLE_COVERS)) {
    const existing = await prisma.post.findUnique({
      where: { slug },
      select: { id: true, coverImage: true, coverImageAlt: true },
    });
    if (!existing || (existing.coverImage && !isGenericCover(existing.coverImage))) continue;
    await prisma.post.update({
      where: { id: existing.id },
      data: {
        coverImage: cover.coverImage,
        coverImageAlt: cover.coverImageAlt,
      },
    });
  }
}

export async function seedReferenceArticles(prisma: PrismaClient) {
  await mergeTechniqueCategories(prisma);
  const seeded = [];
  for (const article of [LEGACY_ARTICLE, ...SEED_ARTICLES]) {
    seeded.push(await seedArticle(prisma, article));
  }
  await fillLegacyArticleCovers(prisma);
  return seeded;
}
