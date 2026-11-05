import Link from "next/link";
import type { Category } from "@/lib/categories";
import { SectionHead } from "../SectionHead";

export function CategoryPlates({ items }: { items: { c: Category; image?: string; count: number }[] }) {
  return (
    <section className="band" aria-labelledby="cats-title">
      <div className="container">
        <SectionHead id="cats-title" title="Browse by category" link={{ href: "/categories/", label: "All categories" }} />
        <ul className="plates">
          {items.map(({ c, image, count }) => (
            <li key={c.slug}>
              <Link href={`/category/${c.slug}/`} className="plate">
                <span className="plate__img" style={{ ["--cat" as string]: c.color }}>
                  {image ? <img src={image} alt="" width={160} height={160} loading="lazy" /> : <span aria-hidden="true">{c.icon}</span>}
                </span>
                <span className="plate__name">{c.name}</span>
                <span className="plate__count">{count} {count === 1 ? "recipe" : "recipes"}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
