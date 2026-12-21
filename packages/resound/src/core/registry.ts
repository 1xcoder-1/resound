import { arcade } from "../themes/arcade.js";
import { dreamy } from "../themes/dreamy.js";
import { glass } from "../themes/glass.js";
import { mechanical } from "../themes/mechanical.js";
import { minimal } from "../themes/minimal.js";
import { organic } from "../themes/organic.js";
import { scifi } from "../themes/scifi.js";
import { soft } from "../themes/soft.js";
import { synth } from "../themes/synth.js";
import { wood } from "../themes/wood.js";
import { isCue, isTheme } from "./cue.js";
import type { Cue, CueName, Theme } from "./types.js";

const themes = new Map<string, Theme>([
  [arcade.name, arcade],
  [dreamy.name, dreamy],
  [glass.name, glass],
  [mechanical.name, mechanical],
  [minimal.name, minimal],
  [organic.name, organic],
  [scifi.name, scifi],
  [soft.name, soft],
  [synth.name, synth],
  [wood.name, wood],
]);
let current: Theme = glass;

const warned = new Set<string>();

function warn(message: string): void {
  const env = (globalThis as { process?: { env?: { NODE_ENV?: string } } }).process?.env;
  if (env?.NODE_ENV === "production") return;
  if (warned.has(message)) return;
  warned.add(message);
  console.warn(`resound: ${message}`);
}

export function registerTheme(theme: Theme): void {
  themes.set(theme.name, theme);
}

export function setTheme(theme: string | Theme): void {
  if (isTheme(theme)) {
    registerTheme(theme);
    current = theme;
    return;
  }
  const found = themes.get(theme);
  if (found) current = found;
  else warn(`unknown theme "${theme}"; keeping "${current.name}"`);
}

export function getTheme(name?: string | Theme): Theme {
  if (name === undefined) return current;
  if (isTheme(name)) {
    if (!themes.has(name.name)) registerTheme(name);
    return name;
  }
  const found = themes.get(name);
  if (found) return found;
  warn(`unknown theme "${name}"; using "${current.name}" instead`);
  return current;
}

export function listThemes(): string[] {
  return [...themes.keys()];
}

export interface Resolved {
  cue: Cue;
  key: unknown;
  theme: Theme;
}

export function resolveCue(cue: CueName | Cue, theme?: string | Theme): Resolved | null {
  const active = getTheme(theme);
  if (isCue(cue)) return { cue, key: cue, theme: active };
  if (typeof cue !== "string") return null;
  const found = Object.prototype.hasOwnProperty.call(active.cues, cue) ? active.cues[cue] : undefined;
  if (!found) {
    warn(`unknown cue "${cue}" in theme "${active.name}"`);
    return null;
  }
  return { cue: found, key: cue, theme: active };
}
