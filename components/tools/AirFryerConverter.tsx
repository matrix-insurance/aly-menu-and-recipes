"use client";
import { useState } from "react";

const MAX_F = 400;
const fToC = (f: number) => Math.round(((f - 32) * 5) / 9 / 5) * 5;
const cToF = (c: number) => Math.round((c * 9) / 5 + 32);

export function AirFryerConverter() {
  const [scale, setScale] = useState<"F" | "C">("F");
  const [temp, setTemp] = useState(425);
  const [time, setTime] = useState(30);

  // Work natively in each scale: 25°F lower, or 15°C lower, rounded to 5 degrees.
  const max = scale === "F" ? MAX_F : 200;
  let af = Math.round((temp - (scale === "F" ? 25 : 15)) / 5) * 5;
  const capped = af > max;
  if (capped) af = max;
  const afTime = Math.max(1, Math.round(time * 0.8));
  const check = Math.max(1, Math.round(time * 0.6));
  const shown = `${af}°${scale}`;

  function switchScale(s: "F" | "C") {
    if (s === scale) return;
    setTemp(s === "C" ? fToC(temp) : cToF(temp));
    setScale(s);
  }

  return (
    <div className="toolbox">
      <div className="toolbox__controls">
        <div className="quick" role="group" aria-label="Temperature scale">
          <button type="button" className={scale === "F" ? "on" : ""} onClick={() => switchScale("F")}>°F</button>
          <button type="button" className={scale === "C" ? "on" : ""} onClick={() => switchScale("C")}>°C</button>
        </div>
        <div className="field-row">
          <label className="field">
            <span>Oven temperature (°{scale})</span>
            <input type="number" min={scale === "F" ? 200 : 90} max={scale === "F" ? 550 : 290} step={5} value={temp} onChange={(e) => setTemp(Number(e.target.value) || 0)} />
          </label>
          <label className="field">
            <span>Oven time (minutes)</span>
            <input type="number" min={1} max={300} value={time} onChange={(e) => setTime(Math.max(1, Number(e.target.value) || 1))} />
          </label>
        </div>
      </div>

      <div className="answer" aria-live="polite">
        <p className="answer__big">Air fry at <strong>{shown}</strong> for about <strong>{afTime} minutes</strong>.</p>
        <div className="answer__grid">
          <div className="leader"><span className="leader__name">Start checking at</span><span className="leader__dots" /><span className="leader__value">{check} min</span></div>
          <div className="leader"><span className="leader__name">Shake or flip</span><span className="leader__dots" /><span className="leader__value">halfway, around {Math.round(afTime / 2)} min</span></div>
        </div>
        {capped && <p className="small">Most air fryers top out at 400°F (200°C), so the temperature is set to the maximum. Check early.</p>}
        <p className="small">This uses the common rule of about 25°F (15°C) lower and 20% less time. Air fryers vary, so always check doneness, and use a thermometer for meat.</p>
      </div>
    </div>
  );
}
