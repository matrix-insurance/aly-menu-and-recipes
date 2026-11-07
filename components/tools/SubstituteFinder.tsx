"use client";
import { useMemo, useState } from "react";
import { substitutes } from "@/lib/substitutes";

const groups = ["All", ...Array.from(new Set(substitutes.map((s) => s.group)))];

export function SubstituteFinder() {
  const [q, setQ] = useState("");
  const [group, setGroup] = useState("All");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return substitutes.filter(
      (s) => (group === "All" || s.group === group) && (!term || s.name.toLowerCase().includes(term) || s.swaps.some((w) => w.toLowerCase().includes(term))),
    );
  }, [q, group]);

  return (
    <div className="toolbox">
      <div className="toolbox__controls">
        <label className="field">
          <span>What are you out of?</span>
          <input type="search" placeholder="Try buttermilk, egg, brown sugar" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <div className="quick" role="group" aria-label="Ingredient group">
          {groups.map((g) => (
            <button key={g} type="button" className={group === g ? "on" : ""} onClick={() => setGroup(g)}>{g}</button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        {list.length === 0 ? (
          <p className="answer">No match for "{q}". Try a simpler word, like "sugar" or "cream".</p>
        ) : (
          <ul className="subs">
            {list.map((s) => (
              <li key={s.name} className="result">
                <div className="result__head"><span className="subs__name">{s.name}</span><span className="subs__for">for {s.for}</span></div>
                <ul className="result__list">
                  {s.swaps.map((w) => <li key={w}>{w}</li>)}
                </ul>
                {s.note && <p className="small">{s.note}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
