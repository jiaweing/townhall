"use client";

import { useEffect, useState } from "react";
import { Particles } from "@/components/ui/particles";
import { cn } from "@/lib/utils";

export function MagicalBackground({
  show,
  pulse = true,
  className,
}: {
  show: boolean;
  pulse?: boolean;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-[51] transition-opacity duration-700",
        show ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {/* Center Burst/Glow - Golden Orange (Warm) */}
      <div
        className={cn(
          "absolute top-1/2 left-1/2 h-[60vw] min-h-[600px] w-[60vw] min-w-[600px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(217,119,87,0.4)_0%,rgba(0,0,0,0)_70%)] blur-[60px]",
          pulse && "animate-pulse"
        )}
      />

      {/* Floating Particles - Centered & Fine */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2">
        <Particles
          className="absolute inset-0"
          color="#d97757"
          ease={80}
          quantity={200}
          refresh
          vy={-0.3}
        />
      </div>
    </div>
  );
}
