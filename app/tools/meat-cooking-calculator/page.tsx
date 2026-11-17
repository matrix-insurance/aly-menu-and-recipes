import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { MeatCookingCalculator } from "@/components/tools/MeatCookingCalculator";

export const metadata: Metadata = {
  title: "Meat Cooking Time Calculator: Roast Times and Temperatures",
  description: "How long to roast beef, lamb, chicken, turkey and fish by weight, the oven temperature, when to take it out and how long to rest it.",
  alternates: { canonical: "/tools/meat-cooking-calculator/" },
};

const faqs = [
  { q: "How long do you cook a roast per pound?", a: "It depends on the cut and oven temperature. A bone-in rib roast at 325°F takes about 20 to 25 minutes per pound for medium, while a whole beef tenderloin at 425°F takes only about 10 to 13 minutes per pound." },
  { q: "What temperature should chicken and turkey reach?", a: "165°F (74°C) in the thickest part. Many cooks take poultry out at about 160°F because the temperature keeps rising a few degrees while it rests." },
  { q: "Why should meat rest after roasting?", a: "Resting lets the juices settle back into the meat, so they stay inside when you slice. Large roasts also keep cooking by about 5°F while they rest." },
  { q: "What is the safe temperature for beef and lamb?", a: "The USDA recommends 145°F (63°C) with a 3 minute rest for whole cuts of beef and lamb, and 160°F (71°C) for ground beef and lamb." },
  { q: "How long do I cook fish?", a: "A common rule is about 10 to 15 minutes per inch of thickness at 400°F, until it reaches 145°F and flakes easily with a fork." },
];

export default function Page() {
  return (
    <ToolShell
      slug="meat-cooking-calculator"
      title="Meat cooking time calculator"
      intro="Choose your cut and weight to get the oven temperature, roughly how long it takes, when to take it out and how long to rest it."
      faqs={faqs}
      guide={
        <>
          <h2>How to use it</h2>
          <ol>
            <li>Pick what you are roasting: beef, lamb, chicken, turkey or fish.</li>
            <li>Enter the weight, or the thickness for fish fillets.</li>
            <li>For beef and lamb, choose how done you like it.</li>
            <li>Start checking with a thermometer at the time shown, and take it out at the pull temperature.</li>
          </ol>
          <h2>Why a thermometer matters more than the clock</h2>
          <p>Roasting times are only a guide. The shape of the cut, how cold it was, your oven and even the pan all change how long it takes. An instant-read thermometer in the thickest part, away from the bone, is the only way to know for sure.</p>
          <h2>Carryover cooking</h2>
          <p>Meat keeps cooking after it leaves the oven. Large roasts can rise 5°F or more while they rest, which is why the calculator tells you to take them out a little early. Thin cuts and fish rise much less.</p>
          <p>Planning Thanksgiving? The <a href="/tools/turkey-calculator/">turkey calculator</a> also covers thawing times and a dinner timeline.</p>
        </>
      }
    >
      <MeatCookingCalculator />
    </ToolShell>
  );
}
