import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Recipe, nutrition, food safety and allergy disclaimer for ${site.name}.`,
  alternates: { canonical: "/disclaimer/" },
};

export default function Disclaimer() {
  return (
    <LegalPage title="Disclaimer" href="/disclaimer/">
      <p>The information on {site.name} is for general informational and educational purposes only.</p>

      <h2>Recipes and results</h2>
      <p>Cooking results vary with ingredients, brands, altitude, ovens, air fryers and technique. Always use your own judgment, watch food as it cooks, and adjust times as needed.</p>

      <h2>Nutrition information</h2>
      <p>Nutrition values are estimates per serving, calculated from standard USDA nutrient data for typical ingredients. They are not exact and should not be used as medical or dietary advice. If you follow a special diet, check the labels of the products you use or ask a registered dietitian.</p>

      <h2>Food safety</h2>
      <p>Follow safe food handling practices. Cook meat, poultry, seafood and eggs to the USDA recommended safe minimum internal temperatures and check them with a food thermometer. Refrigerate leftovers promptly.</p>

      <h2>Allergies</h2>
      <p>Recipes may contain or come into contact with common allergens such as milk, eggs, wheat, soy, peanuts, tree nuts, fish, shellfish and sesame. Always read ingredient labels if you or your guests have allergies.</p>

      <h2>Copycat recipes</h2>
      <p>Copycat recipes are our own versions inspired by restaurant dishes. They are not official recipes, and {site.name} is not affiliated with, endorsed by or sponsored by any restaurant or brand named. All trademarks belong to their owners.</p>

      <h2>Restaurant menus and prices</h2>
      <p>Menu items and prices shown on this site are collected from public sources and may vary by location and change without notice. Please confirm with the restaurant before ordering.</p>

      <h2>Affiliate links</h2>
      <p>Some links earn us a commission at no extra cost to you. See our <Link href="/affiliate-disclosure/">Affiliate Disclosure</Link>.</p>
    </LegalPage>
  );
}
