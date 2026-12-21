"use client";

import {
  defineCue,
  play,
  sounds,
  unlock,
  type Cue,
  type Effect,
  type PlayOptions,
  type SoundName,
} from "@resound/resound";
import { echo, hall, reverb, saturate } from "@resound/resound/effects";
import { EXTRA_BY_NAME } from "@/lib/sound-data/catalog";
import { playExtraSound } from "@/lib/sound-data/play-extra";

interface ThemeColor {
  /** Multiplier on the cue gain. */
  gain: number;
  /** Multiplier on the room send. */
  room: number;
  /** Extra effects that give the library sound the theme's material. */
  effects: Effect[];
}

// Each theme colors every library sound with its own space and colour, so
// switching a theme changes what you hear, not only the cue lookup.
const THEME_COLOR: Record<string, ThemeColor> = {
  glass: { gain: 1, room: 1, effects: [] },
  wood: {
    gain: 1.02,
    room: 1.1,
    effects: [reverb({ decay: 0.45, damping: 0.78, tone: 2600, mix: 0.14 })],
  },
  synth: {
    gain: 1,
    room: 1.15,
    effects: [echo({ time: 0.16, feedback: 0.35, tone: 3400, mix: 0.22 }), saturate({ drive: 1.4, tone: 3600 })],
  },
  minimal: { gain: 0.9, room: 0.35, effects: [] },
  soft: {
    gain: 1,
    room: 1.3,
    effects: [reverb({ decay: 0.8, damping: 0.85, tone: 2200, mix: 0.2 })],
  },
  arcade: {
    gain: 1.12,
    room: 0.6,
    effects: [saturate({ drive: 3.5, tone: 5000 })],
  },
  mechanical: {
    gain: 1.06,
    room: 0.65,
    effects: [saturate({ drive: 2.2, tone: 1500 })],
  },
  organic: {
    gain: 1,
    room: 1.25,
    effects: [reverb({ decay: 0.9, damping: 0.55, tone: 2000, mix: 0.22 })],
  },
  dreamy: {
    gain: 0.95,
    room: 1.7,
    effects: [hall({ mix: 0.34 })],
  },
  scifi: {
    gain: 1.04,
    room: 1.5,
    effects: [echo({ time: 0.085, feedback: 0.48, tone: 5200, mix: 0.26 }), hall({ mix: 0.14 })],
  },
};

const cache = new Map<string, Cue>();

/** Returns the library sound rebuilt with the chosen theme's gain, room and effects. */
export function themedSound(name: SoundName, theme: string): Cue {
  const key = `${name}:${theme}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const base = sounds[name];
  const color = THEME_COLOR[theme] ?? THEME_COLOR.glass;
  const cue = defineCue({
    layers: base.layers,
    gain: base.gain * (color?.gain ?? 1),
    room: base.room * (color?.room ?? 1),
    retrigger: base.retrigger,
    minInterval: base.minInterval,
    ...(base.vary ? { vary: base.vary } : {}),
    effects: [...base.effects, ...(color?.effects ?? [])],
  });
  cache.set(key, cue);
  return cue;
}

/** Plays a library sound by name with every PlayOptions field applied and working. */
export async function playSound(name: string, options: PlayOptions = {}): Promise<void> {
  if (EXTRA_BY_NAME.has(name)) {
    await playExtraSound(name, options);
    return;
  }
  // Unlock the audio context inside the click before the cue starts, so the
  // first press is never skipped while the browser wakes the context.
  await unlock();
  const theme = typeof options.theme === "string" ? options.theme : "glass";
  play(themedSound(name as SoundName, theme), { ...options, theme });
}

/** Plays a semantic cue (tap, success, ...) after unlocking the audio context. */
export async function playCue(cue: "tap" | "type" | "select" | "toggle" | "open" | "close" | "success" | "warning" | "error" | "notify" | "loading", options: PlayOptions = {}): Promise<void> {
  await unlock();
  play(cue, options);
}
