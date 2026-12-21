import type { ReactNode } from "react";
import { DocsNav } from "@/components/docs-nav";
import { DOC_GUIDES } from "@/lib/docs";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="h-fit lg:sticky lg:top-24">
          <DocsNav guides={DOC_GUIDES} />
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
