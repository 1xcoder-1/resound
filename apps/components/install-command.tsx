"use client";

import { Check, Copy, Terminal } from "lucide-react";
import { useState } from "react";
import { INSTALL_COMMANDS, type PackageManager } from "@/lib/resound";
import { cn } from "@/lib/utils";

const MANAgERS = Object.keys(INSTALL_COMMANDS) as PackageManager[];

export function InstallCommand({ className, compact = false }: { className?: string; compact?: boolean }) {
  const [manager, setManager] = useState<PackageManager>("bun");
  const [copied, setCopied] = useState(false);
  const command = INSTALL_COMMANDS[manager];

  async function copy() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={cn("w-full max-w-xl overflow-hidden rounded-xl border bg-card", className)}>
      <div className="flex items-center justify-between gap-2 border-b bg-muted/50 px-3 py-2">
        {compact ? (
          <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Terminal className="size-3.5" />
            Install
          </span>
        ) : (
          <div className="flex items-center gap-1">
            {MANAgERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setManager(item)}
                className={cn(
                  "cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  manager === item
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item}
              </button>
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={copy}
          aria-label="Copy install command"
          className="flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
        >
          {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-sm text-foreground">
        <span className="select-none text-muted-foreground">$ </span>
        {command}
      </pre>
    </div>
  );
}
