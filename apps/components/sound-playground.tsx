"use client";

import { RotateCcw, Volume2 } from "lucide-react";
import { useState } from "react";
import type { Emphasis } from "@resound/resound";
import { Button } from "@/components/ui/button";
import { playSound } from "@/lib/play-sound";
import { Slider } from "@/components/ui/slider";
import { isRecipeSound, RESOUND_THEMES, type SoundInfo } from "@/lib/resound";
import { cn } from "@/lib/utils";

const EMPHASES: Emphasis[] = ["subtle", "normal", "strong"];

export function SoundPlayground({ sound }: { sound: SoundInfo }) {
  const [theme, setTheme] = useState("glass");
  const [emphasis, setEmphasis] = useState<Emphasis>("normal");
  const [pitch, setPitch] = useState(0);
  const [volume, setVolume] = useState(1);
  const [pan, setPan] = useState(0);
  const [stretch, setStretch] = useState(1);
  const [pulse, setPulse] = useState(0);

  function trigger() {
    setPulse((value) => value + 1);
    void playSound(sound.name, {
      theme,
      emphasis,
      pitch,
      volume,
      pan,
      stretch,
    });
  }

  function reset() {
    setTheme("glass");
    setEmphasis("normal");
    setPitch(0);
    setVolume(1);
    setPan(0);
    setStretch(1);
  }

  const recipe = isRecipeSound(sound.name);
  const optionsLine = recipe
    ? `await playSound("${sound.name}", { theme: "${theme}", emphasis: "${emphasis}", pitch: ${pitch}, volume: ${volume}, pan: ${pan}, stretch: ${stretch} })`
    : `play(sounds.${sound.name}, { theme: "${theme}", emphasis: "${emphasis}", pitch: ${pitch}, volume: ${volume}, pan: ${pan}, stretch: ${stretch} })`;

  return (
    <div className="overflow-hidden rounded-3xl border bg-card">
      <div className="flex flex-col items-center gap-5 border-b bg-muted/40 px-6 py-10 text-center">
        <button
          type="button"
          onClick={trigger}
          aria-label={`Play ${sound.label}`}
          className="flex size-20 cursor-pointer items-center justify-center rounded-full bg-foreground text-background shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <Volume2 className={cn("size-8", pulse > 0 && "animate-pulse")} />
        </button>
        <div>
          <h2 className="text-2xl font-medium tracking-tight">{sound.label}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {sound.category} · {sound.layers.length} layers · {sound.length}s · gain {sound.gain}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button type="button" onClick={trigger} className="rounded-full">
            Play sound
          </Button>
          <Button type="button" variant="outline" onClick={reset} className="rounded-full">
            <RotateCcw className="size-4" />
            Reset options
          </Button>
        </div>
      </div>

      <div className="grid gap-6 p-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-foreground">Theme</label>
          <select
            value={theme}
            onChange={(event) => setTheme(event.target.value)}
            className="h-9 w-full cursor-pointer rounded-md border bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          >
            {RESOUND_THEMES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
          <p className="text-xs text-muted-foreground">The material and room of the sound.</p>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Emphasis</span>
          <div className="flex h-9 items-center gap-1 rounded-md border bg-background p-1">
            {EMPHASES.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setEmphasis(value)}
                className={cn(
                  "h-7 flex-1 cursor-pointer rounded-sm text-sm font-medium capitalize transition-colors",
                  emphasis === value
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {value}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            {recipe
              ? "Subtle lowers punch and volume, strong raises them."
              : "Subtle drops layers, strong adds one."}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">Pitch</span>
            <span className="font-mono text-muted-foreground">{pitch > 0 ? `+${pitch}` : pitch} st</span>
          </div>
          <Slider value={[pitch]} min={-12} max={12} step={1} onValueChange={([value]) => setPitch(value ?? 0)} />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">Volume</span>
            <span className="font-mono text-muted-foreground">{volume.toFixed(2)}</span>
          </div>
          <Slider value={[volume]} min={0} max={1} step={0.05} onValueChange={([value]) => setVolume(value ?? 1)} />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">Pan</span>
            <span className="font-mono text-muted-foreground">{pan > 0 ? `R ${pan.toFixed(1)}` : pan < 0 ? `L ${Math.abs(pan).toFixed(1)}` : "center"}</span>
          </div>
          <Slider value={[pan]} min={-1} max={1} step={0.1} onValueChange={([value]) => setPan(value ?? 0)} />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">Stretch</span>
            <span className="font-mono text-muted-foreground">{stretch.toFixed(2)}x</span>
          </div>
          <Slider value={[stretch]} min={0.5} max={2} step={0.05} onValueChange={([value]) => setStretch(value ?? 1)} />
        </div>
      </div>

      <div className="border-t bg-muted/40 px-6 py-4">
        <p className="mb-1.5 text-xs font-medium text-muted-foreground">Current options</p>
        <pre className="overflow-x-auto font-mono text-xs text-foreground">{optionsLine}</pre>
      </div>
    </div>
  );
}
