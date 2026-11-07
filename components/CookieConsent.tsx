"use client";
import { useEffect, useState } from "react";

const KEY = "aly_consent_v1";
type Choice = "all" | "necessary";

declare global {
  interface Window { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
}

function apply(choice: Choice) {
  const granted = choice === "all" ? "granted" : "denied";
  window.gtag?.("consent", "update", {
    ad_storage: granted,
    ad_user_data: granted,
    ad_personalization: granted,
    analytics_storage: granted,
  });
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(KEY); } catch {}
    if (saved === "all" || saved === "necessary") apply(saved);
    else setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("aly:cookie-settings", reopen);
    return () => window.removeEventListener("aly:cookie-settings", reopen);
  }, []);

  function choose(choice: Choice) {
    try { localStorage.setItem(KEY, choice); } catch {}
    apply(choice);
    setOpen(false);
    window.dispatchEvent(new Event("aly:consent-done"));
  }

  if (!open) return null;
  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label="Cookie consent">
      <div className="consent__inner">
        <p>
          We use cookies to run this site, show ads through Google AdSense, and understand how recipes are used.
          You can accept all cookies or keep only the necessary ones. Read our <a href="/cookie-policy/">Cookie Policy</a>.
        </p>
        <div className="consent__btns">
          <button type="button" className="btn btn--ghost" onClick={() => choose("necessary")}>Necessary only</button>
          <button type="button" className="btn btn--primary" onClick={() => choose("all")}>Accept all</button>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsLink() {
  return (
    <button type="button" className="linkbtn" onClick={() => window.dispatchEvent(new Event("aly:cookie-settings"))}>
      Cookie settings
    </button>
  );
}
