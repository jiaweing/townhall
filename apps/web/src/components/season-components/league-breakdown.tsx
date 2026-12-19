import { Crown, Gem, Medal, Shield, Sword, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

const leagues = [
  {
    name: "Bronzesmith",
    icon: Sword,
    color: "text-orange-700",
    bg: "bg-orange-900/20",
    border: "border-orange-800",
    percent: "Open Entry",
    desc: "The proving grounds. Start your journey here.",
  },
  {
    name: "Ironclad",
    icon: Shield,
    color: "text-slate-400",
    bg: "bg-slate-900/20",
    border: "border-slate-700",
    percent: "Top 75%",
    desc: "Forged in consistency. Show up daily.",
  },
  {
    name: "Silverhand",
    icon: Medal,
    color: "text-neutral-300",
    bg: "bg-neutral-800/30",
    border: "border-neutral-500",
    percent: "Top 50%",
    desc: "Refining the craft. Quality meets constraints.",
  },
  {
    name: "Goldenglow",
    icon: Trophy,
    color: "text-yellow-400",
    bg: "bg-yellow-900/20",
    border: "border-yellow-600",
    percent: "Top 20%",
    desc: "The standard of excellence. Revenue or Reach.",
  },
  {
    name: "Diamondheart",
    icon: Gem,
    color: "text-cyan-400",
    bg: "bg-cyan-900/20",
    border: "border-cyan-500",
    percent: "Top 5%",
    desc: "Unbreakable. Elite builders only.",
  },
  {
    name: "Town Council",
    icon: Crown,
    color: "text-red-500",
    bg: "bg-red-950/30",
    border: "border-red-600",
    percent: "Top 10 Users",
    desc: "Governance & Legend Status. The rulers.",
  },
];

export function LeagueBreakdown() {
  return (
    <section className="border-neutral-900 border-t bg-[#0f0f0f] px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-black text-4xl text-white uppercase tracking-tighter md:text-6xl">
            The Hierarchy
          </h2>
          <p className="mx-auto max-w-2xl font-mono text-lg text-neutral-400">
            Climb the ranks. Secure your legacy.
            <br />
            <span className="text-orange-600">
              Weekly demarcations reset every Sunday.
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {leagues.map((league, i) => (
            <div
              className={cn(
                "relative rounded-xl border-2 p-6 transition-all hover:-translate-y-1 hover:shadow-2xl",
                league.bg,
                league.border
              )}
              key={i}
            >
              <div className="mb-4 flex items-start justify-between">
                <league.icon className={cn("size-10", league.color)} />
                <span
                  className={cn(
                    "rounded border bg-black/50 px-2 py-1 font-bold font-mono text-xs",
                    league.color,
                    league.border
                  )}
                >
                  {league.percent}
                </span>
              </div>

              <h3
                className={cn(
                  "mb-2 font-black text-2xl uppercase",
                  league.color
                )}
              >
                {league.name}
              </h3>
              <p className="font-mono text-neutral-400 text-sm leading-relaxed">
                {league.desc}
              </p>

              {/* Decorative Corner */}
              <div
                className={cn(
                  "absolute right-2 bottom-2 h-2 w-2 rounded-full",
                  league.color.replace("text-", "bg-")
                )}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
