import { PageDates } from "@/components/PageDates";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { categories, getCategory } from "@/lib/categories";
import { getRecipesByCategory } from "@/lib/recipes";
import { RecipeGrid } from "@/components/RecipeCard";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CategoryCard } from "@/components/CategoryCard";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCategory((await params).slug);
  if (!c) return {};
  return { title: `${c.name}`, description: c.intro.slice(0, 158), alternates: { canonical: `/category/${c.slug}/` } };
}

export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).slug);
  if (!c) notFound();
  const recipes = getRecipesByCategory(c.slug);
  const others = categories.filter((x) => x.slug !== c.slug).slice(0, 4);
  return (
    <>
      <section className="cathero" style={{ ["--cat" as string]: c.color }}>
        <div className="container">
          <Breadcrumbs items={[{ name: "Categories", href: "/categories/" }, { name: c.name, href: `/category/${c.slug}/` }]} />
          <span className="cathero__icon" aria-hidden="true">{c.icon}</span>
          <h1>{c.name}</h1>
          <p className="lead">{c.intro}</p>
          <PageDates route={`/category/${c.slug}/`} name={c.name} />
        </div>
      </section>
      <div className="container page">
        {recipes.length ? (
          <RecipeGrid recipes={recipes} />
        ) : (
          <p className="empty">New {c.name.toLowerCase()} are being added this week. <Link href="/recipes/">Browse all recipes</Link> in the meantime.</p>
        )}
        <h2 className="mt">More Categories</h2>
        <div className="grid grid--cats">
          {others.map((o) => <CategoryCard key={o.slug} c={o} />)}
        </div>
      </div>
    </>
  );
}
