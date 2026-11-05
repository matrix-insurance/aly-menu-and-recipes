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
  if (n >= 20) {
    const r = Math.round(n * 2) / 2;
    return r % 1 ? `${Math.floor(r)}½` : String(r);
  }
  const whole = Math.floor(n);
  const rest = n - whole;
  if (rest < 0.06) return String(whole || n.toFixed(2).replace(/0+$/, ""));
  if (rest > 0.94) return String(whole + 1);
  const match = FRACTIONS.find(([v]) => Math.abs(v - rest) < 0.05);
  if (match) return `${whole || ""}${match[1]}`;
  return (Math.round(n * 10) / 10).toString();
}

const UNICODE: Record<string, number> = { "½": 0.5, "⅓": 1 / 3, "⅔": 2 / 3, "¼": 0.25, "¾": 0.75, "⅛": 0.125, "⅜": 0.375, "⅝": 0.625, "⅞": 0.875, "⅕": 0.2 };

const U = "½⅓⅔¼¾⅛⅜⅝⅞⅕";

/** Reads one quantity like "1 1/2", "1½", "3/4", "2.5". Returns the number and how many characters it used. */
function readQty(s: string): { value: number; length: number } | null {
  let m: RegExpMatchArray | null;
  if ((m = s.match(/^(\d+)\s+(\d+)\/(\d+)(?![\d/])/)) && Number(m[3])) return { value: Number(m[1]) + Number(m[2]) / Number(m[3]), length: m[0].length };
  if ((m = s.match(new RegExp(`^(\\d+)\\s*([${U}])`)))) return { value: Number(m[1]) + UNICODE[m[2]], length: m[0].length };
  if ((m = s.match(/^(\d+)\/(\d+)(?![\d/])/)) && Number(m[2])) return { value: Number(m[1]) / Number(m[2]), length: m[0].length };
  if ((m = s.match(new RegExp(`^([${U}])`)))) return { value: UNICODE[m[1]], length: m[0].length };
  if ((m = s.match(/^(\d+(?:\.\d+)?)/)) && Number(m[1])) return { value: Number(m[1]), length: m[0].length };
  return null;
}

/** Splits a line into its leading amount (or range) and the rest. */
export function parseLine(line: string): { amount?: number; amountMax?: number; rest: string } {
  const t = line.trim();
  const a = readQty(t);
  if (!a) return { rest: t };
  let i = a.length;
  const after = t.slice(i);
  const range = after.match(/^\s*(?:-|–|to)\s*/);
  if (range) {
    const b = readQty(after.slice(range[0].length));
    if (b) return { amount: a.value, amountMax: b.value, rest: after.slice(range[0].length + b.length).trim() };
  }
  return { amount: a.value, rest: t.slice(i).trim() };
}
