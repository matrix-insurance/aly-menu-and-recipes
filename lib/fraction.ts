const FRACTIONS: [number, string][] = [
  [0.125, "⅛"],
  [0.25, "¼"],
  [0.333, "⅓"],
  [0.5, "½"],
  [0.667, "⅔"],
  [0.75, "¾"],
];

/** Formats 1.5 as "1½", 0.333 as "⅓", 12.5 as "12½". Falls back to one decimal. */
export function formatAmount(n: number): string {
  if (n >= 20) return String(Math.round(n));
  const whole = Math.floor(n);
  const rest = n - whole;
  if (rest < 0.06) return String(whole || n.toFixed(2).replace(/0+$/, ""));
  if (rest > 0.94) return String(whole + 1);
  const match = FRACTIONS.find(([v]) => Math.abs(v - rest) < 0.05);
  if (match) return `${whole || ""}${match[1]}`;
  return (Math.round(n * 10) / 10).toString();
}
