"use client";
import { useState } from "react";

type Pan = { id: string; name: string; area: number };
const round = (d: number) => Math.PI * (d / 2) ** 2;
export const pans: Pan[] = [
  { id: "r6", name: "6 inch round", area: round(6) },
  { id: "r8", name: "8 inch round", area: round(8) },
  { id: "r9", name: "9 inch round", area: round(9) },
  { id: "r10", name: "10 inch round", area: round(10) },
  { id: "s8", name: "8 x 8 inch square", area: 64 },
  { id: "s9", name: "9 x 9 inch square", area: 81 },
  { id: "x711", name: "7 x 11 inch", area: 77 },
  { id: "x913", name: "9 x 13 inch", area: 117 },
  { id: "x1015", name: "10 x 15 inch jelly roll", area: 150 },
  { id: "x1318", name: "13 x 18 inch half sheet", area: 234 },
  { id: "l85", name: "8 1/2 x 4 1/2 inch loaf", area: 38.25 },
  { id: "l95", name: "9 x 5 inch loaf", area: 45 },
];

function nice(f: number) {
  const steps: [number, string][] = [[0.25, "1/4"], [0.33, "1/3"], [0.5, "1/2"], [0.67, "2/3"], [0.75, "3/4"], [1, "1"], [1.25, "1 1/4"], [1.33, "1 1/3"], [1.5, "1 1/2"], [1.67, "1 2/3"], [1.75, "1 3/4"], [2, "2"], [2.5, "2 1/2"], [3, "3"], [4, "4"]];
  let best = steps[0];
  for (const s of steps) if (Math.abs(s[0] - f) < Math.abs(best[0] - f)) best = s;
  return best[1];
}

export function PanConverter() {
  const [from, setFrom] = useState("r9");
  const [to, setTo] = useState("x913");
  const a = pans.find((p) => p.id === from)!;
  const b = pans.find((p) => p.id === to)!;
  const factor = b.area / a.area;
  const depth = a.area / b.area; // same batter in new pan
  const pct = Math.round(Math.abs(depth - 1) * 100);

  return (
    <div className="toolbox">
      <div className="toolbox__controls">
        <div className="field-row">
          <label className="field">
            <span>Recipe pan</span>
            <select value={from} onChange={(e) => setFrom(e.target.value)}>
              {pans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Your pan</span>
            <select value={to} onChange={(e) => setTo(e.target.value)}>
              {pans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </label>
        </div>
      </div>
      <div className="answer" aria-live="polite">
        {from === to ? (
          <p className="answer__big">Same pan, no changes needed.</p>
        ) : (
          <>
            <p className="answer__big">Multiply every ingredient by <strong>{factor.toFixed(2)}</strong> (about <strong>{nice(factor)}x</strong>).</p>
            <div className="answer__grid">
              <div className="leader"><span className="leader__name">Recipe pan area</span><span className="leader__dots" /><span className="leader__value">{Math.round(a.area)} sq in</span></div>
              <div className="leader"><span className="leader__name">Your pan area</span><span className="leader__dots" /><span className="leader__value">{Math.round(b.area)} sq in</span></div>
              <div className="leader"><span className="leader__name">Same batter, no scaling</span><span className="leader__dots" /><span className="leader__value">{pct < 5 ? "about the same depth" : `${pct}% ${depth > 1 ? "deeper" : "thinner"}`}</span></div>
            </div>
            <p className="small">
              {pct < 5
                ? "The pans are close in size, so the recipe and baking time should work as written."
                : depth > 1
                  ? "If you keep the recipe as is, the batter will be deeper: lower the oven by 25°F and expect a longer bake. Fill pans no more than two thirds full."
                  : "If you keep the recipe as is, the batter will be thinner: keep the same temperature and start checking 25 to 30% earlier."}
              {" "}Scaled recipes usually bake at the same temperature; check for doneness a few minutes early.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
