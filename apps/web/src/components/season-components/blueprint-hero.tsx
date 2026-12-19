"use client";

import { motion } from "framer-motion";

export function BlueprintHero() {
  return (
    <div className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden border-orange-600 border-b-8 bg-[#1a1a1a] text-[#f0f0f0]">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-center bg-cover bg-no-repeat opacity-100"
        style={{ backgroundImage: "url('/assets/backgrounds/1.png')" }}
      />

      {/* Grid Background - REMOVED per user feedback */}

      {/* Animated Blueprint Lines */}
      <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-30">
        <motion.path
          animate={{ pathLength: 1 }}
          className="drop-shadow-[0_0_10px_rgba(255,69,0,0.5)]"
          d="M0,100 Q400,300 800,100 T1600,100" // Safety Orange
          fill="none"
          initial={{ pathLength: 0 }}
          stroke="#ff4500"
          strokeWidth="2"
          transition={{
            duration: 3,
            ease: "easeInOut",
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
        <motion.path
          animate={{ x: 0 }}
          className="drop-shadow-md"
          d="M0,600 L1200,600"
          fill="none"
          initial={{ x: -1200 }}
          stroke="white"
          strokeDasharray="10 10"
          strokeWidth="1"
          transition={{
            duration: 10,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        />
      </svg>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl space-y-6 px-4 text-center md:mt-24">
        <div className="mb-4 inline-block border-2 border-orange-600 bg-black/60 px-4 py-1 font-mono text-orange-500 text-sm uppercase tracking-widest shadow-lg backdrop-blur-md">
          Townhall Season 1
        </div>

        <h1 className="font-black font-impact-style text-7xl text-white uppercase leading-none tracking-tighter drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] md:text-9xl">
          SEASON 1
          <br />
          <span className="text-orange-600 drop-shadow-[0_4px_15px_rgba(234,88,12,0.6)]">
            WILDCARD
          </span>
        </h1>

        <p className="mx-auto max-w-2xl border-white/20 border-t border-b bg-black/30 py-4 font-mono text-white/90 text-xl shadow-xl backdrop-blur-sm md:text-2xl">
          // BUILD IN PUBLIC. SHIP DAILY. CLIMB THE RANKS. \\
        </p>
      </div>

      {/* Decorative Stamps */}
      <div className="absolute right-10 bottom-10 rotate-[-15deg] rounded-xl border-4 border-white bg-black/20 p-4 opacity-40 shadow-2xl backdrop-blur-sm">
        <span className="font-black text-4xl text-white uppercase drop-shadow-md">
          Classified
        </span>
      </div>
    </div>
  );
}
