"use client";
import { useState } from "react";
import type { IngredientGroup } from "@/lib/types";
import { formatAmount } from "@/lib/fraction";

export function Ingredients({ groups, servings }: { groups: IngredientGroup[]; servings: number }) {
  const [count, setCount] = useState(servings);
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const factor = count / servings;

  return (
    <div className="ingr">
      <div className="scaler" role="group" aria-label="Adjust servings">
        <span className="scaler__label">Servings</span>
        <button type="button" onClick={() => setCount((c) => Math.max(1, c - 1))} aria-label="Fewer servings">−</button>
        <output aria-live="polite">{count}</output>
        <button type="button" onClick={() => setCount((c) => Math.min(48, c + 1))} aria-label="More servings">+</button>
        {[1, 2, 3].map((m) => (
          <button key={m} type="button" className={count === servings * m ? "on" : ""} onClick={() => setCount(servings * m)}>
            {m}x
          </button>
        ))}
      </div>
      {groups.map((g, gi) => (
        <div key={gi} className="ingr__group">
          {g.title && <h3 className="ingr__title">{g.title}</h3>}
          <ul>
            {g.items.map((it, i) => {
              const id = `${gi}-${i}`;
              const amt =
                it.amount !== undefined
                  ? formatAmount(it.amount * factor) +
                    (it.amountMax !== undefined ? ` to ${formatAmount(it.amountMax * factor)}` : "")
                  : "";
              return (
                <li key={id} className={checked[id] ? "done" : ""}>
                  <label>
                    <input type="checkbox" checked={!!checked[id]} onChange={() => setChecked((c) => ({ ...c, [id]: !c[id] }))} />
                    <span>
                      {amt && <strong>{amt}{it.unit ? ` ${it.unit}` : ""} </strong>}
                      {it.item}
                      {it.note && <em>, {it.note}</em>}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
