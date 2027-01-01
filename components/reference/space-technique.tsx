"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ChevronLeft, Play, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useTodayPractice } from "@/hooks/use-today-practice";
import { toast } from "@/hooks/use-toast";
import type { TechniqueRecord } from "@/lib/techniques";
import {
  isInTodayPractice,
  readTodayPractice,
  writeTodayPractice,
} from "@/lib/techniques/today-practice";
import { resolveTechniqueImage } from "@/lib/media/cover-image";
import { toFaDigits } from "@/lib/utils";
import { TechniqueMovements } from "@/components/techniques/technique-movements";

function parseStoredList(raw: string | null): unknown[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && typeof parsed === "object") {
      const record = parsed as Record<string, unknown>;
      if (Array.isArray(record.checked)) return record.checked;
      if (Array.isArray(record.items)) return record.items;
    }
  } catch {
    return [];
  }
  return [];
}

function masteryKey(techniqueId: string): string {
  return `taekyar-mastery:${techniqueId}`;
}

function legacyMasteryKey(techniqueName: string): string {
  return `taekyar-mastery:${techniqueName}`;
}

function readMasteryChecked(techniqueId: string, techniqueName: string): string[] {
  try {
    const entries = [
      ...parseStoredList(window.localStorage.getItem(masteryKey(techniqueId))),
      ...parseStoredList(window.localStorage.getItem(legacyMasteryKey(techniqueName))),
    ];
    return Array.from(new Set(entries.filter((entry): entry is string => typeof entry === "string")));
  } catch {
    return [];
  }
}

