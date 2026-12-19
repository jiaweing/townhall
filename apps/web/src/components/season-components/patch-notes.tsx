import { CheckCircle2 } from "lucide-react";

export function PatchNotes() {
  return (
    <section className="border-neutral-800 border-t-8 bg-[#111] px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 flex items-center gap-4 font-black text-4xl text-white uppercase">
          <span className="text-orange-600">v1.0.0</span> Patch Notes
        </h2>

        <div className="space-y-12 font-mono text-neutral-300">
          {/* Gameplay Changes */}
          <div>
            <h3 className="mb-4 border-neutral-800 border-b pb-2 font-bold text-orange-500 text-xl uppercase tracking-wider">
              Gameplay Changes
            </h3>
            <ul className="space-y-3">
              {[
                "Added 'Leagues': Compete in 6-week cycles.",
                "Added 'Daily Streaks': Consistency multiplier enabled (up to 2.5x).",
                "Updated 'XP Calculation': Code commits now grant significant XP boost.",
                "Fixed an issue where 'Motivation' would drop after 2 weeks.",
              ].map((item, i) => (
                <li className="flex items-start gap-3" key={i}>
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual Updates */}
          <div>
            <h3 className="mb-4 border-neutral-800 border-b pb-2 font-bold text-blue-500 text-xl uppercase tracking-wider">
              Visual Updates
            </h3>
            <ul className="space-y-3">
              {[
                "Townhall has been re-textured with a new 'Industrial' theme.",
                "Added new particle effects for level-ups.",
                "Updated the user dashboard for better readability.",
              ].map((item, i) => (
                <li className="flex items-start gap-3" key={i}>
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 text-center text-neutral-600 text-sm">
          Townhall Season 1 &copy; 2026. All rights reserved.
        </div>
      </div>
    </section>
  );
}
