"use client";
import { useMemo, useState } from "react";

export type CalcItem = { section: string; name: string; price: number; cal?: number };
export type CalcChain = { slug: string; name: string; checked: string; sections: string[]; items: CalcItem[] };

const money = (n: number) => `$${n.toFixed(2)}`;

export function FastFoodCalculator({ chains }: { chains: CalcChain[] }) {
  const [slug, setSlug] = useState(chains[0]?.slug ?? "");
  const [qty, setQty] = useState<Record<string, number>>({});
  const [tax, setTax] = useState(8.25);
  const [people, setPeople] = useState(1);
  const [query, setQuery] = useState("");
  const chain = chains.find((c) => c.slug === slug)!;

  const order = useMemo(
    () => chain.items.filter((i) => (qty[i.name] ?? 0) > 0).map((i) => ({ ...i, q: qty[i.name] })),
    [chain, qty],
  );
  const subtotal = order.reduce((s, i) => s + i.price * i.q, 0);
  const taxAmt = subtotal * (tax / 100);
  const total = subtotal + taxAmt;
  const cal = order.reduce((s, i) => s + (i.cal ?? 0) * i.q, 0);
  const calUnknown = order.some((i) => i.cal === undefined);

  const add = (n: string, d: number) => setQty((q) => ({ ...q, [n]: Math.max(0, (q[n] ?? 0) + d) }));
  const pick = (s: string) => { setSlug(s); setQty({}); setQuery(""); };
  const shown = chain.sections
    .map((s) => ({ s, list: chain.items.filter((i) => i.section === s && i.name.toLowerCase().includes(query.toLowerCase())) }))
    .filter((g) => g.list.length);

  return (
    <div className="toolbox ffc">
      <div className="toolbox__controls">
        <div className="field-row">
          <label className="field">
            <span>Restaurant</span>
            <select value={slug} onChange={(e) => pick(e.target.value)}>
              {chains.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Find an item</span>
            <input type="search" placeholder="e.g. fries" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="ffc__grid">
        <div className="ffc__menu">
          {shown.map(({ s, list }) => (
            <section key={s} className="ffc__sec">
              <h3>{s}</h3>
              <ul>
                {list.map((i) => (
                  <li key={i.name} className="ffc__row">
                    <span className="ffc__name">{i.name}<span className="ffc__facts">{money(i.price)}{i.cal !== undefined ? `, ${i.cal} cal` : ""}</span></span>
                    <span className="ffc__btns">
                      {(qty[i.name] ?? 0) > 0 && <button type="button" aria-label={`Remove one ${i.name}`} onClick={() => add(i.name, -1)}>−</button>}
                      {(qty[i.name] ?? 0) > 0 && <span className="ffc__q" aria-live="polite">{qty[i.name]}</span>}
                      <button type="button" aria-label={`Add ${i.name}`} onClick={() => add(i.name, 1)}>+</button>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <aside className="ticket ffc__ticket" aria-live="polite">
          <header className="ticket__head">
            <p className="ticket__spend">Your {chain.name} order</p>
            <p className="ticket__what">{order.length ? `${money(total)} with tax` : "Add items with +"}</p>
          </header>
          <div className="ticket__order">
            {order.length > 0 && (
              <ul>
                {order.map((i) => (
                  <li key={i.name} className="leader">
                    <span className="leader__name">{i.q > 1 ? `${i.q} x ` : ""}{i.name}</span>
                    <span className="leader__dots" />
                    <span className="leader__value">{money(i.price * i.q)}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="leader"><span className="leader__name">Subtotal</span><span className="leader__dots" /><span className="leader__value">{money(subtotal)}</span></p>
            <p className="leader"><span className="leader__name">Tax ({tax}%)</span><span className="leader__dots" /><span className="leader__value">{money(taxAmt)}</span></p>
            <p className="ticket__total leader"><span className="leader__name">Total</span><span className="leader__dots" /><span className="leader__value">{money(total)}</span></p>
            {people > 1 && order.length > 0 && <p className="leader"><span className="leader__name">Each of {people}</span><span className="leader__dots" /><span className="leader__value">{money(total / people)}</span></p>}
            <p className="ticket__why">About {cal.toLocaleString("en-US")} calories{calUnknown ? " plus items with varying calories" : ""}{people > 1 && order.length ? `, about ${Math.round(cal / people).toLocaleString("en-US")} each` : ""}.</p>
          </div>
          <div className="field-row ffc__opts">
            <label className="field"><span>Sales tax %</span><input type="number" min={0} max={15} step={0.25} value={tax} onChange={(e) => setTax(Math.max(0, Number(e.target.value) || 0))} /></label>
            <label className="field"><span>People</span><input type="number" min={1} max={20} value={people} onChange={(e) => setPeople(Math.max(1, Number(e.target.value) || 1))} /></label>
          </div>
          {order.length > 0 && <button type="button" className="btn ffc__clear" onClick={() => setQty({})}>Clear order</button>}
          <p className="small">Prices checked {chain.checked} and vary by location. <a href={`/menu/${chain.slug}/`}>See the full {chain.name} menu</a>.</p>
        </aside>
      </div>
    </div>
  );
}
