import { defineConfig } from "tsup";

const shared = {
  format: ["esm"],
  dts: true,
  splitting: true,
  treeshake: true,
  target: "es2022",
  external: ["react", "vue"],
} as const;

export default defineConfig([
  {
    ...shared,
    clean: true,
    entry: {
      index: "src/index.ts",
      vue: "src/vue.ts",
      svelte: "src/svelte.ts",
      layers: "src/layers/index.ts",
      effects: "src/effects/index.ts",
      themes: "src/themes/index.ts",
      "layers/tone": "src/layers/tone.ts",
      "layers/noise": "src/layers/noise.ts",
      "layers/fm": "src/layers/fm.ts",
      "layers/struck": "src/layers/struck.ts",
      "layers/kit": "src/layers/kit.ts",
      "effects/reverb": "src/effects/reverb.ts",
      "effects/echo": "src/effects/echo.ts",
      "effects/saturate": "src/effects/saturate.ts",
      "themes/arcade": "src/themes/arcade.ts",
      "themes/dreamy": "src/themes/dreamy.ts",
      "themes/glass": "src/themes/glass.ts",
      "themes/mechanical": "src/themes/mechanical.ts",
      "themes/minimal": "src/themes/minimal.ts",
      "themes/organic": "src/themes/organic.ts",
      "themes/scifi": "src/themes/scifi.ts",
      "themes/soft": "src/themes/soft.ts",
      "themes/synth": "src/themes/synth.ts",
      "themes/wood": "src/themes/wood.ts",
    },
  },
  {
    ...shared,
    clean: false,
    splitting: false,
    entry: {
      react: "src/react.ts",
    },
    async onSuccess() {
      const { readFileSync, writeFileSync } = await import("node:fs");
      const { dirname, resolve } = await import("node:path");
      const { fileURLToPath } = await import("node:url");
      const file = resolve(dirname(fileURLToPath(import.meta.url)), "dist/react.js");
      const source = readFileSync(file, "utf8");
      if (!source.startsWith('"use client"')) writeFileSync(file, `"use client";\n${source}`);
    },
  },
]);
