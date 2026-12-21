import { cn } from "@/lib/utils";

/** The Resound mark: a small stack of sound bars, drawn in currentColor. */
export function ResoundMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-6", className)}
    >
      <rect x="2" y="9" width="2.4" height="6" rx="1.2" fill="currentColor" opacity="0.55" />
      <rect x="6.4" y="5" width="2.4" height="14" rx="1.2" fill="currentColor" opacity="0.8" />
      <rect x="10.8" y="2.5" width="2.4" height="19" rx="1.2" fill="currentColor" />
      <rect x="15.2" y="6.5" width="2.4" height="11" rx="1.2" fill="currentColor" opacity="0.8" />
      <rect x="19.6" y="9.5" width="2.4" height="5" rx="1.2" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

export function SiteLogo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2 font-medium tracking-tight", className)}>
      <ResoundMark className="text-[#FF7322]" />
      <span className="text-lg leading-none">resound</span>
    </span>
  );
}
