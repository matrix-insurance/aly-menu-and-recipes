import Link from "next/link";

/** Brand mark: a plate seen from above with a fork, a spoon and a sprig of herbs. */
export function LogoMark({ size = 48, onDark = false }: { size?: number; onDark?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="31" fill={onDark ? "#EE8F4E" : "#2B2A27"} />
      <circle cx="32" cy="33" r="17" fill="#FBF7F0" />
      <circle cx="32" cy="33" r="12" fill="none" stroke={onDark ? "#2B2A27" : "#EE8F4E"} strokeWidth="2" />
      <path d="M32 30c3-5 8-6 10-5-1 3-5 7-10 5z" fill="#8FA27C" />
      <path d="M32 30c-3-4-7-5-9-4 1 3 4 6 9 4z" fill="#B7C6A6" />
      <path d="M12 14v8a3 3 0 0 0 2 3v20h2V25a3 3 0 0 0 2-3v-8h-1.5v7h-1v-7h-1v7h-1v-7z" fill="#FBF7F0" />
      <ellipse cx="50" cy="19" rx="3.2" ry="5" fill="#FBF7F0" />
      <rect x="49" y="23" width="2" height="22" rx="1" fill="#FBF7F0" />
    </svg>
  );
}

export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className="logo" aria-label="Aly's Menu and Recipes, home">
      <LogoMark onDark={onDark} />
      <span className="logo__text">
        <span className="logo__name">Aly&rsquo;s</span>
        <span className="logo__sub">Menu and Recipes</span>
      </span>
    </Link>
  );
}
