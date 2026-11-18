import data from "./page-dates.json";
import { site } from "./site";

/** Real published and last modified dates per page, generated from git by `npm run dates`. */
export type PageDates = { published: string; modified: string };

const all = data as Record<string, PageDates>;

export function pageDates(route: string): PageDates | undefined {
  return all[route];
}

export const fmtDate = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** ISO date at 00:00 UTC, for meta tags and schema, so a date set today is never in the future. */
export const isoDate = (d: string) => `${d}T00:00:00+00:00`;

/** Open Graph article fields for pages that set their own openGraph. */
export function ogDates(route: string) {
  const d = pageDates(route);
  return d ? { publishedTime: isoDate(d.published), modifiedTime: isoDate(d.modified) } : {};
}

export function lastModified(route: string) {
  const d = pageDates(route);
  return d ? isoDate(d.modified) : undefined;
}

export const siteUrl = site.url;
