import { cn } from "@/lib/utils";

export function SeasonHero({
  className,
  title,
  subtitle,
}: {
  className?: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div
      className={cn(
        "relative flex h-[60vh] flex-col items-center justify-center overflow-hidden bg-dot-black/[0.2] text-center dark:bg-dot-white/[0.2]",
        className
      )}
    >
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />

      <div className="relative z-20 mx-auto max-w-4xl space-y-6 px-4">
        <div className="inline-block rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 font-medium text-orange-500 text-sm backdrop-blur-sm">
          Update 1.0 Live Now
        </div>
        <h1 className="bg-gradient-to-b from-neutral-800 to-neutral-500 bg-clip-text font-bold font-serif text-6xl text-transparent tracking-tighter md:text-9xl dark:from-neutral-200 dark:to-neutral-500">
          {title}
        </h1>
        <p className="mx-auto max-w-2xl font-light text-neutral-600 text-xl md:text-2xl dark:text-neutral-300">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
