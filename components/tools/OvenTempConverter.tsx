"use client";
import { useState } from "react";
import { ovenChart } from "@/lib/oven";


type Unit = "F" | "C" | "fan" | "gas";
const toF = (v: number, u: Unit) => (u === "F" ? v : u === "C" ? (v * 9) / 5 + 32 : u === "fan" ? ((v + 20) * 9) / 5 + 32 : v);

export function OvenTempConverter() {
  const [unit, setUnit] = useState<Unit>("F");
  const [val, setVal] = useState(350);
  const [gas, setGas] = useState("4");

  const f = unit === "gas" ? ovenChart.find((r) => r.gas === gas)!.f : toF(val, unit);
  const c = ((f - 32) * 5) / 9;
  const nearest = ovenChart.reduce((a, r) => (Math.abs(r.f - f) < Math.abs(a.f - f) ? r : a));
  const r5 = (n: number) => Math.round(n / 5) * 5;

  return (
    <div className="toolbox">
      <div className="toolbox__controls">
        <div className="quick" role="group" aria-label="Convert from">
          {([["F", "°F"], ["C", "°C"], ["fan", "Fan °C"], ["gas", "Gas mark"]] as [Unit, string][]).map(([u, l]) => (
            <button key={u} type="button" className={unit === u ? "on" : ""} onClick={() => setUnit(u)}>{l}</button>
          ))}
        </div>
        {unit === "gas" ? (
          <label className="field">
            <span>Gas mark</span>
            <select value={gas} onChange={(e) => setGas(e.target.value)}>
              {ovenChart.map((r) => <option key={r.gas} value={r.gas}>Gas mark {r.gas}</option>)}
            </select>
          </label>
        ) : (
          <label className="field">
            <span>Temperature ({unit === "F" ? "°F" : unit === "C" ? "°C" : "fan oven °C"})</span>
            <input type="number" step={5} value={val} onChange={(e) => setVal(Number(e.target.value) || 0)} />
          </label>
        )}
      </div>
      <div className="answer" aria-live="polite">
        <p className="answer__big"><strong>{Math.round(f)}°F</strong> = <strong>{Math.round(c)}°C</strong></p>
        <div className="answer__grid">
          <div className="leader"><span className="leader__name">Fan or convection oven</span><span className="leader__dots" /><span className="leader__value">{r5(c - 20)}°C / {r5(f - 25)}°F</span></div>
          <div className="leader"><span className="leader__name">Closest gas mark</span><span className="leader__dots" /><span className="leader__value">{nearest.gas}</span></div>
          <div className="leader"><span className="leader__name">Oven heat</span><span className="leader__dots" /><span className="leader__value">{nearest.desc}</span></div>
        </div>
        <p className="small">Fan (convection) ovens cook hotter, so recipes usually lower the temperature by about 20°C or 25°F. Oven dials vary; an inexpensive oven thermometer shows the real temperature.</p>
      </div>
    </div>
  );
}
