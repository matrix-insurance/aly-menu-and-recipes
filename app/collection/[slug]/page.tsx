import { PageDates } from "@/components/PageDates";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collections, getCollection } from "@/lib/collections";
import { getRecipe } from "@/lib/recipes";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RecipeGrid } from "@/components/RecipeCard";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import type { Recipe } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCollection((await params).slug);
  if (!c) return {};
  return { title: c.seoTitle, description: c.description, alternates: { canonical: `/collection/${c.slug}/` } };
}

export default async function CollectionPage({ params }: Props) {
  const c = getCollection((await params).slug);
  if (!c) notFound();
  const groups = c.groups
    .map((g) => ({ ...g, list: g.recipes.map(getRecipe).filter(Boolean) as Recipe[] }))
    .filter((g) => g.list.length);
  const all = groups.flatMap((g) => g.list);
  return (
    <div className="container page collection">
      <Breadcrumbs items={[{ name: c.title, href: `/collection/${c.slug}/` }]} />
      <header className="collection__head">
        <h1>{c.title}</h1>
        {c.intro.map((p, i) => <p key={i} className={i === 0 ? "lead" : ""}>{p}</p>)}
        <PageDates route={`/collection/${c.slug}/`} name={c.title} />
      </header>

      {groups.map((g) => (
        <section key={g.title} className="collection__group">
          <h2>{g.title}</h2>
          <RecipeGrid recipes={g.list} />
        </section>
      ))}

      {c.plan && (
        <section className="collection__plan">
          <h2>Make-ahead plan</h2>
          <ol className="timeline">
            {c.plan.map((p) => (
              <li key={p.when}>
                <h3>{p.when}</h3>
                <ul>{p.tasks.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: c.title,
          itemListElement: all.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/recipe/${r.slug}/` })),
        }}
      />
    </div>
  );
}
