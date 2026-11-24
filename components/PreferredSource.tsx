"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Small "Add us as a preferred source on Google" button, placed right after the page's first H1.
 * Uses Google's official deeplink (google.com/preferences/source?q=domain). No popup, no tracking.
 */
export default function PreferredSource({ label = "Add us as a preferred source on Google" }: { label?: string }) {
  const pathname = usePathname();

  useEffect(() => {
    let wrap: HTMLDivElement | null = null;
    let tries = 0;
    let t: number | undefined;
    const place = () => {
      const h1 = document.querySelector("main h1") || document.querySelector("h1");
      if (!h1) {
        if (tries++ < 20) t = window.setTimeout(place, 150);
        return;
      }
      const domain = window.location.hostname.replace(/^www\./, "");
      wrap = document.createElement("div");
      wrap.className = "gps-wrap";
      wrap.style.cssText = "margin:8px 0 6px;line-height:1";
      const a = document.createElement("a");
      a.className = "gps-btn";
      a.href = `https://www.google.com/preferences/source?q=${domain}`;
      a.target = "_blank";
      a.rel = "noopener";
      a.style.cssText =
        "display:inline-flex;align-items:center;gap:6px;padding:5px 12px;font-size:13px;font-weight:600;line-height:1.2;color:#1f1f1f;background:#fff;border:1px solid #dadce0;border-radius:999px;text-decoration:none;box-shadow:0 1px 2px rgba(0,0,0,.08)";
      const star = document.createElement("span");
      star.setAttribute("aria-hidden", "true");
      star.style.cssText = "color:#1a73e8;font-size:14px";
      star.textContent = "★";
      a.append(star, document.createTextNode(label));
      wrap.appendChild(a);
      h1.insertAdjacentElement("afterend", wrap);
    };
    place();
    return () => {
      if (t) window.clearTimeout(t);
      wrap?.remove();
    };
  }, [pathname, label]);

  return null;
}
