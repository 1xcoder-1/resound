import { defineCue } from "./core/cue.js";
import type { Cue, CueDefinition } from "./core/types.js";
import { echo, hall, room, saturate } from "./effects/index.js";
import { fm, type FmOptions } from "./layers/fm.js";
import { click, knock, thud, tick } from "./layers/kit.js";
import { noise, type NoiseOptions } from "./layers/noise.js";
import { struck, type StruckOptions } from "./layers/struck.js";
import { tone, type ToneOptions } from "./layers/tone.js";

const cue = (definition: CueDefinition): Cue => defineCue(definition);

const softRoom = room({ mix: 0.12 });
const wideHall = hall({ mix: 0.26 });
const slap = echo({ time: 0.12, feedback: 0.3, mix: 0.16 });
const drive = saturate({ drive: 3, tone: 2800 });

const toneNote = (frequency: number, decay: number, peak: number, extra: Partial<ToneOptions> = {}) =>
  tone({ frequency, decay, peak, ...extra });
const glideNote = (from: number, to: number, decay: number, peak: number, extra: Partial<ToneOptions> = {}) =>
  tone({ frequency: from, glideTo: to, attack: 0.003, decay, peak, ...extra });
const fmNote = (frequency: number, decay: number, peak: number, extra: Partial<FmOptions> = {}) =>
  fm({ frequency, ratio: 2, index: 2, indexTo: 0.1, indexTime: 0.05, attack: 0.002, decay, peak, ...extra });
const noiseBurst = (frequency: number, decay: number, peak: number, extra: Partial<NoiseOptions> = {}) =>
  noise({ type: "bandpass", q: 1.4, frequency, attack: 0.001, decay, peak, ...extra });
const sweepNoise = (from: number, to: number, decay: number, peak: number, extra: Partial<NoiseOptions> = {}) =>
  noise({
    type: "bandpass",
    q: 1.2,
    color: "pink",
    frequency: from,
    glideTo: to,
    glideTime: 0.01 + decay,
    attack: 0.01,
    decay,
    peak,
    ...extra,
  });
const glassNote = (frequency: number, decay: number, peak: number, extra: Partial<StruckOptions> = {}) =>
  struck({ frequency, material: "glass", decay, peak, hardness: 1800, contact: 0.04, ...extra });
const woodNote = (frequency: number, decay: number, peak: number, extra: Partial<StruckOptions> = {}) =>
  struck({ frequency, material: "wood", decay, peak, hardness: 1200, contact: 0.05, ...extra });
const marimbaNote = (frequency: number, decay: number, peak: number, extra: Partial<StruckOptions> = {}) =>
  struck({ frequency, material: "marimba", decay, peak, hardness: 1200, contact: 0.05, ...extra });
const bellNote = (frequency: number, decay: number, peak: number, extra: Partial<StruckOptions> = {}) =>
  struck({ frequency, material: "bell", decay, peak, hardness: 0, ...extra });
const metalNote = (frequency: number, decay: number, peak: number, extra: Partial<StruckOptions> = {}) =>
  struck({ frequency, material: "metal", decay, peak, hardness: 0, ...extra });

