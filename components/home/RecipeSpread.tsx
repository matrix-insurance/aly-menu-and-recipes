import Link from "next/link";
import type { Recipe } from "@/lib/types";
import { cardImg, fmtMinutes, img, totalTime } from "@/lib/recipes";
import { getCategory } from "@/lib/categories";
import { SectionHead } from "../SectionHead";

export function RecipeSpread({ lead, rest }: { lead: Recipe; rest: Recipe[] }) {
  return (
    <section className="band" aria-labelledby="explore-title">
      <div className="container">
        <SectionHead id="explore-title" title="Explore recipes" intro="New dishes added every week, from quick dinners to weekend baking." link={{ href: "/recipes/", label: "All recipes" }} />
        <div className="spread">
          <Link href={`/recipe/${lead.slug}/`} className="spread__lead">
            <img src={img(lead.image.src)} alt={lead.image.alt} width={1200} height={800} loading="lazy" />
            <span className="spread__leadtext">
              <span className="kicker">{getCategory(lead.category)?.name}</span>
              <span className="spread__leadtitle">{lead.title}</span>
              <span className="spread__desc">{lead.description}</span>
              <span className="meta">{fmtMinutes(totalTime(lead))}, {lead.difficulty.toLowerCase()}</span>
            </span>
          </Link>
          <div className="spread__list">
            {rest.map((r) => (
              <Link key={r.slug} href={`/recipe/${r.slug}/`} className="tile">
                <span className="tile__img"><img src={cardImg(r.image.src)} alt={r.image.alt} width={640} height={427} loading="lazy" /></span>
                <span className="kicker">{getCategory(r.category)?.name}</span>
                <span className="tile__title">{r.title}</span>
                <span className="meta">{fmtMinutes(totalTime(r))}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
