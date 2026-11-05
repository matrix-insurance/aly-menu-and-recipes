import Link from "next/link";

/** Brand mark: a terracotta plate with a spoon and fork and a sprig. */
export function LogoMark({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="31" fill="#B5432A" />
      <circle cx="32" cy="34" r="17" fill="#FFF8EF" />
      <circle cx="32" cy="34" r="12" fill="none" stroke="#E9B98F" strokeWidth="2" />
      {/* leaf sprig */}
      <path d="M32 30c3-5 8-6 10-5-1 3-5 7-10 5z" fill="#5E7A34" />
      <path d="M32 30c-3-4-7-5-9-4 1 3 4 6 9 4z" fill="#7C9A48" />
      {/* fork */}
      <path d="M12 14v8a3 3 0 0 0 2 3v20h2V25a3 3 0 0 0 2-3v-8h-1.5v7h-1v-7h-1v7h-1v-7z" fill="#FFF8EF" />
      {/* spoon */}
      <ellipse cx="50" cy="19" rx="3.2" ry="5" fill="#FFF8EF" />
      <rect x="49" y="23" width="2" height="22" rx="1" fill="#FFF8EF" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Aly's Menu and Recipes, home">
      <LogoMark />
      <span className="logo__text">
        <span className="logo__name">Aly&rsquo;s</span>
        <span className="logo__sub">Menu &amp; Recipes</span>
      </span>
    </Link>
  );
}
