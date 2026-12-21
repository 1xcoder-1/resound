"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { SoundCard } from "@/components/sound-card";
import type { SoundInfo } from "@/lib/resound";
import { cn } from "@/lib/utils";

interface SoundsExplorerProps {
  categories: { name: string; slug: string; sounds: SoundInfo[] }[];
}

export function SoundsExplorer({ categories }: SoundsExplorerProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>("all");

  const normalized = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return categories
      .filter((category) => active === "all" || category.slug === active)
      .map((category) => ({
        ...category,
        sounds: category.sounds.filter(
          (sound) =>
            !normalized ||
            sound.name.toLowerCase().includes(normalized) ||
            sound.label.toLowerCase().includes(normalized) ||
            sound.category.toLowerCase().includes(normalized),
        ),
      }))
      .filter((category) => category.sounds.length > 0);
  }, [categories, active, normalized]);

  const total = filtered.reduce((sum, category) => sum + category.sounds.length, 0);
  const libraryTotal = categories.reduce((sum, category) => sum + category.sounds.length, 0);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <label className="relative block max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${libraryTotal} sounds...`}
            className="h-10 w-full rounded-full border bg-background pr-4 pl-10 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/50"
          />
        </label>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActive("all")}
            className={cn(
              "cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
              active === "all" ? "bg-foreground text-background" : "bg-muted text-muted-foreground hover:text-foreground",
            )}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => setActive(category.slug)}
              className={cn(
                "cursor-pointer rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                active === category.slug
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {total === 0 && (
        <p className="mt-10 text-sm text-muted-foreground">No sounds match “{query}”. Try another name.</p>
      )}

      <div className="mt-10 flex flex-col gap-12">
        {filtered.map((category) => (
          <section key={category.slug} id={category.slug} className="scroll-mt-24">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-medium tracking-tight md:text-2xl">{category.name}</h2>
              <span className="text-sm text-muted-foreground">{category.sounds.length} sounds</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {category.sounds.map((sound) => (
                <SoundCard key={sound.name} sound={sound} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
