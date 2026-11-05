"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SearchForm } from "./SearchForm";

export type SearchItem = { slug: string; title: string; image: string; category: string; time: string; text: string };

export function SearchResults({ items }: { items: SearchItem[] }) {
  const q = (useSearchParams().get("q") ?? "").trim();
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? items.filter((i) => words.every((w) => i.text.includes(w))) : items;
  return (
    <>
      <h1>{q ? `Recipes for “${q}”` : "Search recipes"}</h1>
      <div className="search-page__form"><SearchForm size="lg" defaultValue={q} /></div>
      <p className="lead">
        {hits.length
          ? `${hits.length} ${hits.length === 1 ? "recipe" : "recipes"} found.`
          : "No recipes match that yet. Try one ingredient, like chicken or banana, or browse the categories."}
      </p>
      <div className="grid grid--recipes">
        {hits.map((i) => (
          <article className="rcard" key={i.slug}>
            <Link href={`/recipe/${i.slug}/`} className="rcard__link">
              <div className="rcard__img"><img src={i.image} alt="" width={640} height={427} loading="lazy" /></div>
              <div className="rcard__body">
                <span className="rcard__cat">{i.category}</span>
                <h2 className="rcard__title">{i.title}</h2>
                <span className="rcard__meta">{i.time}</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </>
  );
}
