import { Crown, Flame, Gem, Medal, Trophy, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const rewards = [
  {
    icon: <Trophy className="size-8 text-yellow-500" />,
    name: "Season Champion",
    tier: "Legendary",
    desc: "Finish #1 on the Global Leaderboard",
  },
  {
    icon: <Flame className="size-8 text-orange-500" />,
    name: "Streak Master",
    tier: "Epic",
    desc: "Maintain a 30-day shipping streak",
  },
  {
    icon: <Gem className="size-8 text-blue-400" />,
    name: "Diamond Hands",
    tier: "Rare",
    desc: "Commit code for 7 consecutive days",
  },
  {
    icon: <Crown className="size-8 text-purple-500" />,
    name: "Project of the Week",
    tier: "Epic",
    desc: "Get featured on the community showcase",
  },
  {
    icon: <Zap className="size-8 text-yellow-300" />,
    name: "Fast Shipper",
    tier: "Rare",
    desc: "Ship 5 updates in a single day",
  },
  {
    icon: <Medal className="size-8 text-stone-400" />,
    name: "Early Adopter",
    tier: "Common",
    desc: "Join Season 1 in the first week",
  },
];

export function BadgeGrid() {
  return (
    <section className="relative bg-[#1a1a1a] px-6 py-24">
      {/* Background Texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #000 0, #000 10px, #111 10px, #111 20px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <h2 className="mb-16 font-black text-5xl text-white uppercase tracking-tighter md:text-7xl">
          The Supply Drop
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rewards.map((reward, i) => (
            <div
              className="group relative flex flex-col items-center gap-4 overflow-hidden border border-neutral-800 bg-neutral-900 p-6 transition-colors hover:border-orange-500/50"
              key={i}
            >
              {/* Hover Reveal Effect */}
              <div className="absolute inset-0 translate-y-full bg-orange-600/5 transition-transform duration-300 group-hover:translate-y-0" />

              <div className="rounded-full border border-neutral-800 bg-neutral-950 p-4 transition-transform duration-300 group-hover:scale-110">
                {reward.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-bold font-mono text-neutral-200 text-xl uppercase">
                  {reward.name}
                </h3>
                <span
                  className={cn(
                    "font-bold text-xs uppercase tracking-widest",
                    reward.tier === "Legendary"
                      ? "text-yellow-500"
                      : reward.tier === "Epic"
                        ? "text-purple-500"
                        : reward.tier === "Rare"
                          ? "text-blue-500"
                          : "text-stone-400"
                  )}
                >
                  {reward.tier} Item
                </span>
              </div>
              <p className="max-w-[200px] font-mono text-neutral-500 text-sm">
                {reward.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
