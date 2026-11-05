import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms that apply when you use ${site.name}.`,
  alternates: { canonical: "/terms-of-use/" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of Use" href="/terms-of-use/">
      <p>Welcome to {site.name}. By accessing or using {site.domain}, you agree to these Terms of Use. If you do not agree, please do not use the site.</p>

      <h2>Use of the content</h2>
      <p>All text, recipes as written, photos, graphics and the site design are owned by {site.name} or used with permission, and are protected by copyright. You may print or save recipes for your own personal, non-commercial use.</p>
      <p>You may share a recipe by linking to it or pinning it to Pinterest with a link back to the original page. You may not copy full recipes or photos to another website, app, book or social account, or use them commercially, without our written permission.</p>

      <h2>Accuracy of information</h2>
      <p>We work hard to make recipes accurate and easy to follow, but results depend on ingredients, equipment and technique. Times, temperatures and nutrition figures are guides, not guarantees. Please read our <Link href="/disclaimer/">Disclaimer</Link>.</p>

      <h2>Third-party links and ads</h2>
      <p>The site contains advertising and links to other websites, including affiliate links. We are not responsible for the content, products, policies or practices of third-party sites. Purchases you make on other sites are between you and that seller.</p>

      <h2>Acceptable use</h2>
      <p>You agree not to misuse the site, including attempting to disrupt it, scrape it in bulk, send spam through the contact form, or use it for any unlawful purpose.</p>

      <h2>Limitation of liability</h2>
      <p>The site is provided &ldquo;as is&rdquo; without warranties of any kind. To the fullest extent allowed by law, {site.name} is not liable for any loss or damage arising from your use of the site or from preparing any recipe.</p>

      <h2>Changes</h2>
      <p>We may update these terms at any time. Continued use of the site after changes means you accept the updated terms.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of Minnesota, USA, without regard to conflict of law rules.</p>

      <h2>Contact</h2>
      <p>Questions about these terms? Use our <Link href="/contact/">contact form</Link>.</p>
    </LegalPage>
  );
}
