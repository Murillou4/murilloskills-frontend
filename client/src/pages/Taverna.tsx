import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Post, User } from "@shared/schema";
import { 
  Plus, 
  ArrowUp, 
  ArrowDown, 
  MessageSquare, 
  Clock, 
  Filter,
  Lightbulb,
  Bug,
  Hammer,
  MessageCircle,
  Loader2
} from "lucide-react";
import { motion } from "framer-motion";
import { formatDistanceToNow } from "date-fns";

const CATEGORIES = [
  { id: "suggestions", label: "Suggestions", icon: Lightbulb, color: "bg-chart-4" },
  { id: "bugs", label: "Bug Reports", icon: Bug, color: "bg-destructive" },
  { id: "builds", label: "Builds & Guides", icon: Hammer, color: "bg-chart-1" },
  { id: "off-topic", label: "Off Topic", icon: MessageCircle, color: "bg-chart-2" },
];

const statusColors: Record<string, string> = {
  "open": "bg-muted text-muted-foreground",
  "in-development": "bg-chart-4/20 text-chart-4",
  "implemented": "bg-chart-1/20 text-chart-1",
  "closed": "bg-destructive/20 text-destructive",
};

type PostWithAuthor = Post & { author: User };

export default function Taverna() {
  const { isAuthenticated, user } = useAuth();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newPost, setNewPost] = useState({ category: "", title: "", content: "" });

  const { data: posts = [], isLoading, isError, error } = useQuery<PostWithAuthor[]>({
    queryKey: ["/api/posts"],
  });

  const createPostMutation = useMutation({
    mutationFn: async (data: { title: string; content: string; category: string }) => {
      await apiRequest("/api/posts", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
      setCreateDialogOpen(false);
      setNewPost({ category: "", title: "", content: "" });
      toast({ title: "Post created!", description: "Your post is now visible to the community." });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({ title: "Unauthorized", description: "Logging in again...", variant: "destructive" });
        setTimeout(() => { window.location.href = "/api/login"; }, 500);
        return;
      }
      toast({ title: "Error", description: "Failed to create post", variant: "destructive" });
    },
  });

  const voteMutation = useMutation({
    mutationFn: async ({ postId, value }: { postId: string; value: number }) => {
      await apiRequest(`/api/posts/${postId}/vote`, {
        method: "POST",
        body: JSON.stringify({ value }),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/posts"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({ title: "Unauthorized", description: "Please log in to vote", variant: "destructive" });
        return;
      }
      toast({ title: "Error", description: "Failed to vote", variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.category || !newPost.title || !newPost.content) {
      toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
      return;
    }
    createPostMutation.mutate(newPost);
  };

  const filteredPosts = selectedCategory === "all" 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="font-pixel text-xl text-primary mb-2">The Taverna</h1>
              <p className="text-muted-foreground">
                Share ideas, report bugs, and connect with fellow adventurers
              </p>
            </div>
            
            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button data-testid="button-create-post">
                  <Plus className="h-4 w-4 mr-2" />
                  New Post
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                  <DialogTitle>Create a Post</DialogTitle>
                </DialogHeader>
                {isAuthenticated ? (
                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Category</label>
                      <Select value={newPost.category} onValueChange={(value) => setNewPost(p => ({ ...p, category: value }))}>
                        <SelectTrigger data-testid="select-category">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map(cat => (
                            <SelectItem key={cat.id} value={cat.id}>
                              {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Title</label>
                      <Input 
                        placeholder="Enter your post title" 
                        data-testid="input-post-title"
                        value={newPost.title}
                        onChange={(e) => setNewPost(p => ({ ...p, title: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Content</label>
                      <Textarea 
                        placeholder="Share your thoughts..."
                        className="min-h-32"
                        data-testid="input-post-content"
                        value={newPost.content}
                        onChange={(e) => setNewPost(p => ({ ...p, content: e.target.value }))}
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" type="button" onClick={() => setCreateDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit" data-testid="button-submit-post" disabled={createPostMutation.isPending}>
                        {createPostMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                        Post
                      </Button>
                    </div>
                  </form>
                ) : (
                  <div className="py-8 text-center">
                    <p className="text-muted-foreground mb-4">
                      You need to be logged in to create posts
                    </p>
                    <Button asChild>
                      <a href="/api/login">Join Guild</a>
                    </Button>
                  </div>
                )}
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-6">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Button 
              variant={selectedCategory === "all" ? "secondary" : "ghost"} 
              size="sm"
              onClick={() => setSelectedCategory("all")}
            >
              All
            </Button>
            {CATEGORIES.map(cat => (
              <Button 
                key={cat.id}
                variant={selectedCategory === cat.id ? "secondary" : "ghost"} 
                size="sm"
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </Button>
            ))}
          </div>

          <div className="space-y-4">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i}>
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <Skeleton className="h-20 w-12" />
                      <div className="flex-1 space-y-3">
                        <Skeleton className="h-5 w-24" />
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : isError ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <MessageCircle className="h-12 w-12 mx-auto mb-4 text-destructive" />
                  <p className="text-destructive font-medium mb-2">Failed to load posts</p>
                  <p className="text-muted-foreground text-sm">Please try refreshing the page</p>
                </CardContent>
              </Card>
            ) : filteredPosts.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">No posts yet. Be the first to start a discussion!</p>
                </CardContent>
              </Card>
            ) : (
              filteredPosts.map((post, index) => {
                const category = CATEGORIES.find(c => c.id === post.category);
                const CategoryIcon = category?.icon || MessageCircle;
                const voteScore = (post.upvotes || 0) - (post.downvotes || 0);

                return (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                  >
                    <Card className="hover:-translate-y-0.5 transition-transform cursor-pointer">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <div className="flex flex-col items-center gap-1 text-sm">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8" 
                              data-testid={`button-upvote-${post.id}`}
                              onClick={() => isAuthenticated && voteMutation.mutate({ postId: post.id, value: 1 })}
                              disabled={voteMutation.isPending}
                            >
                              <ArrowUp className="h-4 w-4" />
                            </Button>
                            <span className="font-medium">{voteScore}</span>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8" 
                              data-testid={`button-downvote-${post.id}`}
                              onClick={() => isAuthenticated && voteMutation.mutate({ postId: post.id, value: -1 })}
                              disabled={voteMutation.isPending}
                            >
                              <ArrowDown className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <Badge size="sm" className={category?.color}>
                                <CategoryIcon className="h-3 w-3 mr-1" />
                                {category?.label}
                              </Badge>
                              {post.status && (
                                <Badge size="sm" variant="outline" className={statusColors[post.status]}>
                                  {post.status.replace("-", " ")}
                                </Badge>
                              )}
                            </div>

                            <h3 className="font-semibold mb-2 line-clamp-1">{post.title}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                              {post.content}
                            </p>

                            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <Avatar className="h-5 w-5">
                                  <AvatarImage src={post.author.profileImageUrl || undefined} />
                                  <AvatarFallback className="text-xs">
                                    {post.author.firstName?.[0] || post.author.email?.[0] || "U"}
                                  </AvatarFallback>
                                </Avatar>
                                <span>{post.author.firstName || post.author.email?.split("@")[0] || "Anonymous"}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <MessageSquare className="h-4 w-4" />
                                <span>0</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                <span>{post.createdAt ? formatDistanceToNow(new Date(post.createdAt), { addSuffix: true }) : "just now"}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
