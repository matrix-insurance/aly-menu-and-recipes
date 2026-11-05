import Link from "next/link";

/** A restaurant-menu style row: name ........ value */
export function LeaderRow({ name, value, href, sub }: { name: string; value?: string; href?: string; sub?: string }) {
  const body = (
    <>
      <span className="leader__name">
        {name}
        {sub && <span className="leader__sub">{sub}</span>}
      </span>
      <span className="leader__dots" aria-hidden="true" />
      {value && <span className="leader__value">{value}</span>}
    </>
  );
  return href ? <Link href={href} className="leader">{body}</Link> : <div className="leader">{body}</div>;
}
