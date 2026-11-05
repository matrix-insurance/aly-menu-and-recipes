import Link from "next/link";

export function SectionHead({ title, intro, link, id }: { title: string; intro?: string; link?: { href: string; label: string }; id?: string }) {
  return (
    <header className="shead">
      <div>
        <h2 id={id} className="shead__title">{title}</h2>
        {intro && <p className="shead__intro">{intro}</p>}
      </div>
      {link && <Link href={link.href} className="shead__link">{link.label}</Link>}
    </header>
  );
}
