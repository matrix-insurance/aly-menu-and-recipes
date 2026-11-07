/**
 * Builds a Pinterest "Bulk create Pins" CSV with scheduled publish dates.
 *
 *   node scripts/make_pins_csv.mjs --start=2026-12-01 --days=14 --per-day=5
 *
 * - Uses the pin images in public/pins/<slug>-<n>.jpg (run make_pins.py first).
 * - Spreads pins so the same recipe never appears twice in 3 days.
 * - Skips pins already scheduled before (tracked in pinterest/scheduled.json).
 * Never reuses a publish time already in scheduled.json (tries free slots, then :30 times).
 * Options: --only=slug1,slug2  --designs=1,2,3,tg,xmas  --board="Board name" (overrides category boards)
 *          --gap=3 (min days between pins of one recipe)  --slot-offset=0 (use later time slots)
 * - Writes pinterest/pins-<start>.csv. Upload it in Pinterest:
 *   Settings > Bulk create Pins. Max 200 pins per file.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const SITE = "https://alymenuandrecipes.com";
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const start = args.start ?? new Date(Date.now() + 86400000).toISOString().slice(0, 10);
const days = Number(args.days ?? 14);
const perDay = Math.min(Number(args["per-day"] ?? 5), 10);
// US friendly posting times, written in UTC (8am to 9pm Eastern).
const SLOTS = ["13:00", "16:00", "19:00", "22:00", "01:00", "15:00", "18:00", "21:00", "00:00", "14:00"];

const catSrc = fs.readFileSync(path.join(ROOT, "lib/categories.ts"), "utf8");
const catName = Object.fromEntries([...catSrc.matchAll(/slug: "([^"]+)",\s*name: "[^"]+",\s*board: "([^"]+)"/g)].map((m) => [m[1], m[2]]));

const recipes = fs
  .readdirSync(path.join(ROOT, "content/recipes"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, "content/recipes", f), "utf8")));

const logFile = path.join(ROOT, "pinterest/scheduled.json");
const log = fs.existsSync(logFile) ? JSON.parse(fs.readFileSync(logFile, "utf8")) : [];
const done = new Set(log.map((l) => l.pin));
// Publish times already used by earlier files, so no two pins ever share a time.
const taken = new Set(log.map((l) => l.date.slice(0, 16)));

const total = (r) => r.prepTime + r.cookTime + (r.restTime ?? 0);
const mins = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ""}`);
const cut = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");

function titleFor(r, n) {
  const t = r.title;
  if (n === "tg") return cut(`${t} for Thanksgiving`, 100);
  if (n === "xmas") return cut(`${t} for Christmas`, 100);
  n = Number(n);
  if (n === 1) return t;
  if (n === 2) return cut(`${t} (Ready in ${mins(total(r))})`, 100);
  return cut(/^easy/i.test(t) ? `${t} Recipe` : `Easy ${t}`, 100);
}

function descFor(r, n) {
  if (n === "tg") return cut(`${r.description} An easy addition to your Thanksgiving 2026 menu. #thanksgiving #thanksgivingrecipes #${r.keywords[0].replace(/[^a-z0-9]/gi, "")}`, 500);
  if (n === "xmas") return cut(`${r.description} An easy addition to your Christmas 2026 menu. #christmas #christmasrecipes #${r.keywords[0].replace(/[^a-z0-9]/gi, "")}`, 500);
  const lead = [r.description, `${r.whyYoullLove?.[0] ?? ""}. Save this for later and get the full recipe with step-by-step tips.`, `${r.description} Includes common mistakes, swaps and storage tips.`][Number(n) - 1];
  const tags = r.keywords.slice(0, 4).map((k) => "#" + k.replace(/[^a-z0-9]/gi, "")).join(" ");
  return cut(`${lead} ${tags}`.replace(/\s+/g, " ").trim(), 500);
}

// Build the pool: design 1 of every recipe first, then design 2, then design 3.
const only = args.only ? new Set(args.only.split(",")) : null;
const designs = (args.designs ?? "1,2,3").split(",");
const gap = Number(args.gap ?? 3);
const slotOffset = Number(args["slot-offset"] ?? 0);
const pool = [];
for (const n of designs) {
  for (const r of recipes) {
    if (only && !only.has(r.slug)) continue;
    const id = `${r.slug}-${n}`;
    if (done.has(id) || !fs.existsSync(path.join(ROOT, "public/pins", `${id}.jpg`))) continue;
    pool.push({ r, n, id });
  }
}

const rows = [];
const lastDay = {};
for (let d = 0; d < days && pool.length; d++) {
  const date = new Date(`${start}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + d);
  let used = 0;
  for (let i = 0; i < pool.length && used < perDay; ) {
    const p = pool[i];
    if (lastDay[p.r.slug] !== undefined && d - lastDay[p.r.slug] < gap) { i++; continue; }
    let when = null;
    for (let k = 0; k < SLOTS.length * 2 && !when; k++) {
      const slot = SLOTS[(used + slotOffset + k) % SLOTS.length];
      const t = new Date(date);
      const [hh, mm] = slot.split(":").map(Number);
      t.setUTCHours(hh, mm + (k >= SLOTS.length ? 30 : 0), 0, 0); // second pass tries :30 times
      if (hh < 12) t.setUTCDate(t.getUTCDate() + 1); // after-midnight UTC slots belong to the US evening
      if (!taken.has(t.toISOString().slice(0, 16))) when = t;
    }
    if (!when) break;
    taken.add(when.toISOString().slice(0, 16));
    rows.push({
      Title: titleFor(p.r, p.n),
      "Media URL": `${SITE}/pins/${p.id}.jpg`,
      "Pinterest board": args.board ?? catName[p.r.category] ?? "Recipes",
      Thumbnail: "",
      Description: descFor(p.r, p.n),
      Link: `${SITE}/recipe/${p.r.slug}/?utm_source=pinterest&utm_medium=social&utm_campaign=pin-${p.n}`,
      "Publish date": when.toISOString().slice(0, 19),
      Keywords: p.r.keywords.join(", "),
      _id: p.id,
    });
    lastDay[p.r.slug] = d;
    pool.splice(i, 1);
    used++;
  }
}

const headers = ["Title", "Media URL", "Pinterest board", "Thumbnail", "Description", "Link", "Publish date", "Keywords"];
const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
const csv = [headers.join(","), ...rows.slice(0, 200).map((r) => headers.map((h) => esc(r[h])).join(","))].join("\n") + "\n";
fs.mkdirSync(path.join(ROOT, "pinterest"), { recursive: true });
const out = path.join(ROOT, "pinterest", `pins-${start}.csv`);
fs.writeFileSync(out, csv);
if (!("dry-run" in args)) {
  fs.writeFileSync(logFile, JSON.stringify([...log, ...rows.slice(0, 200).map((r) => ({ pin: r._id, date: r["Publish date"] }))], null, 2) + "\n");
}
console.log(`${Math.min(rows.length, 200)} pins scheduled from ${start} over ${days} days -> ${path.relative(ROOT, out)} (${pool.length} pins left unscheduled)`);
