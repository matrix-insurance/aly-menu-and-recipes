import Link from "next/link";
import type { Collection } from "@/lib/collections";
import { getRecipe, cardImg } from "@/lib/recipes";
import type { Recipe } from "@/lib/types";

export function SeasonalFeature({ c }: { c: Collection }) {
  const list = c.groups.flatMap((g) => g.recipes).map(getRecipe).filter(Boolean).slice(0, 4) as Recipe[];
  return (
    <section className="season" aria-labelledby="season-title">
      <div className="container season__inner">
        <div className="season__copy">
          <h2 id="season-title" className="season__title">{c.title}</h2>
          <p>{c.description}</p>
          <Link href={`/collection/${c.slug}/`} className="btn btn--cream">See the full menu and plan</Link>
        </div>
        <ul className="season__list">
          {list.map((r) => (
            <li key={r.slug}>
              <Link href={`/recipe/${r.slug}/`}>
                <img src={cardImg(r.image.src)} alt="" width={640} height={427} loading="lazy" />
                <span>{r.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
