"use client";

import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { playSound } from "@/lib/play-sound";
import type { SoundInfo } from "@/lib/resound";
import { cn } from "@/lib/utils";

interface SoundCardProps {
  sound: SoundInfo;
  theme?: string;
  className?: string;
  showDescription?: boolean;
}

export function SoundCard({ sound, theme, className, showDescription = false }: SoundCardProps) {
  const [plays, setPlays] = useState(0);

  function handlePlay() {
    setPlays((count) => count + 1);
    void playSound(sound.name, theme ? { theme } : undefined);
  }

  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-muted p-5 transition-colors hover:bg-muted/70",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{sound.category}</p>
          <h3 className="mt-1 truncate text-lg font-medium leading-snug text-foreground">{sound.label}</h3>
          {showDescription && (
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{sound.description}</p>
          )}
        </div>
        <button
          type="button"
          onClick={handlePlay}
          aria-label={`Play ${sound.label}`}
          className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-background text-foreground shadow-xs transition-transform hover:scale-105 active:scale-95"
        >
          <Play className={cn("size-4 fill-current", plays > 0 && "animate-pulse")} />
        </button>
      </div>
      <div className="mt-6 flex items-center justify-between gap-2">
        <code className="truncate font-mono text-xs text-muted-foreground">{sound.name}</code>
        <Link
          href={`/sounds/${sound.name}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
        >
          Open sound
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
