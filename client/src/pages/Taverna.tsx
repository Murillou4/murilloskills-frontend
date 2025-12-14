import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  MessageCircle
} from "lucide-react";
import { motion } from "framer-motion";

const CATEGORIES = [
  { id: "suggestions", label: "Suggestions", icon: Lightbulb, color: "bg-chart-4" },
  { id: "bugs", label: "Bug Reports", icon: Bug, color: "bg-destructive" },
  { id: "builds", label: "Builds & Guides", icon: Hammer, color: "bg-chart-1" },
  { id: "off-topic", label: "Off Topic", icon: MessageCircle, color: "bg-chart-2" },
];

const SAMPLE_POSTS = [
  {
    id: "1",
    title: "Suggestion: Add a Cooking skill",
    content: "It would be amazing to have a Cooking skill that works with the Farmer skill. You could cook food for better buffs, maybe even create potions...",
    category: "suggestions",
    author: { name: "MinecraftFan42", avatar: null },
    upvotes: 47,
    downvotes: 3,
    comments: 12,
    status: "in-development",
    createdAt: "2 hours ago",
  },
  {
    id: "2",
    title: "Bug: Ore Scanner not highlighting ancient debris",
    content: "When using the Miner's Ore Scanner ability in the Nether, ancient debris blocks are not being highlighted like other ores...",
    category: "bugs",
    author: { name: "NetherExplorer", avatar: null },
    upvotes: 23,
    downvotes: 1,
    comments: 8,
    status: "open",
    createdAt: "5 hours ago",
  },
  {
    id: "3",
    title: "My Warrior + Miner + Blacksmith build guide",
    content: "After 100+ hours with this build, I can say it's the most versatile for both combat and resource gathering. Here's my complete guide...",
    category: "builds",
    author: { name: "ProGamer2024", avatar: null },
    upvotes: 89,
    downvotes: 7,
    comments: 34,
    status: null,
    createdAt: "1 day ago",
  },
];

const statusColors: Record<string, string> = {
  "open": "bg-muted text-muted-foreground",
  "in-development": "bg-chart-4/20 text-chart-4",
  "implemented": "bg-chart-1/20 text-chart-1",
  "closed": "bg-destructive/20 text-destructive",
};

export default function Taverna() {
  const { isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const filteredPosts = selectedCategory === "all" 
    ? SAMPLE_POSTS 
    : SAMPLE_POSTS.filter(post => post.category === selectedCategory);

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
                  <form className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Category</label>
                      <Select>
                        <SelectTrigger>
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
                      <Input placeholder="Enter your post title" data-testid="input-post-title" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Content</label>
                      <Textarea 
                        placeholder="Share your thoughts..."
                        className="min-h-32"
                        data-testid="input-post-content"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" type="button" onClick={() => setCreateDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button type="submit" data-testid="button-submit-post">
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
            {filteredPosts.map((post, index) => {
              const category = CATEGORIES.find(c => c.id === post.category);
              const CategoryIcon = category?.icon || MessageCircle;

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
                          <Button variant="ghost" size="icon" className="h-8 w-8" data-testid={`button-upvote-${post.id}`}>
                            <ArrowUp className="h-4 w-4" />
                          </Button>
                          <span className="font-medium">{post.upvotes - post.downvotes}</span>
                          <Button variant="ghost" size="icon" className="h-8 w-8" data-testid={`button-downvote-${post.id}`}>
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
                                <AvatarImage src={post.author.avatar || undefined} />
                                <AvatarFallback className="text-xs">
                                  {post.author.name[0]}
                                </AvatarFallback>
                              </Avatar>
                              <span>{post.author.name}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageSquare className="h-4 w-4" />
                              <span>{post.comments}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{post.createdAt}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
