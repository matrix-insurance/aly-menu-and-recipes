import Link from "next/link";
import { categories } from "@/lib/categories";
import { getAllRecipes, getRecipesByCategory } from "@/lib/recipes";
import { CategoryCard } from "@/components/CategoryCard";
import { RecipeGrid } from "@/components/RecipeCard";

export default function Home() {
  const latest = getAllRecipes().slice(0, 8);
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <p className="eyebrow">Welcome to Aly&rsquo;s kitchen</p>
          <h1>Easy, tested recipes for <span className="accent">real home cooks</span></h1>
          <p className="hero__lead">
            Step-by-step recipes with exact times and temperatures, honest tips, and the kitchen tools that actually help.
            From 20-minute dinners to restaurant favorites made at home.
          </p>
          <div className="hero__cta">
            <Link className="btn btn--primary" href="/recipes/">Browse All Recipes</Link>
            <Link className="btn btn--ghost" href="/categories/">See Categories</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Cook by Category</h2>
            <Link href="/categories/">View all →</Link>
          </div>
          <div className="grid grid--cats">
            {categories.slice(0, 8).map((c) => (
              <CategoryCard key={c.slug} c={c} count={getRecipesByCategory(c.slug).length} />
            ))}
          </div>
        </div>
      </section>

      {latest.length > 0 && (
        <section className="section section--alt">
          <div className="container">
            <div className="section__head">
              <h2>Latest Recipes</h2>
              <Link href="/recipes/">All recipes →</Link>
            </div>
            <RecipeGrid recipes={latest} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container promise">
          <h2>How every recipe here is made</h2>
          <ul className="promise__list">
            <li><strong>Exact numbers.</strong> Times, temperatures and measurements in US cups plus metric where it matters.</li>
            <li><strong>Common mistakes.</strong> What goes wrong and how to fix it, so it works the first time.</li>
            <li><strong>Smart swaps.</strong> Substitutions for what you already have in the pantry.</li>
            <li><strong>Leftovers covered.</strong> How to store, freeze and reheat without losing texture.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
