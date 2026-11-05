import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { AirFryerConverter } from "@/components/tools/AirFryerConverter";

export const metadata: Metadata = {
  title: "Oven to Air Fryer Conversion Calculator",
  description: "Convert any oven recipe to air fryer time and temperature in seconds. Works in Fahrenheit and Celsius, with tips for checking doneness.",
  alternates: { canonical: "/tools/air-fryer-converter/" },
};

const faqs = [
  { q: "How do I convert oven time to air fryer time?", a: "A common starting point is to lower the temperature by about 25°F (15°C) and cut the cooking time by about 20%. Start checking a few minutes early, because air fryers cook faster and vary by model." },
  { q: "Why lower the temperature in an air fryer?", a: "An air fryer is a small convection oven with a strong fan close to the food. The moving hot air browns the outside faster, so a slightly lower temperature helps the inside cook through before the outside overbrowns." },
  { q: "Do I need to preheat my air fryer?", a: "Many models work without it, but 3 to 5 minutes of preheating gives more even browning and makes recipe times more accurate." },
  { q: "Can I put foil or parchment in the air fryer?", a: "Yes, if it does not block the air flow and is weighed down by food. Never preheat with loose parchment inside, because it can fly into the heating element." },
  { q: "Is the converted time exact?", a: "No. It is a reliable starting estimate. Thickness, how full the basket is and your model all change the time. Use a thermometer for meat: 165°F for chicken, 145°F for fish and whole cuts of pork, beef or lamb, and 160°F for ground meat." },
];

export default function Page() {
  return (
    <ToolShell
      slug="air-fryer-converter"
      title="Oven to air fryer converter"
      intro="Enter the oven temperature and time from any recipe to get a starting air fryer setting, plus when to start checking."
      faqs={faqs}
      guide={
        <>
          <h2>How the conversion works</h2>
          <p>This calculator uses the rule most air fryer cooks rely on: about 25°F lower than the oven and about 20% less time. It also tells you when to start checking, at roughly 60% of the oven time, because the first try with a new recipe is where air fryers surprise people.</p>
          <h2>Getting the best results</h2>
          <ul>
            <li>Cook in a single layer and leave space between pieces. A crowded basket steams instead of crisps.</li>
            <li>Shake the basket or flip food halfway through cooking.</li>
            <li>A light spray of oil helps breaded and frozen foods brown evenly.</li>
            <li>For baking, use a pan that fits with room around it, and tent the top with foil if it browns too fast.</li>
          </ul>
          <p>Want a recipe written for the air fryer from the start? Try our <a href="/recipe/air-fryer-chicken-wings/">crispy air fryer chicken wings</a> or browse all <a href="/category/air-fryer/">air fryer recipes</a>.</p>
        </>
      }
    >
      <AirFryerConverter />
    </ToolShell>
  );
}
