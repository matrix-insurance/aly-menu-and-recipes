import { Breadcrumbs } from "./Breadcrumbs";
import { site } from "@/lib/site";
import { PageDates } from "./PageDates";
import { pageDates } from "@/lib/dates";

export function LegalPage({ title, href, children, showDate = true }: { title: string; href: string; children: React.ReactNode; showDate?: boolean }) {
  return (
    <div className="container container--narrow page prose legal">
      <Breadcrumbs items={[{ name: title, href }]} />
      <h1>{title}</h1>
      {pageDates(href) ? <PageDates route={href} name={title} className="small" /> : showDate && <p className="small">Last updated: {site.legalUpdated}</p>}
      {children}
    </div>
  );
}
