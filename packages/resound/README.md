# resound

Layered interaction sounds for the web, synthesized live with Web Audio. No audio files, zero runtime dependencies.

**[Docs and playground →](https://resound.ana.sh)**

Every cue is a stack of layers (tones, FM voices, filtered noise, struck modal objects), each with its own envelope, filter, modulation and pan. Cues can carry effects, themes carry a shared space, and all three are open: you can define your own layers, cues, effects and themes with the same API the built-ins use.

```sh
bun add @resound/resound
# or: npm install @resound/resound · pnpm add @resound/resound · yarn add @resound/resound
```

## Quick start

```html
<button data-resound>Save</button>
<input data-resound placeholder="Search" />
<select data-resound>…</select>
<button data-resound="open">Show details</button>
```

```ts
import { bind, play } from "@resound/resound";

bind();

play("success", { emphasis: "strong" });
```

`bind()` picks the event from the element: buttons and links play on click, text fields on keys that edit text, selects, checkboxes and radios on change. Override it with `data-resound-on="press | click | change | key | hover | focus"`.

| Attribute             | Meaning                                                   |
| --------------------- | --------------------------------------------------------- |
| `data-resound`          | The cue name. Empty uses the trigger's default.           |
| `data-resound-on`       | Which interaction plays it.                               |
| `data-resound-emphasis` | `subtle`, `normal` or `strong`. Inherited from ancestors. |
| `data-resound-theme`    | A registered theme name. Inherited from ancestors.        |
| `data-resound-volume`   | 0–1 for this element.                                     |
| `data-resound-pitch`    | Semitones up or down.                                     |

## Cues

`tap`, `type`, `select`, `toggle`, `open`, `close`, `success`, `warning`, `error`, `notify`, `loading`.

Every theme carries all eleven, and they are matched by measured loudness so switching themes changes the material, not the volume. Emphasis rearranges a cue rather than just turning it up: `subtle` drops ornament layers and `strong` adds a layer only it plays.

## Held sounds

Envelopes have a real sustain stage, so a cue can ring for as long as something is happening:

```ts
import { start } from "@resound/resound";

const busy = start("loading");
await upload();
busy.release();
```

`play()` on a sustained cue holds it for the layer's `hold` time and lets go on its own.

## Themes

```ts
import { setTheme } from "@resound/resound";
import { wood, synth } from "@resound/resound/themes";

setTheme(wood);
play("tap", { theme: synth });
```

All built-in themes are registered on import, so their names work directly: `setTheme("wood")`, `play("tap", { theme: "synth" })`, or `<div data-resound-theme="wood">`. Custom themes register by passing the object to `setTheme()` / `play()`, or by calling `registerTheme()`.

Unknown theme names fall back to the current theme and unknown cue names are skipped (or fall back to the default cue in markup); both log a warning outside production.

| Theme   | Character                                                                   |
| ------- | --------------------------------------------------------------------------- |
| `glass`      | Default. Glass bars, small knocks, air. Bundled with the core.              |
| `wood`       | Marimba and wood blocks, felt mallets, a warm, damped room.                 |
| `synth`      | FM bells and sweeps, a filtered pad, echo on outcomes, saturation on error. |
| `minimal`    | Dry, precise, almost invisible. Sine pips and short ticks.                  |
| `soft`       | Rounded, warm, reassuring. Marimba and felt, gentle room.                   |
| `arcade`     | Chunky pixels and cheerful voltage. Square waves, 8-bit feel.               |
| `mechanical` | Switches, relays, firm detents. Metal clicks, dry and precise.              |
| `organic`    | Wood, water, breath, stones. Natural materials, gentle flow.                |
| `dreamy`     | Airy blooms and slow sparkle. Long reverb, shimmer, soft.                   |
| `scifi`      | Clean holographic pings, digital shimmer. FM, high and spacey.              |

## Make your own

```ts
import { defineCue, defineTheme, glass, play, setTheme } from "@resound/resound";
import { fm, noise, struck } from "@resound/resound/layers";
import { hall } from "@resound/resound/effects";

const bell = defineCue({
  effects: [hall({ mix: 0.3 })],
  layers: [
    fm({ frequency: 660, ratio: 3.5, index: 3.5, indexTo: 0.2, decay: 1.6, peak: 0.06, vibrato: { rate: 5, depth: 6, delay: 0.3 } }),
    struck({ frequency: 1320, material: "bell", decay: 1.4, peak: 0.04 }),
    noise({ type: "highpass", frequency: 6000, decay: 0.01, peak: 0.08 }),
  ],
});

play(bell);

setTheme(defineTheme({ name: "mine", extends: glass, cues: { notify: bell } }));
```

Each plugin family has a barrel, so one import autocompletes every name in it:

```ts
import { tone, fm, noise, struck, materials, knock, tick, click, air, thud } from "@resound/resound/layers";
import { reverb, room, hall, echo, saturate } from "@resound/resound/effects";
import { glass, wood, synth } from "@resound/resound/themes";
```

Every name is also at its own path (`@resound/resound/layers/fm`, `@resound/resound/effects/reverb`, …) if you prefer one import per plugin. Both tree-shake the same.

### Layers

| Import                             | Layer                                                                                          |
| ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| `@resound/resound/layers/tone`   | `tone()`: an oscillator with glide, detune, vibrato, tremolo and an optional filter.           |
| `@resound/resound/layers/fm`     | `fm()`: a two-operator FM voice whose index can decay, for bells, plucks and metallic hits.    |
| `@resound/resound/layers/noise`  | `noise()`: white, pink or brown noise through a sweepable filter.                              |
| `@resound/resound/layers/struck` | `struck()`: a struck object built from its modes: `glass`, `marimba`, `bell`, `metal`, `wood`. |
| `@resound/resound/layers/kit`    | `knock()`, `tick()`, `click()`, `air()`, `thud()`: small building blocks for UI sounds.        |

Every layer accepts `attack`, `decay`, `sustain`, `release`, `hold`, `peak`, `offset`, `pan` and `from` (the lowest emphasis it plays at).

A new layer type is a function that returns `defineLayer(kind, options, defaults, render)`. `render` gets the audio context, start time and the play's pitch, force and stretch. `buildChain()` gives you the envelope, filter, tremolo and pan for free.

### Effects

| Import                                | Effect                                                                   |
| ------------------------------------- | ------------------------------------------------------------------------ |
| `@resound/resound/effects/reverb`   | `reverb()`, `room()`, `hall()`: a generated stereo impulse with damping. |
| `@resound/resound/effects/echo`     | `echo()`: a ping-pong delay with a filtered feedback loop.               |
| `@resound/resound/effects/saturate` | `saturate()`: tanh drive with a tone control.                            |

Send effects (reverb, echo) run in their own graph per play, so `stop()`, `stopAll()`, `setEnabled(false)` and cue replacement silence their wet tail together with the dry signal; generated reverb impulses are cached per audio context and reused. Create effect descriptors once at module level and reuse them. Insert effects (saturate) run in series on that play. A theme's `space` is the send every cue in it rings into; `room` on a cue scales how much.

### Offline rendering

```ts
import { renderToBuffer } from "@resound/resound";

const buffer = await renderToBuffer("success", { theme: "wood", emphasis: "strong" });
```

Renders any cue through the same graph into an `AudioBuffer`, for waveforms, previews, tests or exporting.

## Frameworks

```tsx
import { useBind, useHold, useSound, sound } from "@resound/resound/react";

useBind();
const save = useSound("success");
const busy = useHold("loading");

<button {...sound({ cue: "tap", emphasis: "subtle" })}>Skip</button>;
```

```vue
<script setup>
import { vSound, useSound } from "@resound/resound/vue";
</script>

<button v-sound="'open'">Open</button>
```

```svelte
<script>
  import { sound, hold } from "@resound/resound/svelte";
</script>

<button use:sound={"tap"}>Save</button>
<button use:hold={"loading"}>Hold me</button>
```

## Settings

`setVolume(0–1)`, `setEnabled(boolean)`, `unlock()` (call it in the click that turns sound on), `stopAll()`. Nothing is persisted; your app owns the controls.

## Behaviour

- One lazy `AudioContext`, suspended when idle (after any reverb tail has rung out) and resumed on the next cue.
- A cue played again releases its previous voice instead of stacking, unless it is `retrigger: "stack"`. A global cap of 32 voices steals the oldest.
- Frequent cues vary a little on every play: pitch and force move together, so a harder hit is louder and brighter.
- Output runs through a subsonic cut, a gentle compressor and a soft clipper, then the master volume, so `setVolume(0.5)` is always half as loud.
- ESM only, `sideEffects: false`, and safe to import on the server.

## Credits

Resound's structure follows [torph](https://github.com/lochie/torph): a small core, opt-in plugins at their own import paths, and thin framework adapters. Several sound-design ideas come from [Cuelume](https://github.com/danielwh2/cuelume) (MIT): the inharmonic mode ratios for struck bars, upper modes dying faster than the fundamental, the knock that drops into pitch, emphasis as arrangement rather than volume, and loudness-matched themes.

## License

MIT
