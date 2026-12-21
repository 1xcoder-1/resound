import { defineTheme } from "../core/cue.js";
import { air, knock, thud, tick } from "../layers/kit.js";
import { noise } from "../layers/noise.js";
import { struck } from "../layers/struck.js";
import { tone } from "../layers/tone.js";

export const soft = defineTheme({
  name: "soft",
  space: null,
  cues: {
    tap: {
      gain: 1.1,
      vary: { pitch: 0.012, level: 0.1 },
      layers: [
        struck({ frequency: 523, material: "marimba", decay: 0.12, peak: 0.09, hardness: 600, contact: 0.04 }),
        knock(220, { decay: 0.03, peak: 0.12, from: "normal" }),
      ],
    },
    type: {
      gain: 1.0,
      minInterval: 0.035,
      vary: { pitch: 0.06, level: 0.18 },
      layers: [
        noise({ type: "bandpass", frequency: 1800, q: 1.6, attack: 0.001, decay: 0.01, peak: 0.1, color: "pink" }),
        knock(180, { decay: 0.02, peak: 0.12, from: "normal" }),
        thud(160, { decay: 0.03, peak: 0.14, from: "strong" }),
      ],
    },
    select: {
      gain: 1.3,
      vary: { pitch: 0.008, level: 0.07 },
      layers: [
        struck({ frequency: 784, material: "marimba", decay: 0.1, peak: 0.09, hardness: 500, contact: 0.04, from: "normal" }),
        knock(200, { decay: 0.025, peak: 0.1 }),
      ],
    },
    toggle: {
      gain: 1.1,
      layers: [
        knock(240, { decay: 0.04, peak: 0.2 }),
        struck({ frequency: 392, material: "marimba", decay: 0.12, peak: 0.08, hardness: 0, offset: 0.03, from: "normal" }),
      ],
    },
    open: {
      gain: 1.1,
      room: 1.2,
      layers: [
        air(400, 1200, { attack: 0.05, decay: 0.25, peak: 0.09, color: "pink" }),
        struck({ frequency: 523, material: "marimba", decay: 0.3, peak: 0.06, offset: 0.06, hardness: 0, from: "normal" }),
      ],
    },
    close: {
      gain: 1.1,
      layers: [
        air(1200, 400, { attack: 0.02, decay: 0.2, peak: 0.09, color: "pink" }),
        thud(180, { decay: 0.06, peak: 0.18, offset: 0.04, from: "normal" }),
      ],
    },
    success: {
      gain: 1.05,
      room: 1.5,
      retrigger: "stack",
      layers: [
        struck({ frequency: 523, material: "marimba", decay: 0.7, peak: 0.09, hardness: 600, contact: 0.05 }),
        struck({ frequency: 659, material: "marimba", decay: 0.75, peak: 0.075, offset: 0.08, hardness: 0, from: "normal" }),
        struck({ frequency: 784, material: "marimba", decay: 0.8, peak: 0.06, offset: 0.16, hardness: 0, from: "strong" }),
      ],
    },
    warning: {
      gain: 1.1,
      room: 1.3,
      layers: [
        struck({ frequency: 440, material: "marimba", decay: 0.5, peak: 0.09, hardness: 600, contact: 0.05 }),
        struck({ frequency: 554, material: "marimba", decay: 0.5, peak: 0.07, offset: 0.12, hardness: 0, from: "normal" }),
      ],
    },
    error: {
      gain: 1.1,
      layers: [
        struck({ frequency: 261, material: "wood", decay: 0.25, peak: 0.13, hardness: 700, contact: 0.06 }),
        struck({ frequency: 207, material: "wood", decay: 0.3, peak: 0.12, offset: 0.09, hardness: 0, from: "normal" }),
        thud(200, { decay: 0.06, peak: 0.16, from: "strong" }),
      ],
    },
    notify: {
      gain: 1.15,
      room: 1.8,
      retrigger: "stack",
      layers: [
        struck({ frequency: 880, material: "marimba", decay: 0.9, peak: 0.06, hardness: 0, shimmer: 3 }),
        struck({ frequency: 1320, material: "marimba", decay: 1.0, peak: 0.045, offset: 0.09, hardness: 0, from: "normal" }),
      ],
    },
    loading: {
      gain: 1.1,
      room: 1.3,
      minInterval: 0,
      layers: [
        tone({ frequency: 220, waveform: "triangle", attack: 0.4, decay: 0.5, sustain: 0.7, release: 0.6, hold: 1.2, peak: 0.04, tremolo: { rate: 2.4, depth: 0.3 } }),
        tone({ frequency: 330, detune: -4, waveform: "triangle", attack: 0.5, decay: 0.5, sustain: 0.6, release: 0.7, hold: 1.2, peak: 0.025, from: "normal" }),
      ],
    },
  },
});
