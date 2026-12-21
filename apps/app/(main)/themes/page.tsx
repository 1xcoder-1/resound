import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { ThemeGallery } from "@/components/theme-gallery";
import { RESOUND_THEME_COUNT, THEMES } from "@/lib/resound";

export const metadata: Metadata = {
  title: "Themes - Resound",
  description: `Listen to the ${RESOUND_THEME_COUNT} built-in Resound themes. Every theme carries all eleven cues and is matched by loudness.`,
};

export default function ThemesPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 md:px-6 md:py-14">
      <header className="max-w-2xl">
        <h1 className="text-3xl font-medium tracking-tight md:text-4xl">Themes</h1>
        <p className="mt-3 text-base text-muted-foreground md:text-lg">
          {RESOUND_THEME_COUNT} themes, matched by loudness. Switching a theme changes the material
          and space of every cue, not its volume. Press any cue to hear that theme.
        </p>
      </header>

      <div className="mt-10">
        <ThemeGallery themes={THEMES} />
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-medium tracking-tight md:text-2xl">Use a theme</h2>
        <div className="mt-4">
          <CodeBlock
            fit
            language="ts"
            code={`import { setTheme, play } from "@resound/resound";

setTheme("wood");
play("success", { theme: "synth" });

// Or scope a theme to part of the page
// <div data-resound-theme="wood"> ... </div>`}
          />
        </div>
      </section>
    </div>
  );
}
