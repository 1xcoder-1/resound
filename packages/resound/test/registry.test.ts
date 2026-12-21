import { afterEach, describe, expect, it, vi } from "vitest";
import { defineTheme } from "../src/core/cue";
import { getTheme, listThemes, registerTheme, resolveCue, setTheme } from "../src/core/registry";
import { tone } from "../src/layers/tone";
import { glass } from "../src/themes/glass";
import { synth } from "../src/themes/synth";
import { wood } from "../src/themes/wood";

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  setTheme(glass);
});

describe("theme registry", () => {
  it("registers every built-in theme by name", () => {
    expect(getTheme()).toBe(glass);
    expect(getTheme("glass")).toBe(glass);
    expect(getTheme("wood")).toBe(wood);
    expect(getTheme("synth")).toBe(synth);
    expect(listThemes()).toEqual(expect.arrayContaining(["glass", "wood", "synth"]));
  });

  it("switches to a built-in theme by name", () => {
    setTheme("wood");
    expect(getTheme()).toBe(wood);
    setTheme("synth");
    expect(getTheme()).toBe(synth);
  });

  it("registers a custom theme when passed as an object", () => {
    const custom = defineTheme({ name: "registry-custom", cues: { ping: { layers: [tone({ frequency: 880 })] } } });
    setTheme(custom);
    expect(getTheme("registry-custom")).toBe(custom);
    expect(listThemes()).toContain("registry-custom");
    expect(resolveCue("ping", "registry-custom")?.cue).toBe(custom.cues.ping);
  });

  it("registers a custom theme explicitly", () => {
    const custom = defineTheme({ name: "registry-explicit", cues: {} });
    registerTheme(custom);
    expect(getTheme("registry-explicit")).toBe(custom);
  });

  it("warns once and keeps the current theme for an unknown setTheme name", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    setTheme("missing-set-theme");
    setTheme("missing-set-theme");
    expect(getTheme()).toBe(glass);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]?.[0])).toContain('unknown theme "missing-set-theme"');
  });

  it("warns once and falls back to the current theme for an unknown name", () => {
    setTheme("wood");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    getTheme("missing-get-theme");
    getTheme("missing-get-theme");
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]?.[0])).toContain('using "wood" instead');
  });

  it("warns once and returns null for an unknown cue", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(resolveCue("missing-cue-registry")).toBeNull();
    expect(resolveCue("missing-cue-registry")).toBeNull();
    expect(warn).toHaveBeenCalledTimes(1);
    expect(String(warn.mock.calls[0]?.[0])).toContain('unknown cue "missing-cue-registry" in theme "glass"');
  });

  it("stays quiet in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(getTheme("missing-production-theme")).toBe(glass);
    expect(resolveCue("missing-production-cue")).toBeNull();
    setTheme("missing-production-set");
    expect(getTheme()).toBe(glass);
    expect(warn).not.toHaveBeenCalled();
  });
});
