// Reusable check: all 400 sounds must have unique names and unique recipes.
// Run with: bun run check:sounds
import { soundNames, sounds } from "../packages/resound/src/index.ts";
import { EXTRA_SOUNDS } from "../apps/lib/sound-data/catalog.ts";

const EXPECTED_TOTAL = 400;
const errors: string[] = [];

// 1. All names across Resound and recipe sounds must be unique.
const allNames = [...soundNames, ...EXTRA_SOUNDS.map((sound) => sound.name)];
const names = new Map<string, string>();
for (const name of soundNames) names.set(name, "resound");
for (const sound of EXTRA_SOUNDS) {
  const first = names.get(sound.name);
  if (first) errors.push(`Duplicate sound name "${sound.name}" (${first} and recipe)`);
  else names.set(sound.name, "recipe");
}

if (allNames.length !== EXPECTED_TOTAL) {
  errors.push(`Expected ${EXPECTED_TOTAL} sounds, found ${allNames.length}`);
}
if (new Set(allNames).size !== allNames.length) {
  errors.push(`Found ${allNames.length - new Set(allNames).size} duplicate name(s)`);
}

// 2. All Resound cue definitions must be unique.
const signatures = new Map<string, string>();
const addSignature = (kind: string, name: string, signature: string) => {
  const first = signatures.get(signature);
  if (first) errors.push(`Duplicate sound recipe: "${name}" matches "${first}"`);
  else signatures.set(signature, name);
};

for (const name of soundNames) {
  const cue = (sounds as Record<string, unknown>)[name];
  if (!cue) {
    errors.push(`Resound sound "${name}" has no cue definition`);
    continue;
  }
  addSignature("resound", name, JSON.stringify(cue));
}

// 3. All 200 recipe sounds must have unique recipes.
for (const sound of EXTRA_SOUNDS) {
  if (!sound.recipe) {
    errors.push(`Recipe sound "${sound.name}" has no recipe`);
    continue;
  }
  addSignature("recipe", sound.name, JSON.stringify(sound.recipe));
}

if (allNames.length !== names.size) {
  errors.push(`Name map size ${names.size} does not match total ${allNames.length}`);
}

if (errors.length > 0) {
  console.error(`Sound check failed with ${errors.length} error(s):`);
  for (const error of errors.slice(0, 50)) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Sound check passed: ${allNames.length} sounds, ${names.size} unique names, ${signatures.size} unique recipes (${soundNames.length} Resound + ${EXTRA_SOUNDS.length} recipe).`,
);
