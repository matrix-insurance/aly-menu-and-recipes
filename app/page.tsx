import { categories } from "@/lib/categories";
import { cardImg, getAllRecipes, getRecipe, getRecipesByCategory, totalTime } from "@/lib/recipes";
import { restaurants } from "@/lib/restaurants";
import { tools } from "@/lib/tools";
import { Hero } from "@/components/home/Hero";
import { MenuBoard } from "@/components/home/MenuBoard";
import { RecipeSpread } from "@/components/home/RecipeSpread";
import { Shortlist } from "@/components/home/Shortlist";
import { CategoryPlates } from "@/components/home/CategoryPlates";
import { ToolsShelf } from "@/components/home/ToolsShelf";
import { Newsletter } from "@/components/home/Newsletter";
import { SeasonalFeature } from "@/components/home/SeasonalFeature";
import { activeCollection } from "@/lib/collections";

// Rebuild daily so seasonal features switch on and off by date.
export const revalidate = 86400;

export default function Home() {
  const all = getAllRecipes();
  const season = activeCollection();
  const pick = (slug: string) => getRecipe(slug) ?? all[0];
  const feature = pick("classic-baked-ziti");
  const side = pick("fluffy-buttermilk-pancakes");
  const menu = ["honey-garlic-salmon", "ground-beef-tacos", "chewy-chocolate-chip-cookies"].map(pick);
  const lead = pick("garlic-butter-baked-chicken-thighs");
  const spread = ["slow-cooker-beef-pot-roast", "classic-greek-salad", "homemade-chicken-noodle-soup", "easy-banana-bread"].map(pick);
  const quick = all
    .filter((r) => totalTime(r) <= 30 && ["Main Course", "Soup", "Breakfast"].includes(r.course))
    .sort((a, b) => totalTime(a) - totalTime(b))
    .slice(0, 6);
  const plates = categories.map((c) => {
    const list = getRecipesByCategory(c.slug);
    return { c, count: list.length, image: list[0] ? cardImg(list[0].image.src) : undefined };
  });

  return (
    <>
      <Hero feature={feature} side={side} menu={menu} />
      {season && <SeasonalFeature c={season} />}
      <MenuBoard items={restaurants} />
      <RecipeSpread lead={lead} rest={spread} />
      {quick.length > 0 && <Shortlist items={quick} />}
      <CategoryPlates items={plates} />
      <ToolsShelf items={tools} />
      <Newsletter />
    </>
  );
}
