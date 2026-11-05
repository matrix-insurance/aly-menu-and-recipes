import type { Metadata } from "next";
import { ToolShell } from "@/components/ToolShell";
import { MealPlanner, type PlannerRecipe } from "@/components/tools/MealPlanner";
import { getAllRecipes } from "@/lib/recipes";
import { getCategory } from "@/lib/categories";

export const metadata: Metadata = {
  title: "Free Weekly Meal Planner with Shopping List",
  description: "Plan a week of dinners from our recipes and get one combined shopping list. Free, no sign up, saved in your browser.",
  alternates: { canonical: "/tools/meal-planner/" },
};

const faqs = [
  { q: "How does the shopping list work?", a: "When you pick a recipe for a day, its ingredients are added to the list. The same ingredient in the same unit across different recipes is added together, so you see one line instead of three." },
  { q: "Is my meal plan saved?", a: "Yes, in this browser on this device. Nothing is sent to our servers. Clearing your browser data will clear the plan." },
  { q: "Can I print the list?", a: "Yes. Press Print to print the page, or take a screenshot of the shopping list on your phone." },
  { q: "Why are some items listed without an amount?", a: "Items like salt, pepper or toppings are listed to taste in the recipes, so they appear once without an amount, with a note if more than one recipe uses them." },
];

export default function Page() {
  const recipes: PlannerRecipe[] = getAllRecipes().map((r) => ({
    slug: r.slug,
    title: r.title,
    category: getCategory(r.category)?.name ?? "Other",
    items: r.ingredients.flatMap((g) => g.items.map((i) => ({ amount: i.amount, unit: i.unit, item: i.item }))),
  }));
  return (
    <ToolShell
      slug="meal-planner"
      title="Weekly meal planner"
      intro="Choose a dinner for each day of the week and get one shopping list with everything combined."
      faqs={faqs}
      guide={
        <>
          <h2>How to plan a week of dinners</h2>
          <ol>
            <li>Start with your busiest nights and give them a quick recipe under 30 minutes.</li>
            <li>Pick one bigger cook, like slow cooker pulled pork or baked ziti, that leaves leftovers for another night.</li>
            <li>Mark one night as leftovers or eating out.</li>
            <li>Check the shopping list against your fridge and pantry, then tick off what you already have.</li>
          </ol>
          <h2>Tips that save time and money</h2>
          <ul>
            <li>Choose recipes that share ingredients, like chicken thighs and chicken noodle soup, so nothing goes to waste.</li>
            <li>Shop once for the week and prep vegetables the same day.</li>
            <li>Keep a few freezer meals, such as soup or taco meat, for nights when plans change.</li>
          </ul>
        </>
      }
    >
      <MealPlanner recipes={recipes} />
    </ToolShell>
  );
}
