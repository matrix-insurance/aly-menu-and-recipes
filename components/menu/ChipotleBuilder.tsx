"use client";
import { useState } from "react";

// Bowl builder: adds up price and approximate calories for a Chipotle order.
// Prices checked November 2026 (they vary by location). Calories are approximate.
type Opt = { id: string; label: string; cal: number; price?: number };

const formats: Opt[] = [
  { id: "bowl", label: "Bowl", cal: 0 },
  { id: "burrito", label: "Burrito", cal: 320 },
  { id: "salad", label: "Salad", cal: 5 },
];
const proteins: (Opt & { price: number; side: number })[] = [
  { id: "chicken", label: "Chicken", cal: 180, price: 9.79, side: 4.95 },
  { id: "pastor", label: "Chicken al Pastor", cal: 180, price: 10.15, side: 4.95 },
  { id: "honey", label: "Honey Chicken", cal: 200, price: 10.39, side: 4.95 },
  { id: "steak", label: "Steak", cal: 150, price: 11.68, side: 6.55 },
  { id: "barbacoa", label: "Barbacoa", cal: 170, price: 11.68, side: 6.55 },
  { id: "sofritas", label: "Sofritas", cal: 150, price: 9.79, side: 4.95 },
  { id: "veggie", label: "Veggie (guac included)", cal: 0, price: 9.79, side: 0 },
];
const rices: Opt[] = [
  { id: "white", label: "White rice", cal: 210 },
  { id: "brown", label: "Brown rice", cal: 210 },
  { id: "none", label: "No rice", cal: 0 },
];
const beans: Opt[] = [
  { id: "black", label: "Black beans", cal: 130 },
  { id: "pinto", label: "Pinto beans", cal: 130 },
  { id: "none", label: "No beans", cal: 0 },
];
const toppings: Opt[] = [
  { id: "fajita", label: "Fajita veggies", cal: 20 },
  { id: "tomato", label: "Fresh tomato salsa", cal: 25 },
  { id: "corn", label: "Roasted chili corn salsa", cal: 80 },
  { id: "green", label: "Tomatillo green salsa", cal: 15 },
  { id: "red", label: "Tomatillo red salsa", cal: 30 },
  { id: "cheese", label: "Cheese", cal: 110 },
  { id: "sourcream", label: "Sour cream", cal: 110 },
  { id: "lettuce", label: "Lettuce", cal: 5 },
];
const extras: Opt[] = [
  { id: "guac", label: "Guacamole", cal: 230, price: 2.95 },
  { id: "queso", label: "Queso blanco", cal: 120, price: 2.95 },
  { id: "dressing", label: "Honey vinaigrette", cal: 220 },
  { id: "chips", label: "Side of chips", cal: 540, price: 2.35 },
];

const money = (n: number) => `$${n.toFixed(2)}`;

function Choice({ legend, opts, value, onPick }: { legend: string; opts: Opt[]; value: string; onPick: (id: string) => void }) {
  return (
    <fieldset className="bb__step">
      <legend>{legend}</legend>
      <div className="quick">
        {opts.map((o) => (
          <button key={o.id} type="button" className={value === o.id ? "on" : ""} aria-pressed={value === o.id} onClick={() => onPick(o.id)}>{o.label}</button>
        ))}
      </div>
    </fieldset>
  );
}

