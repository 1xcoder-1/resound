import { defineTheme } from "../core/cue.js";
import { air, knock, thud, tick } from "../layers/kit.js";
import { noise } from "../layers/noise.js";
import { struck } from "../layers/struck.js";
import { tone } from "../layers/tone.js";

export const minimal = defineTheme({
  name: "minimal",
  space: null,
  cues: {
    tap: {
      gain: 1.4,
      vary: { pitch: 0.01, level: 0.08 },
      layers: [
        tick(4000, { peak: 0.12, decay: 0.004, from: "normal" }),
        knock(260, { decay: 0.016, peak: 0.1 }),
      ],
    },
    type: {
      gain: 1.6,
      minInterval: 0.035,
      vary: { pitch: 0.05, level: 0.15 },
      layers: [
        tick(3600, { decay: 0.004, peak: 0.14 }),
        knock(300, { decay: 0.018, peak: 0.1, from: "normal" }),
      ],
    },
    select: {
      gain: 1.5,
      vary: { pitch: 0.008, level: 0.06 },
      layers: [
        tick(3000, { q: 2, decay: 0.006, peak: 0.16, from: "normal" }),
        knock(360, { decay: 0.016, peak: 0.12 }),
      ],
    },
    toggle: {
      gain: 1.3,
      layers: [
        tick(2200, { q: 1.4, decay: 0.006, peak: 0.16 }),
        tick(3000, { q: 1.4, decay: 0.005, peak: 0.12, offset: 0.012, from: "normal" }),
      ],
    },
    open: {
      gain: 1.3,
      layers: [
        air(900, 2200, { attack: 0.02, decay: 0.12, peak: 0.08 }),
        tick(2800, { decay: 0.004, peak: 0.06, offset: 0.06, from: "normal" }),
      ],
    },
    close: {
      gain: 1.3,
      layers: [
        air(2200, 900, { attack: 0.01, decay: 0.12, peak: 0.08 }),
        tick(2000, { decay: 0.004, peak: 0.06, offset: 0.06, from: "normal" }),
      ],
    },
    success: {
      gain: 1.2,
      retrigger: "stack",
      layers: [
        tick(2600, { decay: 0.006, peak: 0.14 }),
        tick(3200, { decay: 0.006, peak: 0.12, offset: 0.07 }),
        tick(3900, { decay: 0.006, peak: 0.1, offset: 0.14, from: "normal" }),
      ],
    },
    warning: {
      gain: 1.3,
      layers: [
        tick(1800, { decay: 0.008, peak: 0.16 }),
        tick(1800, { decay: 0.008, peak: 0.12, offset: 0.12, from: "normal" }),
      ],
    },
    error: {
      gain: 1.3,
      layers: [
        thud(260, { decay: 0.04, peak: 0.18 }),
        tick(1400, { decay: 0.006, peak: 0.08, from: "normal" }),
      ],
    },
    notify: {
      gain: 1.25,
      retrigger: "stack",
      layers: [
        tick(3400, { decay: 0.006, peak: 0.14 }),
        tick(4200, { decay: 0.006, peak: 0.1, offset: 0.08, from: "normal" }),
      ],
    },
    loading: {
      gain: 1.3,
      minInterval: 0,
      layers: [
        tone({ frequency: 440, attack: 0.1, decay: 0.2, sustain: 0.6, release: 0.3, hold: 1.2, peak: 0.04, waveform: "sine" }),
        tone({ frequency: 660, detune: 3, attack: 0.15, decay: 0.2, sustain: 0.5, release: 0.3, hold: 1.2, peak: 0.025, from: "normal" }),
      ],
    },
  },
});
