import type { Metadata } from "next";
import { getAllRecipes } from "@/lib/recipes";
import { RecipeGrid } from "@/components/RecipeCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "All Recipes",
  description: "Browse every recipe on Aly's Menu and Recipes, newest first: dinners, desserts, air fryer, copycat recipes and more.",
  alternates: { canonical: "/recipes/" },
};

export default function RecipesPage() {
  const recipes = getAllRecipes();
  return (
    <div className="container page">
      <Breadcrumbs items={[{ name: "All Recipes", href: "/recipes/" }]} />
      <h1>All Recipes</h1>
      <p className="lead">{recipes.length} tested recipes, newest first.</p>
      <RecipeGrid recipes={recipes} />
    </div>
  );
}
