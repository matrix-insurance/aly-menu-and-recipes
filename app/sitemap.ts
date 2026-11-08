import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { categories } from "@/lib/categories";
import { getAllRecipes } from "@/lib/recipes";
import { tools } from "@/lib/tools";
import { collections } from "@/lib/collections";
import { menus } from "@/lib/menus";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${site.url}${p}`;
  return [
    { url: u("/"), changeFrequency: "daily", priority: 1 },
    { url: u("/recipes/"), changeFrequency: "daily", priority: 0.9 },
    { url: u("/categories/"), changeFrequency: "weekly", priority: 0.8 },
    { url: u("/tools/"), changeFrequency: "monthly", priority: 0.7 },
    { url: u("/menu/"), changeFrequency: "weekly", priority: 0.8 },
    ...menus.map((m) => ({ url: u(`/menu/${m.slug}/`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...collections.map((c) => ({ url: u(`/collection/${c.slug}/`), changeFrequency: "weekly" as const, priority: 0.9 })),
    ...tools.filter((t) => t.live).map((t) => ({ url: u(`/tools/${t.slug}/`), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: u("/about/"), changeFrequency: "yearly", priority: 0.4 },
    ...["contact","privacy-policy","cookie-policy","terms-of-use","disclaimer","affiliate-disclosure"].map((p) => ({ url: u(`/${p}/`), changeFrequency: "yearly" as const, priority: 0.2 })),
    ...categories.map((c) => ({ url: u(`/category/${c.slug}/`), changeFrequency: "daily" as const, priority: 0.8 })),
    ...getAllRecipes().map((r) => ({ url: u(`/recipe/${r.slug}/`), lastModified: r.dateModified ?? r.datePublished, priority: 0.7 })),
  ];
}
