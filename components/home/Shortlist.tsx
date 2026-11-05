import Link from "next/link";
import type { Recipe } from "@/lib/types";
import { cardImg, fmtMinutes, totalTime } from "@/lib/recipes";

/** Recipes ranked by total time: a real order, so numbering is meaningful. */
export function Shortlist({ items }: { items: Recipe[] }) {
  return (
    <section className="band band--crust" aria-labelledby="quick-title">
      <div className="container shortlist">
        <div className="shortlist__intro">
          <h2 id="quick-title" className="shead__title">Dinner in 30 minutes or less</h2>
          <p className="shead__intro">Our fastest recipes, ordered from quickest to longest. Every one is a full meal or the star of one.</p>
          <Link href="/recipes/" className="shead__link">Browse every recipe</Link>
        </div>
        <ol className="rank">
          {items.map((r) => (
            <li key={r.slug}>
              <Link href={`/recipe/${r.slug}/`} className="rank__row">
                <img className="rank__img" src={cardImg(r.image.src)} alt="" width={64} height={64} loading="lazy" />
                <span className="rank__name">{r.title}</span>
                <span className="leader__dots" aria-hidden="true" />
                <span className="rank__time">{fmtMinutes(totalTime(r))}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
