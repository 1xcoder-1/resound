import Link from "next/link";
import { MainProviders } from "@/components/main-providers";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <MainProviders>
      <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
        <p className="font-mono text-sm text-muted-foreground">404</p>
        <h1 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">This page made no sound.</h1>
        <p className="mt-3 text-base text-muted-foreground">
          The address does not exist. Try the sound library or the docs.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="rounded-full">
            <Link href="/sounds">Browse sounds</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/docs">Read the docs</Link>
          </Button>
        </div>
      </main>
    </MainProviders>
  );
}
