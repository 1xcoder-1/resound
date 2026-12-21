// Sound Lab extra sounds: 100 Interface and 100 Video recipes.
// Source: React Bits Sound Lab (https://reactbits.dev/tools/sound-lab). Used with permission.
import { INTERFACE } from "./interface-sounds.js";
import { VIDEO } from "./video-sounds.js";
import type { Recipe } from "./render-sound";

export type ExtraLibrary = "Interface 100" | "Video 100";

interface RawSound {
  id: string;
  name: string;
  category: string;
  description: string;
  tags?: string;
  recipe: Recipe;
}

export interface ExtraSound {
  /** Unique name used in URLs and code. */
  name: string;
  /** Display label from the recipe. */
  label: string;
  library: ExtraLibrary;
  /** Short category id from the recipe (tap, risers, ...). */
  category: string;
  /** Display category name, for example "Interface: Tap". */
  group: string;
  description: string;
  tags: string;
  recipe: Recipe;
  layers: string[];
  length: number;
  gain: number;
  room: number;
  effects: number;
}

// These recipe ids are already used by the Resound library.
const TAKEN = new Set(["breeze", "confetti", "cork", "ping", "ripple", "shutter", "swish"]);

const CATEGORY_LABELS: Record<string, string> = {
  tap: "Tap",
  select: "Select",
  toggle: "Toggle",
  feedback: "Feedback",
  notify: "Notify",
  motion: "Motion",
  type: "Type",
  system: "System",
  navigate: "Navigate",
  drag: "Drag",
  progress: "Progress",
  message: "Message",
  media: "Media",
  delight: "Delight",
  risers: "Risers",
  impacts: "Impacts",
  whooshes: "Whooshes",
  transitions: "Transitions",
  accents: "Accents",
  drops: "Drops",
  glitches: "Glitches",
  ambience: "Ambience",
  titles: "Titles",
  pops: "Pops",
  stingers: "Stingers",
  tension: "Tension",
};

function build(list: RawSound[], library: ExtraLibrary): ExtraSound[] {
  const prefix = library === "Interface 100" ? "ui" : "video";
  return list.map((item) => {
    const name = TAKEN.has(item.id) ? `${prefix}${item.id.charAt(0).toUpperCase()}${item.id.slice(1)}` : item.id;
    const recipe = item.recipe;
    const layers = [...new Set((recipe.layers ?? []).map((layer) => layer.type))];
    const effects = (recipe.reverb ? 1 : 0) + (recipe.echo ? 1 : 0) + (recipe.drive ? 1 : 0);
    const groupName = library === "Interface 100" ? "Interface" : "Video";
    return {
      name,
      label: item.name,
      library,
      category: item.category,
      group: `${groupName}: ${CATEGORY_LABELS[item.category] ?? item.category}`,
      description: item.description,
      tags: item.tags ?? "",
      recipe,
      layers,
      length: recipe.duration ?? 0.2,
      gain: Number(Math.pow(10, (recipe.loudness ?? -18) / 20).toFixed(2)),
      room: recipe.reverb?.mix ?? 0,
      effects,
    };
  });
}

const interfaceList = build(INTERFACE as RawSound[], "Interface 100");
const videoList = build(VIDEO as RawSound[], "Video 100");

export const EXTRA_SOUNDS: readonly ExtraSound[] = [...interfaceList, ...videoList];
export const EXTRA_BY_NAME: ReadonlyMap<string, ExtraSound> = new Map(
  EXTRA_SOUNDS.map((sound) => [sound.name, sound]),
);
export const EXTRA_CATEGORY_NAMES: string[] = [...new Set(EXTRA_SOUNDS.map((sound) => sound.group))];

export function isExtraSound(name: string): boolean {
  return EXTRA_BY_NAME.has(name);
}
