import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { play, setEnabled, stopAll } from "../src/core/engine";
import { defineCue } from "../src/core/cue";
import { echo } from "../src/effects/echo";
import { tone } from "../src/layers/tone";
import { glass } from "../src/themes/glass";
import { FakeContext, type FakeNode, type FakeParam } from "./fake-audio";

let audio: FakeContext | null = null;

class TestContext extends FakeContext {
  constructor() {
    super();
    audio = this;
  }
}

const previous = window.AudioContext;

beforeAll(() => {
  (window as unknown as { AudioContext: unknown }).AudioContext = TestContext;
});

afterAll(() => {
  (window as unknown as { AudioContext: unknown }).AudioContext = previous;
});

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  stopAll();
  setEnabled(true);
  vi.runAllTimers();
  if (audio) audio.state = "closed";
  audio = null;
  vi.useRealTimers();
});

const busInput = (fake: FakeContext): FakeNode =>
  fake.nodes.find((node) => node.type === "gain" && node.connections.some((target) => (target as FakeNode).type === "highpass"))!;

const sinks = (fake: FakeContext): FakeNode[] => fake.nodes.filter((node) => node.connections.includes(busInput(fake)));

const ramped = (node: FakeNode): boolean =>
  (node as unknown as { gain: FakeParam }).gain.events.some((event) => event.method === "setTargetAtTime" && event.args[0] === 0);

const wet = defineCue({
  layers: [tone({ frequency: 440, decay: 0.1 })],
  effects: [echo({ time: 0.05, mix: 0.3 })],
  minInterval: 0,
});

describe("engine fades", () => {
  it("stopAll fades dry and send paths", () => {
    play("tap");
    const fake = audio!;
    const targets = sinks(fake);
    expect(targets.length).toBeGreaterThanOrEqual(2);
    stopAll();
    for (const node of targets) expect(ramped(node)).toBe(true);
  });

  it("muting fades dry and send paths", () => {
    play("tap");
    const fake = audio!;
    const targets = sinks(fake);
    setEnabled(false);
    for (const node of targets) expect(ramped(node)).toBe(true);
  });

  it("replacing a cue cuts the old tail without touching the new voice", () => {
    play(wet, { theme: glass });
    const fake = audio!;
    const first = sinks(fake);
    play(wet, { theme: glass });
    const second = sinks(fake).filter((node) => !first.includes(node));
    expect(first.length).toBeGreaterThanOrEqual(2);
    expect(second.length).toBeGreaterThanOrEqual(2);
    for (const node of first) expect(ramped(node)).toBe(true);
    for (const node of second) {
      expect((node as unknown as { gain: FakeParam }).gain.events).toHaveLength(0);
    }
  });
});
