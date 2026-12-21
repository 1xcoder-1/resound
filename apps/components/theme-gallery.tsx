"use client";

import { useState } from "react";
import type { BuiltinCue, Emphasis } from "@resound/resound";
import { playCue } from "@/lib/play-sound";
import type { ThemeInfo } from "@/lib/resound";
import { cn } from "@/lib/utils";

const DEMO_CUES: BuiltinCue[] = ["tap", "success", "error", "notify"];
const EMPHASES: Emphasis[] = ["subtle", "normal", "strong"];

export function ThemeGallery({ themes }: { themes: ThemeInfo[] }) {
  const [emphasis, setEmphasis] = useState<Emphasis>("normal");
  const [active, setActive] = useState<string | null>(null);

  function trigger(theme: string, cue: BuiltinCue) {
    setActive(`${theme}-${cue}`);
    void playCue(cue, { theme, emphasis });
    setTimeout(() => setActive((current) => (current === `${theme}-${cue}` ? null : current)), 400);
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium text-foreground">Emphasis</span>
        <div className="flex h-9 items-center gap-1 rounded-full border bg-background p-1">
          {EMPHASES.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setEmphasis(value)}
              className={cn(
                "h-7 cursor-pointer rounded-full px-3 text-sm font-medium capitalize transition-colors",
                emphasis === value
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {value}
            </button>
          ))}
        </div>
        <span className="text-sm text-muted-foreground">Every cue below plays with this emphasis.</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {themes.map((theme) => (
          <div key={theme.name} className="rounded-2xl bg-muted p-6">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-medium text-foreground">{theme.title}</h2>
              <code className="font-mono text-xs text-muted-foreground">{theme.name}</code>
            </div>
            <p className="mt-2 min-h-10 text-sm text-muted-foreground">{theme.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {DEMO_CUES.map((cue) => {
                const key = `${theme.name}-${cue}`;
                return (
                  <button
                    key={cue}
                    type="button"
                    onClick={() => trigger(theme.name, cue)}
                    className={cn(
                      "cursor-pointer rounded-full bg-background px-3 py-1.5 text-sm font-medium text-foreground shadow-xs transition-transform hover:scale-105 active:scale-95",
                      active === key && "ring-2 ring-ring/50",
                    )}
                  >
                    {cue}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
