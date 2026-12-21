import { defineTheme } from "../core/cue.js";
import { echo } from "../effects/echo.js";
import { reverb } from "../effects/reverb.js";
import { fm } from "../layers/fm.js";
import { air, knock, thud, tick } from "../layers/kit.js";
import { noise } from "../layers/noise.js";
import { tone } from "../layers/tone.js";

const shimmer = echo({ time: 0.12, feedback: 0.25, tone: 4000, mix: 0.1 });

export const scifi = defineTheme({
  name: "scifi",
  space: reverb({ decay: 1.2, predelay: 0.02, damping: 0.4, tone: 5000, mix: 0.12 }),
  cues: {
    tap: {
      gain: 1.4,
      vary: { pitch: 0.015, level: 0.1 },
      layers: [
        fm({ frequency: 1200, ratio: 2, index: 2, indexTo: 0.1, indexTime: 0.03, attack: 0.001, decay: 0.07, peak: 0.07 }),
        tick(5000, { decay: 0.003, peak: 0.08, from: "normal" }),
      ],
    },
    type: {
      gain: 1.5,
      minInterval: 0.035,
      vary: { pitch: 0.05, level: 0.18 },
      layers: [
        fm({ frequency: 900, ratio: 2, index: 1.5, indexTo: 0, indexTime: 0.015, attack: 0.001, decay: 0.02, peak: 0.06 }),
        noise({ type: "bandpass", frequency: 4500, q: 1, attack: 0.001, decay: 0.004, peak: 0.04, from: "normal" }),
      ],
    },
    select: {
      gain: 1.35,
      vary: { pitch: 0.01, level: 0.07 },
      layers: [
        fm({ frequency: 1320, ratio: 1.5, index: 1.5, indexTo: 0, indexTime: 0.025, attack: 0.001, decay: 0.05, peak: 0.06 }),
        fm({ frequency: 660, ratio: 2, index: 1, indexTo: 0, indexTime: 0.03, attack: 0.001, decay: 0.07, peak: 0.04, from: "normal" }),
      ],
    },
    toggle: {
      gain: 1.35,
      layers: [
        fm({ frequency: 700, ratio: 2, index: 1.8, indexTo: 0, indexTime: 0.03, attack: 0.001, decay: 0.05, peak: 0.06 }),
        fm({ frequency: 1050, ratio: 2, index: 1.2, indexTo: 0, indexTime: 0.02, attack: 0.001, decay: 0.04, peak: 0.04, offset: 0.03, from: "normal" }),
      ],
    },
    open: {
      gain: 1.3,
      effects: [shimmer],
      layers: [
        tone({ frequency: 330, glideTo: 990, glideTime: 0.16, waveform: "sawtooth", attack: 0.02, decay: 0.2, peak: 0.03, filter: { frequency: 800, glideTo: 4500, glideTime: 0.18, q: 3 } }),
        fm({ frequency: 1318, ratio: 2, index: 1.5, indexTo: 0, indexTime: 0.18, attack: 0.002, decay: 0.28, peak: 0.04, offset: 0.1, from: "normal" }),
      ],
    },
    close: {
      gain: 1.3,
      layers: [
        tone({ frequency: 990, glideTo: 330, glideTime: 0.14, waveform: "sawtooth", attack: 0.005, decay: 0.18, peak: 0.03, filter: { frequency: 4500, glideTo: 600, glideTime: 0.16, q: 3 } }),
        fm({ frequency: 220, ratio: 1, index: 2, indexTo: 0, indexTime: 0.06, attack: 0.001, decay: 0.12, peak: 0.06, offset: 0.08, from: "normal" }),
      ],
    },
    success: {
      gain: 1.2,
      room: 1.6,
      retrigger: "stack",
      effects: [shimmer],
      layers: [
        fm({ frequency: 1046, ratio: 3.5, index: 2.5, indexTo: 0.2, indexTime: 0.2, attack: 0.002, decay: 0.5, peak: 0.05 }),
        fm({ frequency: 1568, ratio: 3.5, index: 2.5, indexTo: 0.2, indexTime: 0.2, attack: 0.002, decay: 0.6, peak: 0.045, offset: 0.08, from: "normal" }),
        fm({ frequency: 2093, ratio: 3.5, index: 2, indexTo: 0.1, indexTime: 0.25, attack: 0.002, decay: 0.7, peak: 0.035, offset: 0.16, from: "strong" }),
      ],
    },
    warning: {
      gain: 1.25,
      effects: [shimmer],
      layers: [
        fm({ frequency: 740, ratio: 1.41, index: 2, indexTo: 0.3, indexTime: 0.18, attack: 0.002, decay: 0.35, peak: 0.06 }),
        fm({ frequency: 740, ratio: 1.41, index: 2, indexTo: 0.3, indexTime: 0.18, attack: 0.002, decay: 0.4, peak: 0.05, offset: 0.15, from: "normal" }),
      ],
    },
    error: {
      gain: 1.25,
      layers: [
        tone({ frequency: 196, glideTo: 174, glideTime: 0.1, waveform: "sawtooth", attack: 0.002, decay: 0.16, peak: 0.05, filter: { frequency: 1400, q: 1 } }),
        tone({ frequency: 147, glideTo: 131, glideTime: 0.15, waveform: "sawtooth", attack: 0.002, decay: 0.24, peak: 0.05, offset: 0.1, filter: { frequency: 1200, q: 1 }, from: "normal" }),
        noise({ type: "lowpass", frequency: 500, attack: 0.001, decay: 0.05, peak: 0.1, from: "strong" }),
      ],
    },
    notify: {
      gain: 1.25,
      room: 1.8,
      retrigger: "stack",
      effects: [shimmer],
      layers: [
        fm({ frequency: 1760, ratio: 1.4, index: 3, indexTo: 0.1, indexTime: 0.35, attack: 0.002, decay: 0.9, peak: 0.045 }),
        fm({ frequency: 2637, ratio: 1.4, index: 2, indexTo: 0.1, indexTime: 0.35, attack: 0.002, decay: 0.9, peak: 0.03, offset: 0.1, from: "normal" }),
      ],
    },
    loading: {
      gain: 1.25,
      minInterval: 0,
      layers: [
        fm({ frequency: 220, ratio: 1.5, index: 1.2, indexTo: 0.3, attack: 0.4, decay: 0.4, sustain: 0.7, release: 0.6, hold: 1.2, peak: 0.03, vibrato: { rate: 0.4, depth: 6 } }),
        fm({ frequency: 330, ratio: 1.5, index: 1.2, indexTo: 0.3, attack: 0.4, decay: 0.4, sustain: 0.6, release: 0.7, hold: 1.2, peak: 0.025, vibrato: { rate: 0.3, depth: 6 }, from: "normal" }),
      ],
    },
  },
});
