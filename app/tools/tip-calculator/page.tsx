import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { TipCalculator } from "@/components/tools/TipCalculator";

export const metadata: Metadata = {
  title: "Tip Calculator and Bill Splitter for Restaurants",
  description: "Work out the tip and split the bill between friends. Tip on the pre-tax amount, pick 15% to 25%, and round each share up to the next dollar.",
  alternates: { canonical: "/tools/tip-calculator/" },
};

const faqs = [
  { q: "How much should I tip at a restaurant in the US?", a: "For table service, 15% to 20% of the bill is standard, with 18% to 20% common in most cities. Many people tip more for great service or large groups." },
  { q: "Should I tip on the total before or after tax?", a: "Etiquette guides usually say to tip on the amount before tax. The calculator does this by default, and you can switch it off if you prefer to tip on the full total." },
  { q: "Do I need to tip at fast food restaurants?", a: "Tipping is not expected at counter-service fast food. Some people leave a small tip on large or custom orders, or where a tip jar is offered." },
  { q: "How do I split a bill evenly?", a: "Enter the bill, choose a tip and the number of people. The calculator shows what each person owes, and can round each share up to the next dollar to make paying easier." },
];

export default function Page() {
  return (
    <ToolShell
      slug="tip-calculator"
      title="Tip calculator and bill splitter"
      intro="Enter the bill, choose a tip and how many people are paying. See the tip, the total and each person's share in seconds."
      faqs={faqs}
      guide={
        <>
          <h2>How to use it</h2>
          <ol>
            <li>Enter the bill total from the receipt, including tax.</li>
            <li>Enter the tax shown on the receipt so the tip is worked out on the pre-tax amount.</li>
            <li>Tap a tip percentage or type your own.</li>
            <li>Enter how many people are splitting the bill.</li>
          </ol>
          <h2>Quick tipping guide</h2>
          <ul>
            <li>Sit-down restaurant: 15% to 20%, more for excellent service.</li>
            <li>Large groups: many restaurants add a service charge for 6 or more, so check the bill before adding a tip.</li>
            <li>Takeout: tipping is optional; 10% is a kind gesture on big orders.</li>
            <li>Delivery: often 15% to 20%, with a few dollars minimum.</li>
          </ul>
          <p>Planning a meal out? See what to order on a budget in our <a href="/menu/">restaurant menus</a>, or price out a fast food order with the <a href="/tools/fast-food-calculator/">fast food order calculator</a>.</p>
        </>
      }
    >
      <TipCalculator />
    </ToolShell>
  );
}
