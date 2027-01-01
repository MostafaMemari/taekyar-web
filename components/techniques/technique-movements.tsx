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

const NEW_TECHNIQUE_GROUPS = [
  { slug: "chagi", title: "ضربه های پا" },
  { slug: "maki", title: "دفاع ها" },
  { slug: "jirugi", title: "ضربه های دست" },
  { slug: "seogi", title: "نشست ها" },
] as const;

function newTechniqueGroups(movements: TechniqueMovement[]) {
  const byHref = new Map<string, MovementLink>();
  for (const movement of movements) {
    if (!movement.isNew) continue;
    for (const link of movement.links ?? []) {
      if (movement.newLinks && !movement.newLinks.includes(link.href)) continue;
      if (!byHref.has(link.href)) byHref.set(link.href, link);
    }
  }
  return NEW_TECHNIQUE_GROUPS.map((group) => ({
    ...group,
    links: [...byHref.values()].filter((link) => link.href.split("/")[2] === group.slug),
  })).filter((group) => group.links.length > 0);
}

export function TechniqueMovements({
  movements,
  source,
}: {
  movements: TechniqueMovement[];
  source?: string;
}) {
  if (movements.length === 0) return null;
  const newGroups = newTechniqueGroups(movements);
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
                  {movement.description ? <span className="movement-description">{movement.description}</span> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {newGroups.length > 0 ? (
        <div className="movement-new-techniques">
          <h4>فن های تازه این فرم</h4>
          {newGroups.map((group) => (
            <div key={group.slug} className="movement-new-group">
              <span className="movement-new-group-title">{group.title}</span>
              <span className="movement-new-links">
                {group.links.map((link) => (
                  <Link key={link.href} href={link.href} className="movement-new-link">
                    {link.label}
                  </Link>
                ))}
              </span>
            </div>
          ))}
        </div>
      ) : null}
      {source ? <p className="tech-note">{source}</p> : null}
    </div>
  );
}
