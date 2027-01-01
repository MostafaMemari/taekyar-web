"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowLeft, Check, ChevronLeft, Play } from "lucide-react";
import type { TechniqueRecord } from "@/lib/techniques";
import { SPACE_IMAGE_6 } from "@/data/reference/space-images";
import { useSpaceToast } from "./space-shell";

export function SpaceTechnique({ record }: { record: TechniqueRecord }) {
  const toast = useSpaceToast();
  const { family, item, detail } = record;
  const [phase, setPhase] = useState(0);
  const added = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("taekyar-today-change", onChange);
      return () => window.removeEventListener("taekyar-today-change", onChange);
    },
    () => {
      try {
        const list: string[] = JSON.parse(localStorage.getItem("taekyar-today") ?? "[]");
        return list.includes(item.name);
      } catch {
        return false;
      }
    },
    () => false,
  );
  const phases = detail.phases;
  const activePhase = phases[Math.min(phase, phases.length - 1)];
  function addToday() {
    try {
      const raw = localStorage.getItem("taekyar-today");
      const list: string[] = raw ? JSON.parse(raw) : [];
      if (!list.includes(item.name)) list.push(item.name);
      localStorage.setItem("taekyar-today", JSON.stringify(list));
      window.dispatchEvent(new Event("taekyar-today-change"));
    } catch {}
    toast(`${item.name} به فهرست تمرین امروزت در همین مرورگر اضافه شد.`);
  }

  return (
<main id="viewTech" className="view on">
  <div className="wrap">
    <div className="crumbs">
      <Link href="/">خانه</Link><ChevronLeft aria-hidden="true" className="size-4 opacity-50" /><Link href="/techniques">فن ها و پومسه</Link><ChevronLeft aria-hidden="true" className="size-4 opacity-50" /><Link href={`/techniques/${family.slug}`}>{family.name}</Link><ChevronLeft aria-hidden="true" className="size-4 opacity-50" /><b style={{color: "var(--ink)"}}>{item.name}</b>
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
        {item.uses.length > 0 ? <span>کاربرد: <b>{item.uses.join(" · ")}</b></span> : null}
      </div>
    </div>
    <p className="tech-summary">{detail.summary}</p>

    {item.videoUrl ? (
      <a className="media-panel" id="videoPanel" href={item.videoUrl} target="_blank" rel="noopener" style={{border: "0", padding: "0", width: "100%"}} aria-label={`پخش ویدیوی آموزش ${item.name}`}>
        <Image src={item.image ?? SPACE_IMAGE_6} alt={item.image ? item.imageAlt ?? `اجرای ${item.name} در تکواندو` : "تصویر تمرینی تکواندو"} width={960} height={640} unoptimized={Boolean(item.image)} />
        <span className="play"><i><Play aria-hidden="true" className="size-8" fill="currentColor" /></i><b>ویدیوی آموزش چندزاویه</b><span>نمای روبه رو و کنار · اجرای آهسته · نمای نزدیک مسیر حرکت</span></span>
      </a>
    ) : (
      <figure className="media-panel" id="videoPanel" style={{border: "0", padding: "0", width: "100%", margin: "0"}}>
        <Image src={item.image ?? SPACE_IMAGE_6} alt={item.image ? item.imageAlt ?? `اجرای ${item.name} در تکواندو` : "تصویر تمرینی تکواندو"} width={960} height={640} unoptimized={Boolean(item.image)} />
      </figure>
    )}

    {phases.length > 0 ? <><div className="phases" id="phaseTabs">
      {phases.map((p, i) => (
        <button key={p.title} className={`phase${i === phase ? " active" : ""}`} onClick={() => setPhase(i)}><b>{p.title}</b><span>{p.subtitle}</span></button>
      ))}
    </div>
    <div className="phase-note" id="phaseNote">{activePhase?.description}</div></> : null}

    <div className="tech-grid">
      <div>
        {detail.steps.length > 0 ? <div className="card">
          <h3>گام های اجرا</h3>
          <ol className="steps">
            {detail.steps.map((step) => (
              <li key={step.title ?? step.description}><div>{step.title ? <b>{step.title}</b> : null}<p>{step.description}</p></div></li>
            ))}
          </ol>
        </div> : null}

        {detail.mistakes.length > 0 ? <div className="card">
          <h3>اشتباه های رایج و تمرین اصلاحی</h3>
          {detail.mistakes.map((mistake) => (
            <div className="mistake" key={mistake.title}><b>{mistake.title}</b><p>{mistake.description ? `${mistake.description} ` : ""}<b>اصلاح:</b> {mistake.fix}{mistake.drill ? ` ${mistake.drill}` : ""}</p></div>
          ))}
        </div> : null}

        {detail.combinations.length > 0 ? <div className="card">
          <h3>ترکیب های کاربردی</h3>
          {detail.combinations.map((combination) => {
            const parts = Array.isArray(combination) ? combination : [combination];
            return (
              <div className="combo" key={parts.join("-")}>
                {parts.map((part, index) => (
                  <span key={`${part}-${index}`} style={{ display: "contents" }}>
                    {index > 0 ? <i><ArrowLeft aria-hidden="true" className="size-4" /></i> : null}
                    <span>{part}</span>
                  </span>
                ))}
              </div>
            );
          })}
          {detail.combinationsNote ? <p style={{color: "var(--muted-text)", margin: "14px 0 0", fontSize: ".93rem"}}>{detail.combinationsNote}</p> : null}
        </div> : null}
      </div>

      <aside>
        {detail.coachPoints.length > 0 ? <div className="card">
          <h3>نقاط کلیدی مربی</h3>
          <ul className="keys">
            {detail.coachPoints.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div> : null}
        {detail.dose.length > 0 || (detail.doseMetrics?.length ?? 0) > 0 ? <div className="card">
          <h3>دوز تمرین</h3>
          <div className="dose">
            {(detail.doseMetrics ?? detail.dose.map((dose) => ({ value: dose.level, label: dose.prescription }))).map((metric) => (
              <div key={metric.value}><b>{metric.value}</b><span>{metric.label}</span></div>
            ))}
          </div>
          {detail.doseNote ? <p style={{color: "var(--muted-text)", margin: "16px 0 0", fontSize: ".92rem"}}>{detail.doseNote}</p> : null}
        </div> : null}
        {detail.mastery.length > 0 ? <div className="card">
          <h3>چک لیست تسلط</h3>
          <ul className="checklist">
            {detail.mastery.map((entry) => <li key={entry}>{entry}</li>)}
          </ul>
        </div> : null}
        {(detail.related?.length ?? 0) > 0 ? <div className="card">
          <h3>فن های مرتبط</h3>
          <div className="related">
            {(detail.related ?? []).map((related) => (
              <Link key={related.href} href={related.href}><span><span className="related-name"><b>{related.name}</b><span className="kr-faint" dir="ltr">{related.korean}</span></span><br /><span className="kr">{related.subtitle}</span></span><span className="arr"><ArrowLeft aria-hidden="true" className="size-5" /></span></Link>
            ))}
          </div>
        </div> : null}
      </aside>
    </div>

    <div className="sticky-cta">
      <div><b>{item.name} را امروز تمرین کن</b><span>در فهرست تمرین امروز همین مرورگر نگهش دار تا در باشگاه مرور کنی.</span></div>
      <button className="btn btn-red" id="addToday" onClick={addToday}>{added ? <><Check aria-hidden="true" className="size-5" /> به تمرین امروز اضافه شد</> : "به تمرین امروز اضافه کن"}</button>
    </div>
  </div>
</main>
  );
}
