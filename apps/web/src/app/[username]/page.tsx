"use client";

import { Calendar, Flame, Github, Globe, Loader2, Twitter } from "lucide-react";
import { use, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { client } from "@/lib/api";

export default function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = use(params);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await (client as any).profile[":username"].$get({
          param: { username },
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          setUser(null);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [username]);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <div className="container py-8 text-center">User not found.</div>;
  }

  return (
    <div className="container mx-auto max-w-5xl space-y-8 px-4 py-8">
      {/* Header */}
      <div className="flex flex-col items-start gap-8 md:flex-row">
        <div className="flex size-32 shrink-0 items-center justify-center rounded-full bg-secondary font-medium text-4xl text-muted-foreground">
          {(user.name || "?").substring(0, 1)}
        </div>

        <div className="flex-1 space-y-4">
          <div>
            <h1 className="font-medium font-serif text-3xl">{user.name}</h1>
            <p className="text-muted-foreground">@{user.name}</p>
          </div>

          <p className="max-w-xl text-lg">Builder on Townhall.</p>

          <div className="flex flex-wrap gap-4 text-muted-foreground text-sm">
            <div className="flex items-center gap-1">
              <Calendar className="size-4" />
              Joined {new Date(user.createdAt).toLocaleDateString()}
            </div>
          </div>

          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              <Twitter className="mr-2 size-4" /> Twitter
            </Button>
            <Button size="sm" variant="outline">
              <Github className="mr-2 size-4" /> GitHub
            </Button>
            <Button size="sm" variant="outline">
              <Globe className="mr-2 size-4" /> Website
            </Button>
          </div>
        </div>

        {/* Stats Card */}
        <Card className="w-full border-none bg-sidebar-accent/50 md:w-64">
          <CardContent className="space-y-4 pt-6">
            <div>
              <div className="text-muted-foreground text-sm uppercase tracking-wider">
                Level
              </div>
              <div className="font-medium font-mono text-3xl">
                {user.level || 1}
              </div>
            </div>
            <div>
              <div className="text-muted-foreground text-sm uppercase tracking-wider">
                Total XP
              </div>
              <div className="font-medium font-mono text-3xl text-orange-500">
                {user.totalXp}
              </div>
            </div>
            <div className="flex items-center gap-2 text-orange-600">
              <Flame className="size-5 fill-orange-600" />
              <span className="font-medium">{user.streak} day streak</span>
            </div>
          </CardContent>
        </Card>

        {/* Medals Card */}
        <Card className="w-full border-none bg-sidebar-accent/50 md:w-64">
          <CardHeader className="pb-2">
            <CardTitle className="font-medium text-muted-foreground text-sm uppercase tracking-wider">
              Season Medals
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  alt="Gold"
                  className="size-6"
                  src="/assets/icons/Activities/1st Place Medal.png"
                />
                <span className="font-medium">Gold</span>
              </div>
              <span className="font-mono">{user.goldMedals || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  alt="Silver"
                  className="size-6"
                  src="/assets/icons/Activities/2nd Place Medal.png"
                />
                <span className="font-medium">Silver</span>
              </div>
              <span className="font-mono">{user.silverMedals || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  alt="Bronze"
                  className="size-6"
                  src="/assets/icons/Activities/3rd Place Medal.png"
                />
                <span className="font-medium">Bronze</span>
              </div>
              <span className="font-mono">{user.bronzeMedals || 0}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Projects - Placeholder since managing projects is another complexity */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b pb-2">
          <h2 className="font-serif text-2xl">Projects</h2>
          <Button size="sm" variant="outline">
            Add Project
          </Button>
        </div>

        <div className="rounded-lg bg-secondary/20 py-8 text-center text-muted-foreground italic">
          No projects added yet.
        </div>
      </section>
    </div>
  );
}
