"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

// Floating "Follow on Pinterest" button + a popup card that slides up once.
// The card waits until the cookie banner is answered, then shows after 12 s or
// a third of the page scrolled. Closing hides it for 3 days; following hides it for good.
const KEY = "aly_pin_follow";
const CONSENT_KEY = "aly_consent_v1";
const SNOOZE_DAYS = 3;

function read(k: string) {
  try { return localStorage.getItem(k); } catch { return null; }
}
function write(k: string, v: string) {
  try { localStorage.setItem(k, v); } catch {}
}

function PinIcon({ size = 22 }: { size?: number }) {
  // Generic push-pin icon (not the Pinterest logo).
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6l-1 6 3 3v2H7v-2l3-3-1-6z" />
      <path d="M12 14v7" />
    </svg>
  );
}

export function PinterestFollow() {
  const [card, setCard] = useState(false);

  useEffect(() => {
    const state = read(KEY);
    if (state === "followed") return;
    if (state && Number(state) > Date.now()) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let armed = false;
    const show = () => { cleanup(); setCard(true); };
    const onScroll = () => {
      const h = document.documentElement;
      if (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) > 0.33) show();
    };
    const arm = () => {
      if (armed) return;
      armed = true;
      timer = setTimeout(show, 12000);
      window.addEventListener("scroll", onScroll, { passive: true });
    };
    const cleanup = () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("aly:consent-done", arm);
    };

    if (read(CONSENT_KEY)) arm();
    else window.addEventListener("aly:consent-done", arm);
    return cleanup;
  }, []);

  const close = () => {
    write(KEY, String(Date.now() + SNOOZE_DAYS * 86400000));
    setCard(false);
  };
  const followed = () => {
    write(KEY, "followed");
    setCard(false);
  };

  return (
    <>
      {card && (
        <div className="pinf-card" role="dialog" aria-labelledby="pinf-title">
          <button type="button" className="pinf-x" onClick={close} aria-label="Close">×</button>
          <div className="pinf-head">
            <span className="pinf-icon"><PinIcon size={24} /></span>
            <div>
              <p id="pinf-title" className="pinf-title">Save Aly's recipes on Pinterest</p>
              <p className="pinf-sub">New ideas, right in your feed</p>
            </div>
          </div>
          <ul className="pinf-list">
            <li>New recipes as soon as they are published</li>
            <li>Holiday boards for Thanksgiving and Christmas</li>
            <li>Free to follow, unfollow any time</li>
          </ul>
          <a href={site.pinterestUrl} target="_blank" rel="noopener" className="pinf-follow" onClick={followed}>
            <PinIcon size={20} /> Follow Aly on Pinterest
          </a>
          <button type="button" className="pinf-later" onClick={close}>Maybe later</button>
        </div>
      )}
      <a
        href={site.pinterestUrl}
        target="_blank"
        rel="noopener"
        className="pinf-fab"
        aria-label="Follow Aly's Menu and Recipes on Pinterest"
        onClick={followed}
      >
        <PinIcon />
        <span className="pinf-fab-text">Follow on Pinterest</span>
      </a>
    </>
  );
}
