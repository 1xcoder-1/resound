import {
  cueLength,
  cues,
  listThemes,
  soundCategories,
  soundNames,
  sounds,
  type SoundName,
} from "@resound/resound";
import { EXTRA_BY_NAME, EXTRA_CATEGORY_NAMES, EXTRA_SOUNDS } from "@/lib/sound-data/catalog";

export const RESOUND_CUES = [...cues];
export const RESOUND_SOUNDS: readonly string[] = [...soundNames, ...EXTRA_SOUNDS.map((sound) => sound.name)];
export const RESOUND_CATEGORIES: readonly { name: string; sounds: readonly string[] }[] = [
  ...soundCategories,
  ...EXTRA_CATEGORY_NAMES.map((name) => ({
    name,
    sounds: EXTRA_SOUNDS.filter((sound) => sound.group === name).map((sound) => sound.name),
  })),
];
export const RESOUND_THEMES = listThemes();
export const RESOUND_THEME_COUNT = RESOUND_THEMES.length;
export const RESOUND_SOUND_COUNT = RESOUND_SOUNDS.length;

export interface ThemeInfo {
  name: string;
  title: string;
  description: string;
}

const THEME_TEXT: Record<string, string> = {
  glass: "Default. Glass bars, small knocks, air. Bundled with the core.",
  wood: "Marimba and wood blocks, felt mallets, a warm, damped room.",
  synth: "FM bells and sweeps, a filtered pad, echo on outcomes, saturation on error.",
  minimal: "Dry, precise, almost invisible. Sine pips and short ticks.",
  soft: "Rounded, warm, reassuring. Marimba and felt, gentle room.",
  arcade: "Chunky pixels and cheerful voltage. Square waves, 8-bit feel.",
  mechanical: "Switches, relays, firm detents. Metal clicks, dry and precise.",
  organic: "Wood, water, breath, stones. Natural materials, gentle flow.",
  dreamy: "Airy blooms and slow sparkle. Long reverb, shimmer, soft.",
  scifi: "Clean holographic pings, digital shimmer. FM, high and spacey.",
};

export const THEMES: ThemeInfo[] = RESOUND_THEMES.map((name) => ({
  name,
  title: name.charAt(0).toUpperCase() + name.slice(1),
  description: THEME_TEXT[name] ?? "A built-in Resound theme.",
}));

const CATEGORY_BLURB: Record<string, string> = {
  Buttons: "A short, tactile press for buttons, tabs and taps.",
  "Hover & move": "A light movement sound for hover, drag, reveal and transition.",
  Toggles: "A small state-change sound for switches, checkboxes, sliders and locks.",
  Confirmation: "A positive confirmation sound for saves, copies, approvals and toasts.",
  Errors: "A polite negative sound for errors, warnings, blocks and retries.",
  Notifications: "An attention sound for messages, mentions, pings and alerts.",
  "Typing & counters": "A typing and counting sound for keys, counters and small digits.",
  "AI & thinking": "A thinking sound for agents, prompts, waiting states and answers.",
  "Celebrate & social": "A celebration sound for wins, stars, likes, follows and shares.",
  "Nature & soft": "A soft natural sound of water, air and leaves.",
  "Fintech & commerce": "A commerce sound for coins, cart actions, payments and checkout.",
  "Objects & foley": "A physical object sound for plugs, paper, glass, tools and everyday things.",
};

const LAYER_NAMES: Record<string, string> = {
  tone: "tone",
  fm: "fm",
  noise: "noise",
  struck: "struck",
  kit: "kit",
};

export function isRecipeSound(name: string): boolean {
  return EXTRA_BY_NAME.has(name);
}

export function categoryOf(name: string): string {
  const found = RESOUND_CATEGORIES.find((category) => category.sounds.includes(name));
  return found?.name ?? "Sounds";
}

