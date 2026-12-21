"use client";

import type { PlayOptions } from "@resound/resound";
import { EXTRA_BY_NAME } from "./catalog";
import { renderSound, type Tune } from "./render-sound";

// Each Resound theme colors the extra sounds through the recipe tune controls.
const THEME_TUNE: Record<string, Partial<Tune>> = {
  glass: {},
  wood: {
    tone: -0.35,
    space: 0.12,
    reverb: { mix: 0.2, decay: 0.5, tone: -0.3 },
  },
  synth: {
    tone: 0.15,
    punch: 0.25,
    echo: { mix: 0.22, time: 0.16, feedback: 0.32, tone: 0.1 },
    filter: { type: "lowpass", cutoff: 5200, resonance: 0.4 },
  },
  minimal: {
    tone: 0.2,
    space: -0.55,
    punch: 0.1,
    reverb: { mix: 0.04, decay: 0.3, tone: 0 },
  },
  soft: {
    tone: -0.2,
    space: 0.28,
    reverb: { mix: 0.32, decay: 0.85, tone: -0.1 },
  },
  arcade: {
    tone: 0.35,
    punch: 0.4,
    lofi: { bits: 6, rate: 9000, mix: 0.28 },
  },
  mechanical: {
    tone: -0.15,
    punch: 0.35,
    filter: { type: "lowpass", cutoff: 2800, resonance: 0.55 },
  },
  organic: {
    tone: -0.25,
    space: 0.22,
    reverb: { mix: 0.26, decay: 0.9, tone: -0.3 },
  },
  dreamy: {
    space: 0.48,
    reverb: { mix: 0.42, decay: 1.8, tone: 0.1 },
    chorus: { mix: 0.35, rate: 0.6, depth: 0.5 },
  },
  scifi: {
    tone: 0.25,
    space: 0.3,
    echo: { mix: 0.28, time: 0.09, feedback: 0.45, tone: 0.3 },
  },
};

const renders = new Map<string, Promise<AudioBuffer>>();
let context: AudioContext | null = null;

function getContext(): AudioContext {
  if (!context) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    context = new Ctor({ latencyHint: "interactive" });
  }
  return context;
}

function tuneFor(options: PlayOptions): Tune {
  const theme = typeof options.theme === "string" ? options.theme : "glass";
  const emphasis = options.emphasis ?? "normal";
  const base = THEME_TUNE[theme] ?? THEME_TUNE.glass;
  const tune: Tune = { ...base };
  if (typeof options.pitch === "number") tune.pitch = options.pitch;
  if (typeof options.stretch === "number") tune.length = options.stretch;
  if (emphasis === "subtle") {
    tune.punch = (tune.punch ?? 0) - 0.3;
    tune.tone = (tune.tone ?? 0) - 0.1;
    tune.volume = -2;
  } else if (emphasis === "strong") {
    tune.punch = (tune.punch ?? 0) + 0.35;
    tune.tone = (tune.tone ?? 0) + 0.15;
    tune.volume = 2.5;
  }
  return tune;
}

function renderExtra(name: string, tune: Tune, sampleRate: number): Promise<AudioBuffer> {
  const key = `${name}:${sampleRate}:${JSON.stringify(tune)}`;
  const cached = renders.get(key);
  if (cached) return cached;
  const sound = EXTRA_BY_NAME.get(name);
  if (!sound) return Promise.reject(new Error(`Unknown sound: ${name}`));
  const pending = renderSound(sound.recipe, tune, { sampleRate });
  renders.set(key, pending);
  if (renders.size > 80) {
    const oldest = renders.keys().next().value;
    if (oldest !== undefined) renders.delete(oldest);
  }
  pending.catch(() => renders.delete(key));
  return pending;
}

/** Renders and plays an extra recipe sound with Resound PlayOptions applied. */
export async function playExtraSound(name: string, options: PlayOptions = {}): Promise<void> {
  const audio = getContext();
  if (audio.state === "suspended") await audio.resume();
  const tune = tuneFor(options);
  const buffer = await renderExtra(name, tune, audio.sampleRate);

  const source = audio.createBufferSource();
  source.buffer = buffer;
  if (typeof options.stretch === "number") {
    // The tune length already stretches the render; the buffer plays at normal speed.
  }

  const gain = audio.createGain();
  gain.gain.value = typeof options.volume === "number" ? Math.max(0, Math.min(1, options.volume)) : 1;

  const panner = audio.createStereoPanner();
  panner.pan.value = typeof options.pan === "number" ? Math.max(-1, Math.min(1, options.pan)) : 0;

  source.connect(gain);
  gain.connect(panner);
  panner.connect(audio.destination);

  const start = audio.currentTime + Math.max(0, options.delay ?? 0) + 0.005;
  source.start(start);
}