export function ChipotleBuilder() {
  const [format, setFormat] = useState("bowl");
  const [protein, setProtein] = useState("chicken");
  const [double, setDouble] = useState(false);
  const [rice, setRice] = useState("white");
  const [bean, setBean] = useState("black");
  const [tops, setTops] = useState<string[]>(["fajita", "tomato", "cheese", "lettuce"]);
  const [ext, setExt] = useState<string[]>([]);

  const toggle = (list: string[], set: (v: string[]) => void, id: string) => set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const f = formats.find((x) => x.id === format)!;
  const p = proteins.find((x) => x.id === protein)!;
  const isVeggie = p.id === "veggie";
  const r = rices.find((x) => x.id === rice)!;
  const b = beans.find((x) => x.id === bean)!;

  const lines: { label: string; price: number; cal: number }[] = [
    { label: `${p.label.replace(" (guac included)", "")} ${f.label.toLowerCase()}`, price: p.price, cal: f.cal + p.cal },
  ];
  if (double && !isVeggie) lines.push({ label: `Double ${p.label.toLowerCase()}`, price: p.side, cal: p.cal });
  if (isVeggie) lines.push({ label: "Guacamole (included)", price: 0, cal: 230 });
  if (r.cal) lines.push({ label: r.label, price: 0, cal: r.cal });
  if (b.cal) lines.push({ label: b.label, price: 0, cal: b.cal });
  toppings.filter((t) => tops.includes(t.id)).forEach((t) => lines.push({ label: t.label, price: 0, cal: t.cal }));
  extras
    .filter((e) => ext.includes(e.id) && !(isVeggie && e.id === "guac"))
    .forEach((e) => lines.push({ label: e.label, price: e.price ?? 0, cal: e.cal }));

  const price = lines.reduce((s, l) => s + l.price, 0);
  const cal = lines.reduce((s, l) => s + l.cal, 0);

  const tips: string[] = [];
  if (ext.includes("guac") && !isVeggie) tips.push("Want guac without paying extra? The Veggie option includes it.");
  if (format === "burrito") tips.push("A bowl with the same fillings is about 320 calories lighter and costs the same.");
  if (format === "salad" && ext.includes("dressing")) tips.push("The vinaigrette adds about 220 calories. Salsa makes a good free dressing.");
  if (double && !isVeggie) tips.push(`Double protein adds ${money(p.side)}, the same as a side of ${p.side > 5 ? "steak or barbacoa" : "chicken"}.`);

  return (
    <div className="bb">
      <div className="bb__form">
        <Choice legend="1. Pick a format" opts={formats} value={format} onPick={setFormat} />
        <Choice legend="2. Pick a protein" opts={proteins} value={protein} onPick={setProtein} />
        {!isVeggie && (
          <label className="bb__check"><input type="checkbox" checked={double} onChange={(e) => setDouble(e.target.checked)} /> Double protein</label>
        )}
        <Choice legend="3. Rice" opts={rices} value={rice} onPick={setRice} />
        <Choice legend="4. Beans" opts={beans} value={bean} onPick={setBean} />
        <fieldset className="bb__step">
          <legend>5. Included toppings</legend>
          <div className="quick">
            {toppings.map((t) => (
              <button key={t.id} type="button" className={tops.includes(t.id) ? "on" : ""} aria-pressed={tops.includes(t.id)} onClick={() => toggle(tops, setTops, t.id)}>{t.label}</button>
            ))}
          </div>
        </fieldset>
        <fieldset className="bb__step">
          <legend>6. Extras</legend>
          <div className="quick">
            {extras.map((e) => {
              const free = isVeggie && e.id === "guac";
              return (
                <button key={e.id} type="button" className={ext.includes(e.id) || free ? "on" : ""} aria-pressed={ext.includes(e.id) || free} disabled={free} onClick={() => toggle(ext, setExt, e.id)}>
                  {e.label}{free ? " (included)" : e.price ? ` +${money(e.price)}` : ""}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside className="ticket bb__ticket" aria-live="polite">
        <header className="ticket__head">
          <p className="ticket__spend">Your order</p>
          <p className="ticket__what">{money(price)}, about {cal.toLocaleString("en-US")} calories</p>
        </header>
        <div className="ticket__order">
          <ul>
            {lines.map((l, i) => (
              <li key={i} className="leader">
                <span className="leader__name">{l.label}</span>
                <span className="leader__dots" />
                <span className="leader__value">{l.price ? money(l.price) : `${l.cal} cal`}</span>
              </li>
            ))}
          </ul>
          <p className="ticket__total leader"><span className="leader__name">Total before tax</span><span className="leader__dots" /><span className="leader__value">{money(price)}</span></p>
          {tips.map((t) => <p key={t} className="ticket__why">{t}</p>)}
        </div>
        <p className="small bb__note">Prices checked November 2026 and vary by location. Extras are priced like the matching side. Calories are approximate.</p>
      </aside>
    </div>
  );
}