export function categorySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function soundLabel(name: string): string {
  const extra = EXTRA_BY_NAME.get(name);
  if (extra) return extra.label;
  const spaced = name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

export interface SoundInfo {
  name: string;
  label: string;
  category: string;
  categorySlug: string;
  description: string;
  layers: string[];
  gain: number;
  room: number;
  effects: number;
  length: number;
  varies: boolean;
}

export function soundInfo(name: string): SoundInfo {
  const category = categoryOf(name);
  const label = soundLabel(name);
  const extra = EXTRA_BY_NAME.get(name);
  if (extra) {
    return {
      name: extra.name,
      label: extra.label,
      category,
      categorySlug: categorySlug(category),
      description: `${extra.description} This React Bits Sound Lab recipe works with all Resound themes and options.`,
      layers: extra.layers,
      gain: extra.gain,
      room: extra.room,
      effects: extra.effects,
      length: Number(extra.length.toFixed(2)),
      varies: false,
    };
  }
  const cue = sounds[name as SoundName];
  const kinds = [...new Set(cue.layers.map((layer) => LAYER_NAMES[layer.kind] ?? layer.kind))];
  const blurb = CATEGORY_BLURB[category] ?? "A sound from the Resound library.";
  const layerText = `${cue.layers.length} ${cue.layers.length === 1 ? "layer" : "layers"} (${kinds.join(", ")})`;
  return {
    name,
    label,
    category,
    categorySlug: categorySlug(category),
    description: `${label} is ${blurb.charAt(0).toLowerCase() + blurb.slice(1)} Built from ${layerText}, and it responds to emphasis, theme and pitch.`,
    layers: kinds,
    gain: cue.gain,
    room: cue.room,
    effects: cue.effects.length,
    length: Number(cueLength(cue).toFixed(2)),
    varies: Boolean(cue.vary),
  };
}

export function allSoundInfos(): SoundInfo[] {
  return RESOUND_SOUNDS.map(soundInfo);
}

export function neighbours(name: string): { previous: SoundInfo | null; next: SoundInfo | null } {
  const index = RESOUND_SOUNDS.indexOf(name);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: index > 0 ? soundInfo(RESOUND_SOUNDS[index - 1]!) : null,
    next: index < RESOUND_SOUNDS.length - 1 ? soundInfo(RESOUND_SOUNDS[index + 1]!) : null,
  };
}

export function relatedSounds(name: string): SoundInfo[] {
  const category = RESOUND_CATEGORIES.find((item) => item.sounds.includes(name));
  const pool = category ? [...category.sounds] : [...RESOUND_SOUNDS];
  const others = pool.filter((item) => item !== name);
  const index = RESOUND_SOUNDS.indexOf(name);
  // Start from the closest neighbours in the category, then wrap around.
  const ordered = [...others.slice(Math.max(0, index % Math.max(others.length, 1))), ...others];
  const unique: string[] = [];
  for (const item of [...others, ...ordered]) {
    if (!unique.includes(item)) unique.push(item);
    if (unique.length === 4) break;
  }
  return unique.map(soundInfo);
}

export const INSTALL_COMMANDS = {
  bun: "bun add @resound/resound",
  npm: "npm install @resound/resound",
  pnpm: "pnpm add @resound/resound",
  yarn: "yarn add @resound/resound",
} as const;

export type PackageManager = keyof typeof INSTALL_COMMANDS;

export function usageSnippet(name: string): string {
  if (EXTRA_BY_NAME.has(name)) {
    return `import { playSound } from "@/lib/play-sound";

// Recipe sounds render with Web Audio in this app helper. It returns a promise.
await playSound("${name}", { theme: "glass", emphasis: "normal" });

// Every option: emphasis, theme, pitch, volume, pan, delay, stretch.
// seed and data-resound do not apply to recipe sounds.`;
  }
  return `import { bind, play, sounds } from "@resound/resound";

// Play this sound directly
play(sounds.${name}, { theme: "glass", emphasis: "normal" });

// Bind every [data-resound] element on the page
bind();`;
}

export function markupSnippet(name: string): string {
  if (EXTRA_BY_NAME.has(name)) {
    return `// Recipe sounds do not use data-resound. Call playSound from the click.
<button onClick={() => void playSound("${name}", { theme: "wood", emphasis: "strong" })}>Save</button>`;
  }
  return `// Call it from any element
<button onClick={() => play(sounds.${name})}>Save</button>

// Or bind the semantic cues every theme carries with data-resound
<button data-resound="success" data-resound-emphasis="strong">Save</button>
<button data-resound="tap" data-resound-theme="wood">Tap</button>`;
}

