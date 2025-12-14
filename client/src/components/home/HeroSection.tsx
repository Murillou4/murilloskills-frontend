import { Button } from "@/components/ui/button";
import { Download, Users, Sword, Sparkles } from "lucide-react";
import { SiDiscord } from "react-icons/si";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] overflow-hidden bg-gradient-to-b from-background via-card to-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-1/4 top-1/4 h-32 w-32 rounded-full bg-skill-miner/30 blur-3xl" />
        <div className="absolute right-1/4 top-1/3 h-40 w-40 rounded-full bg-skill-warrior/30 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 h-36 w-36 rounded-full bg-skill-farmer/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
        <motion.div 
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-primary">Version 1.0 Now Available for Fabric 1.21</span>
          </motion.div>

          <h1 className="font-pixel mb-6 text-2xl leading-relaxed text-foreground md:text-3xl lg:text-4xl">
            <span className="text-primary">Level Up</span> Your<br />
            Minecraft Adventure
          </h1>

          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            8 unique skills, 48+ perks, daily challenges, and endless progression.
            Transform your survival experience with the most immersive RPG mod.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="gap-2 font-medium" data-testid="button-download">
              <Download className="h-5 w-5" />
              Download Mod
            </Button>
            <Button variant="outline" size="lg" className="gap-2 backdrop-blur-sm" asChild data-testid="button-discord">
              <a href="https://discord.gg" target="_blank" rel="noopener noreferrer">
                <SiDiscord className="h-5 w-5" />
                Join Discord
              </a>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground md:gap-12">
            <div className="flex items-center gap-2">
              <Download className="h-5 w-5 text-primary" />
              <span><strong className="text-foreground">10,000+</strong> Downloads</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <span><strong className="text-foreground">500+</strong> Active Players</span>
            </div>
            <div className="flex items-center gap-2">
              <Sword className="h-5 w-5 text-primary" />
              <span><strong className="text-foreground">8</strong> Unique Skills</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
