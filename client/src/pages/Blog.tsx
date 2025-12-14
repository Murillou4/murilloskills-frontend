import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { BlogPost, User } from "@shared/schema";
import { Calendar, User as UserIcon, ArrowRight, FileText } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

const CATEGORIES = ["All", "Updates", "Tutorials", "Community", "Behind-Scenes"];

type BlogPostWithAuthor = BlogPost & { author: User | null };

const categoryColors: Record<string, string> = {
  "updates": "bg-chart-1",
  "tutorials": "bg-chart-2",
  "community": "bg-chart-3",
  "behind-scenes": "bg-chart-4",
};

const SAMPLE_POSTS: BlogPostWithAuthor[] = [
  {
    id: "1",
    title: "MurilloSkills 1.0 Release Notes",
    slug: "murilloskills-1-0-release",
    excerpt: "After months of development, we're excited to announce the official 1.0 release. This update includes all 8 skills, the prestige system, and daily challenges.",
    content: "",
    category: "updates",
    featuredImage: null,
    authorId: null,
    isPublished: true,
    publishedAt: new Date("2025-12-10"),
    createdAt: new Date("2025-12-10"),
    updatedAt: new Date("2025-12-10"),
    author: null,
  },
  {
    id: "2",
    title: "Getting Started with MurilloSkills",
    slug: "getting-started",
    excerpt: "A complete beginner's guide to installing the mod and leveling your first skills efficiently.",
    content: "",
    category: "tutorials",
    featuredImage: null,
    authorId: null,
    isPublished: true,
    publishedAt: new Date("2025-12-08"),
    createdAt: new Date("2025-12-08"),
    updatedAt: new Date("2025-12-08"),
    author: null,
  },
  {
    id: "3",
    title: "Top 5 Skill Combinations for New Players",
    slug: "top-skill-combinations",
    excerpt: "Not sure which 3 skills to pick? Here are the best beginner-friendly combinations with their synergies explained.",
    content: "",
    category: "tutorials",
    featuredImage: null,
    authorId: null,
    isPublished: true,
    publishedAt: new Date("2025-12-05"),
    createdAt: new Date("2025-12-05"),
    updatedAt: new Date("2025-12-05"),
    author: null,
  },
  {
    id: "4",
    title: "How We Balanced the Skill System",
    slug: "balancing-skills",
    excerpt: "A deep dive into our balancing philosophy and how we made sure each skill is viable.",
    content: "",
    category: "behind-scenes",
    featuredImage: null,
    authorId: null,
    isPublished: true,
    publishedAt: new Date("2025-12-01"),
    createdAt: new Date("2025-12-01"),
    updatedAt: new Date("2025-12-01"),
    author: null,
  },
  {
    id: "5",
    title: "Community Spotlight: Amazing Builds",
    slug: "community-spotlight-builds",
    excerpt: "Showcasing incredible builds created by our community using the Builder skill.",
    content: "",
    category: "community",
    featuredImage: null,
    authorId: null,
    isPublished: true,
    publishedAt: new Date("2025-11-28"),
    createdAt: new Date("2025-11-28"),
    updatedAt: new Date("2025-11-28"),
    author: null,
  },
];

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { data: blogPosts, isLoading } = useQuery<BlogPostWithAuthor[]>({
    queryKey: ["/api/blog"],
  });

  const posts = blogPosts && blogPosts.length > 0 ? blogPosts : SAMPLE_POSTS;

  const filteredPosts = selectedCategory === "All" 
    ? posts 
    : posts.filter(post => post.category.toLowerCase() === selectedCategory.toLowerCase());

  const featuredPost = posts[0];
  const regularPosts = filteredPosts.filter(p => p.id !== featuredPost?.id || selectedCategory !== "All");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="font-pixel text-xl text-primary mb-4">Devlog</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Updates, tutorials, and stories from the MurilloSkills community
            </p>
          </div>

          {isLoading ? (
            <div className="mb-12">
              <Card>
                <CardContent className="p-8 md:p-12 space-y-4">
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-8 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-10 w-32 mt-4" />
                </CardContent>
              </Card>
            </div>
          ) : selectedCategory === "All" && featuredPost && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-12"
            >
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-8 md:p-12">
                    <Badge className={categoryColors[featuredPost.category.toLowerCase()] || "bg-primary"}>
                      {featuredPost.category}
                    </Badge>
                    <h2 className="font-pixel text-lg text-primary mt-4 mb-4">
                      {featuredPost.title}
                    </h2>
                    <p className="text-muted-foreground mb-6 max-w-2xl">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                      <div className="flex items-center gap-2">
                        <UserIcon className="h-4 w-4" />
                        <span>{featuredPost.author?.firstName || "MurilloSkills Team"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{featuredPost.publishedAt ? format(new Date(featuredPost.publishedAt), "MMM d, yyyy") : "Draft"}</span>
                      </div>
                    </div>
                    <Button>
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          <div className="flex flex-wrap items-center gap-2 mb-8">
            {CATEGORIES.map(cat => (
              <Button 
                key={cat}
                variant={selectedCategory === cat ? "secondary" : "ghost"} 
                size="sm"
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          {isLoading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Card key={i} className="h-full">
                  <CardContent className="p-6 space-y-4">
                    <Skeleton className="h-5 w-20" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                    <div className="flex gap-4">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-4 w-20" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : regularPosts.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No blog posts in this category yet.</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {regularPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                >
                  <Card className="h-full cursor-pointer hover:-translate-y-0.5 transition-transform">
                    <CardContent className="p-6">
                      <Badge size="sm" className={categoryColors[post.category.toLowerCase()] || "bg-primary"}>
                        {post.category}
                      </Badge>
                      <h3 className="font-semibold mt-4 mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <UserIcon className="h-3 w-3" />
                          <span>{post.author?.firstName || "MurilloSkills Team"}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{post.publishedAt ? format(new Date(post.publishedAt), "MMM d, yyyy") : "Draft"}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
