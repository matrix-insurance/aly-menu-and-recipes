import type { Equipment as E } from "@/lib/types";
import { amazonUrl } from "@/lib/recipes";

export function Equipment({ items }: { items: E[] }) {
  return (
    <div className="equip">
      <ul>
        {items.map((e) => (
          <li key={e.name}>
            <div>
              <strong>{e.name}</strong>
              <span>{e.why}</span>
            </div>
            <a href={amazonUrl(e.amazon)} target="_blank" rel="sponsored nofollow noopener" className="btn btn--amazon">
              Check price on Amazon
            </a>
          </li>
        ))}
      </ul>
      <p className="small">As an Amazon Associate I earn from qualifying purchases, at no extra cost to you.</p>
    </div>
  );
}
