export function SearchForm({ size = "sm", defaultValue = "" }: { size?: "sm" | "lg"; defaultValue?: string }) {
  return (
    <form action="/search/" method="get" role="search" className={`search search--${size}`}>
      <label htmlFor={`q-${size}`} className="sr-only">Search recipes</label>
      <svg className="search__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="m20 20-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <input id={`q-${size}`} name="q" type="search" defaultValue={defaultValue} placeholder={size === "lg" ? "Search chicken, pasta, cookies..." : "Search recipes"} autoComplete="off" />
      {size === "lg" && <button type="submit" className="btn btn--primary">Search</button>}
    </form>
  );
}
