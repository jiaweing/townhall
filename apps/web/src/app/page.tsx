"use client";

import { formatDistanceToNow } from "date-fns";
import { ArrowRight, Loader2, Trophy } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Faq } from "@/components/faq";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { client } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

export default function Home() {
  const [userStats, setUserStats] = useState<any>(null);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [season, setSeason] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch user stats
        const statsRes = await (client as any).user.me.$get({});
        if (statsRes.ok) {
          setUserStats((await statsRes.json()) as any);
        }

        // Fetch recent activity (first 3 posts)
        const activityRes = await (client as any).updates.$get({});
        if (activityRes.ok) {
          const posts = (await activityRes.json()) as any[];
          setRecentActivity(posts.slice(0, 3));
        }

        // Fetch current season
        const seasonRes = await (client as any).season.current.$get({});
        if (seasonRes.ok) {
          const data = (await seasonRes.json()) as any;
          setSeason(data.season);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Calculate week from season dates
  const getSeasonWeek = () => {
    if (!season?.startDate) return 1;
    const start = new Date(season.startDate);
    const now = new Date();
    const diffWeeks =
      Math.floor(
        (now.getTime() - start.getTime()) / (7 * 24 * 60 * 60 * 1000)
      ) + 1;
    return Math.min(Math.max(diffWeeks, 1), 6);
  };

  // auth session for greeting
  const { data: session } = authClient.useSession();

  const week = getSeasonWeek();
  const active = season?.isActive ?? false;

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="size-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-5xl space-y-8 px-6 py-8">
      {/* Hero / Welcome */}
      <section className="space-y-4">
        <h1 className="font-medium font-serif text-4xl tracking-tight">
          Welcome back, {session?.user.name ?? "builder"}.
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Townhall is where you build cool shit in public. Share updates, earn
          XP, and climb the leaderboard.
        </p>
      </section>

      {/* Season Status Card */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card
          className="relative col-span-2 -rotate-1 overflow-hidden border-sidebar-border bg-card bg-center bg-cover transition-transform duration-300 hover:rotate-0 hover:scale-[1.01]"
          style={{ backgroundImage: "url('/assets/backgrounds/1.png')" }}
        >
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/80 via-black/20 to-transparent" />

          {/* Main Card Link Overlay */}
          {season && (
            <Link
              className="absolute inset-0 z-[5]"
              href={`/season/${season.number}`}
            >
              <span className="sr-only">View Season {season.number}</span>
            </Link>
          )}

          <CardHeader className="relative">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="font-serif text-2xl text-white">
                  {season
                    ? `Season ${season.number}: ${season.title}`
                    : "Off-Season"}
                </CardTitle>
                <CardDescription className="text-white/80">
                  {active ? `Week ${week} of 6 is active.` : "Off-season mode."}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative space-y-6">
            {active && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-white/90">
                  <span>Season Progress</span>
                  <span>{week}/6 Weeks</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/20 backdrop-blur-sm">
                  <div
                    className="h-full rounded-full bg-orange-500 transition-all"
                    style={{ width: `${(week / 6) * 100}%` }}
                  />
                </div>
              </div>
            )}

            <div className="relative z-20 flex gap-4">
              <Link href="/feed">
                <Button className="border-none bg-white text-black shadow-lg hover:bg-white/90">
                  Post an Update <ArrowRight className="ml-2 size-4" />
                </Button>
              </Link>
              <Link href="/leaderboard">
                <Button
                  className="border-white/20 bg-black/20 text-white backdrop-blur-sm hover:bg-black/40 hover:text-white"
                  variant="outline"
                >
                  View Leaderboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* User Stats / Weekly Goal */}
        <Card className="rotate-2 transition-transform duration-300 hover:rotate-0 hover:scale-[1.02]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-serif text-xl">
              <Trophy className="size-5 text-yellow-500" />
              Your Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="py-4 text-center">
              <div className="font-medium font-mono text-3xl text-orange-500">
                {userStats?.seasonXp || 0}
              </div>
              <div className="text-muted-foreground text-sm">Season XP</div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Level</span>
              <span className="font-mono">{userStats?.level || 1}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Streak</span>
              <span className="font-mono">{userStats?.streak || 0} days</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Grid */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif text-2xl">Recent Activity</h2>
          <Link className="text-sm hover:underline" href="/feed">
            View all
          </Link>
        </div>

        {recentActivity.length === 0 ? (
          <div className="rounded-lg bg-secondary/20 py-12 text-center text-muted-foreground">
            No activity yet. Be the first to post an update!
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {recentActivity.map((post: any, i: number) => (
              <Card
                className={`transition-all duration-300 hover:rotate-0 hover:scale-[1.02] hover:shadow-md ${
                  i % 4 === 0
                    ? "-rotate-2"
                    : i % 4 === 1
                      ? "rotate-2"
                      : i % 4 === 2
                        ? "-rotate-3"
                        : "rotate-3"
                }`}
                key={post._id}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-8 items-center justify-center rounded-full bg-muted font-medium text-xs">
                      {post.author?.username?.slice(0, 2) || "??"}
                    </div>
                    <div>
                      <div className="font-medium text-sm">
                        {post.author?.username || "Builder"}
                      </div>
                      <div className="text-muted-foreground text-xs">
                        {formatDistanceToNow(new Date(post.createdAt), {
                          addSuffix: true,
                        })}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="line-clamp-2 text-sm">{post.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <Faq />
    </div>
  );
}
