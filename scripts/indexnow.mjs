// Sends new and updated URLs to IndexNow (Bing, Yandex, Seznam, Naver, Yep and others).
// Runs in GitHub Actions after every successful production deploy on Vercel.
// It compares the live sitemap with the copy saved after the previous run and submits
// only URLs that are new or whose lastmod changed. First run, or ALL=true, submits everything.
import fs from "node:fs";

const HOST = "alymenuandrecipes.com";
const KEY = "3fe7743c8eb4ad7f5930698be934e7c2";
const SITEMAP = `https://${HOST}/sitemap.xml`;
const STATE = ".indexnow/last-sitemap.json";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url) {
  for (let i = 0; i < 5; i++) {
    const res = await fetch(url, { headers: { "cache-control": "no-cache" } });
    if (res.ok) return res.text();
    await sleep(10000);
  }
  throw new Error(`Could not fetch ${url}`);
}

const xml = await get(`${SITEMAP}?t=${Date.now()}`);
const now = {};
for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const loc = m[1].match(/<loc>(.*?)<\/loc>/)?.[1];
  const mod = m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? "";
  if (loc) now[loc] = mod;
}
const before = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : null;
const all = process.env.ALL === "true" || !before;
const urls = Object.keys(now).filter((u) => all || before[u] !== now[u]);
console.log(`${Object.keys(now).length} URLs in sitemap, ${urls.length} to submit${all ? " (full submit)" : ""}`);

const keyText = (await get(`https://${HOST}/${KEY}.txt`)).trim();
if (keyText !== KEY) throw new Error("IndexNow key file on the live site does not match");

for (let i = 0; i < urls.length; i += 10000) {
  const batch = urls.slice(i, i + 10000);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: batch }),
  });
  console.log(`IndexNow response ${res.status} for ${batch.length} URLs`);
  if (res.status >= 400) throw new Error(await res.text());
}
urls.slice(0, 50).forEach((u) => console.log("  " + u));

fs.mkdirSync(".indexnow", { recursive: true });
fs.writeFileSync(STATE, JSON.stringify(now));
