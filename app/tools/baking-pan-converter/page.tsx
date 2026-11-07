import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { PanConverter } from "@/components/tools/PanConverter";

export const metadata: Metadata = {
  title: "Baking Pan Size Converter (9x13, 8x8, Round and Loaf Pans)",
  description: "Convert a recipe to a different baking pan size. See how much to multiply ingredients when switching between round, square, 9x13, sheet and loaf pans.",
  alternates: { canonical: "/tools/baking-pan-converter/" },
};

const faqs = [
  { q: "Can I bake a 9x13 recipe in two 8 inch round pans?", a: "Yes. A 9x13 pan has about 117 square inches and two 8 inch rounds have about 100, so the batter will be slightly deeper. Fill each pan about two thirds full and check a few minutes later than the recipe says." },
  { q: "How do I convert an 8x8 recipe to 9x13?", a: "A 9x13 pan is about 1.8 times the size of an 8x8 pan, so multiply the ingredients by about 1 3/4, or simply double the recipe and bake a little longer." },
  { q: "Do I change the baking time for a different pan?", a: "Often, yes. Deeper batter takes longer and may need the oven lowered by 25°F so the center cooks before the edges overbake. Thinner batter bakes faster, so start checking early." },
  { q: "How is the pan size calculated?", a: "By the area of the bottom of the pan. This works well for pans of similar depth. For tube, Bundt and very deep pans, compare their volume in cups instead." },
];

export default function Page() {
  return (
    <ToolShell
      slug="baking-pan-converter"
      title="Baking pan size converter"
      intro="Choose the pan your recipe calls for and the pan you have. You will see how much to multiply the ingredients and how the baking time may change."
      faqs={faqs}
      guide={
        <>
          <h2>Why pan size matters</h2>
          <p>The same batter spread in a bigger pan bakes thinner and faster; in a smaller pan it bakes deeper and slower, and can overflow. Matching the pan area keeps the batter at the depth the recipe was tested at, so the timing stays close to what is written.</p>
          <h2>Tips for switching pans</h2>
          <ul>
            <li>Fill cake pans no more than two thirds full.</li>
            <li>Glass and dark metal pans bake faster than light metal; lower the oven by 25°F when using them.</li>
            <li>Use the toothpick test: it should come out clean or with a few moist crumbs.</li>
          </ul>
          <p>Once you know the multiplier, the <a href="/tools/recipe-scaler/">recipe scaler</a> does the math for every ingredient. Try it with our <a href="/recipe/easy-banana-bread/">easy banana bread</a>.</p>
        </>
      }
    >
      <PanConverter />
    </ToolShell>
  );
}
