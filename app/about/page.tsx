import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Aly",
  description: `Meet the cook behind ${site.name} and learn how every recipe is written and checked.`,
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <LegalPage title={`About ${site.name}`} href="/about/" showDate={false}>
      <p className="lead">Hi, I&rsquo;m Aly. {site.name} is where I share everyday recipes and restaurant menus in one place, written so anyone can cook them with confidence.</p>
      <h2>What you will find here</h2>
      <ul>
        <li><strong>Recipes by category:</strong> breakfast, quick dinners, air fryer, slow cooker, desserts, baking, holiday dishes and more.</li>
        <li><strong>Copycat recipes:</strong> homemade versions of restaurant favorites using grocery store ingredients.</li>
        <li><strong>Restaurant menus:</strong> menus with prices from popular chains, so you can compare eating out with cooking at home.</li>
      </ul>
      <h2>How every recipe is written</h2>
      <ul>
        <li>Exact measurements in US cups and spoons, with grams for baking where accuracy matters</li>
        <li>Clear times and temperatures, including safe internal temperatures for meat and fish</li>
        <li>Common mistakes and how to avoid them</li>
        <li>Substitutions, storage, freezing and reheating notes</li>
        <li>Nutrition estimates based on standard USDA data</li>
      </ul>
      <p>If something in a recipe is unclear or does not work for you, please <Link href="/contact/">tell us</Link>. Every report is reviewed and the recipe is updated if needed.</p>
      <h2>Disclosures</h2>
      <p>This site is supported by ads and affiliate links. Read our <Link href="/affiliate-disclosure/">Affiliate Disclosure</Link> and <Link href="/privacy-policy/">Privacy Policy</Link>.</p>
    </LegalPage>
  );
}
