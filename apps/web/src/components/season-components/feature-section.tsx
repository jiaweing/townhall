import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FeatureSectionProps {
  title: string;
  subtitle: string;
  description: string;
  day: string;
  align?: "left" | "right";
  imageSrc?: string; // Determine if we use image or custom graphic
  children?: ReactNode; // Custom graphic slot
  className?: string;
}

export function FeatureSection({
  title,
  subtitle,
  description,
  day,
  align = "left",
  children,
  className,
}: FeatureSectionProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-neutral-800 border-b-4 px-6 py-32 md:px-12",
        align === "right" ? "bg-[#121212]" : "bg-[#0a0a0a]",
        className
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        {/* Text Content */}
        <div
          className={cn(
            "space-y-8",
            align === "right" ? "md:order-2" : "md:order-1"
          )}
        >
          <div className="flex items-center gap-4">
            <div className="-rotate-2 bg-orange-600 px-3 py-1 font-bold font-mono text-black text-xl">
              {day}
            </div>
            <div className="h-[2px] w-24 bg-neutral-700" />
          </div>

          <h2 className="font-black text-6xl text-white uppercase tracking-tighter">
            {title}
            <span className="mt-2 block font-normal font-serif text-3xl text-neutral-500 italic">
              {subtitle}
            </span>
          </h2>

          <p className="max-w-lg font-mono text-neutral-400 text-xl leading-relaxed">
            {description}
          </p>
        </div>

        {/* Visual Content */}
        <div
          className={cn(
            "relative flex min-h-[400px] items-center justify-center rounded-lg border-2 border-neutral-800 border-dashed bg-neutral-900/50 p-8",
            align === "right" ? "md:order-1" : "md:order-2"
          )}
        >
          {/* Corner accents */}
          <div className="absolute top-0 left-0 h-4 w-4 border-orange-600 border-t-2 border-l-2" />
          <div className="absolute right-0 bottom-0 h-4 w-4 border-orange-600 border-r-2 border-b-2" />

          {children}
        </div>
      </div>
    </section>
  );
}
