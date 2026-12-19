import { BarChart3, Flame } from "lucide-react";
import Link from "next/link";
import Lanyard from "@/components/react-bits/Lanyard";
import { BadgeGrid } from "@/components/season-components/badge-grid";
import { BlueprintHero } from "@/components/season-components/blueprint-hero";
import { FeatureSection } from "@/components/season-components/feature-section";
import { HowItWorks } from "@/components/season-components/how-it-works";
import { LeagueBreakdown } from "@/components/season-components/league-breakdown";
import { PatchNotes } from "@/components/season-components/patch-notes";
import { Button } from "@/components/ui/button";

export default function SeasonOnePage() {
  return (
    <main className="relative z-0 min-h-screen overflow-x-hidden bg-black text-white selection:bg-orange-500 selection:text-white md:-mt-24">
      <div className="pointer-events-none fixed top-0 right-0 z-50 hidden h-screen w-screen md:block">
        <Lanyard gravity={[0, -40, 0]} position={[0, 0, 20]} />
      </div>
      <BlueprintHero />

      <HowItWorks />

      <FeatureSection
        align="left"
        day="DAY 1"
        description="Building in public is the cheat code to shipping products people actually want. Verify your market need, get accountability, and get feedback loops. In The Arena, you're not just coding—you're competing. We've introduced a 6-week ranked system. Start in Bronze and ship your way to Diamond. Only the top 1% will reach the Town Council."
        subtitle="Ranked Leagues"
        title="The Arena"
      >
        {/* Visual for Day 1 */}
        <div className="relative flex h-full w-full items-center justify-center">
          <BarChart3 className="absolute h-48 w-48 text-neutral-800 opacity-20" />
          <div className="relative z-10 rotate-3 rounded border border-neutral-700 bg-neutral-900 p-6 shadow-2xl">
            <div className="flex h-32 w-48 items-end gap-4">
              <div className="h-[40%] w-1/3 bg-neutral-800" />
              <div className="relative h-[80%] w-1/3 bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.5)]" />
              <div className="h-[60%] w-1/3 bg-neutral-800" />
            </div>
            <div className="mt-4 text-center font-mono text-neutral-400 text-sm">
              LEADERBOARD_V1
            </div>
          </div>
        </div>
      </FeatureSection>

      <LeagueBreakdown />

      <FeatureSection
        align="right"
        day="DAY 2"
        description="Keep the flame alive! Streaks are optional, but they are the ultimate flex. Maintain a weekly posting streak to keep the flame effect on your avatar. Miss a week? Extinguished. Consistency is king in the Season 1 meta."
        subtitle="The Streak Engine"
        title="Consistency"
      >
        {/* Visual for Day 2 */}
        <div className="relative flex h-full w-full items-center justify-center">
          <div className="relative">
            <Flame className="h-32 w-32 animate-pulse text-orange-500 drop-shadow-[0_0_25px_rgba(249,115,22,0.6)]" />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-orange-500/50 bg-neutral-950 px-3 py-1 font-mono text-orange-500 text-xs">
              x2.5 MULTIPLIER
            </div>
          </div>
        </div>
      </FeatureSection>

      <FeatureSection
        align="left"
        day="INFO"
        description="Anyone from anywhere in the world. We are a completely async global community. Whether you're in Tokyo, New York, or a small village, as long as you have internet and a passion to build, you are welcome. Zero followers? No problem. What matters is your drive."
        subtitle="Who Can Join?"
        title="Global Access"
      >
        {/* Visual for Info */}
        <div className="relative flex h-full w-full items-center justify-center">
          <div className="flex h-48 w-48 items-center justify-center rounded-full border-4 border-neutral-700 border-dashed bg-neutral-900/50">
            <span className="font-bold font-mono text-neutral-500 text-xl">
              NO LIMITS
            </span>
          </div>
        </div>
      </FeatureSection>

      <BadgeGrid />

      <section className="border-neutral-800 border-t bg-[#0a0a0a] py-32 text-center">
        <h3 className="mb-8 font-black text-4xl uppercase md:text-5xl">
          Are you ready?
        </h3>
        <div className="flex flex-col items-center justify-center gap-6 md:flex-row">
          <Link href="/sign-up">
            <Button
              className="h-14 rounded-none border-1 border-white/20 bg-orange-600 px-8 font-bold text-white text-xl hover:bg-orange-700"
              size="lg"
            >
              JOIN SEASON 1 NOW
            </Button>
          </Link>
          <Link href="/leaderboard">
            <Button
              className="h-14 rounded-none border-2 border-neutral-700 px-8 font-mono text-white text-xl hover:bg-neutral-800"
              size="lg"
              variant="outline"
            >
              VIEW STANDINGS
            </Button>
          </Link>
        </div>
      </section>

      <PatchNotes />
    </main>
  );
}
