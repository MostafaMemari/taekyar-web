import Link from "next/link";

import type { TechniqueMovement } from "@/data/techniques";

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
      <ol className="steps">
        {movements.map((movement) => (
          <li key={movement.count}>
            <div>
              <b>
                {movement.title}
                {movement.isNew ? <span className="ref-tag" style={{ marginInlineStart: "8px" }}>جدید</span> : null}
              </b>
              <p>{movement.stance}؛ {movement.description}</p>
              {movement.links && movement.links.length > 0 ? (
                <div className="ref-chips" style={{ marginTop: "8px" }}>
                  {movement.links.map((link) => (
                    <Link key={link.href} className="ref-tag" href={link.href}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
      {source ? <p className="tech-note">{source}</p> : null}
    </div>
  );
}
