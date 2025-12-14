import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Trophy, Clock, Zap, Target } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import type { DailyChallenge } from "@shared/schema";
import { differenceInHours, differenceInMinutes } from "date-fns";

const SAMPLE_CHALLENGES: DailyChallenge[] = [
  {
    id: "1",
    title: "Zombie Slayer",
    description: "Defeat 100 zombies",
    skillType: "warrior",
    targetAmount: 100,
    currentProgress: 67,
    rewardXp: 500,
    isActive: true,
    expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000),
    createdAt: new Date(),
  },
  {
    id: "2",
    title: "Deep Miner",
    description: "Mine 50 iron ore below Y=0",
    skillType: "miner",
    targetAmount: 50,
    currentProgress: 32,
    rewardXp: 350,
    isActive: true,
    expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000),
    createdAt: new Date(),
  },
  {
    id: "3",
    title: "Master Angler",
    description: "Catch 25 fish",
    skillType: "fisher",
    targetAmount: 25,
    currentProgress: 25,
    rewardXp: 250,
    isActive: true,
    expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000),
    createdAt: new Date(),
  },
];

const skillColors: Record<string, string> = {
  warrior: "bg-skill-warrior text-black",
  miner: "bg-skill-miner text-white",
  farmer: "bg-skill-farmer text-black",
  fisher: "bg-skill-fisher text-black",
  archer: "bg-skill-archer text-white",
  blacksmith: "bg-skill-blacksmith text-black",
  builder: "bg-skill-builder text-white",
  explorer: "bg-skill-explorer text-white",
};

function formatTimeLeft(expiresAt: Date | null): string {
  if (!expiresAt) return "N/A";
  const now = new Date();
  const expiry = new Date(expiresAt);
  if (expiry <= now) return "Expired";
  
  const hours = differenceInHours(expiry, now);
  const minutes = differenceInMinutes(expiry, now) % 60;
  return `${hours}h ${minutes}m`;
}

export function DailyChallenges() {
  const { data: challenges, isLoading } = useQuery<DailyChallenge[]>({
    queryKey: ["/api/challenges"],
  });

  const displayChallenges = challenges && challenges.length > 0 ? challenges : SAMPLE_CHALLENGES;
  const timeLeft = displayChallenges[0]?.expiresAt ? formatTimeLeft(displayChallenges[0].expiresAt) : "8h 23m";

  return (
    <section className="bg-card py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-pixel mb-2 text-lg text-primary md:text-xl">Daily Challenges</h2>
            <p className="text-muted-foreground">Complete quests, earn XP, climb the ranks</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Resets in {timeLeft}</span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Card key={i} className="h-full">
                <CardHeader className="pb-3">
                  <Skeleton className="h-5 w-20 mb-2" />
                  <Skeleton className="h-6 w-3/4" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-4 w-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-2 w-full" />
                  </div>
                  <Skeleton className="h-4 w-20" />
                </CardContent>
              </Card>
            ))
          ) : displayChallenges.length === 0 ? (
            <Card className="md:col-span-3">
              <CardContent className="py-12 text-center">
                <Target className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">No active challenges right now. Check back later!</p>
              </CardContent>
            </Card>
          ) : (
            displayChallenges.map((challenge, index) => {
              const progress = challenge.currentProgress || 0;
              const isComplete = progress >= challenge.targetAmount;
              
              return (
                <motion.div
                  key={challenge.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  <Card className={`h-full ${isComplete ? "border-primary/50" : ""}`}>
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <Badge size="sm" className={skillColors[challenge.skillType] || "bg-primary"}>
                            {challenge.skillType}
                          </Badge>
                          <CardTitle className="mt-2 text-base">{challenge.title}</CardTitle>
                        </div>
                        {isComplete && (
                          <Trophy className="h-5 w-5 text-primary" />
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{challenge.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">
                            {progress}/{challenge.targetAmount}
                          </span>
                        </div>
                        <Progress 
                          value={(progress / challenge.targetAmount) * 100} 
                          className="h-2"
                        />
                      </div>

                      <div className="flex items-center gap-1 text-sm">
                        <Zap className="h-4 w-4 text-primary" />
                        <span className="font-medium text-primary">{challenge.rewardXp} XP</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
