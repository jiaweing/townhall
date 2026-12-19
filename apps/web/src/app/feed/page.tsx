"use client";

import { formatDistanceToNow } from "date-fns";
import { Image as ImageIcon, Loader2, Send, ThumbsUp } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { client } from "@/lib/api";

export default function FeedPage() {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);
  const [isFetching, setIsFetching] = useState(true);

  const fetchPosts = async () => {
    try {
      const res = await (client as any).updates.$get({});
      if (res.ok) {
        const data = await res.json();
        setPosts(data as any[]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsFetching(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handlePost = async () => {
    if (!content.trim()) return;
    setIsLoading(true);
    try {
      const res = await (client as any).updates.$post({
        json: { content },
      });
      if (res.ok) {
        toast.success("Update posted! +100 XP");
        setContent("");
        fetchPosts(); // Refresh feed
      } else {
        toast.error("Failed to post update");
      }
    } catch (e) {
      toast.error("Error posting update");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-2xl space-y-8 px-4 py-8">
      <div className="space-y-2">
        <h1 className="font-medium font-serif text-3xl tracking-tight">
          Town Square
        </h1>
        <p className="text-muted-foreground">What are you working on today?</p>
      </div>

      {/* Post Input */}
      <Card className="border-2 border-muted/50">
        <CardContent className="space-y-4 pt-6">
          <Textarea
            className="min-h-[80px] resize-none border-none p-0 text-lg shadow-none focus-visible:ring-0"
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your progress... (e.g., 'Fixed a bug in the payment gateway')"
            value={content}
          />
          <div className="flex items-center justify-between border-t pt-4">
            <Button className="text-muted-foreground" size="sm" variant="ghost">
              <ImageIcon className="mr-2 size-4" />
              Add Media
            </Button>
            <Button
              disabled={!content.trim() || isLoading}
              onClick={handlePost}
            >
              {isLoading ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : (
                <Send className="ml-2 size-4" />
              )}
              Post Update
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Feed */}
      <div className="space-y-4">
        {isFetching ? (
          <div className="flex justify-center py-8">
            <Loader2 className="animate-spin" />
          </div>
        ) : (
          posts.map((post: any) => (
            <Card className="overflow-hidden" key={post._id}>
              <CardHeader className="flex flex-row items-start gap-4 pb-2">
                <div className="flex size-10 items-center justify-center rounded-full bg-secondary font-medium text-xs uppercase">
                  {post.author?.username?.slice(0, 2) || "??"}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-sm">
                      {post.author?.username || "Builder"}
                    </h3>
                    <span className="text-muted-foreground text-xs">
                      {formatDistanceToNow(new Date(post.createdAt), {
                        addSuffix: true,
                      })}
                    </span>
                  </div>
                  <p className="font-medium text-orange-500 text-xs">
                    +{post.xpEarned} XP
                  </p>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 pt-0 pl-16">
                <p className="whitespace-pre-wrap text-sm leading-relaxed">
                  {post.content}
                </p>

                <div className="flex items-center gap-4 text-muted-foreground">
                  <Button className="h-8 px-2" size="sm" variant="ghost">
                    <ThumbsUp className="mr-2 size-4" />
                    {post.likes}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
