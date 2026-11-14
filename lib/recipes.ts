import fs from "node:fs";
import path from "node:path";
import type { Recipe } from "./types";
import { site } from "./site";
import { pageDates } from "./dates";

const DIR = path.join(process.cwd(), "content", "recipes");

let cache: Recipe[] | null = null;

/** Reads every content/recipes/*.json file once per build. */
export function getAllRecipes(): Recipe[] {
  if (cache) return cache;
  const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith(".json")) : [];
  cache = files
    .map((f) => {
      const r = JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Recipe;
      const d = pageDates(`/recipe/${r.slug}/`);
      return d ? { ...r, datePublished: d.published, dateModified: d.modified } : r;
    })
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished) || a.title.localeCompare(b.title));
  return cache;
}

export function getRecipe(slug: string) {
  return getAllRecipes().find((r) => r.slug === slug);
}

export function getRecipesByCategory(slug: string) {
  return getAllRecipes().filter((r) => r.category === slug || r.extraCategories?.includes(slug));
}

export function getRelated(recipe: Recipe, limit = 4) {
  return getAllRecipes()
    .filter((r) => r.slug !== recipe.slug)
    .map((r) => ({
      r,
      score:
        (r.category === recipe.category ? 3 : 0) +
        r.keywords.filter((k) => recipe.keywords.includes(k)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.r);
}

export const totalTime = (r: Recipe) => r.prepTime + r.cookTime + (r.restTime ?? 0);

/** Resolves an R2 key or a full URL / local path into a usable src. */
export function img(src: string) {
  if (/^https?:\/\//.test(src) || src.startsWith("/")) return src;
  return site.imageBase ? `${site.imageBase.replace(/\/$/, "")}/${src}` : `/images/${src}`;
}

/** Smaller variant for cards and thumbnails (hero.webp -> card.webp). */
export const cardImg = (src: string) => img(src.replace(/hero\.webp$/, "card.webp"));

export function fmtMinutes(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}

export const isoDuration = (min: number) => `PT${Math.floor(min / 60) ? `${Math.floor(min / 60)}H` : ""}${min % 60 ? `${min % 60}M` : min ? "" : "0M"}`;

export function amazonUrl(query: string) {
  const isAsin = /^[A-Z0-9]{10}$/.test(query);
  return isAsin
    ? `https://www.amazon.com/dp/${query}?tag=${site.amazonTag}`
    : `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${site.amazonTag}`;
}
