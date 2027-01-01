"use client";

import { useEffect, useState } from "react";

import { TECHNIQUE_POOL, type Technique } from "@/data/home/techniques";

function pickRandomTechniques(count: number): Technique[] {
  const pool = [...TECHNIQUE_POOL];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

export function TechniqueShuffleCards() {
  const [picks, setPicks] = useState<Technique[]>(() => TECHNIQUE_POOL.slice(0, 4));

  useEffect(() => {
    const frame = requestAnimationFrame(() => setPicks(pickRandomTechniques(4)));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {picks.map((technique) => (
        <li key={technique.name}>
          <div className="flex h-full flex-col rounded-2xl border border-black/[0.07] bg-white p-5 shadow-[0_14px_30px_-24px_rgba(15,23,42,0.3)]">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-extrabold text-[#1b2330]">{technique.name}</h3>
              <span className="rounded-full bg-[#CD2E3A]/12 px-2.5 py-1 text-[11px] font-black text-[#A61E2B]">
                {technique.group}
              </span>
            </div>
            <span className="mt-1 text-[11px] font-medium text-black/35" dir="ltr">
              {technique.korean}
            </span>
            <p className="mt-2 text-[12.5px] leading-6 text-black/55">{technique.hint}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
