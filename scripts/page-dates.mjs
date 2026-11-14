// Builds lib/page-dates.json: the real published and last modified date of every page,
// taken from git history (first and last commit that changed the page's source).
// Run before committing: `npm run dates`. Uncommitted changes count as today.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
process.chdir(root);
const today = new Date().toISOString().slice(0, 10);
const git = (args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
const tracked = (p) => { try { git(["ls-files", "--error-unmatch", p]); return true; } catch { return false; } };
const dirty = (p) => git(["status", "--porcelain", "--", p]).length > 0;

function fileDates(paths) {
  const list = paths.filter((p) => fs.existsSync(p));
  if (!list.length) return null;
  const out = git(["log", "--format=%ad", "--date=short", "--", ...list]).split("\n").filter(Boolean);
  let published = out.at(-1) ?? today;
  let modified = out[0] ?? today;
  if (list.some((p) => !tracked(p) || dirty(p))) modified = today;
  if (!out.length) published = today;
  return { published, modified };
}

// Dates for one entry inside a shared data file, e.g. one chain in lib/menus.ts.
function blockDates(file, slug) {
  const start = `/^    slug: "${slug}",/`;
  const end = `/^  },$/`;
  const block = (src) => {
    const lines = src.split("\n");
    const i = lines.findIndex((l) => l === `    slug: "${slug}",`);
    if (i < 0) return null;
    const j = lines.findIndex((l, k) => k > i && l === "  },");
    return lines.slice(i, j + 1).join("\n");
  };
  let head = null;
  try { head = block(git(["show", `HEAD:${file}`])); } catch {}
  const now = block(fs.readFileSync(file, "utf8"));
  if (!now) return null;
  if (!head) return { published: today, modified: today };
  const out = git(["log", `-L${start},${end}:${file}`, "--format=DATE:%ad", "--date=short"])
    .split("\n").filter((l) => l.startsWith("DATE:")).map((l) => l.slice(5));
  const published = out.at(-1) ?? today;
  const modified = head !== now ? today : out[0] ?? today;
  return { published, modified };
}

const max = (a) => a.filter(Boolean).sort().at(-1);
const min = (a) => a.filter(Boolean).sort()[0];
const dates = {};

// Recipes
const recipes = fs.readdirSync("content/recipes").filter((f) => f.endsWith(".json")).map((f) => {
  const r = JSON.parse(fs.readFileSync(`content/recipes/${f}`, "utf8"));
  const d = fileDates([`content/recipes/${f}`]);
  dates[`/recipe/${r.slug}/`] = d;
  return { ...r, ...d };
});

// Categories: first recipe published and latest recipe change in that category
const catSrc = fs.readFileSync("lib/categories.ts", "utf8");
for (const [, slug] of catSrc.matchAll(/slug: "([a-z0-9-]+)"/g)) {
  const rs = recipes.filter((r) => r.category === slug || (r.extraCategories ?? []).includes(slug));
  if (rs.length) dates[`/category/${slug}/`] = { published: min(rs.map((r) => r.published)), modified: max(rs.map((r) => r.modified)) };
}

// Restaurant menus and collections: one block each in a shared file
for (const [, slug] of fs.readFileSync("lib/menus.ts", "utf8").matchAll(/^    slug: "([a-z0-9-]+)",/gm)) {
  const d = blockDates("lib/menus.ts", slug);
  if (d) dates[`/menu/${slug}/`] = { published: d.published, modified: max([d.modified]) };
}
for (const [, slug] of fs.readFileSync("lib/collections.ts", "utf8").matchAll(/^    slug: "([a-z0-9-]+)",/gm)) {
  const d = blockDates("lib/collections.ts", slug);
  if (!d) continue;
  const inside = recipes.filter((r) => fs.readFileSync("lib/collections.ts", "utf8").includes(`"${r.slug}"`));
  dates[`/collection/${slug}/`] = { published: d.published, modified: max([d.modified, ...inside.map((r) => r.modified)]) };
}

// Tools
for (const dir of fs.readdirSync("app/tools", { withFileTypes: true }).filter((d) => d.isDirectory())) {
  const d = fileDates([`app/tools/${dir.name}`]);
  if (d) dates[`/tools/${dir.name}/`] = d;
}

// Hubs and static pages
const allRecipe = recipes.map((r) => r.modified);
const first = git(["log", "--reverse", "--format=%ad", "--date=short"]).split("\n")[0] || today;
const of = (prefix) => Object.entries(dates).filter(([k]) => k.startsWith(prefix)).map(([, v]) => v.modified);
dates["/"] = { published: first, modified: max([...allRecipe, ...of("/menu/"), ...of("/collection/")]) };
dates["/recipes/"] = { published: first, modified: max(allRecipe) };
dates["/categories/"] = { published: first, modified: max(of("/category/")) };
dates["/menu/"] = { published: min(Object.entries(dates).filter(([k]) => k.startsWith("/menu/")).map(([, v]) => v.published)) ?? first, modified: max(of("/menu/")) };
dates["/tools/"] = { published: first, modified: max([...of("/tools/"), fileDates(["app/tools/page.tsx"])?.modified]) };
dates["/about/"] = fileDates(["app/about/page.tsx", "lib/author.ts"]);
for (const p of ["contact", "privacy-policy", "cookie-policy", "terms-of-use", "disclaimer", "affiliate-disclosure"]) {
  const d = fileDates([`app/${p}`]);
  if (d) dates[`/${p}/`] = d;
}

const sorted = Object.fromEntries(Object.entries(dates).filter(([, v]) => v).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync("lib/page-dates.json", JSON.stringify(sorted, null, 1) + "\n");
console.log(`page dates written for ${Object.keys(sorted).length} pages`);
