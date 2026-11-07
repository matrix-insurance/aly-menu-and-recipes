import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { SubstituteFinder } from "@/components/tools/SubstituteFinder";

export const metadata: Metadata = {
  title: "Ingredient Substitutes: Quick Swaps for Baking and Cooking",
  description: "Out of buttermilk, eggs, brown sugar or baking powder? Search common ingredient substitutions with exact amounts for baking and cooking.",
  alternates: { canonical: "/tools/ingredient-substitutes/" },
};

const faqs = [
  { q: "What can I use instead of buttermilk?", a: "Stir 1 tablespoon of lemon juice or white vinegar into enough milk to make 1 cup and let it stand 5 minutes. Thinned plain yogurt also works." },
  { q: "What can I substitute for an egg in baking?", a: "For each egg, use 1 tablespoon ground flaxseed mixed with 3 tablespoons water, 1/4 cup unsweetened applesauce, 1/4 cup mashed banana or 3 tablespoons aquafaba. These work best when a recipe has only 1 or 2 eggs." },
  { q: "Can I use baking soda instead of baking powder?", a: "Not directly. To replace 1 teaspoon of baking powder, mix 1/4 teaspoon baking soda with 1/2 teaspoon cream of tartar. Going the other way, use 3 teaspoons of baking powder for each teaspoon of baking soda." },
  { q: "How do I make brown sugar?", a: "Mix 1 cup granulated sugar with 1 tablespoon molasses for light brown sugar or 2 tablespoons for dark brown sugar." },
  { q: "Will a substitute change my recipe?", a: "Sometimes slightly. Most swaps here work well in everyday cooking, but baking is more sensitive, so expect small changes in texture or flavor, especially when replacing eggs or butter." },
];

export default function Page() {
  return (
    <ToolShell
      slug="ingredient-substitutes"
      title="Ingredient substitutes"
      intro="Search for the ingredient you are missing and get a swap with exact amounts, using things you probably already have."
      faqs={faqs}
      guide={
        <>
          <h2>How to use substitutions well</h2>
          <p>Every swap lists the amount it replaces, so you can scale it to your recipe. Replacing 1/2 cup of buttermilk, for example, means using half of the amounts shown for 1 cup.</p>
          <ul>
            <li><strong>Cooking is forgiving.</strong> Soups, sauces and stir-fries handle most swaps with no noticeable change.</li>
            <li><strong>Baking is chemistry.</strong> Leavening, eggs and fat affect rise and texture, so change only one ingredient at a time.</li>
            <li><strong>Taste as you go.</strong> Dried herbs, powders and different sweeteners can be stronger or milder than the original.</li>
          </ul>
          <p>Need to convert amounts too? Use the <a href="/tools/cups-to-grams/">cups to grams converter</a> or the <a href="/tools/recipe-scaler/">recipe scaler</a>.</p>
        </>
      }
    >
      <SubstituteFinder />
    </ToolShell>
  );
}
