![resound](.github/banner.png)

# resound

Layered interaction sounds for the web, synthesized live with Web Audio. No audio files, zero runtime dependencies.

**[Docs and playground →](https://resound.ana.sh)**

```sh
bun add @resound/resound
```

```ts
import { bind, play } from "@resound/resound";

bind();
play("success", { emphasis: "strong" });
```

Every cue is a stack of layers (tones, FM voices, filtered noise, struck modal objects) with its own envelope, filter, modulation and pan. Layers, cues, effects and themes are all open: you build your own with the same API the built-ins use.

The full API is in the [package README](packages/resound/README.md).

## Repository

| Path | What it is |
| --- | --- |
| `packages/resound` | The library, published to npm as `@resound/resound`. |
| `apps` | The website, docs, sound library and playground (Next.js). |

## Development

This repo uses [Bun](https://bun.com) workspaces.

```sh
bun install
bun run dev         # website on http://localhost:3000
bun run test
bun run typecheck
bun run build       # library + website
```

## Credits

Resound's structure follows [torph](https://github.com/lochie/torph): a small core, opt-in plugins at their own import paths, and thin framework adapters. Several sound-design ideas come from [Cuelume](https://github.com/danielwh2/cuelume) (MIT): the inharmonic mode ratios for struck bars, upper modes dying faster than the fundamental, the knock that drops into pitch, emphasis as arrangement rather than volume, and loudness-matched themes.

Made by [Ana](https://x.com/anahoward).

## License

MIT
