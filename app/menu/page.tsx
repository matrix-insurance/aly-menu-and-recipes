import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { restaurants } from "@/lib/restaurants";
import { menus, proteinValue, modeOf, money } from "@/lib/menus";

export const metadata: Metadata = {
  title: "Restaurant Menus: What to Order and Best Value",
  description: "Ordering guides for popular US restaurant chains: picks by budget, the most protein for your money, lighter orders and full menus with prices and nutrition.",
  alternates: { canonical: "/menu/" },
};

export default function MenuHub() {
  return (
    <div className="container page">
      <Breadcrumbs items={[{ name: "Restaurant menus", href: "/menu/" }]} />
      <header className="chain__head">
        <h1>Restaurant menus</h1>
        <p className="lead">Not just a price list. Each guide shows what to order on a budget, which items give the most protein for the money, lighter picks, and how to make the favorites at home.</p>
      </header>
      <ul className="hublist">
        {restaurants.map((r) => {
          const m = menus.find((x) => x.slug === r.slug);
          const best = m ? proteinValue(m, 1)[0] : undefined;
          return (
            <li key={r.slug} className={`hubrow${m ? " is-live" : ""}`}>
              <div className="hubrow__main">
                <h2 className="hubrow__name">{m ? <Link href={`/menu/${r.slug}/`}>{r.name}</Link> : r.name}</h2>
                <p className="hubrow__cuisine">{r.cuisine}</p>
              </div>
              <p className="hubrow__fact">
                {m && best ? (modeOf(m) === "protein" ? <>Best protein value: {best.name}, {best.protein} g for {money(best.price)}</> : <>Most food for the money: {best.name}, {best.cal} calories for {money(best.price)}</>) : "Ordering guide coming soon"}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
