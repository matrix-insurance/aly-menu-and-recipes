import { pageDates, fmtDate, isoDate } from "@/lib/dates";
import { site } from "@/lib/site";
import { JsonLd } from "./JsonLd";

/** Visible published / updated line plus WebPage schema with the same dates. */
export function PageDates({ route, name, className = "pagedates" }: { route: string; name: string; className?: string }) {
  const d = pageDates(route);
  if (!d) return null;
  const updated = d.modified !== d.published;
  return (
    <>
      <p className={className}>
        Published <time dateTime={isoDate(d.published)}>{fmtDate(d.published)}</time>
        {updated && <>. Updated <time dateTime={isoDate(d.modified)}>{fmtDate(d.modified)}</time></>}
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${site.url}${route}#webpage`,
          url: `${site.url}${route}`,
          name,
          datePublished: isoDate(d.published),
          dateModified: isoDate(d.modified),
          author: { "@id": `${site.url}/about/#aly` },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
    </>
  );
}
