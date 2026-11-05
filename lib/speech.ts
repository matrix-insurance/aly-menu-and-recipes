"use client";

export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

function pickVoice() {
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === "en-US" && /natural|google|samantha|aria|jenny/i.test(v.name)) ||
    voices.find((v) => v.lang === "en-US") ||
    voices.find((v) => v.lang.startsWith("en"))
  );
}

/** Speaks text in short chunks (long single utterances get cut off in some browsers). */
export function speak(text: string, onEnd?: () => void) {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const clean = text.replace(/\s+/g, " ").trim();
  const chunks = clean.match(/[^.!?;:]+[.!?;:]*\s*/g)?.reduce<string[]>((acc, s) => {
    const last = acc[acc.length - 1];
    if (last && (last + s).length < 220) acc[acc.length - 1] = last + s;
    else acc.push(s);
    return acc;
  }, []) ?? [clean];
  const voice = pickVoice();
  chunks.forEach((c, i) => {
    const u = new SpeechSynthesisUtterance(c);
    u.lang = "en-US";
    u.rate = 0.95;
    if (voice) u.voice = voice;
    if (i === chunks.length - 1 && onEnd) u.onend = onEnd;
    u.onerror = () => onEnd?.();
    synth.speak(u);
  });
}

export function stopSpeaking() {
  if (canSpeak()) window.speechSynthesis.cancel();
}
