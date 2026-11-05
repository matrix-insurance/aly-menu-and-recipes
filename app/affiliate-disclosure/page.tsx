import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: `How ${site.name} uses affiliate links, including the Amazon Associates program.`,
  alternates: { canonical: "/affiliate-disclosure/" },
};

export default function Affiliate() {
  return (
    <LegalPage title="Affiliate Disclosure" href="/affiliate-disclosure/">
      <p><strong>{site.name} is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. As an Amazon Associate, we earn from qualifying purchases.</strong></p>
      <p>This means that when you click certain links on this site, such as &ldquo;Check price on Amazon&rdquo;, and make a purchase, we may receive a small commission. The price you pay stays the same.</p>
      <h2>How we choose products</h2>
      <p>We only link to tools and ingredients that are useful for the recipe on the page, such as a thermometer for meat or the right size baking pan. Commissions never change the recipe instructions or what we recommend in them.</p>
      <h2>Prices and availability</h2>
      <p>Product prices and availability are shown on Amazon and can change at any time. Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.</p>
      <p>Questions? <Link href="/contact/">Contact us</Link>.</p>
    </LegalPage>
  );
}
