import { defineTheme } from "../core/cue.js";
import { echo } from "../effects/echo.js";
import { reverb } from "../effects/reverb.js";
import { air, knock, thud, tick } from "../layers/kit.js";
import { noise } from "../layers/noise.js";
import { struck } from "../layers/struck.js";
import { tone } from "../layers/tone.js";

const shimmer = echo({ time: 0.18, feedback: 0.35, tone: 3000, mix: 0.18 });

export const dreamy = defineTheme({
  name: "dreamy",
  space: reverb({ decay: 2.4, predelay: 0.04, damping: 0.3, tone: 6000, mix: 0.22 }),
  cues: {
    tap: {
      gain: 1.1,
      vary: { pitch: 0.015, level: 0.1 },
      layers: [
        struck({ frequency: 1568, material: "glass", decay: 0.35, peak: 0.05, hardness: 0, shimmer: 8 }),
        tone({ frequency: 1046, attack: 0.02, decay: 0.3, peak: 0.03, from: "normal" }),
      ],
    },
    type: {
      gain: 1.3,
      minInterval: 0.035,
      vary: { pitch: 0.05, level: 0.15 },
      layers: [
        tone({ frequency: 1320, waveform: "sine", attack: 0.01, decay: 0.08, peak: 0.06, filter: { frequency: 4000, q: 1 } }),
        tone({ frequency: 880, waveform: "sine", attack: 0.02, decay: 0.12, peak: 0.04, offset: 0.01, from: "normal" }),
      ],
    },
    select: {
      gain: 1.15,
      vary: { pitch: 0.01, level: 0.07 },
      layers: [
        struck({ frequency: 1175, material: "glass", decay: 0.2, peak: 0.05, hardness: 0, shimmer: 6 }),
        tone({ frequency: 880, attack: 0.015, decay: 0.15, peak: 0.03, from: "normal" }),
      ],
    },
    toggle: {
      gain: 1.1,
      layers: [
        tone({ frequency: 660, glideTo: 990, glideTime: 0.08, waveform: "sine", attack: 0.01, decay: 0.12, peak: 0.07 }),
        tone({ frequency: 330, attack: 0.02, decay: 0.18, peak: 0.04, offset: 0.04, from: "normal" }),
      ],
    },
    open: {
      gain: 1.15,
      room: 2,
      effects: [shimmer],
      layers: [
        air(400, 1800, { attack: 0.06, decay: 0.35, peak: 0.08, color: "pink" }),
        struck({ frequency: 880, material: "glass", decay: 0.5, peak: 0.045, offset: 0.08, hardness: 0, shimmer: 6, from: "normal" }),
      ],
    },
    close: {
      gain: 1.15,
      layers: [
        air(1800, 400, { attack: 0.02, decay: 0.3, peak: 0.08, color: "pink" }),
        tone({ frequency: 440, attack: 0.02, decay: 0.3, peak: 0.04, offset: 0.05, from: "normal" }),
      ],
    },
    success: {
      gain: 1.05,
      room: 2.2,
      retrigger: "stack",
      effects: [shimmer],
      layers: [
        struck({ frequency: 880, material: "glass", decay: 0.9, peak: 0.055, hardness: 0, shimmer: 7 }),
        struck({ frequency: 1318, material: "glass", decay: 1.0, peak: 0.045, offset: 0.09, hardness: 0, shimmer: 6, from: "normal" }),
        struck({ frequency: 1760, material: "glass", decay: 1.1, peak: 0.035, offset: 0.18, hardness: 0, from: "strong" }),
        tone({ frequency: 440, attack: 0.12, decay: 1.0, peak: 0.025, from: "strong" }),
      ],
    },
    warning: {
      gain: 1.1,
      room: 1.8,
      layers: [
        struck({ frequency: 660, material: "glass", decay: 0.6, peak: 0.06, hardness: 0, shimmer: 5 }),
        struck({ frequency: 660, material: "glass", decay: 0.65, peak: 0.045, offset: 0.14, hardness: 0, from: "normal" }),
      ],
    },
    error: {
      gain: 1.15,
      layers: [
        tone({ frequency: 220, waveform: "sine", attack: 0.02, decay: 0.3, peak: 0.09 }),
        tone({ frequency: 185, waveform: "sine", attack: 0.03, decay: 0.35, peak: 0.07, offset: 0.1, from: "normal" }),
        noise({ color: "pink", type: "lowpass", frequency: 600, attack: 0.02, decay: 0.15, peak: 0.04, from: "strong" }),
      ],
    },
    notify: {
      gain: 1.1,
      room: 2.4,
      retrigger: "stack",
      effects: [shimmer],
      layers: [
        struck({ frequency: 1760, material: "glass", decay: 1.3, peak: 0.05, hardness: 0, shimmer: 6 }),
        struck({ frequency: 2637, material: "glass", decay: 1.4, peak: 0.035, offset: 0.09, hardness: 0, from: "normal" }),
      ],
    },
    loading: {
      gain: 1.1,
      room: 2,
      minInterval: 0,
      layers: [
        tone({ frequency: 220, waveform: "sine", attack: 0.5, decay: 0.6, sustain: 0.7, release: 0.8, hold: 1.2, peak: 0.04, tremolo: { rate: 2.4, depth: 0.4 } }),
        tone({ frequency: 330, detune: 6, waveform: "sine", attack: 0.6, decay: 0.6, sustain: 0.6, release: 0.9, hold: 1.2, peak: 0.025, tremolo: { rate: 1.8, depth: 0.45 }, from: "normal" }),
      ],
    },
  },
});
