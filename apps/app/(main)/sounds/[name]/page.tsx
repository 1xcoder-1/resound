import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { CopyForAi } from "@/components/copy-for-ai";
import { InstallCommand } from "@/components/install-command";
import { SoundCard } from "@/components/sound-card";
import { SoundPlayground } from "@/components/sound-playground";
import { SoundsSidebar } from "@/components/sounds-sidebar";
import {
  DATA_ATTRIBUTES,
  PLAY_OPTIONS,
  RESOUND_CATEGORIES,
  RESOUND_SOUNDS,
  aiPrompt,
  categorySlug,
  isRecipeSound,
  markupSnippet,
  neighbours,
  relatedSounds,
  soundInfo,
  soundLabel,
  usageSnippet,
} from "@/lib/resound";
import type { SoundName } from "@resound/resound";

export function generateStaticParams() {
  return RESOUND_SOUNDS.map((name) => ({ name }));
}

export async function generateMetadata({ params }: { params: Promise<{ name: string }> }): Promise<Metadata> {
  const { name } = await params;
  if (!(RESOUND_SOUNDS as string[]).includes(name)) return {};
  const info = soundInfo(name as SoundName);
  return {
    title: `${info.label} (${info.name}) - Resound`,
    description: info.description,
  };
}

export default async function SoundPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (!(RESOUND_SOUNDS as string[]).includes(name)) notFound();

  const soundName = name as SoundName;
  const info = soundInfo(soundName);
  const related = relatedSounds(soundName);
  const { previous, next } = neighbours(soundName);
  const prompt = aiPrompt(soundName);
  const usage = usageSnippet(soundName);
  const markup = markupSnippet(soundName);
  const recipe = isRecipeSound(soundName);
  const options = recipe ? PLAY_OPTIONS.filter((option) => option.name !== "seed") : PLAY_OPTIONS;
  const sidebarCategories = RESOUND_CATEGORIES.map((category) => ({
    name: category.name,
    slug: categorySlug(category.name),
    sounds: category.sounds.map((sound) => ({ name: sound, label: soundLabel(sound) })),
  }));

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2">
            <p className="mb-3 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
              All sounds
            </p>
            <SoundsSidebar categories={sidebarCategories} />
          </div>
        </aside>

        <article className="min-w-0">
          <details className="mb-8 rounded-2xl border bg-card p-4 lg:hidden">
            <summary className="cursor-pointer text-sm font-medium text-foreground">
              All {RESOUND_SOUNDS.length} sounds
            </summary>
            <div className="mt-4 max-h-80 overflow-y-auto pr-1">
              <SoundsSidebar categories={sidebarCategories} />
            </div>
          </details>
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/sounds" className="hover:text-foreground">
          Sounds
        </Link>
        <span>/</span>
        <Link href={`/sounds?category=${info.categorySlug}`} className="hover:text-foreground">
          {info.category}
        </Link>
        <span>/</span>
        <span className="font-mono text-foreground">{info.name}</span>
      </nav>

      <header className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-medium tracking-tight md:text-4xl">{info.label}</h1>
          <p className="mt-3 text-base text-muted-foreground md:text-lg">{info.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {info.category}
            </span>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {info.layers.join(" · ")} layers
            </span>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              {info.length}s long
            </span>
            <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
              gain {info.gain}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <CopyForAi prompt={prompt} variant="default" className="rounded-full" />
          <Link
            href="/sounds"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm font-medium text-foreground hover:bg-muted"
          >
            All sounds
          </Link>
        </div>
      </header>

      <section className="mt-8" aria-label="Playground">
        <SoundPlayground sound={info} />
      </section>

      <section className="mt-14" id="install">
        <h2 className="text-xl font-medium tracking-tight md:text-2xl">Install</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
          {recipe ? (
            <>
              Add Resound to your project once. This recipe sound plays through this app&apos;s{" "}
              <code className="font-mono">playSound</code> helper in{" "}
              <code className="font-mono">@/lib/play-sound</code>, which renders it with Web Audio. It is not part
              of the <code className="font-mono">@resound/resound</code> package.
            </>
          ) : (
            <>
              Add Resound to your project once, then use <code className="font-mono">{info.name}</code> in
              code or markup.
            </>
          )}
        </p>
        <div className="mt-4">
          <InstallCommand />
        </div>
      </section>

      <section className="mt-14" id="code">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-medium tracking-tight md:text-2xl">Code</h2>
            <p className="mt-2 text-sm text-muted-foreground md:text-base">
              {recipe
                ? `Play ${info.label} from code with the async playSound helper. Recipe sounds do not use data-resound.`
                : `Play ${info.label} from code, or bind it to your markup.`}
            </p>
          </div>
          <CopyForAi prompt={prompt} label="Copy for AI agent" />
        </div>

        <div className="mt-5 flex flex-col gap-5">
          <div>
            <p className="mb-2 text-sm font-medium text-foreground">Play from code</p>
            <CodeBlock code={usage} language="tsx" fit />
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-foreground">{recipe ? "Call from a button" : "Bind to markup"}</p>
            <CodeBlock code={markup} language="html" fit />
          </div>
        </div>
      </section>

      <section className="mt-14" id="options">
        <h2 className="text-xl font-medium tracking-tight md:text-2xl">Props and options</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
          {recipe
            ? "Every option below works in the playground above and in playSound, except seed. Recipe sounds do not use data attributes on markup; call playSound from an event handler."
            : "Every option below works in the playground above. The same values are available as data attributes on markup."}
        </p>

        <div className="mt-5 overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-4 py-2.5 font-medium text-foreground">Option</th>
                <th className="px-4 py-2.5 font-medium text-foreground">Type</th>
                <th className="px-4 py-2.5 font-medium text-foreground">Default</th>
                <th className="px-4 py-2.5 font-medium text-foreground">Description</th>
              </tr>
            </thead>
            <tbody>
              {options.map((option) => (
                <tr key={option.name} className="border-t">
                  <td className="px-4 py-3 font-mono text-xs text-foreground">{option.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{option.type}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{option.default}</td>
                  <td className="px-4 py-3 text-muted-foreground">{option.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-8 text-lg font-medium">Data attributes</h3>
        {recipe ? (
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">
            Recipe sounds do not respond to <code className="font-mono">data-resound</code>. Use{" "}
            <code className="font-mono">onClick</code> with <code className="font-mono">playSound</code> instead.
            The attributes work with the 200 library sounds and semantic cues.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-xl border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-2.5 font-medium text-foreground">Attribute</th>
                  <th className="px-4 py-2.5 font-medium text-foreground">Meaning</th>
                </tr>
              </thead>
              <tbody>
                {DATA_ATTRIBUTES.map((attr) => (
                  <tr key={attr.name} className="border-t">
                    <td className="px-4 py-3 font-mono text-xs text-foreground">{attr.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{attr.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section className="mt-14" id="related">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="text-xl font-medium tracking-tight md:text-2xl">Related sounds</h2>
            <span className="text-sm text-muted-foreground">More in {info.category}</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <SoundCard key={item.name} sound={item} />
            ))}
          </div>
        </section>
      )}

      <nav className="mt-14 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
        {previous ? (
          <Link
            href={`/sounds/${previous.name}`}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
          >
            <ArrowLeft className="size-4" />
            <span>
              <span className="block text-xs font-normal text-muted-foreground">Previous</span>
              {previous.label}
            </span>
          </Link>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-muted-foreground opacity-50">
            <ArrowLeft className="size-4" />
            Previous
          </span>
        )}
        <Link
          href="/sounds"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <Sparkles className="size-4" />
          All sounds
        </Link>
        {next ? (
          <Link
            href={`/sounds/${next.name}`}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted sm:text-right"
          >
            <span>
              <span className="block text-xs font-normal text-muted-foreground">Next</span>
              {next.label}
            </span>
            <ArrowRight className="size-4" />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-muted-foreground opacity-50">
            Next
            <ArrowRight className="size-4" />
          </span>
        )}
      </nav>
        </article>
      </div>
    </div>
  );
}
