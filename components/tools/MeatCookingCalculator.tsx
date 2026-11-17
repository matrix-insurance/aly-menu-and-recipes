"use client";
import { useState } from "react";

// Oven roasting guide. Times are typical ranges; a thermometer decides doneness.
type Cut = {
  id: string; group: string; name: string; oven: number;
  mode: "perLb" | "perInch" | "fixed"; min: number; max: number;
  doneness: "red" | "poultry" | "fish" | "braise"; rest: number; note?: string;
};

const cuts: Cut[] = [
  { id: "rib", group: "Beef", name: "Rib roast, bone-in (prime rib)", oven: 325, mode: "perLb", min: 20, max: 25, doneness: "red", rest: 20 },
  { id: "ribeye", group: "Beef", name: "Ribeye roast, boneless", oven: 325, mode: "perLb", min: 18, max: 22, doneness: "red", rest: 15 },
  { id: "tenderloin", group: "Beef", name: "Tenderloin, whole", oven: 425, mode: "perLb", min: 10, max: 13, doneness: "red", rest: 10 },
  { id: "sirloin", group: "Beef", name: "Top sirloin or round roast", oven: 325, mode: "perLb", min: 25, max: 30, doneness: "red", rest: 15 },
  { id: "chuck", group: "Beef", name: "Chuck pot roast (braised, covered)", oven: 300, mode: "perLb", min: 50, max: 60, doneness: "braise", rest: 10, note: "Braise covered with about 1 inch of broth until fork tender." },
  { id: "lambleg", group: "Lamb", name: "Leg of lamb, bone-in", oven: 325, mode: "perLb", min: 20, max: 25, doneness: "red", rest: 15 },
  { id: "lamblegbl", group: "Lamb", name: "Leg of lamb, boneless", oven: 325, mode: "perLb", min: 25, max: 30, doneness: "red", rest: 15 },
  { id: "lambshoulder", group: "Lamb", name: "Lamb shoulder (slow roast, covered)", oven: 300, mode: "perLb", min: 45, max: 55, doneness: "braise", rest: 15 },
  { id: "chicken", group: "Chicken", name: "Whole chicken", oven: 375, mode: "perLb", min: 18, max: 22, doneness: "poultry", rest: 15 },
  { id: "breast", group: "Chicken", name: "Bone-in chicken breasts", oven: 400, mode: "fixed", min: 35, max: 45, doneness: "poultry", rest: 5 },
  { id: "thighs", group: "Chicken", name: "Bone-in chicken thighs or drumsticks", oven: 425, mode: "fixed", min: 35, max: 45, doneness: "poultry", rest: 5, note: "Thighs are most tender at 175°F to 185°F." },
  { id: "turkeybreast", group: "Turkey", name: "Turkey breast, bone-in", oven: 325, mode: "perLb", min: 20, max: 25, doneness: "poultry", rest: 20 },
  { id: "turkey", group: "Turkey", name: "Whole turkey, unstuffed", oven: 325, mode: "perLb", min: 13, max: 15, doneness: "poultry", rest: 30 },
  { id: "salmon", group: "Fish", name: "Salmon fillet", oven: 400, mode: "perInch", min: 12, max: 15, doneness: "fish", rest: 0 },
  { id: "whitefish", group: "Fish", name: "Cod, halibut or other white fish", oven: 400, mode: "perInch", min: 10, max: 12, doneness: "fish", rest: 0 },
];

