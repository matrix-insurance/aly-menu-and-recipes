import Link from "next/link";
import type { Restaurant } from "@/lib/restaurants";
import { menus, proteinValue, priceOf, modeOf, money } from "@/lib/menus";
import { SectionHead } from "../SectionHead";

// Homepage restaurant section: a live "order ticket" for each published menu,
// then the chains coming next as a short list.
export function MenuBoard({ items }: { items: Restaurant[] }) {
  const live = items.map((r) => ({ r, m: menus.find((m) => m.slug === r.slug) })).filter((x) => x.m);
  const next = items.filter((r) => !menus.some((m) => m.slug === r.slug));

  return (
    <section className="band band--crust" aria-labelledby="menus-title">
      <div className="container">
        <SectionHead
          id="menus-title"
          title="Eating out? Order smarter"
          intro="Aly's restaurant menus show what to order on a budget, which items give the most protein for your money, and how to make the favorites at home."
          link={{ href: "/menu/", label: "All restaurant menus" }}
        />
        <div className="mboard2">
          {live.map(({ r, m }) => {
            const best = proteinValue(m!, 1)[0];
            const meal = m!.budget[1]?.picks[0];
            return (
              <Link key={r.slug} href={`/menu/${r.slug}/`} className="ticket ticket--link">
                <header className="ticket__head">
                  <p className="ticket__spend">{r.name}</p>
                  <p className="ticket__what">Prices checked {m!.checked}</p>
                </header>
                {best && (
                  <div className="ticket__order">
                    <p className="ticket__label">{modeOf(m!) === "protein" ? "Most protein per dollar" : "Most food per dollar"}</p>
                    <p className="leader"><span className="leader__name">{best.name}</span><span className="leader__dots" /><span className="leader__value">{money(best.price)}</span></p>
                    <p className="ticket__why">{modeOf(m!) === "protein" ? `${best.protein} g protein, ${best.perDollar.toFixed(1)} g per $1` : `${best.cal} calories, ${Math.round(best.perDollar)} per $1`}</p>
                  </div>
                )}
                {meal && (
                  <div className="ticket__order">
                    <p className="ticket__label">Best full meal {m!.budget[1].title.toLowerCase()}</p>
                    <p className="leader"><span className="leader__name">{meal.items.join(" + ")}</span><span className="leader__dots" /><span className="leader__value">{money(priceOf(m!, meal.items))}</span></p>
                  </div>
                )}
                <span className="ticket__cta">See the {r.name} menu</span>
              </Link>
            );
          })}
          {next.length > 0 && (
            <div className="mnext">
              <h3 className="mnext__h">Menus on the way</h3>
              <ul>
                {next.map((r) => (
                  <li key={r.slug} className="leader">
                    <span className="leader__name">{r.name}</span>
                    <span className="leader__dots" />
                    <span className="leader__value">{r.cuisine}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
