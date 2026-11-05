import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllRecipes, cardImg, fmtMinutes, totalTime } from "@/lib/recipes";
import { getCategory } from "@/lib/categories";
import { SearchResults, type SearchItem } from "@/components/SearchResults";

export const metadata: Metadata = {
  title: "Search Recipes",
  description: "Search every recipe on Aly's Menu and Recipes by dish, ingredient or category.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/search/" },
};

export default function SearchPage() {
  const items: SearchItem[] = getAllRecipes().map((r) => ({
    slug: r.slug,
    title: r.title,
    image: cardImg(r.image.src),
    category: getCategory(r.category)?.name ?? "",
    time: fmtMinutes(totalTime(r)),
    text: [r.title, r.description, r.keywords.join(" "), getCategory(r.category)?.name, r.ingredients.flatMap((g) => g.items.map((i) => i.item)).join(" ")].join(" ").toLowerCase(),
  }));
  return (
    <div className="container page">
      <Suspense fallback={<h1>Search recipes</h1>}>
        <SearchResults items={items} />
      </Suspense>
    </div>
  );
}
