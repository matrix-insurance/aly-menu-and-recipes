import Link from "next/link";
import type { Category } from "@/lib/categories";

export function CategoryCard({ c, count }: { c: Category; count?: number }) {
  return (
    <Link href={`/category/${c.slug}/`} className="catcard" style={{ ["--cat" as string]: c.color }}>
      <span className="catcard__icon" aria-hidden="true">{c.icon}</span>
      <span className="catcard__name">{c.name}</span>
      <span className="catcard__short">{c.short}</span>
      {typeof count === "number" && (
        <span className="catcard__count">{count} {count === 1 ? "recipe" : "recipes"}</span>
      )}
    </Link>
  );
}