export const sounds = {
  // Buttons and taps
  softTap: cue({
    gain: 1.1,
    vary: { pitch: 0.015, level: 0.12 },
    layers: [
      tick(4200, { peak: 0.1, from: "normal" }),
      knock(310, { decay: 0.028, peak: 0.18 }),
      glassNote(880, 0.14, 0.045, { hardness: 0 }),
    ],
  }),
  crispClick: cue({
    gain: 1.2,
    vary: { pitch: 0.02, level: 0.15 },
    layers: [
      click(2800, { peak: 0.22, decay: 0.006 }),
      knock(240, { decay: 0.02, peak: 0.16 }),
      noiseBurst(5200, 0.004, 0.06, { q: 2, from: "normal" }),
    ],
  }),
  woodTap: cue({
    gain: 1.15,
    layers: [
      woodNote(520, 0.08, 0.12, { hardness: 1400, contact: 0.06 }),
      knock(230, { decay: 0.03, peak: 0.14 }),
      woodNote(260, 0.12, 0.08, { hardness: 0, from: "strong" }),
    ],
  }),
  glassTap: cue({
    gain: 1.2,
    layers: [
      click(3600, { peak: 0.14 }),
      glassNote(1175, 0.2, 0.06, { shimmer: 6 }),
      knock(280, { decay: 0.025, peak: 0.12, from: "normal" }),
    ],
  }),
  feltTap: cue({
    gain: 1.25,
    layers: [
      thud(420, { decay: 0.05, peak: 0.26 }),
      knock(180, { decay: 0.04, peak: 0.14, from: "normal" }),
    ],
  }),
  bubbleTap: cue({
    gain: 1.25,
    layers: [
      glideNote(360, 720, 0.1, 0.14),
      knock(220, { decay: 0.02, peak: 0.08, from: "normal" }),
    ],
  }),
  deepKnock: cue({
    gain: 1.3,
    layers: [
      knock(130, { decay: 0.09, peak: 0.3 }),
      thud(180, { decay: 0.07, peak: 0.2, from: "normal" }),
      tick(1800, { decay: 0.006, peak: 0.06, from: "strong" }),
    ],
  }),
  plasticClick: cue({
    gain: 1.25,
    layers: [
      click(3400, { peak: 0.2, q: 5 }),
      knock(360, { decay: 0.02, peak: 0.14 }),
      noiseBurst(1600, 0.03, 0.08, { q: 2, from: "normal" }),
    ],
  }),
  ceramicTap: cue({
    gain: 1.3,
    layers: [
      metalNote(1850, 0.16, 0.045),
      click(4400, { peak: 0.15 }),
      knock(300, { decay: 0.02, peak: 0.1, from: "normal" }),
    ],
  }),
  tinyTick: cue({
    gain: 1.6,
    layers: [
      tick(5200, { decay: 0.004, peak: 0.2 }),
      knock(420, { decay: 0.014, peak: 0.08, from: "normal" }),
    ],
  }),

  // Hover and movement
  hoverTint: cue({
    gain: 1.5,
    layers: [
      noiseBurst(2200, 0.03, 0.05, { q: 0.8, color: "pink" }),
      toneNote(1320, 0.08, 0.02, { attack: 0.01 }),
    ],
  }),
  hoverRise: cue({
    gain: 1.4,
    layers: [
      glideNote(420, 680, 0.1, 0.05, { attack: 0.02 }),
      noiseBurst(1800, 0.09, 0.03, { q: 0.8 }),
    ],
  }),
  swish: cue({
    gain: 1.2,
    layers: [
      sweepNoise(900, 3200, 0.16, 0.14),
      toneNote(660, 0.1, 0.02, { attack: 0.02, from: "strong" }),
    ],
  }),
  whooshUp: cue({
    gain: 1.15,
    layers: [
      sweepNoise(300, 2800, 0.3, 0.16, { q: 1 }),
      noiseBurst(5200, 0.08, 0.05, { from: "normal" }),
    ],
  }),
  whooshDown: cue({
    gain: 1.15,
    layers: [sweepNoise(2800, 300, 0.28, 0.15, { q: 1 })],
  }),
  slideIn: cue({
    gain: 1.3,
    layers: [
      sweepNoise(600, 1900, 0.14, 0.1),
      knock(260, { decay: 0.03, peak: 0.14, offset: 0.09 }),
      glassNote(990, 0.14, 0.03, { offset: 0.09, hardness: 0, from: "normal" }),
    ],
  }),
  slideOut: cue({
    gain: 1.3,
    layers: [
      sweepNoise(1900, 520, 0.15, 0.1),
      knock(200, { decay: 0.04, peak: 0.14, offset: 0.08, from: "normal" }),
    ],
  }),
  pageTurn: cue({
    gain: 1.2,
    layers: [
      sweepNoise(1200, 4200, 0.22, 0.13, { q: 0.8 }),
      noiseBurst(2600, 0.05, 0.04, { offset: 0.05, from: "normal" }),
    ],
  }),
  dragLift: cue({
    gain: 1.35,
    layers: [
      glideNote(240, 420, 0.09, 0.08, { attack: 0.01 }),
      noiseBurst(1400, 0.06, 0.04, { q: 0.7, from: "normal" }),
    ],
  }),
  dragDrop: cue({
    gain: 1.35,
    layers: [
      glideNote(420, 200, 0.08, 0.1),
      thud(300, { decay: 0.05, peak: 0.22, offset: 0.05 }),
      knock(210, { decay: 0.03, peak: 0.1, offset: 0.05, from: "normal" }),
    ],
  }),
  snapIn: cue({
    gain: 1.4,
    layers: [
      glideNote(300, 520, 0.05, 0.1),
      click(3000, { peak: 0.16, offset: 0.045 }),
      knock(240, { decay: 0.025, peak: 0.12, offset: 0.045, from: "normal" }),
    ],
  }),
  whooshSoft: cue({
    gain: 1.4,
    layers: [sweepNoise(500, 1400, 0.22, 0.08, { q: 0.6, color: "brown" })],
  }),

  // Toggles and selection
  toggleOn: cue({
    gain: 1.15,
    layers: [
      tick(1830, { q: 1.6, decay: 0.015, peak: 0.2 }),
      knock(330, { decay: 0.034, peak: 0.24 }),
      glassNote(1320, 0.14, 0.04, { offset: 0.03, hardness: 0, from: "normal" }),
    ],
  }),
  toggleOff: cue({
    gain: 1.15,
    layers: [
      tick(1400, { q: 1.6, decay: 0.016, peak: 0.2 }),
      knock(230, { decay: 0.04, peak: 0.24 }),
      thud(160, { decay: 0.04, peak: 0.14, offset: 0.03, from: "normal" }),
    ],
  }),
  checkboxTick: cue({
    gain: 1.5,
    layers: [
      tick(3200, { decay: 0.008, peak: 0.2 }),
      knock(400, { decay: 0.02, peak: 0.12 }),
    ],
  }),
  sliderNotch: cue({
    gain: 1.6,
    layers: [
      tick(2400, { q: 2.4, decay: 0.007, peak: 0.18 }),
      knock(360, { decay: 0.016, peak: 0.1 }),
    ],
  }),
  sliderRelease: cue({
    gain: 1.3,
    layers: [
      glideNote(520, 400, 0.06, 0.08),
      knock(280, { decay: 0.03, peak: 0.14, offset: 0.03 }),
      tick(2600, { decay: 0.006, peak: 0.08, offset: 0.03, from: "normal" }),
    ],
  }),
  switchClick: cue({
    gain: 1.3,
    layers: [
      click(2600, { peak: 0.2, q: 4 }),
      knock(250, { decay: 0.03, peak: 0.2 }),
      click(1800, { peak: 0.1, offset: 0.02, from: "normal" }),
    ],
  }),
  tabSwitch: cue({
    gain: 1.4,
    layers: [
      tick(2800, { decay: 0.008, peak: 0.14 }),
      knock(420, { decay: 0.02, peak: 0.12 }),
      glassNote(1046, 0.1, 0.025, { hardness: 0, offset: 0.01, from: "normal" }),
    ],
  }),
  radioPick: cue({
    gain: 1.5,
    layers: [
      knock(360, { decay: 0.024, peak: 0.18 }),
      glassNote(1175, 0.12, 0.03, { hardness: 0, offset: 0.02 }),
      tick(3400, { decay: 0.006, peak: 0.1, from: "normal" }),
    ],
  }),
  lockClick: cue({
    gain: 1.2,
    layers: [
      click(2200, { peak: 0.24, q: 6 }),
      knock(190, { decay: 0.04, peak: 0.2 }),
      tick(1600, { decay: 0.01, peak: 0.08, offset: 0.025, from: "normal" }),
    ],
  }),
  keySwitch: cue({
    gain: 1.3,
    layers: [
      knock(290, { decay: 0.022, peak: 0.16 }),
      tick(3800, { decay: 0.005, peak: 0.12 }),
      knock(210, { decay: 0.03, peak: 0.1, offset: 0.03, from: "normal" }),
    ],
  }),

  // Confirmation and completion
  successChime: cue({
    gain: 1.1,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      bellNote(1046.5, 0.7, 0.06),
      bellNote(1568, 0.8, 0.05, { offset: 0.075 }),
      bellNote(2093, 0.9, 0.035, { offset: 0.15, from: "strong" }),
      toneNote(523.25, 0.9, 0.025, { attack: 0.04, from: "strong" }),
    ],
  }),
  doubleTick: cue({
    gain: 1.5,
    layers: [
      tick(3000, { decay: 0.008, peak: 0.2 }),
      tick(3600, { decay: 0.008, peak: 0.18, offset: 0.07 }),
    ],
  }),
  saved: cue({
    gain: 1.25,
    room: 1.6,
    layers: [
      woodNote(659, 0.2, 0.09),
      woodNote(880, 0.28, 0.08, { offset: 0.08 }),
      glassNote(1318, 0.35, 0.03, { offset: 0.08, hardness: 0, from: "normal" }),
    ],
  }),
  doneCheck: cue({
    gain: 1.3,
    room: 1.5,
    layers: [
      glassNote(880, 0.3, 0.07),
      glassNote(1175, 0.4, 0.06, { offset: 0.07 }),
      glassNote(1760, 0.5, 0.035, { offset: 0.14, hardness: 0, from: "strong" }),
    ],
  }),
  approved: cue({
    gain: 1.2,
    room: 2,
    layers: [
      marimbaNote(659, 0.4, 0.1),
      marimbaNote(880, 0.45, 0.08, { offset: 0.08 }),
      marimbaNote(1318, 0.6, 0.05, { offset: 0.16, hardness: 0, from: "strong" }),
    ],
  }),
  copied: cue({
    gain: 1.4,
    layers: [
      tick(3600, { decay: 0.006, peak: 0.16 }),
      knock(480, { decay: 0.018, peak: 0.14 }),
      glassNote(1760, 0.1, 0.03, { offset: 0.02, hardness: 0, from: "normal" }),
    ],
  }),
  sent: cue({
    gain: 1.25,
    layers: [
      sweepNoise(1200, 3600, 0.14, 0.1),
      toneNote(880, 0.16, 0.05, { attack: 0.01 }),
      glassNote(1318, 0.2, 0.03, { offset: 0.1, hardness: 0, from: "normal" }),
    ],
  }),
  ticked: cue({
    gain: 1.5,
    layers: [
      tick(3400, { decay: 0.006, peak: 0.18 }),
      knock(440, { decay: 0.016, peak: 0.1 }),
      glassNote(1480, 0.08, 0.02, { hardness: 0, offset: 0.015, from: "normal" }),
    ],
  }),
  twoBells: cue({
    gain: 1.15,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      bellNote(1318, 0.8, 0.05),
      bellNote(1760, 0.9, 0.045, { offset: 0.12 }),
      toneNote(659, 0.9, 0.02, { attack: 0.03, from: "strong" }),
    ],
  }),
  toastClink: cue({
    gain: 1.3,
    room: 1.6,
    layers: [
      glassNote(1568, 0.35, 0.06, { hardness: 0 }),
      glassNote(1568, 0.4, 0.045, { offset: 0.05, hardness: 0, shimmer: 8 }),
      click(4200, { peak: 0.08, from: "normal" }),
    ],
  }),
  sparkle: cue({
    gain: 1.3,
    room: 1.8,
    layers: [
      glassNote(2093, 0.4, 0.04, { hardness: 0 }),
      glassNote(2637, 0.45, 0.03, { offset: 0.04, hardness: 0 }),
      glassNote(3136, 0.5, 0.025, { offset: 0.08, hardness: 0 }),
      glassNote(3520, 0.55, 0.02, { offset: 0.12, hardness: 0, from: "strong" }),
    ],
  }),
  confetti: cue({
    gain: 1.2,
    room: 1.8,
    retrigger: "stack",
    layers: [
      noiseBurst(3200, 0.06, 0.1, { q: 0.8 }),
      fmNote(1320, 0.18, 0.045, { ratio: 2, index: 1.5 }),
      fmNote(1760, 0.2, 0.04, { ratio: 2, index: 1.2, offset: 0.05 }),
      fmNote(2093, 0.22, 0.03, { ratio: 2, index: 1, offset: 0.1, from: "normal" }),
    ],
  }),

  // Errors and warnings
  softNo: cue({
    gain: 1.3,
    layers: [
      toneNote(220, 0.18, 0.08, { waveform: "triangle" }),
      toneNote(196, 0.22, 0.07, { offset: 0.1, waveform: "triangle" }),
      thud(260, { decay: 0.05, peak: 0.14, from: "normal" }),
    ],
  }),
  denied: cue({
    gain: 1.25,
    layers: [
      knock(190, { decay: 0.06, peak: 0.22 }),
      knock(190, { decay: 0.07, peak: 0.18, offset: 0.11 }),
      tick(1800, { decay: 0.01, peak: 0.05, from: "strong" }),
    ],
  }),
  wrongKey: cue({
    gain: 1.3,
    layers: [
      noiseBurst(900, 0.03, 0.14, { q: 1.2 }),
      knock(170, { decay: 0.05, peak: 0.18 }),
      toneNote(130, 0.16, 0.07, {
        waveform: "square",
        filter: { frequency: 900, q: 1 },
        from: "normal",
      }),
    ],
  }),
  lowFall: cue({
    gain: 1.25,
    effects: [drive],
    layers: [
      glideNote(320, 170, 0.26, 0.12, { waveform: "triangle" }),
      thud(180, { decay: 0.08, peak: 0.14, from: "normal" }),
    ],
  }),
  buzz: cue({
    gain: 1.3,
    layers: [
      toneNote(120, 0.22, 0.07, {
        waveform: "sawtooth",
        filter: { frequency: 850, q: 1 },
      }),
      toneNote(122, 0.22, 0.04, {
        waveform: "sawtooth",
        filter: { frequency: 850, q: 1 },
      }),
    ],
  }),
  warningBeep: cue({
    gain: 1.2,
    layers: [
      toneNote(740, 0.14, 0.07, { waveform: "triangle" }),
      toneNote(740, 0.16, 0.06, { offset: 0.17, waveform: "triangle" }),
      knock(370, { decay: 0.02, peak: 0.06, from: "normal" }),
    ],
  }),
  doubleBuzz: cue({
    gain: 1.3,
    effects: [drive],
    layers: [
      toneNote(110, 0.14, 0.06, {
        waveform: "sawtooth",
        filter: { frequency: 700, q: 1 },
      }),
      toneNote(110, 0.16, 0.055, {
        offset: 0.17,
        waveform: "sawtooth",
        filter: { frequency: 700, q: 1 },
      }),
    ],
  }),
  alertPing: cue({
    gain: 1.25,
    room: 1.6,
    layers: [
      bellNote(880, 0.5, 0.06),
      bellNote(880, 0.55, 0.045, { offset: 0.13 }),
      thud(300, { decay: 0.04, peak: 0.08, from: "normal" }),
    ],
  }),
  blocked: cue({
    gain: 1.3,
    layers: [
      thud(220, { decay: 0.07, peak: 0.26 }),
      knock(160, { decay: 0.05, peak: 0.16 }),
      click(1200, { peak: 0.12, offset: 0.01, from: "normal" }),
    ],
  }),
  retry: cue({
    gain: 1.35,
    layers: [
      glideNote(380, 560, 0.1, 0.07, { waveform: "triangle" }),
      tick(2600, { decay: 0.006, peak: 0.1, offset: 0.09, from: "normal" }),
    ],
  }),

  // Notifications
  ping: cue({
    gain: 1.25,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      glassNote(1760, 1, 0.05, { hardness: 0, shimmer: 5 }),
      glassNote(2637, 1.1, 0.03, { hardness: 0, offset: 0.08 }),
    ],
  }),
  marimbaPing: cue({
    gain: 1.3,
    room: 2,
    layers: [
      marimbaNote(880, 0.6, 0.1),
      marimbaNote(1318, 0.7, 0.07, { offset: 0.09 }),
      marimbaNote(1760, 0.8, 0.04, { offset: 0.18, hardness: 0, from: "strong" }),
    ],
  }),
  glassNote: cue({
    gain: 1.35,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      struck({ frequency: 1318, material: "glass", decay: 0.9, peak: 0.055, hardness: 0 }),
      struck({ frequency: 1976, material: "glass", decay: 1, peak: 0.035, hardness: 0, offset: 0.07 }),
      struck({ frequency: 659, material: "glass", decay: 1.1, peak: 0.03, hardness: 0, from: "strong" }),
    ],
  }),
  woodNote: cue({
    gain: 1.35,
    room: 1.5,
    layers: [
      struck({ frequency: 520, material: "wood", decay: 0.12, peak: 0.14, hardness: 1400, contact: 0.06 }),
      struck({ frequency: 780, material: "wood", decay: 0.16, peak: 0.09, hardness: 1400, contact: 0.05, offset: 0.09 }),
      struck({ frequency: 520, material: "wood", decay: 0.2, peak: 0.06, hardness: 0, offset: 0.18, from: "normal" }),
    ],
  }),
  deskBell: cue({
    gain: 1.2,
    room: 1.8,
    retrigger: "stack",
    layers: [
      bellNote(1568, 0.8, 0.06, { hardness: 2400, contact: 0.05 }),
      bellNote(3136, 0.6, 0.025, { offset: 0.01, from: "normal" }),
      knock(520, { decay: 0.02, peak: 0.07 }),
    ],
  }),
  message: cue({
    gain: 1.3,
    room: 1.8,
    layers: [
      fmNote(660, 0.3, 0.06, { ratio: 2, index: 1.5 }),
      fmNote(990, 0.35, 0.05, { ratio: 2, index: 1.5, offset: 0.09 }),
      glassNote(1980, 0.4, 0.025, { hardness: 0, offset: 0.09, from: "normal" }),
    ],
  }),
  mention: cue({
    gain: 1.3,
    room: 1.8,
    layers: [
      fmNote(880, 0.24, 0.06, { ratio: 1.5, index: 1.8 }),
      glassNote(1320, 0.3, 0.035, { hardness: 0, offset: 0.07 }),
    ],
  }),
  twoNoteHi: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      fmNote(784, 0.3, 0.055, { ratio: 2, index: 1.2, indexTo: 0 }),
      fmNote(1046, 0.45, 0.055, { ratio: 2, index: 1.2, indexTo: 0, offset: 0.1 }),
    ],
  }),
  bip: cue({
    gain: 1.5,
    layers: [
      toneNote(1480, 0.07, 0.1, { waveform: "triangle" }),
      knock(520, { decay: 0.014, peak: 0.05 }),
    ],
  }),
  chimeUp: cue({
    gain: 1.2,
    room: 2,
    layers: [
      bellNote(659, 0.4, 0.055),
      bellNote(880, 0.45, 0.05, { offset: 0.08 }),
      bellNote(1318, 0.6, 0.04, { offset: 0.16, from: "normal" }),
    ],
  }),

  // Typing, counters and inputs
  keyClick: cue({
    gain: 1.7,
    minInterval: 0.035,
    vary: { pitch: 0.07, level: 0.2 },
    layers: [
      noiseBurst(3900, 0.005, 0.08, { q: 1.4 }),
      noiseBurst(1550, 0.014, 0.3, { q: 3.5 }),
      knock(300, { decay: 0.022, peak: 0.22 }),
      noiseBurst(220, 0.03, 0.12, { q: 1.8, from: "normal" }),
    ],
  }),
  keySoft: cue({
    gain: 1.7,
    minInterval: 0.035,
    vary: { pitch: 0.06, level: 0.18 },
    layers: [
      noiseBurst(2600, 0.005, 0.05, { q: 1.2 }),
      noiseBurst(1100, 0.016, 0.22, { q: 2.5 }),
      knock(240, { decay: 0.024, peak: 0.14 }),
      thud(260, { decay: 0.035, peak: 0.2, from: "strong" }),
    ],
  }),
  enterKey: cue({
    gain: 1.4,
    layers: [
      knock(210, { decay: 0.04, peak: 0.24 }),
      tick(2400, { decay: 0.008, peak: 0.1 }),
      thud(320, { decay: 0.05, peak: 0.2, from: "normal" }),
    ],
  }),
  backspace: cue({
    gain: 1.5,
    minInterval: 0.04,
    vary: { pitch: 0.05, level: 0.15 },
    layers: [
      tick(2000, { decay: 0.01, peak: 0.14 }),
      knock(280, { decay: 0.024, peak: 0.14 }),
      thud(240, { decay: 0.03, peak: 0.12, from: "normal" }),
    ],
  }),
  typewriter: cue({
    gain: 1.3,
    minInterval: 0.05,
    vary: { pitch: 0.04, level: 0.18 },
    layers: [
      click(3000, { peak: 0.18, q: 3 }),
      knock(220, { decay: 0.03, peak: 0.2 }),
      noiseBurst(800, 0.03, 0.1, { q: 1, color: "pink", from: "normal" }),
    ],
  }),
  penClick: cue({
    gain: 1.5,
    layers: [
      tick(3600, { decay: 0.005, peak: 0.2 }),
      knock(480, { decay: 0.014, peak: 0.12 }),
      tick(2200, { decay: 0.01, peak: 0.1, offset: 0.012, from: "normal" }),
    ],
  }),
  penWrite: cue({
    gain: 1.4,
    minInterval: 0.06,
    vary: { pitch: 0.1, level: 0.25, time: 0.2 },
    layers: [
      noiseBurst(3200, 0.05, 0.06, { q: 0.7, color: "pink" }),
      noiseBurst(1400, 0.07, 0.035, { q: 0.8, color: "pink", offset: 0.02, from: "normal" }),
    ],
  }),
  digitRoll: cue({
    gain: 1.5,
    minInterval: 0.03,
    vary: { pitch: 0.04, level: 0.15 },
    layers: [
      tick(2800, { decay: 0.006, peak: 0.14 }),
      knock(380, { decay: 0.016, peak: 0.1 }),
    ],
  }),
  countTick: cue({
    gain: 1.6,
    minInterval: 0.03,
    layers: [
      tick(3600, { decay: 0.004, peak: 0.16 }),
      knock(520, { decay: 0.012, peak: 0.08 }),
    ],
  }),
  counterUp: cue({
    gain: 1.4,
    layers: [
      glideNote(620, 900, 0.07, 0.08, { attack: 0.002 }),
      tick(3200, { decay: 0.006, peak: 0.08, offset: 0.02, from: "normal" }),
    ],
  }),
  counterDown: cue({
    gain: 1.4,
    layers: [
      glideNote(900, 600, 0.08, 0.08, { attack: 0.002 }),
      tick(2600, { decay: 0.006, peak: 0.08, offset: 0.02, from: "normal" }),
    ],
  }),

  // AI and thinking
  promptSend: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      sweepNoise(800, 3600, 0.2, 0.1, { q: 0.9 }),
      fmNote(880, 0.22, 0.05, { ratio: 2, index: 1.8, indexTo: 0, offset: 0.06 }),
      glassNote(1760, 0.3, 0.03, { hardness: 0, offset: 0.1, from: "normal" }),
    ],
  }),
  thinking: cue({
    gain: 1.3,
    room: 1.6,
    layers: [
      fmNote(440, 0.22, 0.045, {
        ratio: 1.5,
        index: 1.2,
        indexTo: 0.2,
        vibrato: { rate: 6, depth: 5 },
      }),
      fmNote(554, 0.24, 0.04, {
        ratio: 1.5,
        index: 1.2,
        indexTo: 0.2,
        offset: 0.12,
        vibrato: { rate: 6, depth: 5 },
      }),
    ],
  }),
  deepThink: cue({
    gain: 1.25,
    room: 2,
    layers: [
      toneNote(196, 0.7, 0.07, {
        attack: 0.12,
        waveform: "triangle",
        vibrato: { rate: 4, depth: 6 },
      }),
      fmNote(392, 0.6, 0.035, {
        ratio: 1.5,
        index: 0.9,
        indexTo: 0.2,
        offset: 0.1,
        attack: 0.08,
      }),
      noiseBurst(700, 0.5, 0.025, { q: 0.6, color: "pink", attack: 0.2, from: "normal" }),
    ],
  }),
  answerReady: cue({
    gain: 1.2,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      bellNote(880, 0.5, 0.055),
      bellNote(1318, 0.55, 0.05, { offset: 0.09 }),
      bellNote(1760, 0.65, 0.04, { offset: 0.18, from: "normal" }),
      toneNote(440, 0.7, 0.025, { attack: 0.05, from: "strong" }),
    ],
  }),
  magic: cue({
    gain: 1.25,
    room: 2,
    effects: [slap],
    layers: [
      glassNote(1568, 0.3, 0.04, { hardness: 0 }),
      glassNote(2093, 0.35, 0.035, { offset: 0.05, hardness: 0 }),
      glassNote(2637, 0.4, 0.03, { offset: 0.1, hardness: 0 }),
      glassNote(3136, 0.5, 0.025, { offset: 0.15, hardness: 0, from: "strong" }),
    ],
  }),
  shimmerThink: cue({
    gain: 1.3,
    room: 2,
    layers: [
      fmNote(1046, 0.3, 0.035, { ratio: 3.5, index: 1.5, indexTo: 0.1 }),
      fmNote(1318, 0.35, 0.03, { ratio: 3.5, index: 1.5, indexTo: 0.1, offset: 0.08 }),
      fmNote(1568, 0.4, 0.025, { ratio: 3.5, index: 1.2, indexTo: 0.1, offset: 0.16, from: "normal" }),
    ],
  }),
  pondering: cue({
    gain: 1.3,
    layers: [
      fmNote(330, 0.3, 0.05, {
        ratio: 1.4,
        index: 1,
        indexTo: 0.3,
        attack: 0.03,
        vibrato: { rate: 5, depth: 4 },
      }),
      fmNote(392, 0.35, 0.045, {
        ratio: 1.4,
        index: 1,
        indexTo: 0.3,
        offset: 0.14,
        attack: 0.03,
        from: "normal",
      }),
    ],
  }),
  agentDone: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      fmNote(660, 0.25, 0.05, { ratio: 2, index: 1.4, indexTo: 0 }),
      glassNote(1320, 0.35, 0.035, { hardness: 0, offset: 0.08 }),
      glassNote(1980, 0.45, 0.025, { hardness: 0, offset: 0.16, from: "normal" }),
    ],
  }),
  answerBloom: cue({
    gain: 1.2,
    room: 2,
    layers: [
      toneNote(392, 0.8, 0.06, { attack: 0.15, waveform: "triangle" }),
      bellNote(784, 0.7, 0.045, { offset: 0.1 }),
      bellNote(1175, 0.8, 0.035, { offset: 0.2, from: "normal" }),
    ],
  }),
  typingDots: cue({
    gain: 1.5,
    layers: [
      tick(2800, { decay: 0.006, peak: 0.14 }),
      knock(360, { decay: 0.016, peak: 0.09, offset: 0.07 }),
      tick(3200, { decay: 0.006, peak: 0.12, offset: 0.14 }),
    ],
  }),

  // Celebration and social
  victory: cue({
    gain: 1.15,
    room: 2.2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      marimbaNote(523, 0.5, 0.1),
      marimbaNote(659, 0.5, 0.09, { offset: 0.08 }),
      marimbaNote(784, 0.55, 0.08, { offset: 0.16 }),
      marimbaNote(1046, 0.9, 0.08, { offset: 0.24 }),
      bellNote(2093, 0.8, 0.03, { offset: 0.24, from: "strong" }),
    ],
  }),
  levelUp: cue({
    gain: 1.2,
    room: 1.8,
    layers: [
      fmNote(523, 0.2, 0.06, { ratio: 2, index: 2, indexTo: 0 }),
      fmNote(659, 0.2, 0.06, { ratio: 2, index: 2, indexTo: 0, offset: 0.07 }),
      fmNote(784, 0.22, 0.055, { ratio: 2, index: 2, indexTo: 0, offset: 0.14 }),
      fmNote(1046, 0.5, 0.055, { ratio: 2, index: 1.8, indexTo: 0, offset: 0.21 }),
    ],
  }),
  youDidIt: cue({
    gain: 1.2,
    room: 2,
    effects: [softRoom],
    layers: [
      bellNote(784, 0.5, 0.06),
      bellNote(988, 0.55, 0.055, { offset: 0.1 }),
      bellNote(1175, 0.7, 0.05, { offset: 0.2 }),
      toneNote(392, 0.8, 0.025, { attack: 0.04, from: "strong" }),
    ],
  }),
  partyPopper: cue({
    gain: 1.15,
    room: 1.8,
    layers: [
      thud(420, { decay: 0.06, peak: 0.3 }),
      noiseBurst(2800, 0.12, 0.14, { q: 0.6 }),
      sweepNoise(1200, 5200, 0.3, 0.08, { offset: 0.02, from: "normal" }),
    ],
  }),
  champagne: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      glassNote(1568, 0.4, 0.06, { hardness: 0 }),
      glassNote(2093, 0.5, 0.045, { hardness: 0, offset: 0.03 }),
      noiseBurst(5200, 0.08, 0.06, { q: 0.8, offset: 0.02, from: "normal" }),
    ],
  }),
  star: cue({
    gain: 1.3,
    room: 2,
    layers: [
      glassNote(2093, 0.35, 0.045, { hardness: 0 }),
      glassNote(2637, 0.4, 0.035, { offset: 0.06, hardness: 0 }),
      glassNote(3520, 0.5, 0.025, { offset: 0.12, hardness: 0, from: "normal" }),
    ],
  }),
  likePop: cue({
    gain: 1.35,
    layers: [
      glideNote(280, 520, 0.08, 0.11),
      knock(240, { decay: 0.02, peak: 0.12 }),
      glassNote(880, 0.14, 0.03, { hardness: 0, offset: 0.04, from: "normal" }),
    ],
  }),
  heartFill: cue({
    gain: 1.3,
    room: 1.6,
    layers: [
      glideNote(330, 560, 0.1, 0.1, { attack: 0.004 }),
      bellNote(1046, 0.45, 0.045, { offset: 0.06 }),
    ],
  }),
  followPop: cue({
    gain: 1.35,
    layers: [
      click(3000, { peak: 0.14 }),
      glideNote(420, 640, 0.07, 0.09, { attack: 0.002, offset: 0.01 }),
      glassNote(1175, 0.18, 0.03, { hardness: 0, offset: 0.05, from: "normal" }),
    ],
  }),
  sharePop: cue({
    gain: 1.35,
    layers: [
      glideNote(520, 780, 0.07, 0.08, { attack: 0.002 }),
      sweepNoise(1800, 3600, 0.1, 0.07, { offset: 0.02 }),
      knock(380, { decay: 0.016, peak: 0.08, offset: 0.07, from: "normal" }),
    ],
  }),
  bookmarkTuck: cue({
    gain: 1.35,
    layers: [
      sweepNoise(2200, 900, 0.08, 0.09, { q: 1.2 }),
      knock(260, { decay: 0.03, peak: 0.16, offset: 0.06 }),
      tick(3200, { decay: 0.005, peak: 0.08, offset: 0.06, from: "normal" }),
    ],
  }),

  // Nature and soft textures
  droplet: cue({
    gain: 1.35,
    room: 2,
    layers: [
      glideNote(520, 1450, 0.07, 0.1, { attack: 0.002 }),
      glassNote(1900, 0.25, 0.025, { hardness: 0, offset: 0.04 }),
      knock(230, { decay: 0.02, peak: 0.07 }),
    ],
  }),
  ripple: cue({
    gain: 1.3,
    room: 2,
    layers: [
      glideNote(420, 840, 0.09, 0.07),
      glideNote(840, 620, 0.12, 0.045, { offset: 0.09 }),
      noiseBurst(1600, 0.16, 0.03, { q: 0.8, color: "pink", offset: 0.03, from: "normal" }),
    ],
  }),
  rainDrop: cue({
    gain: 1.4,
    room: 1.8,
    vary: { pitch: 0.1, level: 0.2 },
    layers: [
      glideNote(900, 1700, 0.05, 0.07, { attack: 0.001 }),
      tick(4400, { decay: 0.004, peak: 0.06, from: "normal" }),
    ],
  }),
  cloudPuff: cue({
    gain: 1.3,
    layers: [
      noiseBurst(520, 0.22, 0.12, { q: 0.5, color: "brown", attack: 0.03, type: "lowpass" }),
      thud(180, { decay: 0.08, peak: 0.12, attack: 0.02, from: "normal" }),
    ],
  }),
  leafFlick: cue({
    gain: 1.35,
    layers: [
      noiseBurst(2600, 0.08, 0.09, { q: 1.6, color: "pink", attack: 0.01 }),
      noiseBurst(1800, 0.05, 0.05, { q: 1.2, color: "pink", offset: 0.04, from: "normal" }),
    ],
  }),
  windSoft: cue({
    gain: 1.3,
    layers: [
      sweepNoise(500, 1100, 0.5, 0.07, { q: 0.5, color: "pink", attack: 0.12 }),
      sweepNoise(900, 600, 0.6, 0.05, {
        q: 0.5,
        color: "pink",
        attack: 0.15,
        offset: 0.1,
        from: "normal",
      }),
    ],
  }),
  waterDrop: cue({
    gain: 1.35,
    room: 2,
    layers: [
      glideNote(380, 1050, 0.09, 0.09, { attack: 0.002 }),
      glideNote(700, 1500, 0.06, 0.05, { attack: 0.002, offset: 0.07, from: "normal" }),
    ],
  }),
  breeze: cue({
    gain: 1.3,
    layers: [
      noiseBurst(900, 0.4, 0.05, {
        q: 0.4,
        color: "pink",
        attack: 0.14,
        type: "lowpass",
      }),
    ],
  }),

  // Fintech and commerce
  coinSpin: cue({
    gain: 1.3,
    room: 1.6,
    layers: [
      metalNote(1320, 0.12, 0.05),
      metalNote(1320, 0.1, 0.035, { offset: 0.07, shimmer: 10 }),
      metalNote(1980, 0.14, 0.03, { offset: 0.13, from: "normal" }),
    ],
  }),
  transferComplete: cue({
    gain: 1.2,
    room: 2,
    layers: [
      fmNote(660, 0.25, 0.055, { ratio: 2, index: 1.5, indexTo: 0 }),
      fmNote(880, 0.3, 0.05, { ratio: 2, index: 1.5, indexTo: 0, offset: 0.09 }),
      bellNote(1320, 0.6, 0.045, { offset: 0.18 }),
    ],
  }),
  salaryCredited: cue({
    gain: 1.15,
    room: 2,
    retrigger: "stack",
    effects: [softRoom],
    layers: [
      bellNote(784, 0.6, 0.06),
      bellNote(1046, 0.65, 0.055, { offset: 0.09 }),
      bellNote(1568, 0.8, 0.045, { offset: 0.18 }),
      glassNote(2637, 0.5, 0.02, { offset: 0.27, hardness: 0, from: "strong" }),
    ],
  }),
  kycVerified: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      glassNote(880, 0.25, 0.06),
      glassNote(1318, 0.35, 0.055, { offset: 0.09 }),
      glassNote(1760, 0.5, 0.04, { offset: 0.18, hardness: 0, from: "normal" }),
    ],
  }),
  balanceUpdated: cue({
    gain: 1.3,
    room: 1.8,
    layers: [
      glideNote(620, 880, 0.08, 0.075, { attack: 0.002 }),
      glassNote(1318, 0.2, 0.03, { hardness: 0, offset: 0.07 }),
      tick(3000, { decay: 0.006, peak: 0.06, offset: 0.07, from: "normal" }),
    ],
  }),
  moneyIn: cue({
    gain: 1.3,
    room: 1.6,
    layers: [
      glassNote(1568, 0.18, 0.055, { hardness: 0 }),
      glassNote(1880, 0.2, 0.05, { hardness: 0, offset: 0.05 }),
      glassNote(2349, 0.25, 0.04, { hardness: 0, offset: 0.1, from: "normal" }),
    ],
  }),
  cardTap: cue({
    gain: 1.4,
    layers: [
      tick(3200, { decay: 0.006, peak: 0.14 }),
      knock(300, { decay: 0.022, peak: 0.16 }),
      glassNote(1480, 0.1, 0.025, { hardness: 0, offset: 0.02, from: "normal" }),
    ],
  }),
  nfcBeep: cue({
    gain: 1.3,
    layers: [
      toneNote(1240, 0.1, 0.07, { waveform: "triangle" }),
      toneNote(1560, 0.12, 0.06, { waveform: "triangle", offset: 0.1 }),
      knock(420, { decay: 0.014, peak: 0.05, from: "normal" }),
    ],
  }),
  orderPlaced: cue({
    gain: 1.2,
    room: 1.8,
    layers: [
      woodNote(587, 0.14, 0.1),
      woodNote(784, 0.16, 0.085, { offset: 0.08 }),
      woodNote(1175, 0.3, 0.06, { offset: 0.16, hardness: 0 }),
    ],
  }),
  intoCart: cue({
    gain: 1.35,
    layers: [
      glideNote(340, 620, 0.09, 0.1),
      knock(250, { decay: 0.03, peak: 0.16, offset: 0.07 }),
      glassNote(1046, 0.16, 0.03, { hardness: 0, offset: 0.07, from: "normal" }),
    ],
  }),
  quantityUp: cue({
    gain: 1.4,
    layers: [
      glideNote(660, 920, 0.06, 0.075, { attack: 0.002 }),
      tick(3200, { decay: 0.005, peak: 0.07, offset: 0.02, from: "normal" }),
    ],
  }),
  quantityDown: cue({
    gain: 1.4,
    layers: [
      glideNote(920, 640, 0.07, 0.075, { attack: 0.002 }),
      tick(2600, { decay: 0.005, peak: 0.07, offset: 0.02, from: "normal" }),
    ],
  }),
  checkout: cue({
    gain: 1.2,
    room: 1.8,
    layers: [
      tick(2600, { decay: 0.007, peak: 0.14 }),
      woodNote(659, 0.14, 0.09, { offset: 0.03 }),
      woodNote(880, 0.2, 0.08, { offset: 0.11 }),
      glassNote(1318, 0.35, 0.04, { offset: 0.19, hardness: 0, from: "normal" }),
    ],
  }),
  couponApplied: cue({
    gain: 1.3,
    room: 1.8,
    layers: [
      glideNote(440, 700, 0.08, 0.085),
      fmNote(1320, 0.22, 0.045, { ratio: 2, index: 1.4, indexTo: 0, offset: 0.07 }),
      glassNote(1760, 0.3, 0.03, { hardness: 0, offset: 0.12, from: "normal" }),
    ],
  }),
  outOfStock: cue({
    gain: 1.3,
    layers: [
      toneNote(392, 0.16, 0.075, { waveform: "triangle" }),
      toneNote(311, 0.24, 0.075, { waveform: "triangle", offset: 0.11 }),
      thud(280, { decay: 0.05, peak: 0.1, from: "normal" }),
    ],
  }),
  removeItem: cue({
    gain: 1.35,
    layers: [
      sweepNoise(2000, 700, 0.1, 0.09, { q: 1.1 }),
      knock(240, { decay: 0.03, peak: 0.16, offset: 0.07 }),
      thud(320, { decay: 0.04, peak: 0.1, offset: 0.07, from: "normal" }),
    ],
  }),

  // Objects and foley
  cablePull: cue({
    gain: 1.3,
    layers: [
      sweepNoise(800, 300, 0.16, 0.09, { q: 1.4 }),
      noiseBurst(1400, 0.05, 0.05, { q: 1, offset: 0.12, from: "normal" }),
    ],
  }),
  plugIn: cue({
    gain: 1.3,
    layers: [
      thud(300, { decay: 0.04, peak: 0.24 }),
      click(2400, { peak: 0.18, offset: 0.01 }),
      knock(220, { decay: 0.03, peak: 0.14, offset: 0.02, from: "normal" }),
    ],
  }),
  allConnected: cue({
    gain: 1.25,
    room: 1.8,
    layers: [
      tick(2800, { decay: 0.006, peak: 0.12 }),
      glassNote(880, 0.3, 0.055, { hardness: 0, offset: 0.03 }),
      glassNote(1318, 0.4, 0.045, { hardness: 0, offset: 0.12, from: "normal" }),
    ],
  }),
  glassTing: cue({
    gain: 1.35,
    room: 2,
    layers: [
      glassNote(1760, 0.6, 0.055, { hardness: 2200, contact: 0.05 }),
      glassNote(2637, 0.5, 0.03, { hardness: 0, offset: 0.01, from: "normal" }),
    ],
  }),
  glassCrack: cue({
    gain: 1.25,
    layers: [
      noiseBurst(4200, 0.04, 0.16, { q: 2 }),
      noiseBurst(2800, 0.08, 0.1, { q: 1.2, offset: 0.03 }),
      glassNote(3136, 0.2, 0.04, { hardness: 0, offset: 0.02 }),
      thud(900, { decay: 0.03, peak: 0.1, offset: 0.03, from: "normal" }),
    ],
  }),
  glassCount: cue({
    gain: 1.5,
    layers: [
      tick(3400, { decay: 0.005, peak: 0.14 }),
      glassNote(1661, 0.14, 0.04, { hardness: 0, offset: 0.01 }),
    ],
  }),
  cork: cue({
    gain: 1.3,
    layers: [
      glideNote(260, 760, 0.08, 0.12, { attack: 0.002 }),
      thud(360, { decay: 0.03, peak: 0.14, offset: 0.01, from: "normal" }),
    ],
  }),
  canOpen: cue({
    gain: 1.25,
    layers: [
      click(2800, { peak: 0.18, q: 4 }),
      noiseBurst(3600, 0.1, 0.08, { q: 1, offset: 0.04, color: "pink" }),
      glassNote(1320, 0.25, 0.035, { hardness: 0, offset: 0.08, from: "normal" }),
    ],
  }),
  tapePeel: cue({
    gain: 1.25,
    layers: [
      sweepNoise(2400, 4200, 0.18, 0.08, { q: 1.6, color: "pink", attack: 0.04 }),
      noiseBurst(3000, 0.06, 0.05, {
        q: 1.2,
        offset: 0.16,
        color: "pink",
        from: "normal",
      }),
    ],
  }),
  paperTear: cue({
    gain: 1.2,
    layers: [
      noiseBurst(3200, 0.22, 0.1, {
        q: 0.9,
        color: "pink",
        attack: 0.04,
        tremolo: { rate: 28, depth: 0.6 },
      }),
      noiseBurst(5200, 0.16, 0.05, { q: 0.8, offset: 0.04, from: "normal" }),
    ],
  }),
  shutter: cue({
    gain: 1.25,
    layers: [
      click(2600, { peak: 0.22, q: 3 }),
      click(2000, { peak: 0.16, offset: 0.05, q: 3 }),
      noiseBurst(3600, 0.03, 0.06, { q: 1, from: "normal" }),
    ],
  }),
  trashDrop: cue({
    gain: 1.3,
    layers: [
      thud(240, { decay: 0.07, peak: 0.26 }),
      knock(170, { decay: 0.05, peak: 0.16, offset: 0.03 }),
      noiseBurst(1400, 0.06, 0.06, { q: 0.8, color: "pink", offset: 0.02, from: "normal" }),
    ],
  }),
  intoBin: cue({
    gain: 1.3,
    layers: [
      sweepNoise(1200, 500, 0.14, 0.08, { q: 1 }),
      thud(260, { decay: 0.06, peak: 0.22, offset: 0.09 }),
      knock(180, { decay: 0.04, peak: 0.12, offset: 0.1, from: "normal" }),
    ],
  }),
  bookOpen: cue({
    gain: 1.3,
    layers: [
      noiseBurst(900, 0.16, 0.08, {
        q: 0.6,
        color: "pink",
        attack: 0.03,
        type: "lowpass",
      }),
      knock(240, { decay: 0.03, peak: 0.1, offset: 0.05, from: "normal" }),
    ],
  }),
  envelopeOpen: cue({
    gain: 1.25,
    layers: [
      sweepNoise(1600, 3400, 0.14, 0.08, { q: 1.2, color: "pink" }),
      knock(280, { decay: 0.02, peak: 0.08, offset: 0.05, from: "normal" }),
    ],
  }),
  clothTouch: cue({
    gain: 1.35,
    layers: [
      noiseBurst(700, 0.14, 0.09, {
        q: 0.5,
        color: "pink",
        attack: 0.025,
        type: "lowpass",
      }),
      thud(160, { decay: 0.07, peak: 0.09, attack: 0.02, from: "normal" }),
    ],
  }),
  ceramicClink: cue({
    gain: 1.35,
    room: 1.6,
    layers: [
      metalNote(1850, 0.14, 0.05),
      metalNote(2980, 0.1, 0.03, { offset: 0.01 }),
      click(4400, { peak: 0.1, from: "normal" }),
    ],
  }),
  pebbleDrop: cue({
    gain: 1.4,
    layers: [
      click(3600, { peak: 0.14, q: 2 }),
      click(3300, { peak: 0.1, offset: 0.02, q: 2 }),
      knock(460, { decay: 0.016, peak: 0.1, offset: 0.02, from: "normal" }),
    ],
  }),

  // Video and motion: original Resound designs for edits, trailers and motion graphics.
  filmRise: cue({
    gain: 1.2,
    room: 1.8,
    effects: [wideHall],
    layers: [
      sweepNoise(160, 3400, 0.8, 0.12, { attack: 0.35, q: 0.9 }),
      glideNote(98, 440, 0.85, 0.05, {
        attack: 0.35,
        waveform: "sawtooth",
        filter: { frequency: 1300, q: 0.8 },
      }),
    ],
  }),
  horizonHit: cue({
    gain: 1.35,
    room: 2,
    effects: [wideHall, drive],
    layers: [
      thud(70, { decay: 0.55, peak: 0.42 }),
      noise({ type: "lowpass", color: "pink", attack: 0.003, decay: 0.5, peak: 0.2, frequency: 800, q: 0.7 }),
      metalNote(196, 0.9, 0.05),
    ],
  }),
  airWipe: cue({
    gain: 1.25,
    room: 1.4,
    layers: [
      sweepNoise(2400, 280, 0.28, 0.15, { attack: 0.05, q: 1.8, color: "white" }),
      glideNote(900, 240, 0.2, 0.025, { attack: 0.02, waveform: "triangle" }),
    ],
  }),
  reverseSuck: cue({
    gain: 1.25,
    room: 1.5,
    layers: [
      noise({
        type: "bandpass",
        color: "white",
        frequency: 380,
        glideTo: 5200,
        glideTime: 0.36,
        attack: 0.3,
        decay: 0.06,
        peak: 0.14,
        q: 1.2,
      }),
      glideNote(130, 620, 0.34, 0.05, { attack: 0.28, waveform: "triangle" }),
    ],
  }),
  tapeBrake: cue({
    gain: 1.3,
    layers: [
      glideNote(420, 70, 0.42, 0.11, {
        waveform: "sawtooth",
        filter: { frequency: 1400, q: 1 },
      }),
      noise({ type: "lowpass", color: "pink", frequency: 1800, glideTo: 240, glideTime: 0.4, decay: 0.4, peak: 0.09 }),
    ],
  }),
  flashCut: cue({
    gain: 1.3,
    room: 1.5,
    retrigger: "stack",
    layers: [
      click(5200, { peak: 0.22, decay: 0.005 }),
      noiseBurst(3200, 0.05, 0.16, { attack: 0.045, color: "white" }),
      glassNote(2350, 0.24, 0.05, { shimmer: 5 }),
    ],
  }),
  subDrop: cue({
    gain: 1.35,
    room: 1.2,
    effects: [drive],
    layers: [
      toneNote(130, 0.7, 0.17, { glideTo: 38, glideTime: 0.52, waveform: "sine" }),
      thud(90, { decay: 0.3, peak: 0.24 }),
    ],
  }),
  pulseZoom: cue({
    gain: 1.25,
    room: 1.4,
    layers: [
      glideNote(220, 880, 0.22, 0.075, { attack: 0.02, waveform: "triangle" }),
      fmNote(440, 0.24, 0.035, { glideTo: 1320, glideTime: 0.2, index: 3 }),
    ],
  }),
  stutterGlitch: cue({
    gain: 1.3,
    layers: [
      click(3000, { peak: 0.16, decay: 0.008 }),
      toneNote(140, 0.025, 0.06, { offset: 0.03, waveform: "square", filter: { frequency: 900, q: 1 } }),
      noiseBurst(2800, 0.02, 0.1, { offset: 0.06, color: "white" }),
      toneNote(110, 0.03, 0.055, { offset: 0.09, waveform: "square", filter: { frequency: 750, q: 1 } }),
    ],
  }),
  titleBloom: cue({
    gain: 1.2,
    room: 2.2,
    effects: [wideHall],
    layers: [
      bellNote(523.25, 1.1, 0.07),
      glassNote(783.99, 1.2, 0.045, { offset: 0.06, shimmer: 4 }),
      toneNote(261.63, 1.2, 0.035, { attack: 0.12, waveform: "sine" }),
    ],
  }),
  clipSnap: cue({
    gain: 1.35,
    layers: [
      click(4200, { peak: 0.2, q: 3 }),
      noiseBurst(1900, 0.03, 0.12, { color: "white" }),
      knock(320, { decay: 0.03, peak: 0.14, from: "normal" }),
    ],
  }),
  sweepDown: cue({
    gain: 1.25,
    room: 1.6,
    layers: [
      sweepNoise(2800, 220, 0.4, 0.13, { attack: 0.04, q: 1.2 }),
      glideNote(620, 160, 0.36, 0.04, { waveform: "sine" }),
    ],
  }),

  // Interface touches: extra original pointer, menu and layer sounds.
  pressGlass: cue({
    gain: 1.2,
    vary: { pitch: 0.015, level: 0.1 },
    layers: [
      click(4800, { peak: 0.14, q: 3 }),
      glassNote(1318, 0.18, 0.055, { hardness: 600, shimmer: 3 }),
      knock(300, { decay: 0.022, peak: 0.1, from: "normal" }),
    ],
  }),
  chipSelect: cue({
    gain: 1.25,
    layers: [
      tick(3200, { peak: 0.12, from: "normal" }),
      glideNote(660, 990, 0.08, 0.08, { waveform: "triangle" }),
    ],
  }),
  tabFlip: cue({
    gain: 1.25,
    layers: [
      noiseBurst(1700, 0.03, 0.11, { attack: 0.02, color: "pink" }),
      knock(260, { decay: 0.03, peak: 0.14 }),
      tick(2800, { offset: 0.035, peak: 0.08, from: "normal" }),
    ],
  }),
  modalRise: cue({
    gain: 1.2,
    room: 1.5,
    layers: [
      glideNote(330, 495, 0.18, 0.06, { attack: 0.04, waveform: "triangle" }),
      glassNote(990, 0.3, 0.035, { offset: 0.08, shimmer: 3 }),
    ],
  }),
  toastDrop: cue({
    gain: 1.3,
    room: 1.4,
    layers: [
      glideNote(520, 310, 0.12, 0.07, { waveform: "sine" }),
      thud(220, { decay: 0.06, peak: 0.14, offset: 0.08, from: "normal" }),
      marimbaNote(620, 0.25, 0.055, { offset: 0.1 }),
    ],
  }),
  sliderGlide: cue({
    gain: 1.2,
    layers: [
      toneNote(440, 0.07, 0.045, { attack: 0.015, waveform: "triangle" }),
      tick(2400, { peak: 0.06, offset: 0.02, from: "normal" }),
    ],
  }),
  loaderTick: cue({
    gain: 1.25,
    layers: [
      tick(3000, { peak: 0.11, from: "normal" }),
      toneNote(880, 0.06, 0.035, { waveform: "sine" }),
      knock(420, { decay: 0.016, peak: 0.07, from: "normal" }),
    ],
  }),
  markDone: cue({
    gain: 1.25,
    room: 1.6,
    layers: [
      marimbaNote(784, 0.3, 0.1),
      glassNote(1175, 0.35, 0.045, { offset: 0.09, shimmer: 4 }),
      tick(3600, { peak: 0.07, offset: 0.09, from: "normal" }),
    ],
  }),
  lensPull: cue({
    gain: 1.2,
    room: 1.6,
    effects: [wideHall],
    layers: [
      sweepNoise(120, 4200, 0.55, 0.12, { attack: 0.25, q: 0.8 }),
      glideNote(140, 520, 0.55, 0.05, { attack: 0.22, waveform: "triangle" }),
      tick(3000, { peak: 0.06, offset: 0.42, from: "normal" }),
    ],
  }),
  montageTick: cue({
    gain: 1.3,
    layers: [
      tick(2600, { peak: 0.12, from: "normal" }),
      marimbaNote(660, 0.18, 0.08, { offset: 0.02 }),
      click(1800, { peak: 0.08, offset: 0.11, decay: 0.008 }),
    ],
  }),
  driftTape: cue({
    gain: 1.25,
    room: 1.4,
    layers: [
      noise({
        type: "lowpass",
        color: "pink",
        frequency: 900,
        glideTo: 400,
        glideTime: 0.5,
        attack: 0.12,
        decay: 0.45,
        peak: 0.1,
      }),
      toneNote(110, 0.55, 0.05, { attack: 0.15, tremolo: { rate: 6, depth: 12 } }),
    ],
  }),
  punchIn: cue({
    gain: 1.4,
    layers: [
      thud(95, { decay: 0.18, peak: 0.34 }),
      click(3600, { peak: 0.16, decay: 0.005 }),
      noiseBurst(2400, 0.02, 0.09, { attack: 0.012, color: "white" }),
    ],
  }),
  whipPan: cue({
    gain: 1.25,
    room: 1.3,
    layers: [
      noise({
        type: "bandpass",
        color: "white",
        frequency: 900,
        glideTo: 3600,
        glideTime: 0.18,
        attack: 0.04,
        decay: 0.16,
        peak: 0.13,
        q: 1.5,
        pan: -0.5,
      }),
      noise({
        type: "bandpass",
        color: "white",
        frequency: 1800,
        glideTo: 500,
        glideTime: 0.2,
        attack: 0.05,
        decay: 0.15,
        peak: 0.1,
        q: 1.3,
        pan: 0.5,
        offset: 0.04,
      }),
    ],
  }),
  reelStart: cue({
    gain: 1.25,
    layers: [
      toneNote(90, 0.4, 0.06, {
        attack: 0.05,
        waveform: "sawtooth",
        filter: { frequency: 650, q: 1.2 },
      }),
      tick(1900, { peak: 0.09, decay: 0.01, offset: 0.03, from: "normal" }),
      tick(2100, { peak: 0.08, offset: 0.09, from: "normal" }),
      tick(2300, { peak: 0.07, offset: 0.15, from: "normal" }),
    ],
  }),
  reelStop: cue({
    gain: 1.3,
    layers: [
      glideNote(360, 110, 0.3, 0.1, {
        waveform: "sawtooth",
        filter: { frequency: 900, q: 1 },
      }),
      thud(120, { decay: 0.12, peak: 0.2, offset: 0.2 }),
    ],
  }),
  skySweep: cue({
    gain: 1.25,
    room: 1.8,
    effects: [wideHall],
    layers: [
      sweepNoise(500, 6000, 0.65, 0.11, { attack: 0.3, q: 0.7, color: "white" }),
      glassNote(1568, 0.8, 0.03, { offset: 0.25, shimmer: 6, hardness: 0 }),
    ],
  }),
  darkRise: cue({
    gain: 1.3,
    room: 1.5,
    effects: [drive],
    layers: [
      glideNote(55, 180, 0.8, 0.1, {
        attack: 0.4,
        waveform: "sawtooth",
        filter: { frequency: 420, q: 0.9 },
      }),
      noise({
        type: "lowpass",
        color: "brown",
        frequency: 300,
        glideTo: 1400,
        glideTime: 0.7,
        attack: 0.35,
        decay: 0.35,
        peak: 0.12,
      }),
    ],
  }),
  brightHit: cue({
    gain: 1.3,
    room: 1.8,
    effects: [wideHall],
    layers: [
      bellNote(1046.5, 0.7, 0.07),
      noiseBurst(4200, 0.18, 0.13, { attack: 0.08, color: "white" }),
      thud(180, { decay: 0.08, peak: 0.12 }),
    ],
  }),
  softCut: cue({
    gain: 1.25,
    layers: [
      noiseBurst(1500, 0.05, 0.12, { q: 1.1, color: "pink" }),
      click(3000, { peak: 0.07, offset: 0.01 }),
      thud(240, { decay: 0.04, peak: 0.12, offset: 0.015, from: "normal" }),
    ],
  }),
  frameSnap: cue({
    gain: 1.3,
    layers: [
      click(4600, { peak: 0.18, q: 4 }),
      woodNote(640, 0.09, 0.11, { contact: 0.04, hardness: 2000 }),
      knock(280, { decay: 0.02, peak: 0.1, offset: 0.006, from: "normal" }),
    ],
  }),
  staticBloom: cue({
    gain: 1.3,
    room: 1.6,
    effects: [softRoom],
    layers: [
      fmNote(330, 0.5, 0.06, { ratio: 3.5, index: 4, indexTo: 0.2, indexTime: 0.25 }),
      noise({ type: "highpass", color: "white", frequency: 2800, attack: 0.15, decay: 0.35, peak: 0.06 }),
    ],
  }),
  sloMoDive: cue({
    gain: 1.3,
    room: 2,
    effects: [wideHall],
    layers: [
      glideNote(440, 90, 0.9, 0.09, { attack: 0.06, waveform: "triangle" }),
      noise({
        type: "lowpass",
        color: "pink",
        frequency: 2200,
        glideTo: 240,
        glideTime: 0.85,
        attack: 0.05,
        decay: 0.8,
        peak: 0.12,
      }),
    ],
  }),
  speedRamp: cue({
    gain: 1.25,
    room: 1.3,
    layers: [
      glideNote(180, 720, 0.35, 0.06, {
        attack: 0.1,
        waveform: "sawtooth",
        filter: { frequency: 1800, q: 1 },
      }),
      sweepNoise(400, 3400, 0.32, 0.09, { attack: 0.18, q: 1.1 }),
    ],
  }),
  heartbeatCut: cue({
    gain: 1.35,
    layers: [
      thud(64, { decay: 0.13, peak: 0.34 }),
      thud(72, { decay: 0.16, peak: 0.26, offset: 0.16 }),
      noise({ type: "lowpass", color: "pink", attack: 0.004, decay: 0.07, peak: 0.07, frequency: 260 }),
    ],
  }),
  radioTune: cue({
    gain: 1.3,
    layers: [
      noise({
        type: "bandpass",
        color: "white",
        frequency: 700,
        glideTo: 2400,
        glideTime: 0.22,
        attack: 0.05,
        decay: 0.1,
        peak: 0.1,
        q: 5,
      }),
      noise({
        type: "bandpass",
        color: "white",
        frequency: 2600,
        glideTo: 600,
        glideTime: 0.25,
        attack: 0.04,
        decay: 0.12,
        peak: 0.09,
        q: 4,
        offset: 0.24,
      }),
      toneNote(520, 0.35, 0.03, { offset: 0.28, waveform: "sine" }),
    ],
  }),
  signalLost: cue({
    gain: 1.3,
    layers: [
      glideNote(300, 90, 0.45, 0.08, {
        waveform: "square",
        filter: { frequency: 800, q: 1.1 },
      }),
      noiseBurst(1900, 0.3, 0.07, { attack: 0.02, q: 0.8, color: "pink" }),
    ],
  }),
  cinemaSwell: cue({
    gain: 1.25,
    room: 2.2,
    effects: [wideHall],
    layers: [
      noise({
        type: "bandpass",
        color: "pink",
        frequency: 300,
        glideTo: 3200,
        glideTime: 0.75,
        attack: 0.55,
        decay: 0.25,
        peak: 0.14,
        q: 0.8,
      }),
      bellNote(392, 1.1, 0.06, { offset: 0.42 }),
      bellNote(587.33, 1.1, 0.04, { offset: 0.5 }),
    ],
  }),
  impactEcho: cue({
    gain: 1.35,
    room: 2,
    effects: [slap, wideHall],
    layers: [
      thud(80, { decay: 0.4, peak: 0.38 }),
      noiseBurst(900, 0.3, 0.1, { attack: 0.03, color: "pink", q: 0.7 }),
      metalNote(164, 0.7, 0.04, { hardness: 0 }),
    ],
  }),
  projectorFlutter: cue({
    gain: 1.25,
    layers: [
      tick(2300, { peak: 0.08, from: "normal" }),
      tick(2400, { peak: 0.075, offset: 0.045, from: "normal" }),
      tick(2200, { peak: 0.07, offset: 0.1, from: "normal" }),
      tick(2500, { peak: 0.065, offset: 0.16, from: "normal" }),
      toneNote(130, 0.22, 0.03, {
        attack: 0.03,
        waveform: "triangle",
        filter: { frequency: 500, q: 1 },
      }),
    ],
  }),
  fadeVeil: cue({
    gain: 1.3,
    room: 1.8,
    effects: [softRoom],
    layers: [
      noise({
        type: "lowpass",
        color: "pink",
        frequency: 1400,
        glideTo: 500,
        glideTime: 0.6,
        attack: 0.08,
        decay: 0.55,
        peak: 0.09,
      }),
      glassNote(988, 0.7, 0.04, { offset: 0.08, hardness: 0, shimmer: 4 }),
    ],
  }),
  pillPress: cue({
    gain: 1.2,
    vary: { pitch: 0.015, level: 0.1 },
    layers: [
      click(3800, { peak: 0.14, q: 3 }),
      knock(280, { decay: 0.024, peak: 0.13 }),
      glassNote(740, 0.12, 0.04, { hardness: 0 }),
    ],
  }),
  dotBounce: cue({
    gain: 1.25,
    layers: [
      marimbaNote(560, 0.1, 0.09),
      marimbaNote(700, 0.12, 0.06, { offset: 0.055 }),
      tick(2600, { peak: 0.07, offset: 0.01, from: "normal" }),
    ],
  }),
  ringFocus: cue({
    gain: 1.2,
    room: 1.5,
    layers: [
      toneNote(660, 0.22, 0.055, { attack: 0.02, waveform: "sine" }),
      glassNote(1320, 0.28, 0.035, { offset: 0.03, shimmer: 3, hardness: 600 }),
    ],
  }),
  swipeNext: cue({
    gain: 1.2,
    room: 1.2,
    layers: [
      sweepNoise(1100, 2600, 0.16, 0.1, { attack: 0.03, q: 1.4 }),
      tick(3000, { peak: 0.08, offset: 0.12, from: "normal" }),
    ],
  }),
  swipeBack: cue({
    gain: 1.2,
    room: 1.2,
    layers: [
      sweepNoise(2600, 800, 0.16, 0.1, { attack: 0.03, q: 1.4 }),
      knock(320, { decay: 0.02, peak: 0.09, offset: 0.11, from: "normal" }),
    ],
  }),
  popoverUp: cue({
    gain: 1.2,
    room: 1.4,
    layers: [
      glideNote(420, 700, 0.14, 0.07, { attack: 0.025, waveform: "triangle" }),
      marimbaNote(1050, 0.2, 0.05, { offset: 0.07 }),
    ],
  }),
  popoverDown: cue({
    gain: 1.25,
    layers: [
      glideNote(600, 300, 0.14, 0.07, { waveform: "triangle" }),
      thud(250, { decay: 0.05, peak: 0.12, offset: 0.09, from: "normal" }),
    ],
  }),
  badgeUnlock: cue({
    gain: 1.25,
    room: 1.5,
    layers: [
      metalNote(1320, 0.25, 0.05, { hardness: 0 }),
      marimbaNote(880, 0.25, 0.08, { offset: 0.05 }),
      tick(4200, { peak: 0.06, offset: 0.01, from: "normal" }),
    ],
  }),
  checkboxInk: cue({
    gain: 1.2,
    layers: [
      tick(3100, { peak: 0.12, from: "normal" }),
      knock(360, { decay: 0.028, peak: 0.12, offset: 0.01 }),
      noiseBurst(2300, 0.014, 0.05, { q: 2, color: "pink" }),
    ],
  }),
  radioDot: cue({
    gain: 1.2,
    layers: [
      glassNote(1480, 0.16, 0.05, { hardness: 500, shimmer: 2 }),
      tick(3600, { peak: 0.07, offset: 0.01, from: "normal" }),
      knock(420, { decay: 0.016, peak: 0.06, offset: 0.004, from: "normal" }),
    ],
  }),
  sliderDetent: cue({
    gain: 1.2,
    layers: [
      woodNote(700, 0.05, 0.1, { contact: 0.03, hardness: 2200 }),
      tick(2800, { peak: 0.08, offset: 0.008, from: "normal" }),
    ],
  }),
  menuOpen: cue({
    gain: 1.2,
    room: 1.4,
    layers: [
      glideNote(380, 560, 0.16, 0.055, { attack: 0.03, waveform: "triangle" }),
      marimbaNote(760, 0.18, 0.06, { offset: 0.08 }),
      tick(2200, { peak: 0.05, offset: 0.02, from: "normal" }),
    ],
  }),
  menuClose: cue({
    gain: 1.25,
    layers: [
      knock(300, { decay: 0.035, peak: 0.15 }),
      glideNote(480, 260, 0.12, 0.055, { waveform: "triangle" }),
      tick(1900, { peak: 0.05, offset: 0.06, from: "normal" }),
    ],
  }),
  tooltipIn: cue({
    gain: 1.2,
    layers: [
      tick(4200, { peak: 0.09, from: "normal" }),
      glassNote(1680, 0.14, 0.035, { hardness: 0, offset: 0.02 }),
    ],
  }),
  drawerSlide: cue({
    gain: 1.25,
    room: 1.3,
    layers: [
      noise({
        type: "lowpass",
        color: "pink",
        frequency: 900,
        glideTo: 500,
        glideTime: 0.18,
        attack: 0.04,
        decay: 0.14,
        peak: 0.1,
      }),
      knock(220, { decay: 0.03, peak: 0.12, offset: 0.13 }),
    ],
  }),
  stepForward: cue({
    gain: 1.2,
    room: 1.4,
    layers: [
      marimbaNote(523.25, 0.18, 0.09),
      marimbaNote(659.25, 0.2, 0.075, { offset: 0.07 }),
      tick(2600, { peak: 0.05, offset: 0.02, from: "normal" }),
    ],
  }),
  stepBack: cue({
    gain: 1.2,
    room: 1.4,
    layers: [
      marimbaNote(659.25, 0.18, 0.09),
      marimbaNote(523.25, 0.2, 0.075, { offset: 0.07 }),
      knock(300, { decay: 0.02, peak: 0.07, offset: 0.02, from: "normal" }),
    ],
  }),
  refreshSpin: cue({
    gain: 1.2,
    layers: [
      tick(2500, { peak: 0.08, from: "normal" }),
      tick(2700, { peak: 0.075, offset: 0.05, from: "normal" }),
      tick(2900, { peak: 0.07, offset: 0.1, from: "normal" }),
      glideNote(520, 780, 0.16, 0.05, { offset: 0.06, waveform: "sine" }),
    ],
  }),
  sendPulse: cue({
    gain: 1.25,
    room: 1.4,
    layers: [
      toneNote(700, 0.1, 0.06, { waveform: "triangle" }),
      toneNote(700, 0.14, 0.04, { offset: 0.11, waveform: "triangle" }),
      noiseBurst(2800, 0.03, 0.06, { offset: 0.02, color: "white", q: 1.6 }),
    ],
  }),
  inlineEdit: cue({
    gain: 1.2,
    layers: [
      tick(3200, { peak: 0.1, from: "normal" }),
      glassNote(880, 0.12, 0.045, { hardness: 0 }),
      knock(380, { decay: 0.018, peak: 0.07, from: "normal" }),
    ],
  }),
};

