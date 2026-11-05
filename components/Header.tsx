import Link from "next/link";
import { Logo } from "./Logo";
import { nav } from "@/lib/site";

export function Header() {
  return (
    <header className="header">
      <a href="#main" className="skip">Skip to content</a>
      <div className="container header__inner">
        <Logo />
        <nav className="nav" aria-label="Main">
          <ul>
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <details className="mnav">
          <summary aria-label="Open menu">
            <span /><span /><span />
          </summary>
          <ul>
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
            ))}
          </ul>
        </details>
      </div>
    </header>
  );
}
