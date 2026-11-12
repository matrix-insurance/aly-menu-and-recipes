import Link from "next/link";
import { LogoMark } from "./Logo";
import { categories } from "@/lib/categories";
import { site, legalLinks, socials } from "@/lib/site";
import { CookieSettingsLink } from "./CookieConsent";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <div className="footer__brand"><LogoMark size={44} onDark /> <strong>{site.name}</strong></div>
          <p>{site.tagline}</p>
          <p className="footer__follow">Follow Aly on{" "}
            {socials.map((s, i) => (
              <span key={s.label}>
                <a href={s.url} target="_blank" rel="noopener me">{s.label}</a>
                {i < socials.length - 2 ? ", " : i === socials.length - 2 ? " and " : ""}
              </span>
            ))}
          </p>
        </div>
        <div>
          <h2 className="footer__h">Popular Categories</h2>
          <ul>
            {categories.slice(0, 8).map((c) => (
              <li key={c.slug}><Link href={`/category/${c.slug}/`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="footer__h">Site</h2>
          <ul>
            <li><Link href="/about/">About Aly</Link></li>
            <li><Link href="/recipes/">All Recipes</Link></li>
            <li><Link href="/categories/">All Categories</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="footer__h">Legal</h2>
          <ul>
            {legalLinks.map((l) => (
              <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
            ))}
            <li><CookieSettingsLink /></li>
          </ul>
        </div>
      </div>
      <div className="container footer__legal">
        <p>As an Amazon Associate, {site.name} earns from qualifying purchases.</p>
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
