"use client";
import { useEffect, useRef, useState } from "react";
import { canSpeak, speak, stopSpeaking } from "@/lib/speech";

type Spot = { top: number; left: number; text: string };

/** Select any text on the page and a "Listen" button appears under it. */
export function SelectToSpeak() {
  const [spot, setSpot] = useState<Spot | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [ok, setOk] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!canSpeak()) return;
    setOk(true);
    window.speechSynthesis.getVoices();
    const onChange = () => {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        const sel = window.getSelection();
        const text = sel?.toString().trim() ?? "";
        const node = sel?.anchorNode?.parentElement;
        if (!sel || !sel.rangeCount || text.length < 2 || node?.closest("input, textarea, select, .tts")) {
          setSpot(null);
          return;
        }
        const r = sel.getRangeAt(0).getBoundingClientRect();
        const left = Math.min(Math.max(r.left + r.width / 2 + window.scrollX, 70), window.scrollX + document.documentElement.clientWidth - 70);
        setSpot({ top: r.bottom + window.scrollY + 10, left, text: text.slice(0, 4000) });
      }, 220);
    };
    document.addEventListener("selectionchange", onChange);
    return () => {
      document.removeEventListener("selectionchange", onChange);
      stopSpeaking();
    };
  }, []);

  if (!ok || (!spot && !speaking)) return null;

  const toggle = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    if (!spot) return;
    setSpeaking(true);
    speak(spot.text, () => setSpeaking(false));
  };

  return (
    <button
      type="button"
      className={`tts${speaking ? " is-on" : ""}`}
      style={spot ? { top: spot.top, left: spot.left } : { position: "fixed", bottom: 20, left: "50%" }}
      onMouseDown={(e) => e.preventDefault()}
      onClick={toggle}
      aria-label={speaking ? "Stop reading" : "Listen to selected text"}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {speaking ? <rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" /> : <><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></>}
      </svg>
      {speaking ? "Stop" : "Listen"}
    </button>
  );
}
