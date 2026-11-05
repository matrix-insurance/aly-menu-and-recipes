"use client";
import { useEffect, useState } from "react";
import { canSpeak, speak, stopSpeaking } from "@/lib/speech";

/** Reads the recipe card (ingredients and steps) out loud, so you can cook hands-free. */
export function ReadAloud({ targetId }: { targetId: string }) {
  const [ok, setOk] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOk(canSpeak());
    return () => stopSpeaking();
  }, []);
  if (!ok) return null;

  function toggle() {
    if (on) {
      stopSpeaking();
      setOn(false);
      return;
    }
    const el = document.getElementById(targetId);
    if (!el) return;
    const title = el.querySelector("h2")?.textContent ?? "";
    const ingredients = [...el.querySelectorAll(".ingr li")].map((li) => li.textContent?.trim()).filter(Boolean).join(". ");
    const steps = [...el.querySelectorAll(".rbox__steps li")].map((li, i) => `Step ${i + 1}. ${li.textContent?.trim()}`).join(" ");
    setOn(true);
    speak(`${title}. Ingredients. ${ingredients}. Instructions. ${steps}`, () => setOn(false));
  }

  return (
    <button type="button" className="btn btn--ghost" onClick={toggle} aria-pressed={on}>
      {on ? "■ Stop reading" : "🔊 Read aloud"}
    </button>
  );
}
