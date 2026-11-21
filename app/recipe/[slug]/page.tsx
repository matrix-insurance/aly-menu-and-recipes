import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllRecipes, getRecipe, getRelated, fmtMinutes, img, cardImg, totalTime } from "@/lib/recipes";
import { getCategory } from "@/lib/categories";
import { site } from "@/lib/site";
import { fmtDate, isoDate } from "@/lib/dates";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RecipeGrid } from "@/components/RecipeCard";
import { Ingredients } from "@/components/recipe/Ingredients";
import { PrintButton } from "@/components/recipe/PrintButton";
import { ReadAloud } from "@/components/recipe/ReadAloud";
import { PinButton } from "@/components/recipe/PinButton";
import { Nutrition } from "@/components/recipe/Nutrition";
import { Equipment } from "@/components/recipe/Equipment";
import { Faq } from "@/components/recipe/Faq";
import { RecipeSchema } from "@/components/recipe/RecipeSchema";
import { StarRating } from "@/components/recipe/StarRating";
import { AuthorBox } from "@/components/AuthorBox";
import { RecipeVideo } from "@/components/recipe/RecipeVideo";
import { getVideo } from "@/lib/videos";
import { getRating, ratingsEnabled } from "@/lib/ratings";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
// Re-render every 6 hours so new ratings reach the page and its schema.
export const revalidate = 21600;
export function generateStaticParams() {
  return getAllRecipes().map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = getRecipe((await params).slug);
  if (!r) return {};
  const image = img(r.image.src);
  return {
    title: r.seoTitle ?? r.title,
    description: r.description,
    alternates: { canonical: `/recipe/${r.slug}/` },
    openGraph: {
      type: "article",
      title: r.title,
      description: r.description,
      images: [{ url: image, alt: r.image.alt }],
      publishedTime: isoDate(r.datePublished),
      modifiedTime: isoDate(r.dateModified ?? r.datePublished),
    },
    other: { "pin:description": r.description },
  };
}

