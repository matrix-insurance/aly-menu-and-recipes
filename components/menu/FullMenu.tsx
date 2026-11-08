"use client";
import { useState } from "react";
import type { MenuItem, Combo } from "@/lib/menus";

const money = (n: number) => `$${n.toFixed(2)}`;
type Filter = "all" | "protein" | "light" | "veg";
const filters: [Filter, string][] = [
  ["all", "Everything"],
  ["protein", "25 g+ protein"],
  ["light", "Under 400 calories"],
  ["veg", "Vegetarian"],
];

function keep(i: MenuItem, f: Filter) {
  if (f === "protein") return (i.protein ?? 0) >= 25;
  if (f === "light") return i.cal !== undefined && i.cal < 400;
  if (f === "veg") return !!i.veg;
  return true;
}

export function FullMenu({ sections, items, combos, comboNote }: { sections: string[]; items: MenuItem[]; combos: Combo[]; comboNote: string }) {
  const [f, setF] = useState<Filter>("all");
  const hasProtein = items.some((i) => i.protein !== undefined);
  const opts = filters.filter(([k]) => k !== "protein" || hasProtein);
  const shown = sections.map((s) => ({ s, list: items.filter((i) => i.section === s && keep(i, f)) })).filter((g) => g.list.length);
  const count = shown.reduce((n, g) => n + g.list.length, 0);

  return (
    <div className="fmenu">
      <div className="quick fmenu__filters" role="group" aria-label="Filter the menu">
        {opts.map(([k, l]) => (
          <button key={k} type="button" className={f === k ? "on" : ""} aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>
        ))}
      </div>
      <p className="small" aria-live="polite">{count} items</p>
      <div className="fmenu__cols">
        {shown.map(({ s, list }) => (
          <section key={s} className="fmenu__sec">
            <h3>{s}</h3>
            <ul>
              {list.map((i) => (
                <li key={i.name} className="fmenu__row">
                  <div className="leader">
                    <span className="leader__name">{i.name}{i.note ? <span className="fmenu__note"> ({i.note})</span> : null}</span>
                    <span className="leader__dots" />
                    <span className="leader__value">{money(i.price)}</span>
                  </div>
                  <span className="fmenu__facts">
                    {i.cal !== undefined ? `${i.cal} cal` : "Calories vary"}
                    {i.protein !== undefined ? `, ${i.protein} g protein` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {f === "all" && combos.length > 0 && (
          <section className="fmenu__sec">
            <h3>Meals and deals</h3>
            <ul>
              {combos.map((c) => (
                <li key={c.name} className="fmenu__row">
                  <div className="leader">
                    <span className="leader__name">{c.name}</span>
                    <span className="leader__dots" />
                    <span className="leader__value">{money(c.price)}</span>
                  </div>
                  {c.note && <span className="fmenu__facts">{c.note}</span>}
                </li>
              ))}
            </ul>
            <p className="small">{comboNote}</p>
          </section>
        )}
      </div>
    </div>
  );
}
