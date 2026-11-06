import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { addRating, getRating, ratingsEnabled } from "@/lib/ratings";
import { getRecipe } from "@/lib/recipes";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug") ?? "";
  if (!ratingsEnabled || !getRecipe(slug)) return NextResponse.json({ rating: null });
  return NextResponse.json({ rating: await getRating(slug) }, { headers: { "Cache-Control": "s-maxage=300" } });
}

export async function POST(req: Request) {
  if (!ratingsEnabled) return NextResponse.json({ error: "Ratings are not available yet." }, { status: 503 });
  let body: { slug?: string; stars?: number } = {};
  try { body = await req.json(); } catch {}
  const slug = String(body.slug ?? "");
  const stars = Number(body.stars);
  if (!getRecipe(slug) || !Number.isInteger(stars) || stars < 1 || stars > 5) {
    return NextResponse.json({ error: "Choose 1 to 5 stars." }, { status: 400 });
  }
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  const ua = req.headers.get("user-agent") ?? "";
  const voter = createHash("sha256").update(`${ip}|${ua}|${slug}|aly`).digest("hex").slice(0, 24);
  const result = await addRating(slug, stars, voter);
  if (result === "duplicate") return NextResponse.json({ error: "You already rated this recipe. Thank you!" }, { status: 409 });
  if (!result) return NextResponse.json({ error: "Could not save your rating. Try again later." }, { status: 502 });
  return NextResponse.json({ rating: result });
}