const red = [
  { id: "mr", label: "Medium rare", pull: 130, final: 135 },
  { id: "m", label: "Medium", pull: 140, final: 145 },
  { id: "mw", label: "Medium well", pull: 145, final: 150 },
  { id: "w", label: "Well done", pull: 155, final: 160 },
];
const toC = (f: number) => Math.round(((f - 32) * 5) / 9);
const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} hr${m % 60 ? ` ${Math.round(m % 60)} min` : ""}` : `${Math.round(m)} min`);

export function MeatCookingCalculator() {
  const [id, setId] = useState("rib");
  const [weight, setWeight] = useState(5);
  const [unit, setUnit] = useState<"lb" | "kg">("lb");
  const [inches, setInches] = useState(1);
  const [done, setDone] = useState("m");
  const cut = cuts.find((c) => c.id === id)!;
  const lb = unit === "kg" ? weight * 2.2046 : weight;

  let lo = cut.min, hi = cut.max;
  if (cut.mode === "perLb") { lo = cut.min * lb; hi = cut.max * lb; }
  if (cut.mode === "perInch") { lo = cut.min * inches; hi = cut.max * inches; }

  let pull: number, final: number, label: string;
  if (cut.doneness === "red") {
    const d = red.find((x) => x.id === done)!; pull = d.pull; final = d.final; label = d.label;
  } else if (cut.doneness === "poultry") { pull = 160; final = 165; label = "Safe and juicy"; }
  else if (cut.doneness === "fish") { pull = 140; final = 145; label = "Flakes easily"; }
  else { pull = 195; final = 205; label = "Fork tender"; }

  const groups = Array.from(new Set(cuts.map((c) => c.group)));

  return (
    <div className="toolbox">
      <div className="toolbox__controls">
        <label className="field">
          <span>What are you cooking?</span>
          <select value={id} onChange={(e) => setId(e.target.value)}>
            {groups.map((g) => (
              <optgroup key={g} label={g}>
                {cuts.filter((c) => c.group === g).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        {cut.mode === "perLb" && (
          <div className="field-row">
            <label className="field"><span>Weight ({unit})</span><input type="number" min={0.5} max={30} step={0.25} value={weight} onChange={(e) => setWeight(Math.max(0.5, Number(e.target.value) || 0.5))} /></label>
            <div className="field"><span>Unit</span>
              <div className="quick" role="group" aria-label="Weight unit">
                <button type="button" className={unit === "lb" ? "on" : ""} onClick={() => unit !== "lb" && (setUnit("lb"), setWeight(Math.round(weight * 2.2046 * 4) / 4))}>lb</button>
                <button type="button" className={unit === "kg" ? "on" : ""} onClick={() => unit !== "kg" && (setUnit("kg"), setWeight(Math.round((weight / 2.2046) * 4) / 4))}>kg</button>
              </div>
            </div>
          </div>
        )}
        {cut.mode === "perInch" && (
          <label className="field"><span>Thickness at the thickest part (inches)</span><input type="number" min={0.25} max={3} step={0.25} value={inches} onChange={(e) => setInches(Math.max(0.25, Number(e.target.value) || 0.25))} /></label>
        )}
        {cut.doneness === "red" && (
          <div className="quick" role="group" aria-label="Doneness">
            {red.map((d) => <button key={d.id} type="button" className={done === d.id ? "on" : ""} aria-pressed={done === d.id} onClick={() => setDone(d.id)}>{d.label}</button>)}
          </div>
        )}
      </div>

      <div className="answer" aria-live="polite">
        <p className="answer__big">Roast at <strong>{cut.oven}°F ({toC(cut.oven)}°C)</strong> for about <strong>{fmt(lo)} to {fmt(hi)}</strong>.</p>
        <div className="answer__grid">
          <div className="leader"><span className="leader__name">Take it out at</span><span className="leader__dots" /><span className="leader__value">{pull}°F ({toC(pull)}°C)</span></div>
          <div className="leader"><span className="leader__name">After resting</span><span className="leader__dots" /><span className="leader__value">{final}°F ({toC(final)}°C)</span></div>
          {cut.rest > 0 && <div className="leader"><span className="leader__name">Rest before slicing</span><span className="leader__dots" /><span className="leader__value">{cut.rest} min</span></div>}
          <div className="leader"><span className="leader__name">Start checking at</span><span className="leader__dots" /><span className="leader__value">{fmt(lo * 0.85)}</span></div>
        </div>
        <p className="small">Target: {label.toLowerCase()} at {final}°F.</p>
        {cut.note && <p className="small">{cut.note}</p>}
        {cut.doneness === "red" && <p className="small">The USDA recommends cooking whole cuts of beef and lamb to at least 145°F (63°C) with a 3 minute rest. Medium rare is a popular choice, but 145°F is the official safe minimum.</p>}
        <p className="small">Times are typical ranges for meat that starts in the fridge. Ovens vary, so always use an instant-read thermometer in the thickest part, away from bone.</p>
      </div>
    </div>
  );
}
