"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLinks({ items }: { items: { label: string; href: string }[] }) {
  const path = usePathname() ?? "/";
  return (
    <ul>
      {items.map((n) => {
        const active = path === n.href || (n.href === "/recipes/" && path.startsWith("/recipe/")) || (n.href !== "/" && path.startsWith(n.href));
        return (
          <li key={n.href}>
            <Link href={n.href} aria-current={active ? "page" : undefined}>{n.label}</Link>
          </li>
        );
      })}
    </ul>
  );
}
