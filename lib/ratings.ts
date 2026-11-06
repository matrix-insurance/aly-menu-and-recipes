import "server-only";

/**
 * Recipe star ratings stored in Upstash Redis (Vercel Marketplace, free tier).
 * Works with either env var pair that the Vercel integration creates.
 * When no database is connected, ratings are simply turned off.
 */
const URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || "";
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";

export const ratingsEnabled = Boolean(URL && TOKEN);

export type Rating = { count: number; average: number };

async function redis(commands: (string | number)[][]): Promise<{ result: unknown }[] | null> {
  if (!ratingsEnabled) return null;
  try {
    const res = await fetch(`${URL}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as { result: unknown }[];
  } catch {
    return null;
  }
}

const key = (slug: string) => `rating:${slug}`;

export async function getRating(slug: string): Promise<Rating | null> {
  const out = await redis([["HMGET", key(slug), "count", "sum"]]);
  const vals = out?.[0]?.result as (string | null)[] | undefined;
  const count = Number(vals?.[0] ?? 0);
  const sum = Number(vals?.[1] ?? 0);
  if (!count) return null;
  return { count, average: Math.round((sum / count) * 10) / 10 };
}

/** Adds one vote. Returns null if this visitor already rated this recipe. */
export async function addRating(slug: string, stars: number, voter: string): Promise<Rating | null | "duplicate"> {
  const seen = await redis([["SET", `voted:${slug}:${voter}`, 1, "NX", "EX", 60 * 60 * 24 * 365]]);
  if (!seen) return null;
  if (seen[0]?.result !== "OK") return "duplicate";
  await redis([
    ["HINCRBY", key(slug), "count", 1],
    ["HINCRBY", key(slug), "sum", stars],
  ]);
  return getRating(slug);
}