export function aiPrompt(name: string): string {
  const optionsLine = `Options: emphasis (subtle | normal | strong), theme (${RESOUND_THEMES.join(", ")}), pitch (semitones), volume (0-1), pan (-1 to 1), delay (seconds), stretch (multiplier), seed (number).`;
  if (EXTRA_BY_NAME.has(name)) {
    return `Use the Resound sound library in this project.

Recipe sound: ${name} (${soundLabel(name)}, ${categoryOf(name)}). It ships in this app, not in @resound/resound.
Play it in the app: import { playSound } from "@/lib/play-sound"; await playSound("${name}", { theme: "glass", emphasis: "normal" });
Options that work: emphasis (subtle | normal | strong), theme (${RESOUND_THEMES.join(", ")}), pitch (semitones), volume (0-1), pan (-1 to 1), delay (seconds), stretch (multiplier).
seed and data-resound do not apply to recipe sounds. Call playSound from an event handler instead.
Docs: /docs Recipe sounds.`;
  }
  return `Use the Resound sound library (@resound/resound) in this project.

Install: bun add @resound/resound
Sound: ${name} (${categoryOf(name)})
Play it: import { play, sounds } from "@resound/resound"; play(sounds.${name}, { theme: "glass", emphasis: "normal" });
Bind semantic cues in markup: <button data-resound="success">Save</button>
${optionsLine}
Docs: /docs Quick start.`;
}

export const PLAY_OPTIONS: { name: string; type: string; default: string; description: string }[] = [
  { name: "emphasis", type: '"subtle" | "normal" | "strong"', default: '"normal"', description: "Rearranges the cue. Subtle drops ornament layers and strong adds a layer only it plays." },
  { name: "theme", type: "string | Theme", default: '"glass"', description: "The theme that decides material and space. Names: glass, wood, synth, minimal, soft, arcade, mechanical, organic, dreamy, scifi. Each theme colors every library sound with its own room, drive and echo." },
  { name: "pitch", type: "number", default: "0", description: "Semitones up or down. Changes the tune of every layer." },
  { name: "volume", type: "number", default: "1", description: "Volume from 0 to 1, applied on top of the master volume." },
  { name: "pan", type: "number", default: "0", description: "Stereo pan from -1 (left) to 1 (right)." },
  { name: "delay", type: "number", default: "0", description: "Seconds to wait before the cue starts." },
  { name: "stretch", type: "number", default: "1", description: "Time multiplier. 2 is twice as slow, 0.5 is twice as fast." },
  { name: "seed", type: "number", default: "random", description: "Seed for the small pitch and level variation of each play. Recipe sounds do not use it." },
];

export const DATA_ATTRIBUTES: { name: string; description: string }[] = [
  { name: "data-resound", description: "The cue name. Empty uses the trigger's default." },
  { name: "data-resound-on", description: "Which interaction plays it: press, click, change, key, hover or focus." },
  { name: "data-resound-emphasis", description: "subtle, normal or strong. Inherited from ancestors." },
  { name: "data-resound-theme", description: "A registered theme name. Inherited from ancestors." },
  { name: "data-resound-volume", description: "0-1 for this element." },
  { name: "data-resound-pitch", description: "Semitones up or down." },
];

export const CUE_LIST: { name: string; description: string }[] = [
  { name: "tap", description: "Buttons, links and taps." },
  { name: "type", description: "Text entry keys." },
  { name: "select", description: "Selects, checkboxes and radios." },
  { name: "toggle", description: "On and off switches." },
  { name: "open", description: "Panels, menus and dialogs that open." },
  { name: "close", description: "Panels, menus and dialogs that close." },
  { name: "success", description: "Completed actions." },
  { name: "warning", description: "Something needs attention." },
  { name: "error", description: "Failed actions." },
  { name: "notify", description: "New messages and alerts." },
  { name: "loading", description: "Held while work is in progress." },
];
