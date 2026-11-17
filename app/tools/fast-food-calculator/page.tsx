import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { FastFoodCalculator, type CalcChain } from "@/components/tools/FastFoodCalculator";
import { menus } from "@/lib/menus";

export const metadata: Metadata = {
  title: "Fast Food Order Calculator: Price, Tax and Calories",
  description: "Build an order at Chick-fil-A, Chipotle, Whataburger, Five Guys, Popeyes and more. See the total with tax, the cost per person and the calories before you order.",
  alternates: { canonical: "/tools/fast-food-calculator/" },
};

const faqs = [
  { q: "How accurate are the prices?", a: "Prices come from each chain's menu page on this site and were checked recently. Restaurants set their own prices, so your local store may be a little higher or lower." },
  { q: "What sales tax should I use?", a: "Use your local sales tax rate. Many US cities fall between 6% and 10%. The calculator starts at 8.25%, the combined rate in Houston and many Texas cities." },
  { q: "Why do some items show varying calories?", a: "Drinks and kids meals depend on what you choose, so they have no single calorie number. The total covers every item that has one." },
  { q: "Can I split the bill?", a: "Yes. Enter how many people are sharing and the calculator shows the cost and calories per person." },
];

export default function Page() {
  const chains: CalcChain[] = [...menus]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((m) => ({
      slug: m.slug,
      name: m.name,
      checked: m.checked,
      sections: [...m.sections, ...(m.combos.length ? ["Meals and deals"] : [])],
      items: [
        ...m.items.map((i) => ({ section: i.section, name: i.name, price: i.price, cal: i.cal })),
        ...m.combos.map((c) => ({ section: "Meals and deals", name: c.name, price: c.price })),
      ],
    }));
  return (
    <ToolShell
      slug="fast-food-calculator"
      title="Fast food order calculator"
      intro="Pick a restaurant, add what you want and see the total with tax, the cost per person and roughly how many calories it adds up to, before you get to the counter."
      faqs={faqs}
      guide={
        <>
          <h2>How to use it</h2>
          <ol>
            <li>Choose a restaurant. The menu loads with current prices and calories.</li>
            <li>Tap + to add items and − to remove them. Use the search box to find something fast.</li>
            <li>Set your local sales tax and how many people are sharing.</li>
            <li>Check the total, then compare it with a meal deal or a different order.</li>
          </ol>
          <h2>Ways to save at the counter</h2>
          <ul>
            <li>Compare a combo with ordering the same items on their own. Meal upgrades are not always cheaper, especially if you only drink water.</li>
            <li>For groups, try a family meal or party pack. The cost per piece is usually much lower.</li>
            <li>Check each chain&apos;s app for rotating value deals before you go.</li>
          </ul>
          <p>Each restaurant menu on this site also lists the best orders by budget and the items that give the most food for the money. Start from the <a href="/menu/">restaurant menus</a> page.</p>
        </>
      }
    >
      <FastFoodCalculator chains={chains} />
    </ToolShell>
  );
}
