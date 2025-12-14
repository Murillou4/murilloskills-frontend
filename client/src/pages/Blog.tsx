import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Calendar, User, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CATEGORIES = ["All", "Updates", "Tutorials", "Community", "Behind-Scenes"];

const SAMPLE_POSTS = [
  {
    id: "1",
    title: "MurilloSkills 1.0 Release Notes",
    excerpt: "After months of development, we're excited to announce the official 1.0 release. This update includes all 8 skills, the prestige system, and daily challenges.",
    category: "Updates",
    author: "MurilloSkills Team",
    date: "Dec 10, 2025",
    featured: true,
  },
  {
    id: "2",
    title: "Getting Started with MurilloSkills",
    excerpt: "A complete beginner's guide to installing the mod and leveling your first skills efficiently.",
    category: "Tutorials",
    author: "MurilloSkills Team",
    date: "Dec 8, 2025",
    featured: false,
  },
  {
    id: "3",
    title: "Top 5 Skill Combinations for New Players",
    excerpt: "Not sure which 3 skills to pick? Here are the best beginner-friendly combinations with their synergies explained.",
    category: "Tutorials",
    author: "Community Guide",
    date: "Dec 5, 2025",
    featured: false,
  },
  {
    id: "4",
    title: "How We Balanced the Skill System",
    excerpt: "A deep dive into our balancing philosophy and how we made sure each skill is viable.",
    category: "Behind-Scenes",
    author: "MurilloSkills Team",
    date: "Dec 1, 2025",
    featured: false,
  },
  {
    id: "5",
    title: "Community Spotlight: Amazing Builds",
    excerpt: "Showcasing incredible builds created by our community using the Builder skill.",
    category: "Community",
    author: "Community Team",
    date: "Nov 28, 2025",
    featured: false,
  },
];

const categoryColors: Record<string, string> = {
  "Updates": "bg-chart-1",
  "Tutorials": "bg-chart-2",
  "Community": "bg-chart-3",
  "Behind-Scenes": "bg-chart-4",
};

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = selectedCategory === "All" 
    ? SAMPLE_POSTS 
    : SAMPLE_POSTS.filter(post => post.category === selectedCategory);

  const featuredPost = SAMPLE_POSTS.find(p => p.featured);
  const regularPosts = filteredPosts.filter(p => !p.featured || selectedCategory !== "All");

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

          {selectedCategory === "All" && featuredPost && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-12"
            >
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent p-8 md:p-12">
                    <Badge className={categoryColors[featuredPost.category]}>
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
                        <User className="h-4 w-4" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{featuredPost.date}</span>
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
                    <Badge size="sm" className={categoryColors[post.category]}>
                      {post.category}
                    </Badge>
                    <h3 className="font-semibold mt-4 mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
