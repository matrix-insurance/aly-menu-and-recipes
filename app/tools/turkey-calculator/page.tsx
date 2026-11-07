import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { TurkeyCalculator } from "@/components/tools/TurkeyCalculator";

export const metadata: Metadata = {
  title: "Turkey Calculator: Size, Thawing and Cooking Time",
  description: "Free turkey calculator: how big a turkey to buy for your guests, how long to thaw it, how long to roast it at 325°F, and a timeline that ends at dinner time.",
  alternates: { canonical: "/tools/turkey-calculator/" },
};

const faqs = [
  { q: "How much turkey per person?", a: "Plan on about 1 pound of whole turkey per person for dinner, or 1 1/2 pounds per person if you want leftovers. Bone and drippings make up a good part of a whole bird's weight." },
  { q: "How long does it take to thaw a turkey in the fridge?", a: "The USDA recommends about 24 hours for every 4 to 5 pounds in a refrigerator at 40°F (4°C) or colder. A 16 pound turkey needs about 4 days." },
  { q: "How long to cook a turkey at 325°F?", a: "For an unstuffed turkey, the USDA lists about 2 3/4 to 3 hours for 8 to 12 pounds, 3 3/4 to 4 1/4 hours for 14 to 18 pounds and 4 1/2 to 5 hours for 20 to 24 pounds. Stuffed turkeys take longer." },
  { q: "What temperature should turkey be when done?", a: "165°F (74°C), checked in the thickest part of the thigh, the wing and the breast. If the turkey is stuffed, the center of the stuffing must also reach 165°F." },
  { q: "Can I cook a turkey that is still frozen?", a: "Yes. The USDA says a frozen turkey can be roasted safely, but it takes about 50% longer than a thawed one. Remove the giblet bag with tongs once it loosens during cooking." },
  { q: "How long should a turkey rest?", a: "Rest it loosely covered with foil for 20 to 30 minutes before carving so the juices settle back into the meat." },
];

export default function Page() {
  return (
    <ToolShell
      slug="turkey-calculator"
      title="Turkey calculator"
      intro="Find the right size turkey for your guests, how long to thaw and roast it, and what time it needs to go in the oven for dinner to be on time."
      faqs={faqs}
      guide={
        <>
          <h2>How this calculator works</h2>
          <p>The turkey size uses the common planning rule of 1 pound of whole turkey per guest, or 1 1/2 pounds with leftovers. Thawing and roasting times come from the USDA Food Safety and Inspection Service charts for a turkey roasted at 325°F (163°C).</p>
          <p>The timeline works backward from your dinner time. It uses the longest roasting time for your turkey's weight, plus 30 minutes to rest and 10 minutes to carve, so you have a buffer instead of a rush.</p>
          <h2>Three rules for a safe, juicy turkey</h2>
          <ul>
            <li><strong>Thaw in the fridge, not on the counter.</strong> Leaving a turkey out lets the outside warm into the danger zone while the inside is still frozen.</li>
            <li><strong>Trust a thermometer, not the clock.</strong> Ovens and birds vary. Start checking at the low end of the time range.</li>
            <li><strong>Rest before carving.</strong> Slicing right away pushes the juices onto the board.</li>
          </ul>
          <p>Ready to cook? Follow our step-by-step <a href="/recipe/easy-roast-turkey/">easy roast turkey</a> recipe and see the full <a href="/collection/thanksgiving-recipes/">Thanksgiving menu</a>.</p>
        </>
      }
    >
      <TurkeyCalculator />
    </ToolShell>
  );
}
