"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { SPACE_BELTS, SPACE_TECHNIQUES } from "@/data/reference/space";
import type { TechniqueSearchItem } from "@/lib/techniques";
import { SPACE_IMAGE_1, SPACE_IMAGE_2 } from "@/data/reference/space-images";
import { HOME_ARTICLE_FALLBACK, type HomeArticle } from "@/data/blog/home-articles";
import { resolveCoverImage } from "@/lib/media/cover-image";
import { toFaDigits } from "@/lib/utils";
import { useSpaceToast } from "./space-shell";

export function SpaceHome({
  appDownloadUrl,
  searchItems,
  articles,
}: {
  appDownloadUrl: string;
  searchItems?: TechniqueSearchItem[] | null;
  articles?: HomeArticle[] | null;
}) {
  const homeArticles = articles === null || articles === undefined ? HOME_ARTICLE_FALLBACK : articles;
  const techniques: readonly TechniqueSearchItem[] =
    searchItems && searchItems.length > 0 ? searchItems : SPACE_TECHNIQUES;
  const router = useRouter();
  const toast = useSpaceToast();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [belt, setBelt] = useState(1);

  const q = query.trim();
  const hits = q
    ? techniques.filter((t) => t.name.includes(q) || t.kr.includes(q) || t.fam.includes(q))
    : [];

  function openTechnique(t: TechniqueSearchItem) {
    setSearchOpen(false);
    if (t.href) router.push(t.href);
    else toast(`صفحه «${t.name}» در نمونه اولیه هنوز آماده نیست.`);
  }

  function submitSearch() {
    if (!q) return;
    const hit = techniques.find((t) => t.name.includes(q) || t.kr.includes(q) || t.fam.includes(q));
    if (hit && hit.href) router.push(hit.href);
    else setSearchOpen(true);
  }

  return (
<main id="viewHome" className="view on">
  <div className="wrap hero">
    <div className="hero-grid">
      <div>
        <span className="eyebrow">مرجع فارسی تکواندو</span>
        <h1>هر فن تکواندو،<br /><span className="hl">یک صفحه کامل</span> و <span className="hb">یک مسیر روشن</span></h1>
        <p className="lead">از اولین چاگی تا آزمون دان؛ فن ها، پومسه، کمربندها و برنامه تمرین را قدم به قدم یاد بگیر و تمرین روزانه ات را با اپ تک یار ادامه بده.</p>
        <form className="searchbox" onSubmit={(e) => { e.preventDefault(); submitSearch(); }} onKeyDown={(e) => { if (e.key === "Escape") setSearchOpen(false); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setSearchOpen(false); }}>
          <div className="field">
            <input id="searchInput" type="search" placeholder="دنبال کدام فنی؟ مثلا دولیو چاگی…" autoComplete="off" aria-label="جستجوی فن" value={query} onChange={(e) => { setQuery(e.target.value); setSearchOpen(true); }} onFocus={() => setSearchOpen(true)} />
            <button className="btn btn-ink" id="searchBtn" type="submit">جستجو</button>
          </div>
          <div className={`results${searchOpen && query.trim() ? " show" : ""}`} id="searchResults">
            {query.trim() && hits.length === 0 ? <div className="empty">فنی با این نام پیدا نشد؛ نام دیگری امتحان کن.</div> : hits.map((t) => (
              <button key={t.name} type="button" onClick={() => openTechnique(t)}><span className="nm">{t.name}</span><span className="kr">{t.kr}</span><span className="fam">{t.fam}</span></button>
            ))}
          </div>
        </form>
        <div className="chips">
          <span>پرجستجو:</span>
          <Link className="chip" href="/techniques/chagi/dollyo-chagi">دولیو چاگی</Link>
          <Link className="chip" href="/techniques/chagi/ap-chagi">آپ چاگی</Link>
          <Link className="chip" href="/techniques/chagi/twit-dollyo-chagi">تویتو دولیو چاگی</Link>
          <Link className="chip" href="/techniques/poomsae/taegeuk-il-jang">پومسه تگوک ۱</Link>
        </div>
        <div className="stats">
          <div><b>{toFaDigits(techniques.length > 20 ? techniques.length : 55)}</b><span>فن و فرم در نقشه مرجع</span></div>
          <div><b>۱۷</b><span>پومسه تگوک و دان در مسیر</span></div>
          <div><b>۶</b><span>کمربند، از سفید تا مشکی</span></div>
        </div>
      </div>
      <div className="hero-media">
        <Image src={SPACE_IMAGE_1} alt="دو تکواندوکار در مسابقه؛ بازیکن قرمز در حال اجرای ضربه پا به حریف آبی" width={960} height={640} />
        <div className="hero-card">
          <div><b>فن امروز: دولیو چاگی</b><span>ضربه چرخشی پا · خانواده چاگی</span></div>
          <Link className="go" href="/techniques/chagi/dollyo-chagi" aria-label="باز کردن صفحه دولیو چاگی"><ArrowLeft aria-hidden="true" className="size-5" /></Link>
        </div>
      </div>
    </div>
  </div>

  <section id="belts">
    <div className="wrap">
      <div className="sec-head">
        <div><h2>مسیر کمربند تو از کجا می گذرد؟</h2><p>هر کمربند فن ها و پومسه خودش را دارد؛ کمربندت را انتخاب کن و تمرکزت را بشناس.</p></div>
        <Link className="more" href="/techniques">همه فن ها <ArrowLeft aria-hidden="true" className="size-4" /></Link>
      </div>
      <div className="belts" id="beltGrid">
        {SPACE_BELTS.map((b, i) => (
          <button key={b.name} className={`belt${i === belt ? " active" : ""}`} onClick={() => setBelt(i)}><span className="strap" style={{ background: b.color }}></span><b>کمربند {b.name}</b><span>{b.poomsae}</span></button>
        ))}
      </div>
      <div className="belt-detail" id="beltDetail">
        <div><h3>کمربند {SPACE_BELTS[belt].name} · {SPACE_BELTS[belt].poomsae}</h3><p>{SPACE_BELTS[belt].desc}</p><div className="tags">{SPACE_BELTS[belt].tags.map((t) => <span key={t}>{t}</span>)}</div></div>
        <Link className="btn btn-red" href={`/techniques?belt=${encodeURIComponent(SPACE_BELTS[belt].name)}#technique-search`}>فن های این کمربند <ArrowLeft aria-hidden="true" className="size-4" /></Link>
      </div>
    </div>
  </section>

  <section id="families" style={{paddingTop: "6px"}}>
    <div className="wrap">
      <div className="sec-head">
        <div><h2>خانواده های فن</h2><p>تکواندو را مثل زبان یاد بگیر: اول خانواده ها، بعد جمله سازی در پومسه و کیوروگی.</p></div>
      </div>
      <div className="families">
        <Link className="family" href="/techniques/chagi"><span className="family-name"><b title="چاگی (ضربه های پا)">چاگی (ضربه های پا)</b></span><p title="ضربه های پا از آپ چاگی تا پرشی و چرخشی، با تعادل و بازگشت به گارد.">ضربه های پا از آپ چاگی تا پرشی و چرخشی، با تعادل و بازگشت به گارد.</p><span className="ex">دولیو چاگی · آپ چاگی · یوپ چاگی</span></Link>
        <Link className="family" href="/techniques/maki"><span className="family-name"><b title="ماکی (دفاع ها)">ماکی (دفاع ها)</b></span><p title="دفاع پایین، میانی و بالا با ساعد و لبه دست در پومسه و آزمون.">دفاع پایین، میانی و بالا با ساعد و لبه دست در پومسه و آزمون.</p><span className="ex">آرائه ماکی · مومتونگ ماکی · آپ گولوی ماکی</span></Link>
        <Link className="family" href="/techniques/jirugi"><span className="family-name"><b title="جیروگی (ضربه های دست)">جیروگی (ضربه های دست)</b></span><p title="مشت، لبه دست و آرنج با قدرت کمر در فرم و مبارزه نزدیک.">مشت، لبه دست و آرنج با قدرت کمر در فرم و مبارزه نزدیک.</p><span className="ex">مومتونگ جیروگی · اولگول جیروگی · سونال ته ریگی</span></Link>
        <Link className="family" href="/techniques/seogi"><span className="family-name"><b title="سوگی (نشست ها)">سوگی (نشست ها)</b></span><p title="طول قدم، جهت پنجه و مرکز ثقل درست، پایه تعادل همه فن ها.">طول قدم، جهت پنجه و مرکز ثقل درست، پایه تعادل همه فن ها.</p><span className="ex">آپ سوگی · آپ کوبی سوگی · تویت کوبی سوگی</span></Link>
        <Link className="family" href="/techniques/poomsae"><span className="family-name"><b title="پومسه (فرم های تکواندو)">پومسه (فرم های تکواندو)</b></span><p title="فرم های تگوک و دان با مسیر اجرا، ریتم و نکته های آزمون.">فرم های تگوک و دان با مسیر اجرا، ریتم و نکته های آزمون.</p><span className="ex">تگوک ۱ تا ۸ · کوریو · کومگانگ</span></Link>
      </div>

      <div style={{height: "26px"}}></div>
      <div className="featured">
        <div className="txt">
          <span className="eyebrow">صفحه فن نمونه</span>
          <h2>دولیو چاگی را مثل مربی ببین</h2>
          <p>فازهای حرکت، گام های اجرا، اشتباه های رایج و تمرین اصلاحی، دوز تمرین و ترکیب های مسابقه ای؛ همه در یک صفحه که در چند دقیقه خوانده می شود و در باشگاه به کار می آید.</p>
          <div className="meta"><span>خانواده: چاگی</span><span>کمربند: زرد به بالا</span><span>کاربرد: کیوروگی و پومسه</span></div>
          <Link className="btn btn-red" href="/techniques/chagi/dollyo-chagi">باز کردن صفحه دولیو چاگی <ArrowLeft aria-hidden="true" className="size-4" /></Link>
        </div>
        <Image src={SPACE_IMAGE_2} alt="دو تکواندوکار زن با دوبوک قرمز و آبی در مسابقه المپیک" width={960} height={640} />
      </div>
    </div>
  </section>


  <section id="articles" style={{paddingTop: "6px"}}>
    <div className="wrap">
      <div className="sec-head">
        <div><h2>از مجله تک یار</h2><p>مقاله های تکنیک، آمادگی جسمانی و مسابقه برای تمرین واقعی و کاربردی.</p></div>
        <Link className="more" href="/blog">همه مقاله ها <ArrowLeft aria-hidden="true" className="size-4" /></Link>
      </div>
      {homeArticles.length > 0 ? (
      <div className="articles">
        {homeArticles.slice(0, 3).map((article) => {
          const cover = resolveCoverImage(article.coverImage);
          return (
            <Link key={article.slug} className="article" href={`/blog/${article.slug}`}>
              {cover ? <Image src={cover} alt={article.coverImageAlt || article.title} width={960} height={640} unoptimized /> : <div aria-hidden="true" className="ref-article-placeholder"><span>{article.category ?? "مجله تک یار"}</span></div>}
              <div className="body">
                {article.category ? <span className="cat">{article.category}</span> : null}
                <h3>{article.title}</h3>
                {article.excerpt ? <p>{article.excerpt}</p> : null}
                <div className="foot">
                  <span>{article.readTimeMinutes ? `${toFaDigits(article.readTimeMinutes)} دقیقه خواندن` : "خواندن مقاله"}</span>
                  <span className="inline-flex items-center gap-1.5">باز کردن مقاله <ArrowLeft aria-hidden="true" className="size-4" /></span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      ) : (
        <div className="ref-card" style={{textAlign: "center"}}>
          <h3>هنوز مقاله ای منتشر نشده است</h3>
          <p>به زودی مقاله های آموزشی تک یار در مجله منتشر می شوند.</p>
          <Link className="btn btn-red" href="/blog">رفتن به مجله <ArrowLeft aria-hidden="true" className="size-4" /></Link>
        </div>
      )}
    </div>
  </section>

  <section id="app" style={{paddingTop: "6px"}}>
    <div className="wrap">
      <div className="app-band">
        <div>
          <h2>مرجع برای یادگرفتن، اپ تک یار برای تمرین روزانه</h2>
          <p>فن را اینجا یاد بگیر، بعد در اپ تک یار به تمرین امروزت اضافه اش کن؛ مربی برنامه می دهد، هنرجو اجرا می کند و پیشرفت هر دو طرف دیده می شود.</p>
          <div className="app-feats">
            <div>تمرین امروز<span>برنامه روزانه بر اساس کمربند و هدف</span></div>
            <div>برای مربی<span>هنرجو، حضور و غیاب و شهریه در یک جا</span></div>
            <div>مسیر کمربند<span>فن های هر مرحله و آمادگی آزمون</span></div>
            <div>پیگیری پیشرفت<span>تمرین های انجام شده و رکوردها</span></div>
          </div>
          {appDownloadUrl ? <a className="btn btn-red" href={appDownloadUrl} target="_blank" rel="noopener">دانلود اپ تک یار</a> : <Link className="btn btn-red" href="/app">معرفی اپ تک یار</Link>}
        </div>
        <div className="phone" aria-hidden="true">
          <div className="scr">
            <small>تمرین امروز · کمربند آبی</small>
            <h4>سلام، آماده ای؟</h4>
            <div className="bar"><i></i></div>
            <div className="task done"><b>گرم کردن و کشش لگن</b><span>۱۰ دقیقه · انجام شد</span></div>
            <div className="task done"><b>آپ چاگی هر دو پا</b><span>۳ ست × ۱۲ تکرار · انجام شد</span></div>
            <div className="task"><b>دولیو چاگی روی میت</b><span>۴ ست × ۱۰ تکرار · هر پا</span></div>
            <div className="task"><b>پومسه تگوک ۵</b><span>۳ اجرای کامل با ریتم مسابقه</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</main>
  );
}
