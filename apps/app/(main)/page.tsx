import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, AudioLines, Code2, Layers, Palette } from "lucide-react";
import { HomeCta, HomeStats } from "@/components/home-cta";
import { HomeHero } from "@/components/home-hero";
import { SoundCard } from "@/components/sound-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  RESOUND_CATEGORIES,
  RESOUND_SOUND_COUNT,
  RESOUND_THEME_COUNT,
  categorySlug,
  soundInfo,
} from "@/lib/resound";

const title = "Resound - Layered interaction sounds for the web";
const description = `${RESOUND_SOUND_COUNT} layered sounds and ${RESOUND_THEME_COUNT} themes for buttons, forms, notifications and AI states. Synthesized live with Web Audio. No audio files, zero runtime dependencies.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://resound.ana.sh/" },
  openGraph: { type: "website", title, description },
  twitter: { card: "summary_large_image", title, description },
};

const FAQS = [
  {
    q: "What is Resound?",
    a: "Resound is a small library of layered interaction sounds for the web. Each sound is synthesized live with Web Audio from tones, FM voices, filtered noise and struck objects. There are no audio files and no runtime dependencies.",
  },
  {
    q: "How do I install a sound?",
    a: "Run bun add @resound/resound (or npm install, pnpm add, yarn add). Import bind from @resound/resound and call it once. Add data-resound to buttons and inputs, or call play with a sound name.",
  },
  {
    q: "How many sounds and themes are built in?",
    a: `There are ${RESOUND_SOUND_COUNT} sounds in ${RESOUND_CATEGORIES.length} categories, ${RESOUND_THEME_COUNT} themes and 11 semantic cues. Every theme carries all eleven cues and they are matched by loudness.`,
  },
  {
    q: "Can I make my own sounds?",
    a: "Yes. defineCue, defineLayer, defineEffect and defineTheme use the same API as the built-in sounds. You can mix tone, fm, noise, struck and kit layers with reverb, echo and saturate effects.",
  },
  {
    q: "Which frameworks does it support?",
    a: "Resound is plain React 19 friendly and works in Next.js, Vite, Astro and more. Thin adapters ship for React, Vue and Svelte, and the data-resound binding works with any HTML.",
  },
  {
    q: "Do I need an account or a license key?",
    a: "No. Resound is MIT licensed. Install the package and use it in personal and commercial projects.",
  },
];

const FEATURES = [
  {
    icon: Layers,
    title: "Layered by design",
    text: "Every sound is a stack of layers with its own envelope, filter, modulation and pan. Subtle drops layers and strong adds one.",
  },
  {
    icon: Palette,
    title: "Themed by material",
    text: "Ten loudness-matched themes, from glass and wood to arcade and scifi. One option changes the material, not the volume.",
  },
  {
    icon: AudioLines,
    title: "Real synthesis",
    text: "Tones, two-operator FM, pink noise, struck bars and small kit parts. Render any cue to an AudioBuffer for previews and tests.",
  },
  {
    icon: Code2,
    title: "One attribute to bind",
    text: "Put data-resound on a button, input or select and bind() picks the event. Or use the React, Vue and Svelte adapters.",
  },
];

export default function HomePage() {
  // Read every category and sound from the library, so new sounds show up here on their own.
  const featured = RESOUND_CATEGORIES.filter((category) => category.sounds.length > 0)
    .slice(0, 4)
    .map((category) => soundInfo(category.sounds[0]!));
  const categories = RESOUND_CATEGORIES.filter((category) => category.sounds.length > 0).map((category) => ({
    name: category.name,
    slug: categorySlug(category.name),
    sounds: category.sounds.map(soundInfo),
  }));

  return (
    <div>
      <HomeHero featured={featured} />

      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <HomeStats />

        <section className="py-16 md:py-24">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-medium leading-[1.05] tracking-tight md:text-4xl">
              One library, every size of sound.
            </h2>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              From a quiet tap to a full celebration. Every sound is tuned to sit in the same space
              as the rest of the library. Press play on any card to hear it in the browser.
            </p>
          </div>

          <div className="flex flex-col gap-10">
            {categories.map((category) => (
              <div key={category.slug}>
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-medium tracking-tight">{category.name}</h3>
                  <Link
                    href="/sounds"
                    className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    See all
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {category.sounds.slice(0, 4).map((sound) => (
                    <SoundCard key={sound.name} sound={sound} />
                  ))}
                </div>
                {category.sounds.length > 4 && (
                  <Link
                    href={`/sounds#${category.slug}`}
                    className="mt-3 inline-flex text-sm font-medium text-muted-foreground hover:text-foreground"
                  >
                    + {category.sounds.length - 4} more in {category.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/sounds"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Browse all {RESOUND_SOUND_COUNT} sounds
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>

        <section className="border-t py-16 md:py-24">
          <div className="mb-8 max-w-2xl">
            <h2 className="text-3xl font-medium leading-[1.05] tracking-tight md:text-4xl">
              Built to be taken and changed.
            </h2>
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              Layers, cues, effects and themes are all open. Build your own with the same API the
              built-ins use.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="rounded-2xl bg-muted p-6">
                <feature.icon className="size-5 text-foreground" />
                <h3 className="mt-4 text-lg font-medium">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div>
              <h2 className="text-3xl font-medium leading-[1.05] tracking-tight md:text-4xl">
                Questions, answered.
              </h2>
              <p className="mt-4 text-base text-muted-foreground">
                Still stuck on something? Open an issue on GitHub or read the docs.
              </p>
              <Link
                href="/docs"
                className="mt-6 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4"
              >
                Read the docs
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((item, index) => (
                <AccordionItem key={item.q} value={`faq-${index}`} className="border-t-0 border-b">
                  <AccordionTrigger className="cursor-pointer gap-6 py-5 text-left hover:no-underline">
                    <span className="flex flex-1 items-baseline gap-4 md:gap-6">
                      <span className="text-base font-medium tabular-nums text-muted-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-base font-medium leading-snug text-foreground md:text-lg">
                        {item.q}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-9 md:pl-12">
                    <p className="max-w-2xl text-sm text-muted-foreground md:text-base">{item.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </div>

      <HomeCta
        heading="Give every click a sound."
        button={{ label: "Browse the sounds", href: "/sounds" }}
        marquee="Play it"
        note={`${RESOUND_SOUND_COUNT} sounds and ${RESOUND_THEME_COUNT} themes for React, Vue, Svelte and plain HTML. Install with one command.`}
        footnote="MIT licensed. No audio files, no runtime dependencies."
      />
    </div>
  );
}
