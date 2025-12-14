import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Trophy, Clock, Zap } from "lucide-react";
import { motion } from "framer-motion";

const SAMPLE_CHALLENGES = [
  {
    id: "1",
    title: "Zombie Slayer",
    description: "Defeat 100 zombies",
    skillType: "warrior",
    progress: 67,
    target: 100,
    reward: 500,
    timeLeft: "8h 23m",
  },
  {
    id: "2",
    title: "Deep Miner",
    description: "Mine 50 iron ore below Y=0",
    skillType: "miner",
    progress: 32,
    target: 50,
    reward: 350,
    timeLeft: "8h 23m",
  },
  {
    id: "3",
    title: "Master Angler",
    description: "Catch 25 fish",
    skillType: "fisher",
    progress: 25,
    target: 25,
    reward: 250,
    timeLeft: "8h 23m",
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

export function DailyChallenges() {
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
            <span>Resets in 8h 23m</span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {SAMPLE_CHALLENGES.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              viewport={{ once: true }}
            >
              <Card className={`h-full ${challenge.progress >= challenge.target ? "border-primary/50" : ""}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <Badge size="sm" className={skillColors[challenge.skillType]}>
                        {challenge.skillType}
                      </Badge>
                      <CardTitle className="mt-2 text-base">{challenge.title}</CardTitle>
                    </div>
                    {challenge.progress >= challenge.target && (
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
                        {challenge.progress}/{challenge.target}
                      </span>
                    </div>
                    <Progress 
                      value={(challenge.progress / challenge.target) * 100} 
                      className="h-2"
                    />
                  </div>

                  <div className="flex items-center gap-1 text-sm">
                    <Zap className="h-4 w-4 text-primary" />
                    <span className="font-medium text-primary">{challenge.reward} XP</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
