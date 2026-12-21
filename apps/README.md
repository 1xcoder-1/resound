# resound website

The Resound website, docs, sound library and playground. Built with Next.js and Tailwind CSS.

```sh
bun install
bun run dev     # http://localhost:3000
bun run build
```

## Pages

| Route | What it shows |
| --- | --- |
| `/` | The landing page with a live demo and featured sounds |
| `/docs` | Quick start, the default docs page |
| `/docs/[slug]` | Guides: installation, cues, themes, layers, effects, frameworks, settings, AI and agents |
| `/sounds` | All sounds in categories, with search and a play button on every card |
| `/sounds/[name]` | One sound: playground, install, code, copy for AI agent, options, related sounds, previous and next |
| `/themes` | Listen to the ten themes |

## Repository

| Path | What it is |
| --- | --- |
| `apps` | This website (Next.js). |
| `packages/resound` | The library, published to npm as `@resound/resound`. |

## License

MIT
