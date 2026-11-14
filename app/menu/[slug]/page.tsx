import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { menus, getMenu, priceOf, proteinValue, lighterPicks, modeOf, money, type ChainMenu } from "@/lib/menus";
import { getRecipe, cardImg } from "@/lib/recipes";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { FullMenu } from "@/components/menu/FullMenu";
import { ChipotleBuilder } from "@/components/menu/ChipotleBuilder";
import { site } from "@/lib/site";
import { PageDates } from "@/components/PageDates";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return menus.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getMenu((await params).slug);
  if (!m) return {};
  return {
    title: `${m.name} Menu: What to Order, Prices and Best Value (${m.checked})`,
    description: `${m.name} menu prices with calories and protein, the best orders around $6, $10 and for a family, the most protein per dollar and lighter picks under 400 calories.`,
    alternates: { canonical: `/menu/${m.slug}/` },
  };
}

function Ticket({ m, tier }: { m: ChainMenu; tier: ChainMenu["budget"][number] }) {
  return (
    <article className="ticket">
      <header className="ticket__head">
        <p className="ticket__spend">{tier.title}</p>
        <p className="ticket__what">{tier.spend}</p>
      </header>
      {tier.picks.map((p, i) => {
        const total = priceOf(m, p.items);
        return (
          <div key={i} className="ticket__order">
            <ul>
              {p.items.map((n, j) => {
                const it = m.items.find((x) => x.name === n) ?? m.combos.find((x) => x.name === n);
                return (
                  <li key={j} className="leader">
                    <span className="leader__name">{n}</span>
                    <span className="leader__dots" />
                    <span className="leader__value">{it ? money(it.price) : ""}</span>
                  </li>
                );
              })}
            </ul>
            {p.items.length > 1 && (
              <p className="ticket__total leader"><span className="leader__name">Total</span><span className="leader__dots" /><span className="leader__value">{money(total)}</span></p>
            )}
            <p className="ticket__why">{p.why}</p>
          </div>
        );
      })}
    </article>
  );
}

