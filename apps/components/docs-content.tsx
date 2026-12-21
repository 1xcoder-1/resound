import type { ReactNode } from "react";
import { CodeBlock } from "@/components/code-block";
import { CopyForAi } from "@/components/copy-for-ai";
import { InstallCommand } from "@/components/install-command";
import { CUE_LIST, DATA_ATTRIBUTES, RESOUND_THEMES, THEMES } from "@/lib/resound";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="scroll-mt-24">
      <h2 className="text-xl font-medium tracking-tight md:text-2xl">{title}</h2>
      <div className="mt-4 flex flex-col gap-4">{children}</div>
    </section>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="text-base leading-7 text-muted-foreground">{children}</p>;
}

function Rows({ rows, head }: { rows: string[][]; head: string[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/50">
          <tr>
            {head.map((cell) => (
              <th key={cell} className="px-4 py-2.5 font-medium text-foreground">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t">
              {row.map((cell, index) => (
                <td
                  key={index}
                  className={index === 0 ? "px-4 py-3 font-mono text-xs text-foreground" : "px-4 py-3 text-muted-foreground"}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const AI_PROMPT = `Use the Resound sound library (@resound/resound) in this project.

Install: bun add @resound/resound
Play a library sound: import { play, sounds } from "@resound/resound"; play(sounds.softTap, { theme: "wood", emphasis: "strong" });
Play a semantic cue: import { play } from "@resound/resound"; play("notify", { theme: "wood", emphasis: "strong" });
Bind markup: import { bind } from "@resound/resound"; bind(); then <button data-resound="success">Save</button>
Recipe sounds (200 Interface and Video sounds): they are app-local, not in @resound/resound. import { playSound } from "@/lib/play-sound"; await playSound("pebble", { theme: "glass" }); seed and data-resound do not apply to them.
Themes: ${RESOUND_THEMES.join(", ")}.
Cues: tap, type, select, toggle, open, close, success, warning, error, notify, loading.
Docs: /docs`;

export function DocsContent({ slug }: { slug: string }) {
  if (slug === "installation") {
    return (
      <div className="flex flex-col gap-10">
        <Section title="Installation">
          <Lead>Add the package with your package manager. It has zero runtime dependencies and no audio files.</Lead>
          <InstallCommand />
          <CodeBlock
            fit
            language="bash"
            code={`bun add @resound/resound
# or
npm install @resound/resound
pnpm add @resound/resound
yarn add @resound/resound`}
          />
        </Section>

        <Section title="Requirements">
          <Lead>
            Resound is ESM only and safe to import on the server. It needs a browser with Web Audio to play.
            Framework adapters are optional peer dependencies: React 18+, Vue 3+ or Svelte.
          </Lead>
          <CodeBlock
            fit
            language="tsx"
            code={`// Any React or Next.js client component
import { bind, play } from "@resound/resound";

bind();
play("success", { emphasis: "strong" });`}
          />
        </Section>

        <Section title="What you get">
          <Rows
            head={["Path", "What it holds"]}
            rows={[
              ["@resound/resound", "play, start, bind, setTheme, setVolume, renderToBuffer and more"],
              ["@resound/resound/themes", "glass, wood, synth, minimal, soft, arcade, mechanical, organic, dreamy, scifi"],
              ["@resound/resound/layers", "tone, fm, noise, struck and the kit: knock, tick, click, air, thud"],
              ["@resound/resound/effects", "reverb, room, hall, echo and saturate"],
              ["@resound/resound/react", "useBind, useSound, useHold, useTheme and sound()"],
              ["@resound/resound/vue", "vSound directive and useSound"],
              ["@resound/resound/svelte", "sound and hold actions"],
            ]}
          />
        </Section>

        <Section title="Next">
          <Lead>Continue with Quick start, or open the sound library and play a few sounds in the browser.</Lead>
          <div className="flex flex-wrap gap-3">
            <a href="/docs" className="text-sm font-medium underline underline-offset-4">Quick start</a>
            <a href="/sounds" className="text-sm font-medium underline underline-offset-4">Browse sounds</a>
            <a href="/themes" className="text-sm font-medium underline underline-offset-4">Themes</a>
          </div>
        </Section>
      </div>
    );
  }

  if (slug === "cues") {
    return (
      <div className="flex flex-col gap-10">
        <Section title="Cues">
          <Lead>
            Every theme carries all eleven cues. They are matched by measured loudness, so switching
            themes changes the material of the sound, not its volume.
          </Lead>
          <Rows head={["Cue", "Used for"]} rows={CUE_LIST.map((cue) => [cue.name, cue.description])} />
        </Section>

        <Section title="Emphasis">
          <Lead>
            Emphasis rearranges a cue rather than just turning it up. <code className="font-mono text-sm">subtle</code> drops
            ornament layers and <code className="font-mono text-sm">strong</code> adds a layer only it plays.
          </Lead>
          <CodeBlock
            fit
            language="ts"
            code={`import { play } from "@resound/resound";

play("success", { emphasis: "subtle" });
play("success", { emphasis: "normal" });
play("success", { emphasis: "strong" });

// Or in markup
// <button data-resound="success" data-resound-emphasis="strong">Save</button>`}
          />
        </Section>

        <Section title="Held sounds">
          <Lead>
            Envelopes have a real sustain stage, so a cue can ring while something is happening.
            <code className="mx-1 font-mono text-sm">start()</code> returns a handle with release and stop.
          </Lead>
          <CodeBlock
            fit
            language="ts"
            code={`import { start } from "@resound/resound";

const busy = start("loading");
await upload();
busy.release();`}
          />
        </Section>
      </div>
    );
  }

  if (slug === "themes") {
    return (
      <div className="flex flex-col gap-10">
        <Section title="Themes">
          <Lead>
            A theme decides the material and the room of every cue. All themes are matched by loudness
            and registered on import, so their names work directly in code and in markup.
          </Lead>
          <Rows head={["Theme", "Character"]} rows={THEMES.map((theme) => [theme.name, theme.description])} />
        </Section>

        <Section title="Switch themes">
          <CodeBlock
            fit
            language="ts"
            code={`import { setTheme, play, sounds } from "@resound/resound";
import { wood, synth } from "@resound/resound/themes";

setTheme("wood");
play("tap", { theme: "synth" });
play(sounds.woodTap, { theme: wood });

// Or scope a theme to part of the page
// <div data-resound-theme="wood"> ... </div>`}
          />
        </Section>

        <Section title="Make your own">
          <CodeBlock
            fit
            language="ts"
            code={`import { defineCue, defineTheme, glass, play, setTheme } from "@resound/resound";
import { fm, noise, struck } from "@resound/resound/layers";
import { hall } from "@resound/resound/effects";

const bell = defineCue({
  effects: [hall({ mix: 0.3 })],
  layers: [
    fm({ frequency: 660, ratio: 3.5, index: 3.5, indexTo: 0.2, decay: 1.6, peak: 0.06 }),
    struck({ frequency: 1320, material: "bell", decay: 1.4, peak: 0.04 }),
    noise({ type: "highpass", frequency: 6000, decay: 0.01, peak: 0.08 }),
  ],
});

play(bell);
setTheme(defineTheme({ name: "mine", extends: glass, cues: { notify: bell } }));`}
          />
        </Section>
      </div>
    );
  }

  if (slug === "layers") {
    return (
      <div className="flex flex-col gap-10">
        <Section title="Layers">
          <Lead>
            A cue is a stack of layers. Each layer has its own envelope, filter, modulation and pan.
            Every layer accepts attack, decay, sustain, release, hold, peak, offset, pan and from
            (the lowest emphasis it plays at).
          </Lead>
          <Rows
            head={["Import", "Layer"]}
            rows={[
              ["@resound/resound/layers/tone", "An oscillator with glide, detune, vibrato, tremolo and an optional filter."],
              ["@resound/resound/layers/fm", "A two-operator FM voice whose index can decay, for bells, plucks and metallic hits."],
              ["@resound/resound/layers/noise", "White, pink or brown noise through a sweepable filter."],
              ["@resound/resound/layers/struck", "A struck object built from its modes: glass, marimba, bell, metal, wood."],
              ["@resound/resound/layers/kit", "knock, tick, click, air, thud: small building blocks for UI sounds."],
            ]}
          />
        </Section>

        <Section title="Example">
          <CodeBlock
            fit
            language="ts"
            code={`import { defineCue, play } from "@resound/resound";
import { fm, noise, struck } from "@resound/resound/layers";

const bell = defineCue({
  gain: 1.1,
  layers: [
    fm({ frequency: 880, ratio: 2, index: 2.5, indexTo: 0.1, decay: 0.8, peak: 0.08 }),
    struck({ frequency: 1320, material: "bell", decay: 0.9, peak: 0.05 }),
    noise({ type: "highpass", frequency: 6200, decay: 0.012, peak: 0.06 }),
  ],
});

play(bell);`}
          />
        </Section>
      </div>
    );
  }

  if (slug === "effects") {
    return (
      <div className="flex flex-col gap-10">
        <Section title="Effects">
          <Lead>
            Effects add space or colour to a cue or a theme. Send effects run in their own graph per
            play, so stopping a sound silences its wet tail too.
          </Lead>
          <Rows
            head={["Import", "Effect"]}
            rows={[
              ["@resound/resound/effects/reverb", "reverb, room, hall: a generated stereo impulse with damping."],
              ["@resound/resound/effects/echo", "echo: a ping-pong delay with a filtered feedback loop."],
              ["@resound/resound/effects/saturate", "saturate: tanh drive with a tone control."],
            ]}
          />
        </Section>

        <Section title="Example">
          <CodeBlock
            fit
            language="ts"
            code={`import { defineCue, play } from "@resound/resound";
import { hall, echo, saturate } from "@resound/resound/effects";
import { tone } from "@resound/resound/layers";

const call = defineCue({
  effects: [hall({ mix: 0.25 }), echo({ time: 0.14, feedback: 0.3, mix: 0.15 })],
  layers: [tone({ frequency: 660, decay: 0.3, peak: 0.12, glideTo: 990 })],
});

play(call);`}
          />
        </Section>
      </div>
    );
  }

  if (slug === "frameworks") {
    return (
      <div className="flex flex-col gap-10">
        <Section title="React">
          <CodeBlock
            fit
            language="tsx"
            code={`import { useBind, useHold, useSound, sound } from "@resound/resound/react";

export function SaveButton() {
  useBind();
  const save = useSound("success");
  const busy = useHold("loading");

  return (
    <>
      <button {...sound({ cue: "tap", emphasis: "subtle" })}>Skip</button>
      <button onClick={() => save({ emphasis: "strong" })}>Save</button>
      <button onPointerDown={busy.start} onPointerUp={busy.release}>Upload</button>
    </>
  );
}`}
          />
        </Section>

        <Section title="Vue">
          <CodeBlock
            fit
            language="vue"
            code={`<script setup>
import { vSound, useSound } from "@resound/resound/vue";
const play = useSound("notify");
</script>

<template>
  <button v-sound="'open'">Open</button>
  <button @click="play()">Notify</button>
</template>`}
          />
        </Section>

        <Section title="Svelte">
          <CodeBlock
            fit
            language="svelte"
            code={`<script>
  import { sound, hold } from "@resound/resound/svelte";
</script>

<button use:sound={"tap"}>Save</button>
<button use:hold={"loading"}>Hold me</button>`}
          />
        </Section>

        <Section title="Plain HTML">
          <CodeBlock
            fit
            language="html"
            code={`<button data-resound>Save</button>
<input data-resound placeholder="Search" />
<select data-resound></select>
<button data-resound="open">Show details</button>

<script type="module">
  import { bind } from "@resound/resound";
  bind();
</script>`}
          />
        </Section>
      </div>
    );
  }

  if (slug === "settings") {
    return (
      <div className="flex flex-col gap-10">
        <Section title="Settings">
          <Lead>
            Resound persists nothing. Your app owns the controls and calls these functions.
          </Lead>
          <Rows
            head={["Function", "What it does"]}
            rows={[
              ["setVolume(0-1)", "Sets the master volume. 0.5 is half as loud."],
              ["setEnabled(boolean)", "Turns all playback on or off."],
              ["unlock()", "Call it in the click that turns sound on."],
              ["stopAll()", "Stops every playing cue and its wet tail."],
              ["setTheme(name | theme)", "Sets the active theme for cues without a theme option."],
              ["renderToBuffer(cue, options)", "Renders a cue into an AudioBuffer for previews or tests."],
            ]}
          />
        </Section>

        <Section title="Example">
          <CodeBlock
            fit
            language="ts"
            code={`import { setEnabled, setVolume, stopAll, unlock } from "@resound/resound";

setVolume(0.7);
setEnabled(true);

// In the click that turns sound on
unlock();`}
          />
        </Section>

        <Section title="Behaviour">
          <Rows
            head={["Topic", "Detail"]}
            rows={[
              ["Audio context", "One lazy AudioContext, suspended when idle and resumed on the next cue."],
              ["Repeats", "A cue played again releases its previous voice, unless retrigger is stack."],
              ["Voices", "A global cap of 32 voices steals the oldest."],
              ["Variation", "Frequent cues vary pitch and force a little on every play."],
              ["Output", "Subsonic cut, gentle compressor and soft clipper, then master volume."],
            ]}
          />
        </Section>
      </div>
    );
  }

  if (slug === "ai-agents") {
    return (
      <div className="flex flex-col gap-10">
        <Section title="AI & agents">
          <Lead>
            Copy a prompt and paste it into your coding agent. The agent gets the install command,
            the API, the themes and the cues it needs to wire Resound into your project.
          </Lead>
          <CopyForAi prompt={AI_PROMPT} variant="default" className="self-start" />
          <CodeBlock fit language="md" code={AI_PROMPT} />
        </Section>

        <Section title="What the agent can do">
          <Rows
            head={["Task", "Prompt"]}
            rows={[
              ["Bind markup", "Add Resound to every button. Use data-resound cues and the wood theme."],
              ["Play from code", "Play a success sound after the form saves, with emphasis strong."],
              ["Held sounds", "Start a loading sound while the upload runs and release it when done."],
              ["Custom cue", "Define a custom notify cue from FM and struck layers with hall reverb."],
            ]}
          />
        </Section>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      <Section title="Quick start">
        <Lead>Install the package, bind your markup and play your first sound.</Lead>
        <InstallCommand />
      </Section>

      <Section title="1. Add the attribute">
        <Lead>
          Add <code className="font-mono text-sm">data-resound</code> to buttons, links, inputs, selects and
          checkboxes. <code className="font-mono text-sm">bind()</code> picks the event from the element.
        </Lead>
        <CodeBlock
          fit
          language="html"
          code={`<button data-resound>Save</button>
<input data-resound placeholder="Search" />
<select data-resound>
  <option>One</option>
</select>
<button data-resound="open">Show details</button>`}
        />
      </Section>

      <Section title="2. Bind it">
        <CodeBlock
          fit
          language="ts"
          code={`import { bind, play } from "@resound/resound";

bind();

// Or play a semantic cue directly from code
play("success", { emphasis: "strong" });`}
        />
      </Section>

      <Section title="3. Play a library sound">
        <Lead>
          The <code className="font-mono text-sm">@resound/resound</code> package exports its 200 library sounds on
          the <code className="font-mono text-sm">sounds</code> object. Pass a sound to{" "}
          <code className="font-mono text-sm">play()</code> to use theme, emphasis, pitch, volume, pan, delay,
          stretch and seed.
        </Lead>
        <CodeBlock
          fit
          language="ts"
          code={`import { play, sounds } from "@resound/resound";

play(sounds.softTap, { theme: "wood", emphasis: "strong" });
play(sounds.successChime, { theme: "dreamy", pitch: 2 });`}
        />
      </Section>

      <Section title="Recipe sounds (Interface and Video)">
        <Lead>
          The other 200 sounds (the Interface 100 and Video 100 categories) are recipe sounds. They are not on
          the <code className="font-mono text-sm">sounds</code> object. They live in this app and play through the
          async <code className="font-mono text-sm">playSound</code> helper in{" "}
          <code className="font-mono text-sm">apps/lib/play-sound.ts</code> (import{" "}
          <code className="font-mono text-sm">@/lib/play-sound</code>). It renders the recipe with Web Audio and
          returns a promise.
        </Lead>
        <CodeBlock
          fit
          language="ts"
          code={`import { playSound } from "@/lib/play-sound";

// Play a recipe sound from an event handler
await playSound("pebble", { theme: "dreamy", pitch: 2, stretch: 1.2 });

// Options that work: emphasis, theme, pitch, volume, pan, delay, stretch
await playSound("lensPull", { theme: "wood", emphasis: "strong", volume: 0.8 });`}
        />
        <Lead>
          Recipe sounds do not use <code className="font-mono text-sm">seed</code> or{" "}
          <code className="font-mono text-sm">data-resound</code>. Call{" "}
          <code className="font-mono text-sm">playSound</code> from a click handler or event handler instead.
          To use recipe sounds in another project, copy <code className="font-mono text-sm">apps/lib/play-sound.ts</code>{" "}
          and <code className="font-mono text-sm">apps/lib/sound-data/</code> with the Resound package.
        </Lead>
      </Section>

      <Section title="Attributes">
        <Rows head={["Attribute", "Meaning"]} rows={DATA_ATTRIBUTES.map((attr) => [attr.name, attr.description])} />
      </Section>

      <Section title="Cues">
        <Rows head={["Cue", "Used for"]} rows={CUE_LIST.map((cue) => [cue.name, cue.description])} />
      </Section>

      <Section title="Next steps">
        <ul className="flex list-disc flex-col gap-2 pl-5 text-base text-muted-foreground">
          <li>
            <a href="/sounds" className="font-medium text-foreground underline underline-offset-4">Browse all sounds</a> and open a sound page with its playground.
          </li>
          <li>
            <a href="/themes" className="font-medium text-foreground underline underline-offset-4">Try the ten themes</a> and listen to the same sound in different materials.
          </li>
          <li>
            <a href="/docs/cues" className="font-medium text-foreground underline underline-offset-4">Read about cues and emphasis</a>.
          </li>
        </ul>
      </Section>

      <Section title="Quick reference">
        <Rows
          head={["API", "What it does"]}
          rows={[
            ["play(cue, options)", "Plays a cue or a custom cue with emphasis, theme, pitch, volume, pan, delay and stretch."],
            ["start(cue, options)", "Starts a held cue and returns a handle with release() and stop()."],
            ["bind(root?)", "Binds every [data-resound] element on the page or inside root."],
            ["setTheme(name)", "Sets the active theme by name."],
            ["renderToBuffer(cue, options)", "Renders a cue into an AudioBuffer."],
            ["playSound(name, options)", "App helper for the 200 recipe sounds. Async. Works with theme, emphasis, pitch, volume, pan, delay and stretch. Not in @resound/resound."],
          ]}
        />
      </Section>
    </div>
  );
}
