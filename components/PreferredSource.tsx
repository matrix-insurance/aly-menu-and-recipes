"use client";

import { useEffect, useState } from "react";

/**
 * Small popup: "Add us as a preferred source on Google".
 * - Shows after 10s or 30% scroll. Never blocks content (AdSense / Google interstitial safe).
 * - Close hides it for 3 days; clicking the button hides it for good.
 * - Uses Google's official deeplink: google.com/preferences/source?q=domain
 */
type Props = { title?: string; cta?: string; side?: "right" | "left" };
const KEY = "gps_popup";
const SNOOZE_MS = 3 * 24 * 60 * 60 * 1000;

function read(): { done?: boolean; closedAt?: number } {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}
function write(v: { done?: boolean; closedAt?: number }) {
  try {
    localStorage.setItem(KEY, JSON.stringify(v));
  } catch {
    /* storage blocked: ignore */
  }
}

export default function PreferredSource({
  title = "See more of us in Google Search",
  cta = "Add us as a preferred source on Google",
  side = "right",
}: Props) {
  const [open, setOpen] = useState(false);
  const [domain, setDomain] = useState("");

  useEffect(() => {
    setDomain(window.location.hostname.replace(/^www\./, ""));
    const s = read();
    if (s.done || (s.closedAt && Date.now() - s.closedAt < SNOOZE_MS)) return;
    let shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      setOpen(true);
      window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      const h = document.documentElement;
      if ((h.scrollTop + h.clientHeight) / h.scrollHeight > 0.3) show();
    };
    const t = window.setTimeout(show, 10000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!open || !domain) return null;

  const close = () => {
    setOpen(false);
    write({ ...read(), closedAt: Date.now() });
  };

  return (
    <div
      role="dialog"
      aria-label={cta}
      style={{
        position: "fixed",
        [side]: 16,
        bottom: 16,
        zIndex: 62,
        width: "min(300px, calc(100vw - 32px))",
        background: "#fff",
        color: "#1f1f1f",
        border: "1px solid #dadce0",
        borderRadius: 14,
        padding: "14px 14px 12px",
        boxShadow: "0 12px 36px rgba(0,0,0,.22)",
        fontFamily: "inherit",
      }}
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        style={{ position: "absolute", top: 4, right: 6, border: 0, background: "none", fontSize: 22, lineHeight: 1, color: "#5f6368", cursor: "pointer", padding: "2px 6px" }}
      >
        ×
      </button>
      <p style={{ margin: "0 22px 10px 0", fontSize: 14, fontWeight: 700, lineHeight: 1.3 }}>{title}</p>
      <a
        href={`https://www.google.com/preferences/source?q=${domain}`}
        target="_blank"
        rel="noopener"
        onClick={() => {
          setOpen(false);
          write({ done: true });
        }}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          padding: "8px 12px",
          fontSize: 13,
          fontWeight: 600,
          lineHeight: 1.2,
          color: "#fff",
          background: "#1a73e8",
          borderRadius: 999,
          textDecoration: "none",
          textAlign: "center",
        }}
      >
        <span aria-hidden="true">★</span>
        {cta}
      </a>
    </div>
  );
}
