"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return pathname === href;
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-green font-mono text-[11px] font-semibold text-[#f3efe6]">
            NG
          </span>
          <span className="truncate font-mono text-sm text-foreground">{site.name}</span>
        </Link>
        <div className="flex shrink-0 items-center gap-3 text-sm">
          <a href={site.npm} className="text-muted hover:text-foreground">
            npm
          </a>
          <a href={site.github} className="text-muted hover:text-foreground">
            GitHub
          </a>
        </div>
      </div>
      <nav aria-label="Primary" className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-3">
        {nav.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-3 py-1.5 text-sm whitespace-nowrap ${
                active ? "bg-green text-[#f3efe6]" : "text-foreground hover:bg-white"
              }`}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
