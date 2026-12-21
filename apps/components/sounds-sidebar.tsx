"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface SidebarCategory {
  name: string;
  slug: string;
  sounds: { name: string; label: string }[];
}

/** Lists every sound in the library, grouped by category, for the sound pages. */
export function SoundsSidebar({ categories }: { categories: SidebarCategory[] }) {
  const pathname = usePathname();
  const active = pathname.split("/").filter(Boolean).pop() ?? "";
  const [query, setQuery] = useState("");
  // Every category starts open, so all sounds in the library are on the page.
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(categories.map((category) => [category.slug, true])),
  );
  const q = query.trim().toLowerCase();

  const filtered = categories
    .map((category) => ({
      ...category,
      sounds: category.sounds.filter(
        (sound) =>
          !q ||
          sound.name.toLowerCase().includes(q) ||
          sound.label.toLowerCase().includes(q) ||
          category.name.toLowerCase().includes(q),
      ),
    }))
    .filter((category) => category.sounds.length > 0);

  return (
    <div className="flex flex-col gap-4">
      <label className="relative block">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter sounds..."
          className="h-9 w-full rounded-full border bg-background pr-3 pl-9 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
        />
      </label>

      <nav className="flex flex-col gap-0.5">
        {filtered.map((category) => {
          const isOpen = q.length > 0 || open[category.slug];
          return (
            <div key={category.slug}>
              <button
                type="button"
                onClick={() =>
                  setOpen((current) => ({ ...current, [category.slug]: !current[category.slug] }))
                }
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-left text-sm font-medium text-foreground hover:bg-muted"
              >
                <span className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "inline-block text-[10px] text-muted-foreground transition-transform",
                      isOpen && "rotate-90",
                    )}
                  >
                    ▶
                  </span>
                  {category.name}
                </span>
                <span className="text-xs font-normal text-muted-foreground">{category.sounds.length}</span>
              </button>
              {isOpen && (
                <ul className="mt-0.5 mb-2 ml-4 flex flex-col gap-0.5 border-l pl-2">
                  {category.sounds.map((sound) => (
                    <li key={sound.name}>
                      <Link
                        href={`/sounds/${sound.name}`}
                        className={cn(
                          "block truncate rounded-md px-2 py-1 text-sm transition-colors",
                          sound.name === active
                            ? "bg-muted font-medium text-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {sound.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="px-2 py-2 text-sm text-muted-foreground">No sounds match “{query}”.</p>
        )}
      </nav>
    </div>
  );
}
