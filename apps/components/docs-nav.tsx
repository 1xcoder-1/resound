"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DocGuide } from "@/lib/docs";
import { cn } from "@/lib/utils";

export function DocsNav({ guides }: { guides: DocGuide[] }) {
  const pathname = usePathname();
  const groups = [...new Set(guides.map((guide) => guide.group))];

  return (
    <nav className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group}>
          <p className="mb-2 px-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">{group}</p>
          <ul className="flex flex-col gap-0.5">
            {guides
              .filter((guide) => guide.group === group)
              .map((guide) => {
                const href = guide.slug === "quick-start" ? "/docs" : `/docs/${guide.slug}`;
                const active = pathname === href;
                return (
                  <li key={guide.slug}>
                    <Link
                      href={href}
                      className={cn(
                        "block rounded-lg px-3 py-1.5 text-sm transition-colors",
                        active
                          ? "bg-muted font-medium text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {guide.title}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </div>
      ))}
      <div className="border-t pt-4">
        <Link
          href="/sounds"
          className="block rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          All sounds →
        </Link>
        <Link
          href="/themes"
          className="block rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Themes →
        </Link>
      </div>
    </nav>
  );
}
