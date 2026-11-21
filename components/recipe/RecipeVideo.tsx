"use client";
import { useState } from "react";
import type { RecipeVideo as V } from "@/lib/videos";
import { ytEmbed, ytThumb, ytWatch } from "@/lib/videos";

// Lightweight YouTube embed: shows the thumbnail and only loads the player after a tap.
export function RecipeVideo({ v, recipeTitle }: { v: V; recipeTitle: string }) {
  const [on, setOn] = useState(false);
  return (
    <section className="rvideo" aria-labelledby="rvideo-title">
      <h2 id="rvideo-title">Watch the Quick Recipe Overview</h2>
      <p>Short on time? This short video walks through {recipeTitle.toLowerCase()} from start to finish. The full measurements and steps are in the recipe card below.</p>
      <div className="rvideo__frame">
        {on ? (
          <iframe
            src={`${ytEmbed(v.youtubeId)}?autoplay=1&rel=0&playsinline=1`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button type="button" className="rvideo__play" onClick={() => setOn(true)} aria-label={`Play video: ${v.title}`}>
            <img src={ytThumb(v.youtubeId)} alt="" loading="lazy" width={480} height={360} />
            <span className="rvideo__icon" aria-hidden="true">
              <svg viewBox="0 0 68 48" width="68" height="48"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#f00"/><path d="M45 24 27 14v20z" fill="#fff"/></svg>
            </span>
          </button>
        )}
      </div>
      <p className="small"><a href={ytWatch(v.youtubeId)} target="_blank" rel="noopener">Watch on YouTube</a></p>
    </section>
  );
}
