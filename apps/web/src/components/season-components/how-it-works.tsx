import { Hammer, Rocket, Trophy } from "lucide-react";

export function HowItWorks() {
  return (
    <section className="border-neutral-800 border-y bg-[#1a1a1a] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row">
          {/* Step 1 */}
          <div className="group relative flex-1">
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent transition-all duration-500 group-hover:h-full group-hover:opacity-10" />
            <div className="relative z-10 h-full border border-neutral-800 bg-neutral-900 p-8">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                <Hammer className="size-8 text-blue-500" />
              </div>
              <h3 className="mb-4 font-black text-3xl text-white uppercase">
                1. Build
              </h3>
              <p className="font-mono text-neutral-400 leading-relaxed">
                Create anything. Code, content, art, or business. Log your daily
                progress in the Town Square to earn XP.
              </p>
            </div>
          </div>

          {/* Arrow Mobile (Hidden MD) */}
          <div className="flex justify-center text-neutral-600 md:hidden">
            ↓
          </div>

          {/* Step 2 */}
          <div className="group relative flex-1">
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent transition-all duration-500 group-hover:h-full group-hover:opacity-10" />
            <div className="relative z-10 h-full border border-neutral-800 bg-neutral-900 p-8">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10">
                <Rocket className="size-8 text-orange-500" />
              </div>
              <h3 className="mb-4 font-black text-3xl text-white uppercase">
                2. Ship
              </h3>
              <p className="font-mono text-neutral-400 leading-relaxed">
                Consistency is key. Maintain your streak to unlock the 2.5x
                Score Multiplier. Don't let the flame die.
              </p>
            </div>
          </div>

          {/* Arrow Mobile (Hidden MD) */}
          <div className="flex justify-center text-neutral-600 md:hidden">
            ↓
          </div>

          {/* Step 3 */}
          <div className="group relative flex-1">
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent transition-all duration-500 group-hover:h-full group-hover:opacity-10" />
            <div className="relative z-10 h-full border border-neutral-800 bg-neutral-900 p-8">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-yellow-500/20 bg-yellow-500/10">
                <Trophy className="size-8 text-yellow-500" />
              </div>
              <h3 className="mb-4 font-black text-3xl text-white uppercase">
                3. Win
              </h3>
              <p className="font-mono text-neutral-400 leading-relaxed">
                Climb the leagues. Top performers earn Season Badges, exclusive
                merch, and a spot on the Council.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
