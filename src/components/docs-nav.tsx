"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";

export function DocsNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation" className="mt-3 flex flex-wrap gap-2 lg:flex-col">
      {nav.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`text-sm ${active ? "font-medium text-green" : "text-foreground hover:text-green"}`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
