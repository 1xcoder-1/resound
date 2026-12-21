"use client";

import { Moon02Icon, Scroll01Icon, Sun02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const THEMES = [
  { key: "light", icon: Sun02Icon, label: "Light theme" },
  { key: "dark", icon: Moon02Icon, label: "Dark theme" },
  { key: "paper", icon: Scroll01Icon, label: "Paper theme" },
] as const;

export function SiteThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className={cn("h-8 w-22 rounded-full bg-background ring-1 ring-border", className)} />;

  return (
    <div className={cn("flex h-8 rounded-full bg-background p-1 ring-1 ring-border", className)}>
      {THEMES.map(({ key, icon, label }) => {
        const active = theme === key;
        return (
          <button
            key={key}
            type="button"
            aria-label={label}
            onClick={() => setTheme(key)}
            className={cn(
              "flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors",
              active ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <HugeiconsIcon icon={icon} size={16} strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}
