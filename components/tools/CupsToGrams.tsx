"use client";
import { useMemo, useState } from "react";
import { ingredients, volumeUnits } from "@/lib/kitchen-data";
import { formatAmount } from "@/lib/fraction";

type Unit = (typeof volumeUnits)[number]["id"] | "g" | "oz";
const round = (n: number, d = 0) => Math.round(n * 10 ** d) / 10 ** d;
const singular: Record<string, string> = { cup: "cup", tbsp: "tablespoon", tsp: "teaspoon", ml: "milliliter", floz: "fluid ounce" };
function unitLabel(unit: Unit, qty: number) {
  if (unit === "g") return "g";
  if (unit === "oz") return "oz";
  return qty === 1 ? singular[unit] : volumeUnits.find((u) => u.id === unit)!.label;
}

export function CupsToGrams() {
  const [id, setId] = useState("ap-flour");
  const [amount, setAmount] = useState("1");
  const [unit, setUnit] = useState<Unit>("cup");
  const ing = ingredients.find((i) => i.id === id)!;
  const groups = useMemo(() => [...new Set(ingredients.map((i) => i.group))], []);

  const qty = Number(amount.replace(",", ".")) || 0;
  const cups =
    unit === "g" ? qty / ing.gPerCup :
    unit === "oz" ? (qty * 28.3495) / ing.gPerCup :
    qty / volumeUnits.find((u) => u.id === unit)!.perCup;
  const grams = cups * ing.gPerCup;

  return (
    <div className="toolbox">
      <div className="toolbox__controls conv">
        <label className="field">
          <span>Ingredient</span>
          <select value={id} onChange={(e) => setId(e.target.value)}>
            {groups.map((g) => (
              <optgroup key={g} label={g}>
                {ingredients.filter((i) => i.group === g).map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="field-row">
          <label className="field">
            <span>Amount</span>
            <input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <label className="field">
            <span>Unit</span>
            <select value={unit} onChange={(e) => setUnit(e.target.value as Unit)}>
              {volumeUnits.map((u) => <option key={u.id} value={u.id}>{u.label}</option>)}
              <option value="g">grams</option>
              <option value="oz">ounces (weight)</option>
            </select>
          </label>
        </div>
      </div>

      <div className="answer" aria-live="polite">
        <p className="answer__big">
          {amount || 0} {unitLabel(unit, qty)} of {ing.name.toLowerCase()} =
          <strong> {round(grams, grams < 10 ? 1 : 0)} g</strong>
        </p>
        <div className="answer__grid">
          <div className="leader"><span className="leader__name">Ounces</span><span className="leader__dots" /><span className="leader__value">{round(grams / 28.3495, 2)} oz</span></div>
          <div className="leader"><span className="leader__name">Cups</span><span className="leader__dots" /><span className="leader__value">{formatAmount(cups)} {cups > 0 && cups <= 1 ? "cup" : "cups"}</span></div>
          <div className="leader"><span className="leader__name">Tablespoons</span><span className="leader__dots" /><span className="leader__value">{round(cups * 16, 1)} tbsp</span></div>
          <div className="leader"><span className="leader__name">Teaspoons</span><span className="leader__dots" /><span className="leader__value">{round(cups * 48, 1)} tsp</span></div>
        </div>
        {ing.note && <p className="small">{ing.note}</p>}
      </div>
    </div>
  );
}
