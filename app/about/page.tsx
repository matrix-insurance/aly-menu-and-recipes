import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { AuthorAvatar } from "@/components/AuthorBox";
import { JsonLd } from "@/components/JsonLd";
import { site, socials } from "@/lib/site";
import { author } from "@/lib/author";

export const metadata: Metadata = {
  title: "About Aly",
  description: `Meet Aly, the Houston food lover behind ${site.name}: recipes she cooks at home and restaurant menus she keeps up to date.`,
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <LegalPage title="About Aly" href="/about/" showDate={false}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: `${site.url}/about/`,
          mainEntity: {
            "@type": "Person",
            "@id": `${site.url}/about/#aly`,
            name: author.name,
            jobTitle: author.jobTitle,
            description: author.short,
            homeLocation: { "@type": "Place", name: author.homeLocation },
            url: `${site.url}/about/`,
            worksFor: { "@type": "Organization", name: site.name, url: site.url },
            sameAs: socials.map((s) => s.url),
          },
        }}
      />
      <div className="author author--intro">
        <AuthorAvatar size={96} />
        <div>
          <p className="author__name">{author.name}</p>
          <p className="author__role">{author.jobTitle}, {author.homeLocation}</p>
        </div>
      </div>

      {author.story.map((p, i) => <p key={i} className={i === 0 ? "lead" : undefined}>{p}</p>)}

      <h2>What you will find here</h2>
      <ul>
        <li><strong>Recipes by category:</strong> breakfast, quick dinners, air fryer, slow cooker, desserts, baking, holiday dishes and more.</li>
        <li><strong>Copycat recipes:</strong> homemade versions of restaurant favorites using grocery store ingredients.</li>
        <li><strong>Restaurant menus and deals:</strong> menus with prices from popular chains, kept up to date, so you can compare eating out with cooking at home.</li>
        <li><strong>Kitchen tools:</strong> free <Link href="/tools/">calculators</Link> for scaling recipes, converting cups to grams and more.</li>
      </ul>

      <h2>Follow Aly</h2>
      <ul>
        {socials.map((s) => (
          <li key={s.label}><a href={s.url} target="_blank" rel="noopener me"><strong>{s.label}</strong></a>: {s.note}</li>
        ))}
      </ul>

      <h2>How every recipe is written</h2>
      <ul>
        <li>Exact measurements in US cups and spoons, with grams for baking where accuracy matters</li>
        <li>Clear times and temperatures, including safe internal temperatures for meat and fish</li>
        <li>Common mistakes and how to avoid them</li>
        <li>Substitutions, storage, freezing and reheating notes</li>
        <li>Nutrition estimates based on standard USDA data</li>
      </ul>
      <p>If something in a recipe or menu is unclear, out of date or does not work for you, please <Link href="/contact/">let me know</Link>. Every message is read and the page is updated if needed.</p>

      <h2>Disclosures</h2>
      <p>This site is supported by ads and affiliate links. Read the <Link href="/affiliate-disclosure/">Affiliate Disclosure</Link> and <Link href="/privacy-policy/">Privacy Policy</Link>.</p>
    </LegalPage>
  );
}
