"use client";
import { useEffect, useMemo, useState } from "react";
import { formatAmount } from "@/lib/fraction";

export type PlannerRecipe = {
  slug: string;
  title: string;
  category: string;
  items: { amount?: number; unit?: string; item: string }[];
};

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const KEY = "aly_meal_plan_v1";
type Plan = Record<string, string>; // day -> recipe slug or "note:<text>"

export function MealPlanner({ recipes }: { recipes: PlannerRecipe[] }) {
  const [plan, setPlan] = useState<Plan>({});
  const [have, setHave] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved) setPlan(JSON.parse(saved));
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(plan)); } catch {}
  }, [plan]);

  const byCat = useMemo(() => {
    const m = new Map<string, PlannerRecipe[]>();
    recipes.forEach((r) => m.set(r.category, [...(m.get(r.category) ?? []), r]));
    return [...m.entries()];
  }, [recipes]);

  const chosen = DAYS.map((d) => recipes.find((r) => r.slug === plan[d])).filter(Boolean) as PlannerRecipe[];

  // Merge identical item + unit across the week.
  const list = useMemo(() => {
    const m = new Map<string, { item: string; unit?: string; amount?: number; count: number }>();
    chosen.forEach((r) =>
      r.items.forEach((i) => {
        const key = `${i.item.toLowerCase()}|${i.unit ?? ""}`;
        const cur = m.get(key);
        if (cur) {
          cur.count++;
          if (i.amount !== undefined) cur.amount = (cur.amount ?? 0) + i.amount;
        } else m.set(key, { item: i.item, unit: i.unit, amount: i.amount, count: 1 });
      }),
    );
    return [...m.values()].sort((a, b) => a.item.localeCompare(b.item));
  }, [chosen]);

  const setDay = (d: string, v: string) => setPlan((p) => ({ ...p, [d]: v }));

  return (
    <div className="planner">
      <ol className="planner__days">
        {DAYS.map((d) => {
          const r = recipes.find((x) => x.slug === plan[d]);
          return (
            <li key={d} className="planner__day">
              <label className="field">
                <span>{d}</span>
                <select value={plan[d] ?? ""} onChange={(e) => setDay(d, e.target.value)}>
                  <option value="">No plan yet</option>
                  <option value="leftovers">Leftovers or eating out</option>
                  {byCat.map(([cat, rs]) => (
                    <optgroup key={cat} label={cat}>
                      {rs.map((x) => <option key={x.slug} value={x.slug}>{x.title}</option>)}
                    </optgroup>
                  ))}
                </select>
              </label>
              {r && <a className="planner__link" href={`/recipe/${r.slug}/`}>Open recipe</a>}
            </li>
          );
        })}
      </ol>

      <section className="planner__list" aria-labelledby="shop-title">
        <div className="result__head">
          <h2 id="shop-title" className="planner__h">Shopping list</h2>
          <div className="planner__btns">
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => window.print()} disabled={!list.length}>Print</button>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => { setPlan({}); setHave({}); }}>Clear week</button>
          </div>
        </div>
        {list.length ? (
          <>
            <p className="small">{chosen.length} {chosen.length === 1 ? "recipe" : "recipes"} planned. Tick what you already have.</p>
            <ul className="shop">
              {list.map((i) => {
                const key = `${i.item}|${i.unit ?? ""}`;
                return (
                  <li key={key} className={have[key] ? "done" : ""}>
                    <label>
                      <input type="checkbox" checked={!!have[key]} onChange={() => setHave((h) => ({ ...h, [key]: !h[key] }))} />
                      <span>
                        {i.amount !== undefined && <strong>{formatAmount(i.amount)}{i.unit ? ` ${i.unit}` : ""} </strong>}
                        {i.item}
                        {i.amount === undefined && i.count > 1 && <em> (for {i.count} recipes)</em>}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <p className="empty">Pick a recipe for any day and its ingredients appear here, combined for the whole week.</p>
        )}
        <p className="small">Your plan is saved in this browser only.</p>
      </section>
    </div>
  );
}
