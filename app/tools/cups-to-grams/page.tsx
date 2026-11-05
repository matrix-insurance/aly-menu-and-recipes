import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { CupsToGrams } from "@/components/tools/CupsToGrams";
import { ingredients } from "@/lib/kitchen-data";

export const metadata: Metadata = {
  title: "Cups to Grams Converter for Baking (Flour, Sugar, Butter)",
  description: "Convert cups, tablespoons and teaspoons to grams by ingredient. Flour, sugar, butter, milk and 30 more, based on King Arthur Baking's weight chart.",
  alternates: { canonical: "/tools/cups-to-grams/" },
};

const faqs = [
  { q: "How many grams is 1 cup of flour?", a: "One cup of all-purpose flour weighs about 120 grams when it is spooned into the cup and leveled. Scooping straight from the bag can pack in 140 g or more." },
  { q: "How many grams is 1 cup of sugar?", a: "One cup of granulated sugar weighs about 198 grams. Packed brown sugar is heavier at about 213 grams, and powdered sugar is lighter at about 113 grams." },
  { q: "How many grams is a stick of butter?", a: "One US stick of butter is 1/2 cup, or 8 tablespoons, and weighs 113 grams." },
  { q: "Why does one cup weigh differently for each ingredient?", a: "A cup measures volume, not weight. Dense ingredients like honey weigh far more per cup than light ones like flour or cocoa, so you need an ingredient-specific conversion." },
  { q: "Where do these numbers come from?", a: "The weights follow King Arthur Baking's published ingredient weight chart, a widely used baking reference. That chart rounds 1 cup of water or milk to 227 grams." },
];

const fractions: [string, number][] = [["1 cup", 1], ["3/4 cup", 0.75], ["2/3 cup", 2 / 3], ["1/2 cup", 0.5], ["1/3 cup", 1 / 3], ["1/4 cup", 0.25]];

export default function Page() {
  const common = ["ap-flour", "sugar", "brown-sugar", "powdered-sugar", "butter", "milk", "oil", "cocoa", "oats", "choc-chips"].map((id) => ingredients.find((i) => i.id === id)!);
  return (
    <ToolShell
      slug="cups-to-grams"
      title="Cups to grams converter"
      intro="Pick an ingredient, enter an amount in cups, spoons, milliliters or grams, and see every other measurement at once."
      faqs={faqs}
      guide={
        <>
          <h2>Common baking conversions</h2>
          <p>Grams for the most used baking ingredients, rounded to the nearest gram.</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th scope="col">Ingredient</th>{fractions.map(([l]) => <th key={l} scope="col">{l}</th>)}</tr>
              </thead>
              <tbody>
                {common.map((i) => (
                  <tr key={i.id}><td>{i.name}</td>{fractions.map(([l, f]) => <td key={l}>{Math.round(i.gPerCup * f)} g</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2>Why bakers weigh ingredients</h2>
          <p>The same cup of flour can weigh anywhere from about 110 to 150 grams depending on how it is filled. That difference is the most common reason cookies spread too much or cakes turn out dry. A digital scale removes the guesswork and means fewer dishes, since you can measure everything into one bowl.</p>
          <h2>Useful spoon measures</h2>
          <ul>
            <li>1 cup = 16 tablespoons = 48 teaspoons</li>
            <li>1 tablespoon = 3 teaspoons</li>
            <li>1 US cup = 236.6 milliliters</li>
            <li>1 ounce (weight) = 28.35 grams</li>
          </ul>
          <p className="small">Weights based on the <a href="https://www.kingarthurbaking.com/learn/ingredient-weight-chart" rel="nofollow noopener" target="_blank">King Arthur Baking ingredient weight chart</a>.</p>
        </>
      }
    >
      <CupsToGrams />
    </ToolShell>
  );
}
