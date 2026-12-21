export interface DocGuide {
  slug: string;
  title: string;
  description: string;
  group: string;
}

/** Every guide in the docs, in sidebar order. `/docs` itself shows "quick-start". */
export const DOC_GUIDES: DocGuide[] = [
  {
    slug: "quick-start",
    title: "Quick start",
    description: "Install Resound, bind the markup and play your first sound in under a minute.",
    group: "Start",
  },
  {
    slug: "installation",
    title: "Installation",
    description: "Add @resound/resound to a React, Next.js, Vue, Svelte or plain web project.",
    group: "Start",
  },
  {
    slug: "cues",
    title: "Cues",
    description: "The eleven semantic cues every theme carries, and how emphasis changes them.",
    group: "Core",
  },
  {
    slug: "themes",
    title: "Themes",
    description: "Ten built-in themes matched by loudness, and how to switch or make your own.",
    group: "Core",
  },
  {
    slug: "layers",
    title: "Layers",
    description: "Tones, FM voices, noise, struck objects and the small kit parts.",
    group: "Build",
  },
  {
    slug: "effects",
    title: "Effects",
    description: "Reverb, room, hall, echo and saturation for cues and themes.",
    group: "Build",
  },
  {
    slug: "frameworks",
    title: "Frameworks",
    description: "React, Vue and Svelte adapters, plus the vanilla API.",
    group: "Build",
  },
  {
    slug: "settings",
    title: "Settings",
    description: "Volume, enable and disable, hold and stop. Your app owns the controls.",
    group: "Reference",
  },
  {
    slug: "ai-agents",
    title: "AI & agents",
    description: "Copy a prompt and let your agent wire Resound into your project.",
    group: "Reference",
  },
];

export function docGuide(slug: string): DocGuide | undefined {
  return DOC_GUIDES.find((guide) => guide.slug === slug);
}

export function docNeighbours(slug: string): { previous: DocGuide | null; next: DocGuide | null } {
  const index = DOC_GUIDES.findIndex((guide) => guide.slug === slug);
  return {
    previous: index > 0 ? DOC_GUIDES[index - 1]! : null,
    next: index >= 0 && index < DOC_GUIDES.length - 1 ? DOC_GUIDES[index + 1]! : null,
  };
}
