"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SPACE_BELTS, SPACE_TECHNIQUES } from "@/data/reference/space";
import type { TechniqueSearchItem } from "@/lib/techniques";
import { SPACE_IMAGE_1, SPACE_IMAGE_2, SPACE_IMAGE_3, SPACE_IMAGE_4, SPACE_IMAGE_5 } from "@/data/reference/space-images";
import { useSpaceToast } from "./space-shell";

export function SpaceHome({
  appDownloadUrl,
  searchItems,
}: {
  appDownloadUrl: string;
  searchItems?: TechniqueSearchItem[] | null;
}) {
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
    const hit = techniques.find((t) => t.name.includes(q));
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
        <p className="lead">از اولین چاگی تا آزمون دان؛ فن‌ها، پومسه، کمربندها و برنامه تمرین را قدم‌به‌قدم یاد بگیر و تمرین روزانه‌ات را با اپ تک یار ادامه بده.</p>
        <div className="searchbox">
          <div className="field">
            <input id="searchInput" type="search" placeholder="دنبال کدام فنی؟ مثلا دولیو چاگی…" autoComplete="off" aria-label="جستجوی فن" value={query} onChange={(e) => { setQuery(e.target.value); setSearchOpen(true); }} onFocus={() => setSearchOpen(true)} />
            <button className="btn btn-ink" id="searchBtn" onClick={submitSearch}>جستجو</button>
          </div>
          <div className={`results${searchOpen && query.trim() ? " show" : ""}`} id="searchResults">
            {query.trim() && hits.length === 0 ? <div className="empty">فنی با این نام پیدا نشد؛ نام دیگری امتحان کن.</div> : hits.map((t) => (
              <button key={t.name} onClick={() => openTechnique(t)}><span className="nm">{t.name}</span><span className="kr">{t.kr}</span><span className="fam">{t.fam}</span></button>
            ))}
          </div>
        </div>
        <div className="chips">
          <span>پرجستجو:</span>
          <Link className="chip" href="/techniques/chagi/dollyo-chagi">دولیو چاگی</Link>
          <Link className="chip" href="/techniques/chagi/ap-chagi">آپ چاگی</Link>
          <Link className="chip" href="/techniques/chagi/twit-dollyo-chagi">تیو دولیو چاگی</Link>
          <Link className="chip" href="/techniques/poomsae/taegeuk-il-jang">پومسه تگوک ۱</Link>
        </div>
        <div className="stats">
          <div><b>۴۷</b><span>فن و فرم در نقشه مرجع</span></div>
          <div><b>۱۷</b><span>پومسه تگوک و دان در مسیر</span></div>
          <div><b>۶</b><span>کمربند، از سفید تا مشکی</span></div>
        </div>
      </div>
      <div className="hero-media">
        <Image src={SPACE_IMAGE_1} alt="دو تکواندوکار در مسابقه؛ بازیکن قرمز در حال اجرای ضربه پا به حریف آبی" width={960} height={640} />
        <div className="hero-card">
          <div><b>فن امروز: دولیو چاگی</b><span>ضربه چرخشی پا · خانواده چاگی</span></div>
          <Link className="go" href="/techniques/chagi/dollyo-chagi" aria-label="باز کردن صفحه دولیو چاگی">←</Link>
        </div>
      </div>
    </div>
  </div>

  <section id="belts">
    <div className="wrap">
      <div className="sec-head">
        <div><h2>مسیر کمربند تو از کجا می‌گذرد؟</h2><p>هر کمربند، فن‌ها و پومسه خودش را دارد. کمربندت را انتخاب کن تا بدانی روی چه چیزی باید تمرکز کنی.</p></div>
        <button className="more" onClick={() => toast("صفحه کمربندها در نمونه اولیه هنوز آماده نیست.")}>همه کمربندها ←</button>
      </div>
      <div className="belts" id="beltGrid">
        {SPACE_BELTS.map((b, i) => (
          <button key={b.name} className={`belt${i === belt ? " active" : ""}`} onClick={() => setBelt(i)}><span className="strap" style={{ background: b.color }}></span><b>کمربند {b.name}</b><span>{b.poomsae}</span></button>
        ))}
      </div>
      <div className="belt-detail" id="beltDetail">
        <div><h3>کمربند {SPACE_BELTS[belt].name} · {SPACE_BELTS[belt].poomsae}</h3><p>{SPACE_BELTS[belt].desc}</p><div className="tags">{SPACE_BELTS[belt].tags.map((t) => <span key={t}>{t}</span>)}</div></div>
        <button className="btn btn-red" onClick={() => toast(`صفحه کمربند ${SPACE_BELTS[belt].name} در نمونه اولیه هنوز آماده نیست.`)}>فن‌های این کمربند ←</button>
      </div>
    </div>
  </section>

  <section id="families" style={{paddingTop: "6px"}}>
    <div className="wrap">
      <div className="sec-head">
        <div><h2>خانواده‌های فن</h2><p>تکواندو را مثل یک زبان یاد بگیر: اول خانواده‌ها، بعد جمله‌سازی در پومسه و کیوروگی.</p></div>
      </div>
      <div className="families">
        <Link className="family" href="/techniques/chagi"><span className="family-name"><b>چاگی — ضربه‌های پا</b><span className="kr" dir="ltr">차기</span></span><p>قلب تکواندو؛ از آپ چاگی تا ضربه‌های پرشی و چرخشی.</p><span className="ex">دولیو چاگی · آپ چاگی · یوپ چاگی</span></Link>
        <Link className="family" href="/techniques/maki"><span className="family-name"><b>ماکی — دفاع‌ها</b><span className="kr" dir="ltr">막기</span></span><p>دفاع پایین، میانی و بالا؛ پایه هر پومسه و آزمون.</p><span className="ex">آره ماکی · مومتونگ ماکی · اولگول ماکی</span></Link>
        <Link className="family" href="/techniques/jirugi"><span className="family-name"><b>جیروگی — ضربه‌های دست</b><span className="kr" dir="ltr">지르기</span></span><p>مشت مستقیم و تکنیک‌های دست در فرم و مبارزه.</p><span className="ex">مومتونگ جیروگی · اولگول جیروگی</span></Link>
        <Link className="family" href="/techniques/seogi"><span className="family-name"><b>ایستادن‌ها</b><span className="kr" dir="ltr">서기</span></span><p>تعادل و قدرت از پا شروع می‌شود؛ سوگی‌های اصلی را بشناس.</p><span className="ex">آپ سوگی · آپ‌کوبی · دویت‌کوبی</span></Link>
        <Link className="family" href="/techniques/poomsae"><span className="family-name"><b>پومسه</b><span className="kr" dir="ltr">품새</span></span><p>فرم‌های تگوک و دان، حرکت‌به‌حرکت با نقشه اجرا.</p><span className="ex">تگوک ۱ تا ۸ · کوریو · کومگانگ</span></Link>
      </div>

      <div style={{height: "26px"}}></div>
      <div className="featured">
        <div className="txt">
          <span className="eyebrow">صفحه فن نمونه</span>
          <h2>دولیو چاگی را مثل مربی ببین</h2>
          <p>فازهای حرکت، گام‌های اجرا، اشتباه‌های رایج و تمرین اصلاحی، دوز تمرین و ترکیب‌های مسابقه‌ای؛ همه در یک صفحه که در چند دقیقه خوانده می‌شود و در باشگاه به کار می‌آید.</p>
          <div className="meta"><span>خانواده: چاگی</span><span>کمربند: زرد به بالا</span><span>کاربرد: کیوروگی و پومسه</span></div>
          <Link className="btn btn-red" href="/techniques/chagi/dollyo-chagi">باز کردن صفحه دولیو چاگی ←</Link>
        </div>
        <Image src={SPACE_IMAGE_2} alt="دو تکواندوکار زن با دوبوک قرمز و آبی در مسابقه المپیک" width={960} height={640} />
      </div>
    </div>
  </section>


  <section id="articles" style={{paddingTop: "6px"}}>
    <div className="wrap">
      <div className="sec-head">
        <div><h2>از مجله تک یار</h2><p>مقاله‌های تکنیک، آمادگی جسمانی و مسابقه؛ نوشته‌شده برای تمرین واقعی، نه فقط خواندن.</p></div>
        <Link className="more" href="/blog">همه مقاله‌ها ←</Link>
      </div>
      <div className="articles">
        <article className="article">
          <Image src={SPACE_IMAGE_3} alt="تکواندوکار در حال اجرای پومسه با دوبوک سفید و کمربند مشکی" width={960} height={640} />
          <div className="body"><span className="cat">پومسه</span><h3>چرا در پومسه نمره از دست می‌دهی؟ پنج خطای پنهان فرم</h3><p>از نگاه و ریتم تا پایان‌بندی حرکت؛ خطاهایی که داور می‌بیند و خودت نمی‌بینی.</p><div className="foot"><span>۶ دقیقه خواندن</span><span>سطح: همه</span></div></div>
        </article>
        <article className="article">
          <Image src={SPACE_IMAGE_4} alt="مبارزه کیوروگی؛ ضربه پا به هوگوی حریف" width={800} height={533} />
          <div className="body"><span className="cat">کیوروگی</span><h3>امتیازدهی کیوروگی به زبان ساده؛ هر ضربه چند امتیاز دارد؟</h3><p>ضربه پا به تنه و سر، مشت، چرخشی‌ها و جریمه‌ها؛ قانون را قبل از مسابقه بشناس.</p><div className="foot"><span>۵ دقیقه خواندن</span><span>سطح: مسابقه‌ای</span></div></div>
        </article>
        <article className="article">
          <Image src={SPACE_IMAGE_5} alt="ضربه پای بلند در مسابقه تکواندو" width={960} height={640} />
          <div className="body"><span className="cat">آمادگی جسمانی</span><h3>انعطاف لگن برای ضربه سر؛ برنامه چهار هفته‌ای در خانه</h3><p>بدون وسیله و بدون آسیب؛ روزی پانزده دقیقه برای ارتفاع و سرعت بیشتر چاگی.</p><div className="foot"><span>۷ دقیقه خواندن</span><span>سطح: مبتدی تا پیشرفته</span></div></div>
        </article>
      </div>
    </div>
  </section>

  <section id="app" style={{paddingTop: "6px"}}>
    <div className="wrap">
      <div className="app-band">
        <div>
          <h2>مرجع برای یادگرفتن، اپ تک یار برای تمرین روزانه</h2>
          <p>فن را اینجا یاد بگیر، بعد در اپ تک یار به تمرین امروزت اضافه‌اش کن؛ مربی برنامه می‌دهد، هنرجو اجرا می‌کند و پیشرفت هر دو طرف دیده می‌شود.</p>
          <div className="app-feats">
            <div>تمرین امروز<span>برنامه روزانه بر اساس کمربند و هدف</span></div>
            <div>برای مربی<span>هنرجو، حضور و غیاب و شهریه در یک جا</span></div>
            <div>مسیر کمربند<span>فن‌های هر مرحله و آمادگی آزمون</span></div>
            <div>پیگیری پیشرفت<span>تمرین‌های انجام‌شده و رکوردها</span></div>
          </div>
          <a className="btn btn-red" href={appDownloadUrl} target="_blank" rel="noopener">دانلود اپ تک یار</a>
        </div>
        <div className="phone" aria-hidden="true">
          <div className="scr">
            <small>تمرین امروز · کمربند آبی</small>
            <h4>سلام، آماده‌ای؟</h4>
            <div className="bar"><i></i></div>
            <div className="task done"><b>گرم‌کردن و کشش لگن</b><span>۱۰ دقیقه · انجام شد</span></div>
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
