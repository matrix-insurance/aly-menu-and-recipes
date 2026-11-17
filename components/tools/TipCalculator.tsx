"use client";
import { useState } from "react";

const money = (n: number) => `$${n.toFixed(2)}`;

export function TipCalculator() {
  const [bill, setBill] = useState(60);
  const [tax, setTax] = useState(4.95);
  const [pct, setPct] = useState(18);
  const [people, setPeople] = useState(2);
  const [preTax, setPreTax] = useState(true);
  const [round, setRound] = useState(false);

  const base = preTax ? Math.max(0, bill - tax) : bill;
  let tip = (base * pct) / 100;
  let total = bill + tip;
  let each = total / people;
  if (round) { each = Math.ceil(each); total = each * people; tip = total - bill; }

  return (
    <div className="toolbox">
      <div className="toolbox__controls">
        <div className="field-row">
          <label className="field"><span>Bill total, including tax ($)</span><input type="number" min={0} step={0.01} value={bill} onChange={(e) => setBill(Math.max(0, Number(e.target.value) || 0))} /></label>
          <label className="field"><span>Tax on the bill ($)</span><input type="number" min={0} step={0.01} value={tax} onChange={(e) => setTax(Math.max(0, Number(e.target.value) || 0))} /></label>
        </div>
        <div className="quick" role="group" aria-label="Tip percentage">
          {[15, 18, 20, 22, 25].map((p) => <button key={p} type="button" className={pct === p ? "on" : ""} aria-pressed={pct === p} onClick={() => setPct(p)}>{p}%</button>)}
        </div>
        <div className="field-row">
          <label className="field"><span>Custom tip %</span><input type="number" min={0} max={50} value={pct} onChange={(e) => setPct(Math.max(0, Number(e.target.value) || 0))} /></label>
          <label className="field"><span>Split between</span><input type="number" min={1} max={30} value={people} onChange={(e) => setPeople(Math.max(1, Number(e.target.value) || 1))} /></label>
        </div>
        <label className="bb__check"><input type="checkbox" checked={preTax} onChange={(e) => setPreTax(e.target.checked)} /> Tip on the amount before tax</label>
        <label className="bb__check"><input type="checkbox" checked={round} onChange={(e) => setRound(e.target.checked)} /> Round each share up to the next dollar</label>
      </div>
      <div className="answer" aria-live="polite">
        <p className="answer__big">{people > 1 ? <>Each person pays <strong>{money(each)}</strong>.</> : <>Leave a <strong>{money(tip)}</strong> tip.</>}</p>
        <div className="answer__grid">
          <div className="leader"><span className="leader__name">Tip ({round ? `${base ? ((tip / base) * 100).toFixed(1) : pct}%` : `${pct}%`})</span><span className="leader__dots" /><span className="leader__value">{money(tip)}</span></div>
          <div className="leader"><span className="leader__name">Total with tip</span><span className="leader__dots" /><span className="leader__value">{money(total)}</span></div>
          {people > 1 && <div className="leader"><span className="leader__name">Tip per person</span><span className="leader__dots" /><span className="leader__value">{money(tip / people)}</span></div>}
        </div>
        <p className="small">Nothing you type leaves your browser.</p>
      </div>
    </div>
  );
}
