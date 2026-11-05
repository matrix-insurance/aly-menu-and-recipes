import type { Metadata } from "next";
import { categories } from "@/lib/categories";
import { getRecipesByCategory } from "@/lib/recipes";
import { CategoryCard } from "@/components/CategoryCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Recipe Categories",
  description: "Find recipes by category: breakfast, chicken, beef, seafood, pasta, soups, air fryer, slow cooker, copycat, desserts and more.",
  alternates: { canonical: "/categories/" },
};

export default function CategoriesPage() {
  return (
    <div className="container page">
      <Breadcrumbs items={[{ name: "Categories", href: "/categories/" }]} />
      <h1>Recipe Categories</h1>
      <p className="lead">Pick a category to find your next favorite meal.</p>
      <div className="grid grid--cats">
        {categories.map((c) => (
          <CategoryCard key={c.slug} c={c} count={getRecipesByCategory(c.slug).length} />
        ))}
      </div>
    </div>
  );
}
