"use client";
import { useMemo, useState } from "react";
import { formatAmount, parseLine } from "@/lib/fraction";

export type ScalerRecipe = { slug: string; title: string; servings: number; lines: string[] };

const SAMPLE = `2 cups all-purpose flour
1 1/2 tsp baking powder
1/2 tsp salt
3/4 cup milk
2 large eggs
Salt and pepper to taste`;

export function RecipeScaler({ recipes }: { recipes: ScalerRecipe[] }) {
  const [text, setText] = useState(SAMPLE);
  const [from, setFrom] = useState(4);
  const [to, setTo] = useState(8);
  const [copied, setCopied] = useState(false);
  const factor = from > 0 ? to / from : 1;

  const out = useMemo(
    () =>
      text.split("\n").map((raw) => {
        const line = raw.trim();
        if (!line) return { line: "", scaled: "", changed: false };
        const p = parseLine(line);
        if (p.amount === undefined) return { line, scaled: line, changed: false };
        // Also scale weights written inside the line, like "(280 g)" or "14 oz".
        const rest = p.rest.replace(/(\d+(?:\.\d+)?)\s?(g|kg|oz|ml|lb)\b/g, (_, n, u) => `${Math.round(Number(n) * factor * 10) / 10} ${u}`);
        const amt = formatAmount(p.amount * factor) + (p.amountMax !== undefined ? ` to ${formatAmount(p.amountMax * factor)}` : "");
        return { line, scaled: `${amt} ${rest}`.trim(), changed: true };
      }),
    [text, factor],
  );

  function load(slug: string) {
    const r = recipes.find((x) => x.slug === slug);
    if (!r) return;
    setText(r.lines.join("\n"));
    setFrom(r.servings);
    setTo(r.servings * 2);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(out.map((o) => o.scaled).filter(Boolean).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  return (
    <div className="toolbox">
      <div className="toolbox__controls">
        <label className="field">
          <span>Start from one of our recipes</span>
          <select defaultValue="" onChange={(e) => load(e.target.value)}>
            <option value="" disabled>Choose a recipe</option>
            {recipes.map((r) => <option key={r.slug} value={r.slug}>{r.title}</option>)}
          </select>
        </label>
        <div className="field-row">
          <label className="field">
            <span>Recipe makes</span>
            <input type="number" min={1} max={200} value={from} onChange={(e) => setFrom(Math.max(1, Number(e.target.value) || 1))} />
          </label>
          <label className="field">
            <span>I want to make</span>
            <input type="number" min={1} max={500} value={to} onChange={(e) => setTo(Math.max(1, Number(e.target.value) || 1))} />
          </label>
        </div>
        <div className="quick" role="group" aria-label="Quick scale">
          {[0.5, 2, 3].map((m) => (
            <button key={m} type="button" className={factor === m ? "on" : ""} onClick={() => setTo(Math.max(1, Math.round(from * m * 100) / 100))}>
              {m === 0.5 ? "Half" : `${m}x`}
            </button>
          ))}
        </div>
      </div>

      <div className="toolbox__io">
        <label className="field">
          <span>Ingredients, one per line</span>
          <textarea rows={10} value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
        </label>
        <div className="result" aria-live="polite">
          <div className="result__head">
            <span>Scaled by {formatAmount(factor)}x</span>
            <button type="button" className="btn btn--ghost btn--sm" onClick={copy}>{copied ? "Copied" : "Copy list"}</button>
          </div>
          <ul className="result__list">
            {out.filter((o) => o.line).map((o, i) => (
              <li key={i} className={o.changed ? "" : "same"}>{o.scaled}</li>
            ))}
          </ul>
          <p className="small">Lines without a number at the start, like &ldquo;salt to taste&rdquo;, stay the same.</p>
        </div>
      </div>
    </div>
  );
}
