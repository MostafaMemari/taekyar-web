import type { ReactNode } from "react";
import Link from "next/link";

import type { TechniqueMovement } from "@/data/techniques";

type MovementLink = NonNullable<TechniqueMovement["links"]>[number];

function linkPhrases(label: string): string[] {
  const phrases = new Set<string>([label]);
  const words = label.split(" ");
  if (words.length > 1) {
    for (const middle of ["بانده", "بارو"]) {
      phrases.add([...words.slice(0, -1), middle, words[words.length - 1]].join(" "));
    }
  }
  for (const phrase of [...phrases]) {
    phrases.add(phrase.replace("اولگول", "الگول"));
  }
  return [...phrases].sort((a, b) => b.length - a.length);
}

function linkify(text: string, links: MovementLink[]): ReactNode[] {
  let best: { index: number; phrase: string; link: MovementLink } | null = null;
  for (const link of links) {
    for (const phrase of linkPhrases(link.label)) {
      const index = text.indexOf(phrase);
      if (index === -1) continue;
      if (!best || index < best.index || (index === best.index && phrase.length > best.phrase.length)) {
        best = { index, phrase, link };
      }
    }
  }
  if (!best) return [text];
  const rest = links.filter((link) => link.href !== best.link.href);
  return [
    text.slice(0, best.index),
    <Link key={`${best.link.href}-${best.index}`} href={best.link.href} className="movement-technique-link">
      {best.phrase}
    </Link>,
    ...linkify(text.slice(best.index + best.phrase.length), rest),
  ];
}

function movementValue(text: string, label: string): string {
  return text.startsWith(`${label}:`) ? text.slice(label.length + 1).trim() : text;
}

export function TechniqueMovements({
  movements,
  source,
}: {
  movements: TechniqueMovement[];
  source?: string;
}) {
  if (movements.length === 0) return null;
  return (
    <div className="card">
      <h3>حرکت های فرم به ترتیب</h3>
      <div className="movement-table-wrap">
        <table className="movement-table">
          <thead>
            <tr>
              <th scope="col">شماره</th>
              <th scope="col">حالت پا</th>
              <th scope="col">حالت دست</th>
            </tr>
          </thead>
          <tbody>
            {movements.map((movement) => (
              <tr key={movement.count}>
                <th scope="row">{movement.count}</th>
                <td>{linkify(movementValue(movement.stance, "حالت پا"), movement.links ?? [])}</td>
                <td>
                  {linkify(movementValue(movement.title, "حالت دست"), movement.links ?? [])}
                  {movement.isNew ? <span className="movement-new-tag">جدید</span> : null}
                  {movement.description ? <span className="movement-description">{movement.description}</span> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {source ? <p className="tech-note">{source}</p> : null}
    </div>
  );
}
