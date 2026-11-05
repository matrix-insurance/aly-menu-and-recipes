import Link from "next/link";
import type { KitchenTool } from "@/lib/tools";
import { SectionHead } from "../SectionHead";

const icons: Record<KitchenTool["icon"], React.ReactNode> = {
  scale: <path d="M6 20h12M12 4v16M5 8h14M5 8l-3 6a3 3 0 0 0 6 0zM19 8l-3 6a3 3 0 0 0 6 0z" />,
  cup: <path d="M5 6h12v6a6 6 0 0 1-12 0zM17 8h2a2 2 0 0 1 0 4h-2M8 3v1M11 2v2M14 3v1" />,
  fan: <path d="M12 12c0-4 2-7 5-7 2 0 3 2 2 4-1 1.5-4 3-7 3zm0 0c4 0 7 2 7 5 0 2-2 3-4 2-1.5-1-3-4-3-7zm0 0c0 4-2 7-5 7-2 0-3-2-2-4 1-1.5 4-3 7-3zm0 0c-4 0-7-2-7-5 0-2 2-3 4-2 1.5 1 3 4 3 7z" />,
  calendar: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h3M8 17h6" />,
};

export function ToolsShelf({ items, hideHead = false }: { items: KitchenTool[]; hideHead?: boolean }) {
  return (
    <section className="band band--crust" aria-labelledby={hideHead ? undefined : "tools-title"} aria-label={hideHead ? "Kitchen tools" : undefined}>
      <div className="container">
        {!hideHead && <SectionHead id="tools-title" title="Kitchen tools" intro="Free calculators for the questions that come up mid-recipe." link={{ href: "/tools/", label: "All tools" }} />}
        <ul className="tools">
          {items.map((t) => {
            const body = (
              <>
                <svg className="tool__icon" viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[t.icon]}</svg>
                <span className="tool__name">{t.name}</span>
                <span className="tool__does">{t.does}</span>
                <span className="tool__soon">{t.live ? "Open tool" : "Coming soon"}</span>
              </>
            );
            return (
              <li key={t.slug}>
                {t.live ? <Link href={`/tools/${t.slug}/`} className="tool">{body}</Link> : <div className="tool tool--soon">{body}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
