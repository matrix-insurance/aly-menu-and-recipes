import Link from "next/link";
import type { Recipe } from "@/lib/types";
import { cardImg, fmtMinutes, totalTime } from "@/lib/recipes";
import { getCategory } from "@/lib/categories";

export function RecipeCard({ r }: { r: Recipe }) {
  return (
    <article className="rcard">
      <Link href={`/recipe/${r.slug}/`} className="rcard__link">
        <div className="rcard__img">
          <img src={cardImg(r.image.src)} alt={r.image.alt} width={640} height={427} loading="lazy" />
        </div>
        <div className="rcard__body">
          <span className="rcard__cat">{getCategory(r.category)?.name}</span>
          <h3 className="rcard__title">{r.title}</h3>
          <span className="rcard__meta">{fmtMinutes(totalTime(r))}, {r.difficulty.toLowerCase()}</span>
        </div>
      </Link>
    </article>
  );
}

export function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  return (
    <div className="grid grid--recipes">
      {recipes.map((r) => <RecipeCard key={r.slug} r={r} />)}
    </div>
  );
}
