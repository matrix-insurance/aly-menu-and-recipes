"use client";
import { useEffect } from "react";
import { site } from "@/lib/site";

// Loads the Monetag tag without slowing the page:
// 1. only for visitors who chose "Accept all" in the cookie banner (matches our Privacy Policy),
// 2. only after the page has fully loaded,
// 3. then on the visitor's first interaction or when the browser is idle (max 4 s), whichever comes first.
// The tag is injected once per page view, async, at the end of <body>.
const CONSENT_KEY = "aly_consent_v1";

function inject() {
  const w = window as Window & { __alyMonetag?: boolean };
  if (w.__alyMonetag || !site.monetagZone) return;
  w.__alyMonetag = true;
  const s = document.createElement("script");
  s.dataset.zone = site.monetagZone;
  s.src = site.monetagSrc;
  s.async = true;
  document.body.appendChild(s);
}

function whenReady(run: () => void) {
  let done = false;
  const go = () => {
    if (done) return;
    done = true;
    events.forEach((e) => window.removeEventListener(e, go));
    run();
  };
  const events = ["scroll", "pointerdown", "keydown", "touchstart"];
  const start = () => {
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(go, { timeout: 4000 });
    else setTimeout(go, 3000);
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}

export function MonetagLoader() {
  useEffect(() => {
    let consent: string | null = null;
    try { consent = localStorage.getItem(CONSENT_KEY); } catch {}
    if (consent === "all") {
      whenReady(inject);
      return;
    }
    if (consent === "necessary") return;
    // No choice yet: wait for the banner answer.
    const onConsent = () => {
      let c: string | null = null;
      try { c = localStorage.getItem(CONSENT_KEY); } catch {}
      if (c === "all") whenReady(inject);
    };
    window.addEventListener("aly:consent-done", onConsent, { once: true });
    return () => window.removeEventListener("aly:consent-done", onConsent);
  }, []);
  return null;
}
