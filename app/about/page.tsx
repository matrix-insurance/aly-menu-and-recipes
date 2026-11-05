import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Aly",
  description: `Meet the cook behind ${site.name} and learn how every recipe is written and tested.`,
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <div className="container page prose">
      <Breadcrumbs items={[{ name: "About", href: "/about/" }]} />
      <h1>About {site.name}</h1>
      <p className="lead">Hi, I&rsquo;m Aly. This is where I share the recipes my family actually eats, written so anyone can follow them.</p>
      <p>Every recipe lists exact times, temperatures and measurements, the mistakes that trip people up, and smart swaps for what you already have. If you make something, I would love to see it on Pinterest.</p>
      <h2>Affiliate disclosure</h2>
      <p>Some links on this site go to Amazon. As an Amazon Associate, {site.name} earns from qualifying purchases at no extra cost to you. I only link to tools that are useful for the recipe.</p>
    </div>
  );
}
