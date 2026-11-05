import Link from "next/link";
import type { Restaurant } from "@/lib/restaurants";
import { SectionHead } from "../SectionHead";

function MenuTile({ r }: { r: Restaurant }) {
  const inner = (
    <>
      <span className="mtile__monogram" aria-hidden="true">{r.name.replace(/[^A-Za-z]/g, "").slice(0, 1)}</span>
      <span className="mtile__name">{r.name}</span>
      <span className="mtile__cuisine">{r.cuisine}</span>
      <ul className="mtile__items">
        {r.known.map((k) => <li key={k}>{k}</li>)}
      </ul>
      <span className={`mtile__status${r.live ? " is-live" : ""}`}>{r.live ? "See full menu" : "Menu and prices coming soon"}</span>
    </>
  );
  return r.live ? (
    <Link href={`/menu/${r.slug}/`} className="mtile">{inner}</Link>
  ) : (
    <div className="mtile">{inner}</div>
  );
}

export function MenuBoard({ items }: { items: Restaurant[] }) {
  return (
    <section className="band band--crust" aria-labelledby="menus-title">
      <div className="container">
        <SectionHead
          id="menus-title"
          title="Popular restaurant menus"
          intro="Full menus with current prices from the chains people order from most, so you can compare eating out with cooking at home."
        />
        <div className="mboard">
          {items.map((r) => <MenuTile key={r.slug} r={r} />)}
        </div>
      </div>
    </section>
  );
}
