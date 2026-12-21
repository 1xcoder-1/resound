import { Package } from "lucide-react";
import { SiteLogo } from "@/components/site-logo";
import { typography } from "@/lib/typography";
import { cn } from "@/lib/utils";
import { INSTALL_COMMANDS, RESOUND_SOUND_COUNT } from "@/lib/resound";
import Link from "next/link";

const COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Library",
    links: [
      { label: "All sounds", href: "/sounds" },
      { label: "Themes", href: "/themes" },
      { label: "Cues", href: "/docs/cues" },
      { label: "Layers", href: "/docs/layers" },
    ],
  },
  {
    title: "Docs",
    links: [
      { label: "Quick start", href: "/docs" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Frameworks", href: "/docs/frameworks" },
      { label: "AI & agents", href: "/docs/ai-agents" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "GitHub", href: "https://github.com/AnaArsonist/resound", external: true },
      { label: "X", href: "https://x.com/anahoward", external: true },
      { label: "npm", href: "https://www.npmjs.com/package/@resound/resound", external: true },
      { label: "License", href: "https://github.com/AnaArsonist/resound/blob/main/LICENSE", external: true },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-background py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="max-w-md">
            <Link href="/" aria-label="Resound home" className="flex items-center">
              <SiteLogo />
            </Link>
            <h2 className={cn(typography.h2, "mt-6 text-foreground")}>Sound is part of the interface.</h2>
            <p className="mt-3 text-base text-muted-foreground">
              {RESOUND_SOUND_COUNT} layered sounds, synchronized live with Web Audio. No audio files,
              no runtime dependencies. One command installs the package and the code is yours to tune.
            </p>
            <pre className="mt-6 overflow-x-auto rounded-xl bg-muted px-4 py-3 font-mono text-sm text-foreground">
              {INSTALL_COMMANDS.bun}
            </pre>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-medium text-foreground">{column.title}</h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Resound. MIT license.</p>
          <a
            href="https://www.npmjs.com/package/@resound/resound"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Package className="size-4" />
            @resound/resound
          </a>
        </div>
      </div>
    </footer>
  );
}
