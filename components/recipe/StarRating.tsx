"use client";
import { useEffect, useState } from "react";

type Rating = { count: number; average: number } | null;
const KEY = "aly_rated_v1";

function Stars({ value, size = 24 }: { value: number; size?: number }) {
  return (
    <span className="stars" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, value - (i - 1)));
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24">
            <defs>
              <linearGradient id={`g${i}-${Math.round(fill * 100)}`}>
                <stop offset={`${fill * 100}%`} stopColor="#EE8F4E" />
                <stop offset={`${fill * 100}%`} stopColor="#E5D9C6" />
              </linearGradient>
            </defs>
            <path fill={`url(#g${i}-${Math.round(fill * 100)})`} d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z" />
          </svg>
        );
      })}
    </span>
  );
}

/** Shows the average rating; interactive=true lets visitors vote once. */
export function StarRating({ slug, initial, interactive = false }: { slug: string; initial: Rating; interactive?: boolean }) {
  const [rating, setRating] = useState<Rating>(initial);
  const [hover, setHover] = useState(0);
  const [mine, setMine] = useState(0);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (saved[slug]) setMine(saved[slug]);
    } catch {}
    fetch(`/api/rate/?slug=${slug}`).then((r) => r.json()).then((d) => d.rating && setRating(d.rating)).catch(() => {});
  }, [slug]);

  async function vote(stars: number) {
    if (mine) return;
    setMine(stars);
    setMsg("Saving...");
    try {
      const res = await fetch("/api/rate/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, stars }) });
      const d = await res.json();
      if (d.rating) setRating(d.rating);
      setMsg(res.ok ? "Thanks for rating this recipe!" : d.error ?? "Could not save your rating.");
      try {
        const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
        saved[slug] = stars;
        localStorage.setItem(KEY, JSON.stringify(saved));
      } catch {}
    } catch {
      setMsg("Could not save your rating. Check your connection and try again.");
      setMine(0);
    }
  }

  const summary = rating ? (
    <span className="rating__sum">
      <Stars value={rating.average} size={22} />
      <span><strong>{rating.average.toFixed(1)}</strong> from {rating.count} {rating.count === 1 ? "rating" : "ratings"}</span>
    </span>
  ) : null;

  if (!interactive) return summary;

  return (
    <div className="rating">
      <p className="rating__q">{mine ? "Your rating" : "Made this recipe? Rate it"}</p>
      <div className="rating__pick" role="radiogroup" aria-label="Rate this recipe" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={mine === s}
            aria-label={`${s} ${s === 1 ? "star" : "stars"}`}
            disabled={!!mine}
            onMouseEnter={() => setHover(s)}
            onFocus={() => setHover(s)}
            onClick={() => vote(s)}
            className={(hover || mine) >= s ? "on" : ""}
          >
            <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z" /></svg>
          </button>
        ))}
      </div>
      {msg && <p className="rating__msg" role="status">{msg}</p>}
      {summary}
    </div>
  );
}
