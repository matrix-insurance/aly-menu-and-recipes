import Link from "next/link";
import type { Recipe } from "@/lib/types";
import { cardImg, fmtMinutes, img, totalTime } from "@/lib/recipes";
import { SearchForm } from "../SearchForm";
import { LeaderRow } from "../LeaderRow";

const quick = [
  { label: "Weeknight chicken", href: "/category/chicken/" },
  { label: "Air fryer", href: "/category/air-fryer/" },
  { label: "Desserts", href: "/category/desserts/" },
  { label: "Copycat recipes", href: "/category/copycat-recipes/" },
];

export function Hero({ feature, side, menu }: { feature: Recipe; side: Recipe; menu: Recipe[] }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title" className="hero__title">From the menu to your kitchen.</h1>
          <p className="hero__lead">
            Restaurant menus and the recipes to make them at home, written with exact times, temperatures and the
            small details that make food turn out right.
          </p>
          <SearchForm size="lg" />
          <ul className="chips" aria-label="Popular searches">
            {quick.map((q) => (
              <li key={q.href}><Link href={q.href} className="chip">{q.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="hero__art">
          <Link href={`/recipe/${feature.slug}/`} className="hero__photo">
            <img src={img(feature.image.src)} srcSet={`${cardImg(feature.image.src)} 640w, ${img(feature.image.src)} 1200w`} sizes="(max-width: 900px) 100vw, 55vw" alt={feature.image.alt} width={1200} height={800} fetchPriority="high" decoding="async" />
          </Link>
          <Link href={`/recipe/${side.slug}/`} className="hero__plate" aria-label={side.title}>
            <img src={cardImg(side.image.src)} alt="" width={640} height={427} loading="lazy" decoding="async" />
          </Link>
          <div className="menucard hero__menu">
            <p className="menucard__title">Tonight&rsquo;s menu</p>
            {menu.map((r) => (
              <LeaderRow key={r.slug} href={`/recipe/${r.slug}/`} name={r.title} value={fmtMinutes(totalTime(r))} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
