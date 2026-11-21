import type { Recipe } from "@/lib/types";
import { JsonLd } from "../JsonLd";
import { img, isoDuration, totalTime } from "@/lib/recipes";
import { getCategory } from "@/lib/categories";
import { site } from "@/lib/site";
import { formatAmount } from "@/lib/fraction";
import { videoObject, type RecipeVideo } from "@/lib/videos";

export function RecipeSchema({ r, rating, video }: { r: Recipe; rating?: { count: number; average: number } | null; video?: RecipeVideo | null }) {
  const url = `${site.url}/recipe/${r.slug}/`;
  const abs = (s: string) => (s.startsWith("http") ? s : `${site.url}${img(s)}`);
  const n = r.nutrition;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Recipe",
          name: r.title,
          description: r.description,
          image: [abs(r.image.src), ...(r.pinImage ? [abs(r.pinImage.src)] : [])],
          author: { "@type": "Person", "@id": `${site.url}/about/#aly`, name: site.author, url: `${site.url}/about/` },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
          datePublished: `${r.datePublished}T00:00:00+00:00`,
          dateModified: `${r.dateModified ?? r.datePublished}T00:00:00+00:00`,
          prepTime: isoDuration(r.prepTime),
          cookTime: isoDuration(r.cookTime),
          totalTime: isoDuration(totalTime(r)),
          recipeYield: [String(r.servings), `${r.servings} ${r.servingLabel ?? "servings"}`],
          recipeCategory: r.course,
          recipeCuisine: r.cuisine,
          keywords: [getCategory(r.category)?.name, ...r.keywords].filter(Boolean).join(", "),
          recipeIngredient: r.ingredients.flatMap((g) =>
            g.items.map((i) =>
              [i.amount !== undefined ? formatAmount(i.amount) : "", i.unit, i.item, i.note ? `(${i.note})` : ""]
                .filter(Boolean)
                .join(" "),
            ),
          ),
          recipeInstructions: r.steps.map((s, idx) => ({
            "@type": "HowToStep",
            name: s.title ?? `Step ${idx + 1}`,
            text: s.text,
            url: `${url}#step-${idx + 1}`,
            ...(s.image ? { image: abs(s.image.src) } : {}),
          })),
          nutrition: {
            "@type": "NutritionInformation",
            servingSize: "1 serving",
            calories: `${n.calories} calories`,
            ...(n.protein !== undefined && { proteinContent: `${n.protein} g` }),
            ...(n.carbs !== undefined && { carbohydrateContent: `${n.carbs} g` }),
            ...(n.fat !== undefined && { fatContent: `${n.fat} g` }),
            ...(n.saturatedFat !== undefined && { saturatedFatContent: `${n.saturatedFat} g` }),
            ...(n.fiber !== undefined && { fiberContent: `${n.fiber} g` }),
            ...(n.sugar !== undefined && { sugarContent: `${n.sugar} g` }),
            ...(n.sodium !== undefined && { sodiumContent: `${n.sodium} mg` }),
          },
          ...(rating && rating.count > 0
            ? { aggregateRating: { "@type": "AggregateRating", ratingValue: rating.average, ratingCount: rating.count, bestRating: 5, worstRating: 1 } }
            : {}),
          ...(video ? { video: videoObject(video, r.description) } : {}),
          mainEntityOfPage: url,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: r.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </>
  );
}
