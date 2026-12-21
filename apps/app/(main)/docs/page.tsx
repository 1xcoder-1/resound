import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DocsContent } from "@/components/docs-content";
import { InstallCommand } from "@/components/install-command";
import { docGuide, docNeighbours } from "@/lib/docs";

const guide = docGuide("quick-start")!;

export const metadata: Metadata = {
  title: "Quick start - Resound docs",
  description: guide.description,
};

export default function DocsHomePage() {
  const { previous, next } = docNeighbours("quick-start");

  return (
    <article className="flex flex-col gap-10">
      <header>
        <p className="text-sm font-medium text-muted-foreground">Docs</p>
        <h1 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">{guide.title}</h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground md:text-lg">{guide.description}</p>
        <div className="mt-6">
          <InstallCommand compact />
        </div>
      </header>

      <DocsContent slug="quick-start" />

      <nav className="flex items-center justify-between gap-4 border-t pt-6">
        <div>
          {previous && (
            <Link
              href={previous.slug === "quick-start" ? "/docs" : `/docs/${previous.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              {previous.title}
            </Link>
          )}
        </div>
        <div>
          {next && (
            <Link
              href={`/docs/${next.slug}`}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium text-foreground hover:bg-muted"
            >
              {next.title}
              <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