export default async function MenuPage({ params }: Props) {
  const m = getMenu((await params).slug);
  if (!m) notFound();
  const value = proteinValue(m);
  const byProtein = modeOf(m) === "protein";
  const top = value[0]?.perDollar ?? 1;
  const light = lighterPicks(m);
  const home = m.makeAtHome.map((h) => ({ ...h, r: getRecipe(h.recipe) })).filter((h) => h.r);

  return (
    <div className="container page chain">
      <Breadcrumbs items={[{ name: "Restaurant menus", href: "/menu/" }, { name: m.name, href: `/menu/${m.slug}/` }]} />

      <header className="chain__head">
        <p className="chain__kicker">Aly's menu</p>
        <h1>{m.name} menu: what to order</h1>
        <p className="lead">{m.tagline}</p>
        <p className="chain__meta">Prices checked {m.checked}. Prices vary by location and may include local adjustments.</p>
        <PageDates route={`/menu/${m.slug}/`} name={`${m.name} menu`} className="chain__meta" />
      </header>

      <div className="chain__intro">
        {m.intro.map((p, i) => <p key={i}>{p}</p>)}
      </div>

      {m.alyPicks.length > 0 && (
        <section className="alypicks" aria-labelledby="alypicks">
          <h2 id="alypicks">Aly's picks at {m.name}</h2>
          <p className="alypicks__how">Chosen for value and nutrition, using the prices and published nutrition on this page.</p>
          <ol className="alypicks__list">
            {m.alyPicks.map((p) => {
              const it = m.items.find((x) => x.name === p.item) ?? m.combos.find((x) => x.name === p.item);
              return (
                <li key={p.item}>
                  <p className="leader"><span className="leader__name">{p.item}</span><span className="leader__dots" /><span className="leader__value">{it ? money(it.price) : ""}</span></p>
                  <p className="alypicks__why">{p.reason}</p>
                </li>
              );
            })}
          </ol>
          <p className="alypicks__sig">Aly</p>
        </section>
      )}

      {m.slug === "chipotle" && (
        <section className="chain__block" aria-labelledby="builder">
          <h2 id="builder">Build your bowl and see the total</h2>
          <p>Pick your format, protein and toppings to see what your order costs and roughly how many calories it has before you get to the counter.</p>
          <ChipotleBuilder />
        </section>
      )}

      <section className="chain__block" aria-labelledby="budget">
        <h2 id="budget">Order by budget</h2>
        <div className="tickets">
          {m.budget.map((t) => <Ticket key={t.title} m={m} tier={t} />)}
        </div>
        <p className="small">Totals are before tax and tip.</p>
      </section>

      <section className="chain__block" aria-labelledby="value">
        <h2 id="value">{byProtein ? "Most protein for your money" : "Most food for your money"}</h2>
        <p>{byProtein
          ? "Grams of protein you get for every dollar, using the chain's published nutrition and current prices."
          : `Calories you get for every dollar on the main items, a simple way to see which orders fill you up for the least money. We could not verify ${m.name.endsWith("'s") ? m.name : m.name.endsWith("s") ? `${m.name}'` : `${m.name}'s`} protein figures, so this menu ranks by calories instead.${m.sections.includes("Breakfast") ? " Breakfast items are left out of this list." : ""}`}</p>
        <ol className="valuebars">
          {value.map((v) => (
            <li key={v.name} className="valuebar">
              <div className="valuebar__top">
                <span className="valuebar__name">{v.name}</span>
                <span className="valuebar__score">{byProtein ? `${v.perDollar.toFixed(1)} g per $1` : `${Math.round(v.perDollar)} cal per $1`}</span>
              </div>
              <div className="valuebar__track" aria-hidden="true"><span style={{ width: `${(v.perDollar / top) * 100}%` }} /></div>
              <span className="valuebar__facts">{byProtein ? `${v.protein} g protein` : `${v.cal} calories`} for {money(v.price)}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="chain__split">
        {light.length > 0 && <section className="chain__block" aria-labelledby="light">
          <h2 id="light">Lighter orders</h2>
          <p>{byProtein ? "Under 400 calories with at least 25 g of protein." : "Main items under 400 calories."}</p>
          <ul className="lightlist">
            {light.map((i) => (
              <li key={i.name} className="leader">
                <span className="leader__name">{i.name}</span>
                <span className="leader__dots" />
                <span className="leader__value">{i.cal} cal{byProtein ? `, ${i.protein} g` : ""}</span>
              </li>
            ))}
          </ul>
        </section>}

        {home.length > 0 && (
          <section className="chain__block" aria-labelledby="home">
            <h2 id="home">Make it at home</h2>
            <p>Our recipes for the {m.name} favorites people ask about most.</p>
            <ul className="homelist">
              {home.map((h) => (
                <li key={h.recipe}>
                  <Link href={`/recipe/${h.r!.slug}/`} className="homelist__link">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cardImg(h.r!.image.src)} alt="" width={96} height={64} loading="lazy" />
                    <span><span className="homelist__for">{h.for}</span><span className="homelist__title">{h.r!.title}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <section className="chain__block" aria-labelledby="full">
        <h2 id="full">Full menu with prices and nutrition</h2>
        <FullMenu sections={m.sections} items={m.items} combos={m.combos} comboNote={m.comboNote} />
      </section>

      <section className="chain__block" aria-labelledby="hours">
        <h2 id="hours">Hours</h2>
        <ul>{m.hours.map((h) => <li key={h}>{h}</li>)}</ul>
      </section>

      <section className="chain__block" aria-labelledby="faq">
        <h2 id="faq">Questions people ask</h2>
        <div className="faq">
          {m.faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="small chain__source">
        {m.nutritionNote ?? <>{byProtein ? "Calories and protein come from" : "Calories come from"} <a href={m.nutritionSource.url} rel="nofollow noopener" target="_blank">{m.nutritionSource.label}</a>.</>} Prices were checked in {m.checked} and differ between restaurants. {site.name} is an independent site and is not affiliated with or endorsed by {m.name}. Restaurant names are trademarks of their owners.
      </p>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: m.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </div>
  );
}
