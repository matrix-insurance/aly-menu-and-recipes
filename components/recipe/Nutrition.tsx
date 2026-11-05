import type { Nutrition as N } from "@/lib/types";

const rows: [keyof N, string, string][] = [
  ["calories", "Calories", "kcal"],
  ["protein", "Protein", "g"],
  ["carbs", "Carbohydrates", "g"],
  ["fat", "Total Fat", "g"],
  ["saturatedFat", "Saturated Fat", "g"],
  ["fiber", "Fiber", "g"],
  ["sugar", "Sugar", "g"],
  ["sodium", "Sodium", "mg"],
];

export function Nutrition({ n }: { n: N }) {
  return (
    <div className="nutri">
      <dl>
        {rows.filter(([k]) => n[k] !== undefined).map(([k, label, unit]) => (
          <div key={k}>
            <dt>{label}</dt>
            <dd>{n[k]} {unit}</dd>
          </div>
        ))}
      </dl>
      <p className="small">Nutrition is an estimate per serving without optional sauces, calculated from standard USDA values. It will vary with brands and portion sizes.</p>
    </div>
  );
}
