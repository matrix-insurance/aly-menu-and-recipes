"use client";
import { useState } from "react";

// USDA FSIS roasting times at 325°F (163°C), in hours [min, max].
const UNSTUFFED: [number, number, number, number][] = [
  [4, 8, 1.5, 3.25], [8, 12, 2.75, 3], [12, 14, 3, 3.75], [14, 18, 3.75, 4.25],
  [18, 20, 4.25, 4.5], [20, 24, 4.5, 5], [24, 30, 5, 5.25],
];
const STUFFED: [number, number, number, number][] = [
  [8, 12, 3, 3.5], [12, 14, 3.5, 4], [14, 18, 4, 4.25],
  [18, 20, 4.25, 4.75], [20, 24, 4.75, 5.25], [24, 30, 5.25, 6.25],
];

function roastRange(lb: number, stuffed: boolean): [number, number] | null {
  const table = stuffed ? STUFFED : UNSTUFFED;
  const row = table.find(([lo, hi]) => lb >= lo && lb <= hi) ?? null;
  return row ? [row[2], row[3]] : null;
}

function hm(hours: number) {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return m ? `${h} hr ${m} min` : `${h} hr`;
}
function clock(d: Date) {
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}
function day(d: Date) {
  return d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
}

export function TurkeyCalculator() {
  const [guests, setGuests] = useState(10);
  const [leftovers, setLeftovers] = useState(true);
  const [weight, setWeight] = useState(15);
  const [stuffed, setStuffed] = useState(false);
  const [date, setDate] = useState("2026-11-26");
  const [time, setTime] = useState("16:00");

  const size = Math.ceil(guests * (leftovers ? 1.5 : 1));
  const range = roastRange(weight, stuffed);
  const fridgeDays = Math.ceil(weight / 4);
  const waterHours = weight * 0.5;

  let plan: { thaw: Date; oven: Date; out: Date; eat: Date } | null = null;
  if (range && date && time) {
    const eat = new Date(`${date}T${time}:00`);
    if (!Number.isNaN(eat.getTime())) {
      const out = new Date(eat.getTime() - 40 * 60000); // 30 min rest + 10 min carving
      const oven = new Date(out.getTime() - range[1] * 3600000);
      const thaw = new Date(eat);
      thaw.setDate(thaw.getDate() - fridgeDays - 1);
      plan = { thaw, oven, out, eat };
    }
  }

  return (
    <div className="toolbox">
      <section className="toolbox__controls" aria-labelledby="tk-size">
        <h2 id="tk-size" className="toolbox__h">1. How big a turkey do I need?</h2>
        <div className="field-row">
          <label className="field">
            <span>Number of guests</span>
            <input type="number" min={1} max={60} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))} />
          </label>
          <div className="field">
            <span>Leftovers?</span>
            <div className="quick" role="group" aria-label="Leftovers">
              <button type="button" className={leftovers ? "on" : ""} onClick={() => setLeftovers(true)}>Yes, please</button>
              <button type="button" className={!leftovers ? "on" : ""} onClick={() => setLeftovers(false)}>Just dinner</button>
            </div>
          </div>
        </div>
        <div className="answer" aria-live="polite">
          <p className="answer__big">Buy a <strong>{size} lb</strong> whole turkey.</p>
          <p className="small">Based on {leftovers ? "1 1/2 pounds" : "1 pound"} of whole turkey per person. {size > 24 ? "For more than 24 pounds, two smaller turkeys cook faster and more evenly than one giant bird." : ""}</p>
          {size !== weight && size <= 30 && (
            <button type="button" className="linkbtn" onClick={() => setWeight(size)}>Use {size} lb in the timer below</button>
          )}
        </div>
      </section>

      <section className="toolbox__controls" aria-labelledby="tk-time">
        <h2 id="tk-time" className="toolbox__h">2. Thawing and roasting times</h2>
        <div className="field-row">
          <label className="field">
            <span>Turkey weight (lb)</span>
            <input type="number" min={4} max={30} step={0.5} value={weight} onChange={(e) => setWeight(Number(e.target.value) || 0)} />
          </label>
          <div className="field">
            <span>Stuffed?</span>
            <div className="quick" role="group" aria-label="Stuffing">
              <button type="button" className={!stuffed ? "on" : ""} onClick={() => setStuffed(false)}>Unstuffed</button>
              <button type="button" className={stuffed ? "on" : ""} onClick={() => setStuffed(true)}>Stuffed</button>
            </div>
          </div>
        </div>
        <div className="field-row">
          <label className="field">
            <span>Dinner date</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="field">
            <span>Dinner time</span>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </label>
        </div>

        <div className="answer" aria-live="polite">
          {!range ? (
            <p className="answer__big">{stuffed && weight < 8 ? "Stuff only turkeys of 8 lb or more." : "Enter a weight between 4 and 30 lb."}</p>
          ) : (
            <>
              <p className="answer__big">Roast at <strong>325°F</strong> for <strong>{hm(range[0])} to {hm(range[1])}</strong>.</p>
              <div className="answer__grid">
                <div className="leader"><span className="leader__name">Thaw in the fridge</span><span className="leader__dots" /><span className="leader__value">{fridgeDays} {fridgeDays === 1 ? "day" : "days"}</span></div>
                <div className="leader"><span className="leader__name">Or thaw in cold water</span><span className="leader__dots" /><span className="leader__value">about {hm(waterHours)}</span></div>
                <div className="leader"><span className="leader__name">Done when the thigh reads</span><span className="leader__dots" /><span className="leader__value">165°F (74°C)</span></div>
                <div className="leader"><span className="leader__name">Rest before carving</span><span className="leader__dots" /><span className="leader__value">20 to 30 min</span></div>
              </div>
              {plan && (
                <>
                  <h3 className="toolbox__h3">Your timeline</h3>
                  <ol className="timeline">
                    <li><strong>{day(plan.thaw)}:</strong> move the frozen turkey to the fridge (on a tray).</li>
                    <li><strong>{clock(new Date(plan.oven.getTime() - 3600000))}:</strong> take the turkey out of the fridge and heat the oven to 325°F.</li>
                    <li><strong>{clock(plan.oven)}:</strong> turkey goes in the oven.</li>
                    <li><strong>{clock(new Date(plan.oven.getTime() + range[0] * 3600000))}:</strong> start checking the temperature.</li>
                    <li><strong>{clock(plan.out)}:</strong> latest time out of the oven; rest under foil.</li>
                    <li><strong>{clock(plan.eat)}:</strong> carve and serve.</li>
                  </ol>
                </>
              )}
              <p className="small">Times are USDA guidelines for a thawed turkey in a 325°F oven. Cold water thawing means changing the water every 30 minutes and cooking the turkey right after. Always confirm with a thermometer in the thickest part of the thigh, the wing and the breast{stuffed ? ", and the center of the stuffing must also reach 165°F" : ""}.</p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
