import { defineTheme } from "../core/cue.js";
import { air, knock, thud, tick } from "../layers/kit.js";
import { noise } from "../layers/noise.js";
import { struck } from "../layers/struck.js";
import { tone } from "../layers/tone.js";

export const organic = defineTheme({
  name: "organic",
  space: null,
  cues: {
    tap: {
      gain: 1.2,
      vary: { pitch: 0.02, level: 0.12 },
      layers: [
        struck({ frequency: 392, material: "wood", decay: 0.1, peak: 0.1, hardness: 900, contact: 0.06 }),
        noise({ type: "bandpass", frequency: 1800, q: 0.8, attack: 0.01, decay: 0.06, peak: 0.05, color: "pink", from: "normal" }),
      ],
    },
    type: {
      gain: 1.3,
      minInterval: 0.035,
      vary: { pitch: 0.08, level: 0.2 },
      layers: [
        noise({ type: "bandpass", frequency: 2200, q: 1.2, attack: 0.002, decay: 0.012, peak: 0.12, color: "pink" }),
        noise({ type: "lowpass", frequency: 600, attack: 0.003, decay: 0.03, peak: 0.1, color: "brown", from: "normal" }),
        knock(190, { decay: 0.025, peak: 0.09, from: "strong" }),
      ],
    },
    select: {
      gain: 1.25,
      vary: { pitch: 0.015, level: 0.08 },
      layers: [
        struck({ frequency: 587, material: "wood", decay: 0.08, peak: 0.09, hardness: 800, contact: 0.05 }),
        noise({ type: "bandpass", frequency: 1400, q: 0.7, attack: 0.01, decay: 0.05, peak: 0.04, color: "pink", from: "normal" }),
      ],
    },
    toggle: {
      gain: 1.2,
      layers: [
        knock(220, { decay: 0.04, peak: 0.18 }),
        thud(160, { decay: 0.06, peak: 0.14, offset: 0.03, from: "normal" }),
      ],
    },
    open: {
      gain: 1.2,
      room: 1.4,
      layers: [
        air(300, 1400, { attack: 0.06, decay: 0.3, peak: 0.1, color: "brown" }),
        struck({ frequency: 440, material: "wood", decay: 0.3, peak: 0.06, offset: 0.08, hardness: 0, from: "normal" }),
      ],
    },
    close: {
      gain: 1.2,
      layers: [
        air(1400, 300, { attack: 0.02, decay: 0.25, peak: 0.1, color: "brown" }),
        thud(200, { decay: 0.07, peak: 0.2, offset: 0.05, from: "normal" }),
      ],
    },
    success: {
      gain: 1.15,
      room: 1.8,
      retrigger: "stack",
      layers: [
        struck({ frequency: 440, material: "wood", decay: 0.7, peak: 0.09, hardness: 900, contact: 0.05 }),
        struck({ frequency: 554, material: "wood", decay: 0.75, peak: 0.075, offset: 0.08, hardness: 0, from: "normal" }),
        struck({ frequency: 659, material: "wood", decay: 0.8, peak: 0.06, offset: 0.16, hardness: 0, from: "strong" }),
      ],
    },
    warning: {
      gain: 1.2,
      room: 1.4,
      layers: [
        struck({ frequency: 392, material: "wood", decay: 0.5, peak: 0.09, hardness: 900, contact: 0.05 }),
        struck({ frequency: 311, material: "wood", decay: 0.55, peak: 0.07, offset: 0.12, hardness: 0, from: "normal" }),
      ],
    },
    error: {
      gain: 1.2,
      layers: [
        struck({ frequency: 233, material: "wood", decay: 0.25, peak: 0.13, hardness: 700, contact: 0.07 }),
        struck({ frequency: 196, material: "wood", decay: 0.3, peak: 0.12, offset: 0.09, hardness: 0, from: "normal" }),
        thud(180, { decay: 0.07, peak: 0.18, from: "strong" }),
      ],
    },
    notify: {
      gain: 1.2,
      room: 2,
      retrigger: "stack",
      layers: [
        struck({ frequency: 880, material: "glass", decay: 0.9, peak: 0.05, hardness: 0, shimmer: 3 }),
        struck({ frequency: 659, material: "glass", decay: 1.0, peak: 0.04, offset: 0.09, hardness: 0, from: "normal" }),
      ],
    },
    loading: {
      gain: 1.2,
      room: 1.6,
      minInterval: 0,
      layers: [
        tone({ frequency: 165, waveform: "triangle", attack: 0.4, decay: 0.5, sustain: 0.7, release: 0.6, hold: 1.2, peak: 0.04, tremolo: { rate: 2.2, depth: 0.3 }, filter: { frequency: 800, q: 0.5 } }),
        noise({ color: "brown", type: "lowpass", frequency: 500, attack: 0.5, decay: 0.4, sustain: 0.8, release: 0.6, hold: 1.2, peak: 0.04, from: "normal" }),
      ],
    },
  },
});
