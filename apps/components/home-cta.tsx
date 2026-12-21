import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RESOUND_SOUND_COUNT, RESOUND_THEME_COUNT } from "@/lib/resound";

interface HomeCtaProps {
  heading: string;
  button: { label: string; href: string };
  marquee?: string;
  note?: string;
  footnote?: string;
  className?: string;
}

const REPEATS = 8;

export function HomeCta({ heading, button, marquee, note, footnote, className }: HomeCtaProps) {
  const line = marquee ? `${marquee} · `.repeat(REPEATS) : "";

  return (
    <section className={className ? `relative w-full overflow-hidden bg-background py-16 md:py-20 ${className}` : "relative w-full overflow-hidden bg-background py-16 md:py-20"}>
      {marquee && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center overflow-hidden select-none">
          <div className="flex w-max shrink-0 animate-[home-cta-marquee_40s_linear_infinite] whitespace-nowrap text-foreground/[0.06] motion-reduce:animate-none">
            {[0, 1].map((copy) => (
              <span key={copy} className="text-[18vw] font-medium leading-none tracking-tighter md:text-[12vw]">
                {line}
              </span>
            ))}
          </div>
        </div>
      )}
      <style>{"@keyframes home-cta-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}"}</style>

      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-4 text-center md:px-6">
        <h2 className="text-balance text-3xl font-medium leading-[1.05] tracking-tight text-foreground md:text-4xl lg:text-5xl">
          {heading}
        </h2>
        {note && <p className="mt-4 max-w-xl text-balance text-base text-muted-foreground md:text-lg">{note}</p>}
        <Button asChild size="sm" className="mt-8 rounded-full">
          <Link href={button.href}>
            {button.label}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
        {footnote && <p className="mt-6 text-sm text-muted-foreground">{footnote}</p>}
      </div>
    </section>
  );
}

export function HomeStats() {
  const stats = [
    { value: String(RESOUND_SOUND_COUNT), label: "Sounds ready to play" },
    { value: String(RESOUND_THEME_COUNT), label: "Loudness-matched themes" },
    { value: "11", label: "Semantic cues" },
    { value: "0", label: "Audio files or dependencies" },
  ];
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1 bg-background p-5">
          <span className="text-2xl font-medium tracking-tight md:text-3xl">{stat.value}</span>
          <span className="text-sm text-muted-foreground">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
