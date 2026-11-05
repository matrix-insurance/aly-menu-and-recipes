import { NavLinks } from "./NavLinks";
import { Logo } from "./Logo";
import { SearchForm } from "./SearchForm";
import { nav } from "@/lib/site";

export function Header() {
  return (
    <header className="header">
      <a href="#main" className="skip">Skip to content</a>
      <div className="container header__inner">
        <Logo onDark />
        <nav className="nav" aria-label="Main">
          <NavLinks items={nav} />
        </nav>
        <div className="header__search"><SearchForm /></div>
        <details className="mnav">
          <summary aria-label="Open menu">
            <span /><span /><span />
          </summary>
          <div className="mnav__panel">
            <SearchForm />
            <NavLinks items={nav} />
          </div>
        </details>
      </div>
    </header>
  );
}
