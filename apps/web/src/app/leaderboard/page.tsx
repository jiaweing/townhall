"use client";

import { Loader2, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { client } from "@/lib/api";

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await (client as any).user.leaderboard.$get({});
        if (res.ok) {
          const data = await res.json();
          setLeaderboard(data as any[]);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div className="container mx-auto max-w-4xl space-y-8 px-4 py-8">
      <div className="space-y-4 text-center">
        <h1 className="font-medium font-serif text-4xl tracking-tight">
          Leaderboards
        </h1>
        <p className="text-muted-foreground">
          Compete with your league or the world.
        </p>
      </div>

      <Tabs className="w-full" defaultValue="global">
        <div className="mb-8 flex justify-center">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="global">Season Global</TabsTrigger>
            <TabsTrigger value="league">Weekly League</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="global">
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl">
                Season 1: Global Rankings
              </CardTitle>
              <p className="text-muted-foreground text-sm">
                Top builders by Season XP.
              </p>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex justify-center p-8">
                  <Loader2 className="animate-spin" />
                </div>
              ) : (
                <div className="space-y-1">
                  {leaderboard.map((entry: any, i: number) => (
                    <div
                      className={`flex items-center justify-between rounded-lg p-3 ${i === 0 ? "border border-yellow-500/20 bg-yellow-500/10" : "hover:bg-secondary/50"}`}
                      key={entry.userId}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-8 text-center font-bold text-muted-foreground">
                          #{i + 1}
                        </div>
                        <div className="flex size-10 items-center justify-center rounded-full bg-secondary font-bold text-xs">
                          {entry.username?.substring(0, 2) || "??"}
                        </div>
                        <div>
                          <div className="font-medium text-sm">
                            {entry.username}
                          </div>
                          <div className="text-muted-foreground text-xs">
                            {entry.streak} day streak
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-medium font-mono">
                            {entry.seasonXp} XP
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  {leaderboard.length === 0 && (
                    <div className="p-8 text-center text-muted-foreground">
                      No active builders yet. Be the first!
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="league">
          <div className="py-12 text-center text-muted-foreground">
            <Trophy className="mx-auto mb-4 size-12 opacity-50" />
            <p>Weekly Leagues are coming soon in Week 2.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
