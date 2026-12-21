import { defineTheme } from "../core/cue.js";
import { air, knock, thud, tick } from "../layers/kit.js";
import { noise } from "../layers/noise.js";
import { struck } from "../layers/struck.js";
import { tone } from "../layers/tone.js";

export const arcade = defineTheme({
  name: "arcade",
  space: null,
  cues: {
    tap: {
      gain: 1.5,
      vary: { pitch: 0.03, level: 0.15 },
      layers: [
        tone({ frequency: 880, waveform: "square", attack: 0.001, decay: 0.06, peak: 0.12, filter: { frequency: 4000, q: 2 } }),
        knock(260, { decay: 0.02, peak: 0.14, from: "normal" }),
      ],
    },
    type: {
      gain: 1.6,
      minInterval: 0.035,
      vary: { pitch: 0.08, level: 0.2 },
      layers: [
        tone({ frequency: 660, waveform: "square", attack: 0.001, decay: 0.025, peak: 0.1, filter: { frequency: 3000, q: 2 } }),
        tone({ frequency: 330, waveform: "square", attack: 0.001, decay: 0.03, peak: 0.08, offset: 0.005, from: "normal" }),
      ],
    },
    select: {
      gain: 1.5,
      vary: { pitch: 0.02, level: 0.1 },
      layers: [
        tone({ frequency: 1046, waveform: "square", attack: 0.001, decay: 0.05, peak: 0.12, filter: { frequency: 5000, q: 2 } }),
        knock(300, { decay: 0.02, peak: 0.1, from: "normal" }),
      ],
    },
    toggle: {
      gain: 1.5,
      layers: [
        tone({ frequency: 523, glideTo: 784, glideTime: 0.04, waveform: "square", attack: 0.001, decay: 0.06, peak: 0.1, filter: { frequency: 3500, q: 2 } }),
        tone({ frequency: 262, attack: 0.001, decay: 0.06, peak: 0.1, offset: 0.03, from: "normal" }),
      ],
    },
    open: {
      gain: 1.4,
      layers: [
        air(600, 2400, { attack: 0.02, decay: 0.16, peak: 0.1, color: "white" }),
        tone({ frequency: 523, waveform: "square", attack: 0.01, decay: 0.12, peak: 0.08, offset: 0.05, from: "normal" }),
      ],
    },
    close: {
      gain: 1.4,
      layers: [
        air(2400, 600, { attack: 0.01, decay: 0.16, peak: 0.1, color: "white" }),
        tone({ frequency: 330, waveform: "square", attack: 0.01, decay: 0.12, peak: 0.08, offset: 0.05, from: "normal" }),
      ],
    },
    success: {
      gain: 1.3,
      retrigger: "stack",
      layers: [
        tone({ frequency: 523, waveform: "square", attack: 0.002, decay: 0.12, peak: 0.12, filter: { frequency: 4000, q: 2 } }),
        tone({ frequency: 659, waveform: "square", attack: 0.002, decay: 0.12, peak: 0.11, offset: 0.08, filter: { frequency: 4000, q: 2 } }),
        tone({ frequency: 784, waveform: "square", attack: 0.002, decay: 0.14, peak: 0.1, offset: 0.16, filter: { frequency: 4000, q: 2 }, from: "normal" }),
        tone({ frequency: 1046, waveform: "square", attack: 0.002, decay: 0.2, peak: 0.09, offset: 0.24, from: "strong" }),
      ],
    },
    warning: {
      gain: 1.4,
      layers: [
        tone({ frequency: 440, waveform: "square", attack: 0.002, decay: 0.12, peak: 0.12, filter: { frequency: 3000, q: 2 } }),
        tone({ frequency: 440, waveform: "square", attack: 0.002, decay: 0.12, peak: 0.1, offset: 0.14, filter: { frequency: 3000, q: 2 }, from: "normal" }),
      ],
    },
    error: {
      gain: 1.4,
      layers: [
        tone({ frequency: 220, waveform: "square", attack: 0.002, decay: 0.14, peak: 0.14, filter: { frequency: 1800, q: 2 } }),
        tone({ frequency: 185, waveform: "square", attack: 0.002, decay: 0.16, peak: 0.12, offset: 0.1, filter: { frequency: 1600, q: 2 }, from: "normal" }),
        thud(260, { decay: 0.05, peak: 0.16, from: "strong" }),
      ],
    },
    notify: {
      gain: 1.35,
      retrigger: "stack",
      layers: [
        tone({ frequency: 1318, waveform: "square", attack: 0.002, decay: 0.18, peak: 0.1, filter: { frequency: 5000, q: 2 } }),
        tone({ frequency: 1976, waveform: "square", attack: 0.002, decay: 0.18, peak: 0.08, offset: 0.08, filter: { frequency: 5000, q: 2 }, from: "normal" }),
      ],
    },
    loading: {
      gain: 1.4,
      minInterval: 0,
      layers: [
        tone({ frequency: 220, waveform: "square", attack: 0.3, decay: 0.4, sustain: 0.7, release: 0.5, hold: 1.2, peak: 0.06, vibrato: { rate: 4, depth: 8 }, filter: { frequency: 2000, q: 2 } }),
        tone({ frequency: 330, waveform: "square", detune: 6, attack: 0.4, decay: 0.4, sustain: 0.6, release: 0.6, hold: 1.2, peak: 0.04, vibrato: { rate: 3, depth: 8 }, from: "normal" }),
      ],
    },
  },
});
