import { Card, CardContent } from "@/components/ui/card";
import { Layers, Users, Trophy, Zap, Shield, Star } from "lucide-react";
import { motion } from "framer-motion";

const FEATURES = [
  {
    icon: Layers,
    title: "8 Unique Skills",
    description: "Master Miner, Warrior, Farmer, Fisher, Archer, Blacksmith, Builder, and Explorer",
  },
  {
    icon: Star,
    title: "48+ Perks",
    description: "Unlock powerful abilities at levels 10, 25, 50, 75, and 100",
  },
  {
    icon: Zap,
    title: "Active Abilities",
    description: "Use special powers like Rain Dance, Ore Scanner, and Battle Cry",
  },
  {
    icon: Trophy,
    title: "Daily Challenges",
    description: "Complete daily quests for bonus XP and exclusive rewards",
  },
  {
    icon: Shield,
    title: "Skill Synergies",
    description: "Combine 3 skills to unlock powerful synergy bonuses",
  },
  {
    icon: Users,
    title: "Prestige System",
    description: "Reset skills for permanent bonuses and prestige titles",
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <h2 className="font-pixel mb-4 text-lg text-primary md:text-xl">Mod Features</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Everything you need for the ultimate RPG experience in Minecraft
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="mb-2 font-semibold">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