function subscribeToMastery(onChange: () => void): () => void {
  window.addEventListener("taekyar-mastery-change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("taekyar-mastery-change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function SpaceTechnique({ record }: { record: TechniqueRecord }) {
  const { family, item, detail } = record;
  const techniqueId = `${family.slug}/${item.slug}`;
  const [phase, setPhase] = useState(0);
  const masteryIdPrefix = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const todayItems = useTodayPractice();
  const added = todayItems !== null && isInTodayPractice(todayItems, techniqueId, item.name);
  const masterySnapshot = useSyncExternalStore(
    subscribeToMastery,
    () => JSON.stringify(detail.mastery.filter((entry) => readMasteryChecked(techniqueId, item.name).includes(entry))),
    () => "[]",
  );
  const checkedMastery = new Set<string>(parseStoredList(masterySnapshot).filter((entry): entry is string => typeof entry === "string"));
  const techniqueImage = resolveTechniqueImage(family.slug, item.slug, item.image, item.imageAlt, item.name);
  const phases = detail.phases;
  const activePhase = phases[Math.min(phase, phases.length - 1)];

  function toggleToday() {
    try {
      const entries = readTodayPractice().filter((entry) => entry.id !== techniqueId && entry.name !== item.name);
      const next = added
        ? entries
        : [...entries, { id: techniqueId, familySlug: family.slug, slug: item.slug, name: item.name, familyName: family.name }];
      writeTodayPractice(next);
      toast(
        added
          ? {
              tone: "success",
              title: "از تمرین امروز حذف شد",
              description: `${item.name} از فهرست تمرین امروز همین مرورگر حذف شد.`,
            }
          : {
              tone: "success",
              title: "به تمرین امروز اضافه شد",
              description: `${item.name} در فهرست تمرین امروز همین مرورگر است؛ از هدر سایت یا صفحه تمرین امروز می توانی ببینیش.`,
            },
      );
    } catch {
      toast({
        tone: "error",
        title: "ذخیره انجام نشد",
        description: "ذخیره تمرین امروز در این مرورگر انجام نشد.",
      });
    }
  }

  function toggleMastery(entry: string, checked: boolean) {
    try {
      const current = new Set(readMasteryChecked(techniqueId, item.name));
      if (checked) {
        current.add(entry);
      } else {
        current.delete(entry);
      }
      const next = detail.mastery.filter((masteryEntry) => current.has(masteryEntry));
      window.localStorage.setItem(masteryKey(techniqueId), JSON.stringify(next));
      window.localStorage.removeItem(legacyMasteryKey(item.name));
      window.dispatchEvent(new Event("taekyar-mastery-change"));
    } catch {
      toast({
        tone: "error",
        title: "ذخیره انجام نشد",
        description: "ذخیره چک لیست تسلط در این مرورگر انجام نشد.",
      });
    }
  }

  return (
<main id="viewTech" className="view on">
  <div className="wrap">
    <div className="crumbs">
      <Link href="/">خانه</Link><ChevronLeft aria-hidden="true" className="size-4 opacity-50" /><Link href="/techniques">فن ها و پومسه</Link><ChevronLeft aria-hidden="true" className="size-4 opacity-50" /><Link href={`/techniques/${family.slug}`}>{family.name}</Link><ChevronLeft aria-hidden="true" className="size-4 opacity-50" /><b style={{color: "var(--ink)"}}>{item.name}</b>
    </div>
    <div className="tech-hero"><div className="tech-hero-text"><div className="tech-head">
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
    </div>

    {item.videoUrl ? (
      <a className="media-panel" id="videoPanel" href={item.videoUrl} target="_blank" rel="noopener" style={{border: "0", padding: "0", width: "100%"}} aria-label={`پخش ویدیوی آموزش ${item.name}`}>
        <Image src={techniqueImage.src} alt={techniqueImage.alt} width={960} height={960} unoptimized={!techniqueImage.isFallback} />
        <span className="play"><i><Play aria-hidden="true" className="size-8" fill="currentColor" /></i><b>ویدیوی آموزش چندزاویه</b><span>نمای روبه رو و کنار · اجرای آهسته · نمای نزدیک مسیر حرکت</span></span>
      </a>
    ) : (
      <figure className="media-panel" id="videoPanel" style={{border: "0", padding: "0", width: "100%", margin: "0"}}>
        <Image src={techniqueImage.src} alt={techniqueImage.alt} width={960} height={960} unoptimized={!techniqueImage.isFallback} />
      </figure>
    )}
    </div>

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

        {(detail.movements?.length ?? 0) > 0 ? <TechniqueMovements movements={detail.movements ?? []} source={detail.movementsSource} /> : null}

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
          {detail.combinationsNote ? <p className="tech-note">{detail.combinationsNote}</p> : null}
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
          {detail.doseNote ? <p className="tech-note">{detail.doseNote}</p> : null}
        </div> : null}
        {detail.mastery.length > 0 ? <div className="card">
          <h3>چک لیست تسلط</h3>
          <p className="-mt-1.5 mb-4 text-sm leading-8 text-muted-foreground">{toFaDigits(checkedMastery.size)} از {toFaDigits(detail.mastery.length)} مورد تیک خورده است؛ تیک ها در همین مرورگر می ماند.</p>
          <ul className="grid list-none gap-2 p-0">
            {detail.mastery.map((entry, index) => {
              const checked = checkedMastery.has(entry);
              const checkboxId = `${masteryIdPrefix}-mastery-${index}`;
              return (
                <li key={entry} className="min-w-0">
                  <div className={`flex min-w-0 items-start gap-3 rounded-xl border px-3 py-2.5 transition-colors ${checked ? "border-primary/30 bg-primary/5" : "border-border bg-background hover:bg-muted/60"}`}>
                    <Checkbox
                      id={checkboxId}
                      checked={checked}
                      onCheckedChange={(value) => toggleMastery(entry, value === true)}
                      className="mt-1.5"
                    />
                    <Label
                      htmlFor={checkboxId}
                      className={`min-w-0 flex-1 cursor-pointer text-[0.95rem] leading-8 font-semibold break-words ${checked ? "text-muted-foreground" : "text-foreground"}`}
                    >
                      {entry}
                    </Label>
                  </div>
                </li>
              );
            })}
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
      <div className="sticky-cta-text"><b>{item.name} را امروز تمرین کن</b><span>{added ? <>این فن در فهرست تمرین امروز همین مرورگر است؛ <Link href="/today" className="font-extrabold text-white underline underline-offset-4">فهرست تمرین امروز را ببین</Link> یا اگر نمی خواهی، حذفش کن.</> : "در فهرست تمرین امروز همین مرورگر نگهش دار تا در باشگاه مرور کنی."}</span></div>
      <button className="btn btn-red" id="addToday" onClick={toggleToday} aria-pressed={added}>{added ? <><Trash2 aria-hidden="true" className="size-5" /> از تمرین امروز حذف کن</> : "به تمرین امروز اضافه کن"}</button>
    </div>
  </div>
</main>
  );
}
