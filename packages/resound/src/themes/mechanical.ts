import { defineTheme } from "../core/cue.js";
import { air, knock, thud, tick } from "../layers/kit.js";
import { noise } from "../layers/noise.js";
import { struck } from "../layers/struck.js";
import { tone } from "../layers/tone.js";

export const mechanical = defineTheme({
  name: "mechanical",
  space: null,
  cues: {
    tap: {
      gain: 1.3,
      vary: { pitch: 0.01, level: 0.08 },
      layers: [
        tick(5000, { q: 4, decay: 0.004, peak: 0.16 }),
        struck({ frequency: 1200, material: "metal", decay: 0.08, peak: 0.06, hardness: 4000, contact: 0.06 }),
        knock(280, { decay: 0.018, peak: 0.12, from: "normal" }),
      ],
    },
    type: {
      gain: 1.5,
      minInterval: 0.035,
      vary: { pitch: 0.04, level: 0.15 },
      layers: [
        tick(4200, { q: 3, decay: 0.004, peak: 0.14 }),
        tick(1800, { q: 2, decay: 0.006, peak: 0.08, offset: 0.004, from: "normal" }),
        knock(240, { decay: 0.016, peak: 0.1, from: "strong" }),
      ],
    },
    select: {
      gain: 1.3,
      vary: { pitch: 0.006, level: 0.06 },
      layers: [
        struck({ frequency: 1400, material: "metal", decay: 0.06, peak: 0.07, hardness: 3500, contact: 0.05 }),
        tick(2600, { q: 2, decay: 0.005, peak: 0.1, from: "normal" }),
      ],
    },
    toggle: {
      gain: 1.3,
      layers: [
        struck({ frequency: 900, material: "metal", decay: 0.05, peak: 0.1, hardness: 3000, contact: 0.06 }),
        tick(3200, { q: 2, decay: 0.004, peak: 0.12, offset: 0.01, from: "normal" }),
      ],
    },
    open: {
      gain: 1.3,
      layers: [
        air(800, 2600, { attack: 0.02, decay: 0.14, peak: 0.07, color: "white" }),
        struck({ frequency: 1100, material: "metal", decay: 0.12, peak: 0.05, hardness: 2500, contact: 0.04, offset: 0.05, from: "normal" }),
      ],
    },
    close: {
      gain: 1.3,
      layers: [
        air(2600, 800, { attack: 0.01, decay: 0.14, peak: 0.07, color: "white" }),
        thud(260, { decay: 0.05, peak: 0.16, offset: 0.04, from: "normal" }),
      ],
    },
    success: {
      gain: 1.2,
      retrigger: "stack",
      layers: [
        struck({ frequency: 880, material: "metal", decay: 0.25, peak: 0.08, hardness: 3000, contact: 0.05 }),
        struck({ frequency: 1320, material: "metal", decay: 0.3, peak: 0.07, offset: 0.07, hardness: 3000, contact: 0.04, from: "normal" }),
        struck({ frequency: 1760, material: "metal", decay: 0.35, peak: 0.05, offset: 0.14, hardness: 0, from: "strong" }),
      ],
    },
    warning: {
      gain: 1.3,
      layers: [
        struck({ frequency: 700, material: "metal", decay: 0.2, peak: 0.09, hardness: 3000, contact: 0.05 }),
        struck({ frequency: 700, material: "metal", decay: 0.22, peak: 0.07, offset: 0.12, hardness: 3000, contact: 0.04, from: "normal" }),
      ],
    },
    error: {
      gain: 1.3,
      layers: [
        struck({ frequency: 300, material: "metal", decay: 0.18, peak: 0.12, hardness: 2000, contact: 0.06 }),
        struck({ frequency: 240, material: "metal", decay: 0.22, peak: 0.1, offset: 0.09, hardness: 0, from: "normal" }),
        thud(220, { decay: 0.06, peak: 0.18, from: "strong" }),
      ],
    },
    notify: {
      gain: 1.25,
      retrigger: "stack",
      layers: [
        struck({ frequency: 1568, material: "metal", decay: 0.6, peak: 0.06, hardness: 4000, contact: 0.04, shimmer: 4 }),
        struck({ frequency: 2352, material: "metal", decay: 0.7, peak: 0.04, offset: 0.08, hardness: 0, from: "normal" }),
      ],
    },
    loading: {
      gain: 1.3,
      minInterval: 0,
      layers: [
        tone({ frequency: 220, waveform: "sawtooth", attack: 0.25, decay: 0.4, sustain: 0.7, release: 0.5, hold: 1.2, peak: 0.04, filter: { frequency: 1200, q: 1 } }),
        tone({ frequency: 330, waveform: "sawtooth", detune: 5, attack: 0.35, decay: 0.4, sustain: 0.6, release: 0.6, hold: 1.2, peak: 0.03, filter: { frequency: 1500, q: 1 }, from: "normal" }),
      ],
    },
  },
});