export default async function RecipePage({ params }: Props) {
  const r = getRecipe((await params).slug);
  if (!r) notFound();
  const cat = getCategory(r.category);
  const url = `${site.url}/recipe/${r.slug}/`;
  const pinFile = `/pins/${r.slug}-1.jpg`;
  const pin = fs.existsSync(path.join(process.cwd(), "public", pinFile)) ? { src: pinFile, alt: r.title } : (r.pinImage ?? r.image);
  const related = getRelated(r);
  const rating = await getRating(r.slug);
  const video = getVideo(r.slug);

  return (
    <article className="recipe">
      <RecipeSchema r={r} rating={rating} video={video} />
      <div className="container container--narrow">
        <Breadcrumbs
          items={[
            ...(cat ? [{ name: cat.name, href: `/category/${cat.slug}/` }] : []),
            { name: r.title, href: `/recipe/${r.slug}/` },
          ]}
        />

        <header className="recipe__head">
          <h1>{r.title}</h1>
          <p className="lead">{r.description}</p>
          <p className="byline">
            By <Link href="/about/">{site.author}</Link>. Published{" "}
            <time dateTime={isoDate(r.datePublished)}>{fmtDate(r.datePublished)}</time>
            {r.dateModified && r.dateModified !== r.datePublished && (
              <>. Updated <time dateTime={isoDate(r.dateModified)}>{fmtDate(r.dateModified)}</time></>
            )}
          </p>
          {ratingsEnabled && rating && <a href="#rate" className="rating__link"><StarRating slug={r.slug} initial={rating} /></a>}
          <div className="recipe__actions">
            <a href="#recipe-card" className="btn btn--primary">↓ Jump to Recipe</a>
            <PinButton url={url} media={`${site.url}${img(pin.src)}`} description={`${r.title}. ${r.description}`} />
          </div>
        </header>

        <figure className="recipe__hero">
          <img src={img(r.image.src)} srcSet={`${cardImg(r.image.src)} 640w, ${img(r.image.src)} 1200w`} sizes="(max-width: 900px) 100vw, 900px" alt={r.image.alt} width={r.image.width ?? 1200} height={r.image.height ?? 800} fetchPriority="high" />
          {r.image.creditUrl && (
            <figcaption className="recipe__credit">Photo: <a href={r.image.creditUrl} rel="nofollow noopener" target="_blank">Pexels</a></figcaption>
          )}
        </figure>

        <div className="prose">
          {r.intro.map((p, i) => <p key={i}>{p}</p>)}

          <h2>Why You&rsquo;ll Love This Recipe</h2>
          <ul className="checks">
            {r.whyYoullLove.map((w) => <li key={w}>{w}</li>)}
          </ul>

          {video && <RecipeVideo v={video} recipeTitle={r.title} />}

          {r.ingredientNotes && (
            <>
              <h2>Ingredient Notes</h2>
              {r.ingredientNotes.map((n) => (
                <p key={n.title}><strong>{n.title}:</strong> {n.text}</p>
              ))}
              <p className="small">See the recipe card below for full measurements.</p>
            </>
          )}

          <h2>How to Make {r.title}</h2>
          <ol className="steps-visual">
            {r.steps.map((s, i) => (
              <li key={i}>
                <h3>{s.title ?? `Step ${i + 1}`}</h3>
                <p>{s.text}</p>
                {s.image && <img src={img(s.image.src)} alt={s.image.alt} width={s.image.width ?? 1200} height={s.image.height ?? 800} loading="lazy" />}
              </li>
            ))}
          </ol>

          <h2>Tips for the Best Results</h2>
          <ul>{r.tips.map((t) => <li key={t}>{t}</li>)}</ul>

          {r.mistakes && (
            <>
              <h2>Common Mistakes to Avoid</h2>
              <div className="table-wrap">
                <table>
                  <thead><tr><th scope="col">Mistake</th><th scope="col">How to fix it</th></tr></thead>
                  <tbody>{r.mistakes.map((m) => <tr key={m.mistake}><td>{m.mistake}</td><td>{m.fix}</td></tr>)}</tbody>
                </table>
              </div>
            </>
          )}

          {r.substitutions && (
            <>
              <h2>Substitutions</h2>
              <ul>{r.substitutions.map((s) => <li key={s.swap}><strong>{s.swap}:</strong> {s.with}</li>)}</ul>
            </>
          )}

          {r.serveWith && (
            <>
              <h2>What to Serve With It</h2>
              <ul>{r.serveWith.map((s) => <li key={s}>{s}</li>)}</ul>
            </>
          )}

          <h2>Storage and Reheating</h2>
          <p><strong>Fridge:</strong> {r.storage.fridge}</p>
          {r.storage.freezer && <p><strong>Freezer:</strong> {r.storage.freezer}</p>}
          <p><strong>Reheat:</strong> {r.storage.reheat}</p>

          <h2>Tools That Make This Easier</h2>
          <Equipment items={r.equipment} />
        </div>

        {/* ---------- Printable recipe card ---------- */}
        <section id="recipe-card" className="rbox" aria-labelledby="rbox-title">
          <div className="rbox__top">
            <img className="rbox__img" src={cardImg(r.image.src)} alt="" width={240} height={240} loading="lazy" />
            <div>
              <h2 id="rbox-title">{r.title}</h2>
              <p>{r.description}</p>
              <div className="rbox__btns">
                <PrintButton />
                <ReadAloud targetId="recipe-card" />
                <PinButton url={url} media={`${site.url}${img(pin.src)}`} description={`${r.title}. ${r.description}`} />
              </div>
            </div>
          </div>

          <dl className="rbox__meta">
            <div><dt>Prep</dt><dd>{fmtMinutes(r.prepTime)}</dd></div>
            <div><dt>Cook</dt><dd>{fmtMinutes(r.cookTime)}</dd></div>
            <div><dt>Total</dt><dd>{fmtMinutes(totalTime(r))}</dd></div>
            <div><dt>Serves</dt><dd>{r.servings}</dd></div>
            <div><dt>Course</dt><dd>{r.course}</dd></div>
            <div><dt>Cuisine</dt><dd>{r.cuisine}</dd></div>
          </dl>

          <h3 className="rbox__h">Ingredients</h3>
          <Ingredients groups={r.ingredients} servings={r.servings} />

          <h3 className="rbox__h">Instructions</h3>
          <ol className="rbox__steps">
            {r.steps.map((s, i) => <li key={i} id={`step-${i + 1}`}>{s.text}</li>)}
          </ol>

          <h3 className="rbox__h">Nutrition (per serving)</h3>
          <Nutrition n={r.nutrition} />
          {ratingsEnabled && (
            <div id="rate" className="rbox__rate">
              <StarRating slug={r.slug} initial={rating} interactive />
            </div>
          )}
        </section>

        <section className="prose">
          <h2>Frequently Asked Questions</h2>
          <Faq items={r.faqs} />
        </section>

        <AuthorBox />
      </div>

      {related.length > 0 && (
        <section className="band band--crust">
          <div className="container">
            <h2>You Might Also Like</h2>
            <RecipeGrid recipes={related} />
          </div>
        </section>
      )}
    </article>
  );
}
