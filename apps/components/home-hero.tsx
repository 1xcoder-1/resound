"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { bind } from "@resound/resound";
import { InstallCommand } from "@/components/install-command";
import { SoundCard } from "@/components/sound-card";
import { Button } from "@/components/ui/button";
import { RESOUND_SOUND_COUNT, RESOUND_THEME_COUNT, type SoundInfo } from "@/lib/resound";

const RISE = "animate-[hero-rise_1s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none";

export function HomeHero({ featured }: { featured: SoundInfo[] }) {
  // Live binding: every [data-resound] element below plays through the real library.
  useEffect(() => {
    const unbind = bind();
    return () => {
      if (typeof unbind === "function") unbind();
    };
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pt-14 pb-16 md:px-6 md:pt-20 md:pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-start">
          <Link
            href="/sounds"
            className={`inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground transition-colors hover:text-foreground ${RISE}`}
          >
            <span className="size-1.5 rounded-full bg-[#FF7322]" />
            {RESOUND_SOUND_COUNT} sounds · {RESOUND_THEME_COUNT} themes · 0 audio files
          </Link>

          <h1
            className={`mt-6 text-balance text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl ${RISE} [animation-delay:60ms]`}
          >
            Sounds your interface can feel.
          </h1>

          <p className={`mt-5 max-w-xl text-base text-muted-foreground md:text-lg ${RISE} [animation-delay:120ms]`}>
            Layered interaction sounds for the web, synthesized live with Web Audio. No audio files,
            zero runtime dependencies. Play one from code, or bind it to your markup with one attribute.
          </p>

          <div className={`mt-8 flex flex-wrap items-center gap-3 ${RISE} [animation-delay:180ms]`}>
            <Button asChild size="lg" className="rounded-full">
              <Link href="/docs">
                Get started
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <Link href="/sounds">Browse the sounds</Link>
            </Button>
          </div>

          <div className={`mt-8 w-full ${RISE} [animation-delay:240ms]`}>
            <InstallCommand compact />
          </div>
        </div>

        <div className={`relative ${RISE} [animation-delay:160ms]`}>
          <div className="rounded-3xl border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Live demo</p>
              <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">data-resound</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">Click any control. Resound plays the real sound.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Button type="button" data-resound="success" data-resound-theme="wood" className="rounded-xl">
                Save
              </Button>
              <Button type="button" variant="outline" data-resound="toggle" data-resound-theme="glass" className="rounded-xl">
                Toggle
              </Button>
              <Button type="button" variant="outline" data-resound="notify" data-resound-theme="glass" className="rounded-xl">
                Notify
              </Button>
              <Button type="button" variant="destructive" data-resound="error" data-resound-theme="glass" className="rounded-xl">
                Delete
              </Button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant="secondary"
                data-resound="tap"
                data-resound-emphasis="subtle"
                data-resound-theme="minimal"
                className="rounded-xl"
              >
                Subtle tap
              </Button>
              <Button
                type="button"
                variant="secondary"
                data-resound="open"
                data-resound-emphasis="strong"
                data-resound-theme="synth"
                className="rounded-xl"
              >
                Strong open
              </Button>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {featured.slice(0, 2).map((sound) => (
              <SoundCard key={sound.name} sound={sound} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
