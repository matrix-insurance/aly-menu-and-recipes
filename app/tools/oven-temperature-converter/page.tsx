import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { OvenTempConverter } from "@/components/tools/OvenTempConverter";
import { ovenChart } from "@/lib/oven";

export const metadata: Metadata = {
  title: "Oven Temperature Converter: Fahrenheit, Celsius, Fan and Gas Mark",
  description: "Convert oven temperatures between Fahrenheit, Celsius, fan oven and gas mark, with a printable chart of common baking temperatures.",
  alternates: { canonical: "/tools/oven-temperature-converter/" },
};

const faqs = [
  { q: "What is 350°F in Celsius?", a: "350°F is about 177°C, which recipes round to 180°C. In a fan oven, use about 160°C. It is gas mark 4." },
  { q: "How do I convert Fahrenheit to Celsius?", a: "Subtract 32, multiply by 5 and divide by 9. For example, (400 - 32) x 5 / 9 = 204°C, usually rounded to 200°C." },
  { q: "How much lower should a fan oven be?", a: "About 20°C (or 25°F) lower than a conventional oven, because the fan moves hot air around the food and cooks it faster." },
  { q: "What gas mark is 180°C?", a: "Gas mark 4, which is the same as 350°F and the most common baking temperature." },
];

export default function Page() {
  return (
    <ToolShell
      slug="oven-temperature-converter"
      title="Oven temperature converter"
      intro="Convert any oven temperature between Fahrenheit, Celsius, fan oven and gas mark, so recipes from anywhere work in your kitchen."
      faqs={faqs}
      guide={
        <>
          <h2>Oven temperature chart</h2>
          <table className="chart">
            <thead><tr><th scope="col">°F</th><th scope="col">°C</th><th scope="col">Fan °C</th><th scope="col">Gas</th><th scope="col">Used for</th></tr></thead>
            <tbody>
              {ovenChart.map((r) => (
                <tr key={r.f}><td>{r.f}</td><td>{r.c}</td><td>{r.c - 20}</td><td>{r.gas}</td><td>{r.desc}</td></tr>
              ))}
            </tbody>
          </table>
          <h2>Why recipes round temperatures</h2>
          <p>Exact conversions give odd numbers like 177°C, but oven dials move in steps of 5 or 10 degrees, so recipes round to the nearest common setting. A difference of a few degrees does not change the result.</p>
          <p>Converting a recipe for the air fryer instead? Use the <a href="/tools/air-fryer-converter/">oven to air fryer converter</a>.</p>
        </>
      }
    >
      <OvenTempConverter />
    </ToolShell>
  );
}
