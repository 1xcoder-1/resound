import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CopyForAi } from "@/components/copy-for-ai";
import { DocsContent } from "@/components/docs-content";
import { DOC_GUIDES, docGuide, docNeighbours } from "@/lib/docs";

export function generateStaticParams() {
  return DOC_GUIDES.filter((guide) => guide.slug !== "quick-start").map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = docGuide(slug);
  if (!guide) return {};
  return { title: `${guide.title} - Resound docs`, description: guide.description };
}

export default async function DocGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = docGuide(slug);
  if (!guide || guide.slug === "quick-start") notFound();

  const { previous, next } = docNeighbours(slug);

  return (
    <article className="flex flex-col gap-10">
      <header>
        <p className="text-sm font-medium text-muted-foreground">{guide.group}</p>
        <h1 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">{guide.title}</h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground md:text-lg">{guide.description}</p>
        {slug === "ai-agents" && (
          <div className="mt-5">
            <CopyForAi
              prompt={`Use @resound/resound in this project. Install with bun add @resound/resound. The 200 Interface/Video recipe sounds are app-local and play with import { playSound } from "@/lib/play-sound"; await playSound("pebble", { theme: "glass" }). Recipe sounds do not use seed or data-resound. Docs: /docs. Sounds: /sounds.`}
              variant="default"
            />
          </div>
        )}
      </header>

      <DocsContent slug={slug} />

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
