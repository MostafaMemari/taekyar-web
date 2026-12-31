"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SPACE_PHASES } from "@/data/reference/space";
import { SPACE_IMAGE_6 } from "@/data/reference/space-images";
import { useSpaceToast } from "./space-shell";

export function SpaceTechnique() {
  const toast = useSpaceToast();
  const [phase, setPhase] = useState(0);
  const [added, setAdded] = useState(false);

  function addToday() {
    setAdded(true);
    try {
      const raw = localStorage.getItem("taekyar-today");
      const list: string[] = raw ? JSON.parse(raw) : [];
      if (!list.includes("دولیو چاگی")) list.push("دولیو چاگی");
      localStorage.setItem("taekyar-today", JSON.stringify(list));
    } catch {}
    toast("دولیو چاگی به تمرین امروزت در اپ تک‌یار اضافه شد.");
  }

  return (
<main id="viewTech" className="view on">
  <div className="wrap">
    <div className="crumbs">
      <Link href="/">خانه</Link><span>›</span><Link href="/techniques">فن‌ها و پومسه</Link><span>›</span><Link href="/techniques/chagi">چاگی</Link><span>›</span><b style={{color: "var(--ink)"}}>دولیو چاگی</b>
    </div>
    <div className="tech-head">
      <div>
        <span className="eyebrow">خانوادهٔ چاگی · ضربهٔ چرخشی پا</span>
        <h1>دولیو چاگی</h1>
        <div className="names"><span className="kr">돌려차기</span> · Dollyeo Chagi · Roundhouse Kick</div>
      </div>
      <div className="meta-chips">
        <span>کمربند: <b>زرد به بالا</b></span>
        <span>سطح: <b>مبتدی تا پیشرفته</b></span>
        <span>کاربرد: <b>کیوروگی · پومسه · آزمون</b></span>
      </div>
    </div>

    <button className="media-panel" id="videoPanel" onClick={() => toast("در نسخهٔ نهایی، اینجا ویدیوی آموزش چندزاویهٔ دولیو چاگی پخش می‌شود.")} style={{border: "0", padding: "0", width: "100%", cursor: "pointer"}} aria-label="جای ویدیوی آموزش دولیو چاگی">
      <Image src={SPACE_IMAGE_6} alt="اجرای ضربهٔ چرخشی پا در مسابقهٔ تکواندو" width={960} height={640} />
      <span className="play"><i>▶</i><b>ویدیوی آموزش چندزاویه</b><span>نمای روبه‌رو و کنار · اجرای آهسته · روی میت و در کیوروگی</span></span>
    </button>

    <div className="phases" id="phaseTabs">
      {SPACE_PHASES.map((p, i) => (
        <button key={p.t} className={`phase${i === phase ? " active" : ""}`} onClick={() => setPhase(i)}><b>{p.t}</b><span>{p.s}</span></button>
      ))}
    </div>
    <div className="phase-note" id="phaseNote">{SPACE_PHASES[phase].note}</div>

    <div className="tech-grid">
      <div>
        <div className="card">
          <h3>گام‌های اجرا</h3>
          <ol className="steps">
            <li><div><b>از گارد شروع کن</b><p>در ایستادن مبارزه، وزن روی هر دو پا و دست‌ها بالا؛ فاصله را با قدم کوتاه تنظیم کن، نه با خم‌شدن تنه.</p></div></li>
            <li><div><b>زانو را بالا بیاور</b><p>پای ضربه‌زن را با زانوی خم بالا بکش و هم‌زمان پای تکیه‌گاه را روی پنجه بچرخان؛ پاشنهٔ پای تکیه‌گاه به سمت هدف می‌چرخد.</p></div></li>
            <li><div><b>لگن را بچرخان</b><p>قدرت دولیو از چرخش لگن می‌آید، نه از تاب‌دادن ساق. لگن را کامل به سمت هدف بچرخان تا زانو رو به هدف قرار بگیرد.</p></div></li>
            <li><div><b>ساق را شلاقی باز کن</b><p>در آخرین لحظه ساق را سریع باز کن و با روی پا (بال‌تونگ) به هدف بزن؛ برای ضربهٔ سر، ارتفاع زانو را از اول بالا نگه دار.</p></div></li>
            <li><div><b>برگرد و گارد بگیر</b><p>پا را از همان مسیر برگردان و بلافاصله به گارد برگرد؛ دولیوی خوب با بازگشت سریع کامل می‌شود، نه با ضربه.</p></div></li>
          </ol>
        </div>

        <div className="card">
          <h3>اشتباه‌های رایج و تمرین اصلاحی</h3>
          <div className="mistake"><b>پای تکیه‌گاه نمی‌چرخد</b><p>ضربه ضعیف و زانو تحت فشار می‌شود. <b>اصلاح:</b> بدون ضربه، فقط چرخش روی پنجه و بالا آوردن زانو را ۲۰ بار آهسته تمرین کن.</p></div>
          <div className="mistake"><b>تنه به عقب می‌افتد</b><p>تعادل و برد ضربه کم می‌شود. <b>اصلاح:</b> دولیو را به میتِ هم‌ارتفاع کمر بزن و دست مخالف را جلوی سینه نگه دار.</p></div>
          <div className="mistake"><b>زانو پایین می‌ماند</b><p>ضربه به‌جای چرخشی، از پایین تاب می‌خورد و خوانده می‌شود. <b>اصلاح:</b> اول زانو را تا ارتفاع هدف بالا بیاور، یک ثانیه نگه دار، بعد بزن.</p></div>
          <div className="mistake"><b>بعد از ضربه پا را زمین می‌گذاری</b><p>در کیوروگی ضدحمله می‌خوری. <b>اصلاح:</b> هر تکرار را با بازگشت به گارد و یک قدم عقب تمام کن.</p></div>
        </div>

        <div className="card">
          <h3>ترکیب‌های کاربردی</h3>
          <div className="combo"><span>آپ چاگی</span><i>←</i><span>دولیو چاگی</span><i>←</i><span>قدم عقب و گارد</span></div>
          <div className="combo"><span>دولیو تنه</span><i>←</i><span>دولیو سر (همان پا)</span></div>
          <div className="combo"><span>ضدحمله: جابه‌جایی</span><i>←</i><span>دولیو چاگی</span><i>←</i><span>تیو دولیو چاگی</span></div>
          <p style={{color: "var(--muted)", margin: "14px 0 0", fontSize: ".93rem"}}>در پومسه، دولیو چاگی در تگوک‌های بالاتر با ایستادن و دفاع همراه می‌شود؛ در آزمون، اجرای تمیز هر دو پا و تعادل هنگام بازگشت نمره دارد.</p>
        </div>
      </div>

      <aside>
        <div className="card">
          <h3>نقاط کلیدی مربی</h3>
          <ul className="keys">
            <li>پاشنهٔ پای تکیه‌گاه به سمت هدف بچرخد.</li>
            <li>زانو اول بالا، بعد چرخش لگن، بعد شلاق ساق.</li>
            <li>دست‌ها در تمام ضربه بالا بمانند.</li>
            <li>نگاه روی هدف، نه روی پای خودت.</li>
            <li>بازگشت به گارد نصف فن است.</li>
          </ul>
        </div>
        <div className="card">
          <h3>دوز تمرین</h3>
          <div className="dose">
            <div><b>۴ ست</b><span>روی میت</span></div>
            <div><b>۱۰ تکرار</b><span>هر پا در هر ست</span></div>
            <div><b>۳ روز</b><span>در هفته</span></div>
          </div>
          <p style={{color: "var(--muted)", margin: "16px 0 0", fontSize: ".92rem"}}>مبتدی: ارتفاع کمر و سرعت متوسط. پیشرفته: یک ست تنه، یک ست سر، با زمان‌بندی و ضدحمله.</p>
        </div>
        <div className="card">
          <h3>چک‌لیست تسلط</h3>
          <ul className="checklist">
            <li>۱۰ دولیوی پیاپی هر پا بدون افتادن تعادل</li>
            <li>ضربه به تنه و سر با یک فرم یکسان</li>
            <li>بازگشت به گارد در کمتر از یک ثانیه</li>
            <li>اجرای تمیز در ترکیب دوضربه‌ای</li>
          </ul>
        </div>
        <div className="card">
          <h3>فن‌های مرتبط</h3>
          <div className="related">
            <Link href="/techniques/chagi/ap-chagi"><span><b>آپ چاگی</b><br /><span className="kr">앞차기 · ضربهٔ مستقیم جلو</span></span><span className="arr">←</span></Link>
            <Link href="/techniques/chagi/twit-dollyo-chagi"><span><b>تیو دولیو چاگی</b><br /><span className="kr">뛰어 돌려차기 · دولیوی پرشی</span></span><span className="arr">←</span></Link>
            <Link href="/techniques/chagi/bandal-chagi"><span><b>باندال چاگی</b><br /><span className="kr">반달차기 · ضربهٔ هلالی</span></span><span className="arr">←</span></Link>
            <Link href="/techniques/chagi/yeop-chagi"><span><b>یوپ چاگی</b><br /><span className="kr">옆차기 · ضربهٔ کناری</span></span><span className="arr">←</span></Link>
          </div>
        </div>
      </aside>
    </div>

    <div className="sticky-cta">
      <div><b>دولیو چاگی را امروز تمرین کن</b><span>به تمرین امروز در اپ تک‌یار اضافه‌اش کن تا مربی‌ات هم ببیند.</span></div>
      <button className="btn btn-red" id="addToday" onClick={addToday}>{added ? "به تمرین امروز اضافه شد ✓" : "به تمرین امروز اضافه کن"}</button>
    </div>
  </div>
</main>
  );
}