export type SoundName = keyof typeof sounds;

export const soundNames = Object.keys(sounds) as SoundName[];

export interface SoundCategory {
  readonly name: string;
  readonly sounds: readonly SoundName[];
}

export const soundCategories: readonly SoundCategory[] = [
  {
    name: "Buttons",
    sounds: [
      "softTap", "crispClick", "woodTap", "glassTap", "feltTap",
      "bubbleTap", "deepKnock", "plasticClick", "ceramicTap", "tinyTick",
    ],
  },
  {
    name: "Hover & move",
    sounds: [
      "hoverTint", "hoverRise", "swish", "whooshUp", "whooshDown", "slideIn",
      "slideOut", "pageTurn", "dragLift", "dragDrop", "snapIn", "whooshSoft",
    ],
  },
  {
    name: "Toggles",
    sounds: [
      "toggleOn", "toggleOff", "checkboxTick", "sliderNotch", "sliderRelease",
      "switchClick", "tabSwitch", "radioPick", "lockClick", "keySwitch",
    ],
  },
  {
    name: "Confirmation",
    sounds: [
      "successChime", "doubleTick", "saved", "doneCheck", "approved", "copied",
      "sent", "ticked", "twoBells", "toastClink", "sparkle", "confetti",
    ],
  },
  {
    name: "Errors",
    sounds: [
      "softNo", "denied", "wrongKey", "lowFall", "buzz",
      "warningBeep", "doubleBuzz", "alertPing", "blocked", "retry",
    ],
  },
  {
    name: "Notifications",
    sounds: [
      "ping", "marimbaPing", "glassNote", "woodNote", "deskBell",
      "message", "mention", "twoNoteHi", "bip", "chimeUp",
    ],
  },
  {
    name: "Typing & counters",
    sounds: [
      "keyClick", "keySoft", "enterKey", "backspace", "typewriter", "penClick",
      "penWrite", "digitRoll", "countTick", "counterUp", "counterDown",
    ],
  },
  {
    name: "AI & thinking",
    sounds: [
      "promptSend", "thinking", "deepThink", "answerReady", "magic",
      "shimmerThink", "pondering", "agentDone", "answerBloom", "typingDots",
    ],
  },
  {
    name: "Celebrate & social",
    sounds: [
      "victory", "levelUp", "youDidIt", "partyPopper", "champagne", "star",
      "likePop", "heartFill", "followPop", "sharePop", "bookmarkTuck",
    ],
  },
  {
    name: "Nature & soft",
    sounds: [
      "droplet", "ripple", "rainDrop", "cloudPuff",
      "leafFlick", "windSoft", "waterDrop", "breeze",
    ],
  },
  {
    name: "Fintech & commerce",
    sounds: [
      "coinSpin", "transferComplete", "salaryCredited", "kycVerified",
      "balanceUpdated", "moneyIn", "cardTap", "nfcBeep", "orderPlaced",
      "intoCart", "quantityUp", "quantityDown", "checkout", "couponApplied",
      "outOfStock", "removeItem",
    ],
  },
  {
    name: "Objects & foley",
    sounds: [
      "cablePull", "plugIn", "allConnected", "glassTing", "glassCrack",
      "glassCount", "cork", "canOpen", "tapePeel", "paperTear", "shutter",
      "trashDrop", "intoBin", "bookOpen", "envelopeOpen", "clothTouch",
      "ceramicClink", "pebbleDrop",
    ],
  },
  {
    name: "Video & motion",
    sounds: [
      "filmRise", "horizonHit", "airWipe", "reverseSuck", "tapeBrake",
      "flashCut", "subDrop", "pulseZoom", "stutterGlitch", "titleBloom",
      "clipSnap", "sweepDown", "lensPull", "montageTick", "driftTape",
      "punchIn", "whipPan", "reelStart", "reelStop", "skySweep",
      "darkRise", "brightHit", "softCut", "frameSnap", "staticBloom",
      "sloMoDive", "speedRamp", "heartbeatCut", "radioTune", "signalLost",
      "cinemaSwell", "impactEcho", "projectorFlutter", "fadeVeil",
    ],
  },
  {
    name: "Interface touches",
    sounds: [
      "pressGlass", "chipSelect", "tabFlip", "modalRise",
      "toastDrop", "sliderGlide", "loaderTick", "markDone",
      "pillPress", "dotBounce", "ringFocus", "swipeNext",
      "swipeBack", "popoverUp", "popoverDown", "badgeUnlock",
      "checkboxInk", "radioDot", "sliderDetent", "menuOpen",
      "menuClose", "tooltipIn", "drawerSlide", "stepForward",
      "stepBack", "refreshSpin", "sendPulse", "inlineEdit",
    ],
  },
];
