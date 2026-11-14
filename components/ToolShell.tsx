import Link from "next/link";
import { Breadcrumbs } from "./Breadcrumbs";
import { JsonLd } from "./JsonLd";
import { PageDates } from "./PageDates";
import { Faq } from "./recipe/Faq";
import { tools } from "@/lib/tools";
import { site } from "@/lib/site";

type Props = {
  slug: string;
  title: string;
  intro: string;
  children: React.ReactNode;
  guide: React.ReactNode;
  faqs: { q: string; a: string }[];
};

export function ToolShell({ slug, title, intro, children, guide, faqs }: Props) {
  const others = tools.filter((t) => t.slug !== slug && t.live);
  return (
    <div className="container page toolpage">
      <Breadcrumbs items={[{ name: "Kitchen Tools", href: "/tools/" }, { name: title, href: `/tools/${slug}/` }]} />
      <header className="toolpage__head">
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
        <PageDates route={`/tools/${slug}/`} name={title} />
      </header>
      {children}
      <div className="toolpage__body">
        <article className="prose">{guide}</article>
        <aside className="toolpage__side" aria-label="More kitchen tools">
          <h2 className="toolpage__sideh">More kitchen tools</h2>
          <ul>
            {others.map((t) => (
              <li key={t.slug}><Link href={`/tools/${t.slug}/`}><strong>{t.name}</strong><span>{t.does}</span></Link></li>
            ))}
          </ul>
        </aside>
      </div>
      <section className="prose toolpage__faq">
        <h2>Frequently asked questions</h2>
        <Faq items={faqs} />
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: title,
          url: `${site.url}/tools/${slug}/`,
          applicationCategory: "LifestyleApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </div>
  );
}
