"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { TechniqueRecord } from "@/lib/techniques";
import { SPACE_IMAGE_6 } from "@/data/reference/space-images";
import { useSpaceToast } from "./space-shell";

export function SpaceTechnique({ record }: { record: TechniqueRecord }) {
  const toast = useSpaceToast();
  const [phase, setPhase] = useState(0);
  const [added, setAdded] = useState(false);
  const { family, item, detail } = record;
  const phases = detail.phases;
  const activePhase = phases[Math.min(phase, phases.length - 1)];

  function addToday() {
    setAdded(true);
    try {
      const raw = localStorage.getItem("taekyar-today");
      const list: string[] = raw ? JSON.parse(raw) : [];
      if (!list.includes(item.name)) list.push(item.name);
      localStorage.setItem("taekyar-today", JSON.stringify(list));
    } catch {}
    toast(`${item.name} به تمرین امروزت در اپ تک یار اضافه شد.`);
  }

  return (
<main id="viewTech" className="view on">
  <div className="wrap">
    <div className="crumbs">
      <Link href="/">خانه</Link><span>›</span><Link href="/techniques">فن‌ها و پومسه</Link><span>›</span><Link href={`/techniques/${family.slug}`}>{family.name}</Link><span>›</span><b style={{color: "var(--ink)"}}>{item.name}</b>
    </div>
    <div className="tech-head">
      <div>
        <span className="eyebrow">خانواده {family.name} · {family.group}</span>
        <h1>{item.name}</h1>
        <div className="names"><span className="kr">{item.korean}</span> · {item.latin}</div>
      </div>
      <div className="meta-chips">
        <span>کمربند: <b>{item.belt}</b></span>
        <span>سطح: <b>{item.level}</b></span>
        <span>کاربرد: <b>{item.uses.join(" · ")}</b></span>
      </div>
    </div>
    <p className="tech-summary">{detail.summary}</p>

    <button className="media-panel" id="videoPanel" onClick={() => { if (item.videoUrl) window.open(item.videoUrl, "_blank", "noopener"); else toast(`در نسخه نهایی، اینجا ویدیوی آموزش چندزاویه ${item.name} پخش می‌شود.`); }} style={{border: "0", padding: "0", width: "100%", cursor: "pointer"}} aria-label={`جای ویدیوی آموزش ${item.name}`}>
      <Image src={item.image ?? SPACE_IMAGE_6} alt={item.imageAlt ?? `اجرای ${item.name} در تکواندو`} width={960} height={640} unoptimized={Boolean(item.image)} />
      <span className="play"><i>▶</i><b>ویدیوی آموزش چندزاویه</b><span>نمای روبه رو و کنار · اجرای آهسته · نمای نزدیک مسیر حرکت</span></span>
    </button>

    <div className="phases" id="phaseTabs">
      {phases.map((p, i) => (
        <button key={p.title} className={`phase${i === phase ? " active" : ""}`} onClick={() => setPhase(i)}><b>{p.title}</b><span>{p.subtitle}</span></button>
      ))}
    </div>
    <div className="phase-note" id="phaseNote">{activePhase?.description}</div>

    <div className="tech-grid">
      <div>
        <div className="card">
          <h3>گام‌های اجرا</h3>
          <ol className="steps">
            {detail.steps.map((step) => (
              <li key={step.title ?? step.description}><div>{step.title ? <b>{step.title}</b> : null}<p>{step.description}</p></div></li>
            ))}
          </ol>
        </div>

        <div className="card">
          <h3>اشتباه‌های رایج و تمرین اصلاحی</h3>
          {detail.mistakes.map((mistake) => (
            <div className="mistake" key={mistake.title}><b>{mistake.title}</b><p>{mistake.description ? `${mistake.description} ` : ""}<b>اصلاح:</b> {mistake.fix}{mistake.drill ? ` ${mistake.drill}` : ""}</p></div>
          ))}
        </div>

        <div className="card">
          <h3>ترکیب‌های کاربردی</h3>
          {detail.combinations.map((combination) => {
            const parts = Array.isArray(combination) ? combination : [combination];
            return (
              <div className="combo" key={parts.join("-")}>
                {parts.map((part, index) => (
                  <span key={`${part}-${index}`} style={{ display: "contents" }}>
                    {index > 0 ? <i>←</i> : null}
                    <span>{part}</span>
                  </span>
                ))}
              </div>
            );
          })}
          {detail.combinationsNote ? <p style={{color: "var(--muted-text)", margin: "14px 0 0", fontSize: ".93rem"}}>{detail.combinationsNote}</p> : null}
        </div>
      </div>

      <aside>
        <div className="card">
          <h3>نقاط کلیدی مربی</h3>
          <ul className="keys">
            {detail.coachPoints.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3>دوز تمرین</h3>
          <div className="dose">
            {(detail.doseMetrics ?? detail.dose.map((dose) => ({ value: dose.level, label: dose.prescription }))).map((metric) => (
              <div key={metric.value}><b>{metric.value}</b><span>{metric.label}</span></div>
            ))}
          </div>
          {detail.doseNote ? <p style={{color: "var(--muted-text)", margin: "16px 0 0", fontSize: ".92rem"}}>{detail.doseNote}</p> : null}
        </div>
        <div className="card">
          <h3>چک‌لیست تسلط</h3>
          <ul className="checklist">
            {detail.mastery.map((entry) => <li key={entry}>{entry}</li>)}
          </ul>
        </div>
        <div className="card">
          <h3>فن‌های مرتبط</h3>
          <div className="related">
            {(detail.related ?? []).map((related) => (
              <Link key={related.href} href={related.href}><span><span className="related-name"><b>{related.name}</b><span className="kr-faint" dir="ltr">{related.korean}</span></span><br /><span className="kr">{related.subtitle}</span></span><span className="arr">←</span></Link>
            ))}
          </div>
        </div>
      </aside>
    </div>

    <div className="sticky-cta">
      <div><b>{item.name} را امروز تمرین کن</b><span>به تمرین امروز در اپ تک یار اضافه‌اش کن تا مربی‌ات هم ببیند.</span></div>
      <button className="btn btn-red" id="addToday" onClick={addToday}>{added ? "به تمرین امروز اضافه شد ✓" : "به تمرین امروز اضافه کن"}</button>
    </div>
  </div>
</main>
  );
}
