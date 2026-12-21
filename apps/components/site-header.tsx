"use client";

import { Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { GitHubLogo } from "@/components/icons/github-logo";
import { SiteLogo } from "@/components/site-logo";
import { SiteThemeToggle } from "@/components/site-theme-toggle";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/docs", label: "Docs" },
  { href: "/sounds", label: "Sounds" },
  { href: "/themes", label: "Themes" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" aria-label="Resound home" className="flex items-center">
          <SiteLogo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                isActive(item.href) ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/AnaArsonist/resound"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resound on GitHub"
            title="GitHub"
            className="hidden size-9 items-center justify-center rounded-full bg-muted/60 text-foreground transition-colors hover:bg-muted sm:flex"
          >
            <GitHubLogo width={16} height={16} />
          </a>
          <SiteThemeToggle className="hidden sm:flex" />
          <Button asChild size="sm" className="hidden rounded-full md:inline-flex">
            <Link href="/docs">Get started</Link>
          </Button>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="flex size-9 items-center justify-center rounded-full bg-muted/60 md:hidden"
          >
            <HugeiconsIcon icon={Menu01Icon} size={18} strokeWidth={2} />
          </button>
        </div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-72 p-6">
          <SheetTitle className="flex items-center">
            <SiteLogo />
          </SheetTitle>
          <nav className="mt-8 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-base font-medium",
                  isActive(item.href) ? "bg-muted text-foreground" : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://github.com/AnaArsonist/resound"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg px-3 py-2 text-base font-medium text-muted-foreground"
            >
              GitHub
            </a>
          </nav>
          <div className="mt-6">
            <SiteThemeToggle />
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
