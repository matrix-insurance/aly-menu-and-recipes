import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { RecipeScaler, type ScalerRecipe } from "@/components/tools/RecipeScaler";
import { getAllRecipes } from "@/lib/recipes";
import { formatAmount } from "@/lib/fraction";

export const metadata: Metadata = {
  title: "Recipe Scaler: Double, Halve or Resize Any Recipe",
  description: "Free recipe scaler. Paste your ingredients, choose how many servings you need, and get every amount resized with clean fractions.",
  alternates: { canonical: "/tools/recipe-scaler/" },
};

const faqs = [
  { q: "How do I double a recipe?", a: "Enter the servings the recipe makes, then press 2x. Every ingredient with a number at the start of the line is multiplied by two. Baking time usually needs to increase slightly for a larger pan, so check doneness rather than relying on the original time." },
  { q: "Can I scale a recipe down to one or two servings?", a: "Yes. Set the new servings to 1 or 2. For eggs, the scaler may give an amount like 1/2 egg; beat one egg and use about half (roughly 25 g)." },
  { q: "Do I need to change cooking times when scaling?", a: "Often a little. Bigger batches in deeper pans take longer, and smaller batches cook faster. Keep the same oven temperature and check early." },
  { q: "What about spices and salt?", a: "They scale in the list like everything else, but when tripling or more, start with about three quarters of the scaled amount and season to taste at the end." },
];

export default function Page() {
  const recipes: ScalerRecipe[] = getAllRecipes().map((r) => ({
    slug: r.slug,
    title: r.title,
    servings: r.servings,
    lines: r.ingredients.flatMap((g) =>
      g.items.map((i) => [i.amount !== undefined ? formatAmount(i.amount) : "", i.unit, i.item, i.note ? `(${i.note})` : ""].filter(Boolean).join(" ")),
    ),
  }));
  return (
    <ToolShell
      slug="recipe-scaler"
      title="Recipe scaler"
      intro="Paste any ingredient list or pick one of our recipes, set how many servings you need, and every amount is resized for you."
      faqs={faqs}
      guide={
        <>
          <h2>How to use the recipe scaler</h2>
          <ol>
            <li>Paste ingredients with one item per line, or choose a recipe from the list.</li>
            <li>Enter how many servings the original recipe makes.</li>
            <li>Enter how many servings you want, or tap Half, 2x or 3x.</li>
            <li>Copy the resized list or read it straight from your phone while you cook.</li>
          </ol>
          <h2>What it understands</h2>
          <p>Whole numbers (2), decimals (2.5), fractions (3/4), mixed numbers (1 1/2), fraction symbols (1½) and ranges (2 to 3). Results are rounded to kitchen friendly fractions such as ¼, ⅓ and ½.</p>
          <h2>Tips for scaling baked goods</h2>
          <ul>
            <li>Weigh flour and sugar when you scale up. Small measuring errors grow with the batch. Our <a href="/tools/cups-to-grams/">cups to grams converter</a> helps.</li>
            <li>Change the pan size to match. Doubling a recipe in the same pan makes it twice as thick and slower to bake.</li>
            <li>Leaveners like baking soda scale normally for 2x. For very large batches, mix in two separate bowls.</li>
          </ul>
        </>
      }
    >
      <RecipeScaler recipes={recipes} />
    </ToolShell>
  );
}
