import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import type { UserBadge, Badge as BadgeType } from "@shared/schema";
import { 
  Trophy, 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  Calendar,
  Sword,
  Pickaxe,
  Wheat,
  Award
} from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

type UserBadgeWithBadge = UserBadge & { badge: BadgeType };

const SAMPLE_SKILLS = [
  { id: "warrior", name: "Warrior", level: 45, icon: Sword, color: "skill-warrior" },
  { id: "miner", name: "Miner", level: 72, icon: Pickaxe, color: "skill-miner" },
  { id: "farmer", name: "Farmer", level: 38, icon: Wheat, color: "skill-farmer" },
];

const rarityColors: Record<string, string> = {
  common: "bg-muted text-muted-foreground",
  rare: "bg-chart-2/20 text-chart-2",
  epic: "bg-chart-3/20 text-chart-3",
  legendary: "bg-primary/20 text-primary",
};

export default function Profile() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  const { data: userBadges = [], isLoading: badgesLoading, isError: badgesError } = useQuery<UserBadgeWithBadge[]>({
    queryKey: ["/api/users", user?.id, "badges"],
    enabled: !!user?.id,
  });

  const badges = userBadges;

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12 px-4">
          <div className="mx-auto max-w-4xl space-y-8">
            <Card>
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <Skeleton className="h-24 w-24 rounded-full" />
                  <div className="flex-1 space-y-3">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-32" />
                    <div className="flex gap-4">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-10 w-16" />
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-2 w-32" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const reputation = user.reputation || 0;
  const reputationLevel = Math.floor(reputation / 100);
  const reputationProgress = reputation % 100;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || "User"} />
                    <AvatarFallback className="text-2xl">
                      {user.firstName?.[0] || user.email?.[0] || "U"}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <h1 className="font-pixel text-lg text-primary mb-2">
                      {user.firstName || user.email?.split("@")[0] || "Adventurer"}
                    </h1>
                    {user.minecraftUsername && (
                      <p className="text-sm text-muted-foreground mb-4">
                        Minecraft: {user.minecraftUsername}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Joined {user.createdAt ? format(new Date(user.createdAt), "MMM d, yyyy") : "recently"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-primary" />
                        <span>{reputation} reputation</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-center md:text-right">
                    <div className="text-3xl font-bold text-primary">{reputationLevel}</div>
                    <div className="text-sm text-muted-foreground mb-2">Guild Rank</div>
                    <Progress value={reputationProgress} className="h-2 w-32" />
                    <div className="text-xs text-muted-foreground mt-1">
                      {reputationProgress}/100 to next level
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Sword className="h-4 w-4 text-primary" />
                    Active Skills
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {SAMPLE_SKILLS.map(skill => {
                    const Icon = skill.icon;
                    const progress = (skill.level / 100) * 100;
                    return (
                      <div key={skill.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className={`flex h-8 w-8 items-center justify-center rounded-md bg-${skill.color}/20`}>
                              <Icon className="h-4 w-4" />
                            </div>
                            <span className="font-medium">{skill.name}</span>
                          </div>
                          <span className="text-sm font-medium">Lv. {skill.level}</span>
                        </div>
                        <Progress value={progress} className="h-2" />
                      </div>
                    );
                  })}
                  <p className="text-sm text-muted-foreground pt-2">
                    Link your Minecraft account to sync your in-game skills
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-primary" />
                    Badges
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {badgesLoading ? (
                    <div className="space-y-3">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <Skeleton className="h-10 w-10 rounded-md" />
                          <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-32" />
                            <Skeleton className="h-3 w-48" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : badgesError ? (
                    <div className="text-center py-8">
                      <Award className="h-12 w-12 mx-auto mb-4 text-destructive" />
                      <p className="text-sm text-destructive">Failed to load badges</p>
                    </div>
                  ) : badges.length === 0 ? (
                    <div className="text-center py-8">
                      <Award className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">No badges earned yet. Keep participating!</p>
                    </div>
                  ) : (
                    badges.map(userBadge => (
                      <div key={userBadge.id} className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-md bg-${userBadge.badge.color}/20`}>
                          <Trophy className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">{userBadge.badge.name}</span>
                            <Badge size="sm" variant="outline" className={rarityColors[userBadge.badge.rarity]}>
                              {userBadge.badge.rarity}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">{userBadge.badge.description}</p>
                        </div>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="md:col-span-2"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Activity Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 rounded-md bg-muted/50">
                      <div className="flex items-center justify-center mb-2">
                        <MessageSquare className="h-5 w-5 text-chart-2" />
                      </div>
                      <div className="text-2xl font-bold">0</div>
                      <div className="text-xs text-muted-foreground">Posts</div>
                    </div>
                    <div className="text-center p-4 rounded-md bg-muted/50">
                      <div className="flex items-center justify-center mb-2">
                        <MessageSquare className="h-5 w-5 text-chart-3" />
                      </div>
                      <div className="text-2xl font-bold">0</div>
                      <div className="text-xs text-muted-foreground">Comments</div>
                    </div>
                    <div className="text-center p-4 rounded-md bg-muted/50">
                      <div className="flex items-center justify-center mb-2">
                        <ThumbsUp className="h-5 w-5 text-chart-1" />
                      </div>
                      <div className="text-2xl font-bold">0</div>
                      <div className="text-xs text-muted-foreground">Likes Given</div>
                    </div>
                    <div className="text-center p-4 rounded-md bg-muted/50">
                      <div className="flex items-center justify-center mb-2">
                        <Star className="h-5 w-5 text-primary" />
                      </div>
                      <div className="text-2xl font-bold">{reputation}</div>
                      <div className="text-xs text-muted-foreground">Reputation</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
