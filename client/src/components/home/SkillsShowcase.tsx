import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SKILLS_DATA } from "@/lib/skills-data";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function SkillsShowcase() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-12 text-center">
          <h2 className="font-pixel mb-4 text-lg text-primary md:text-xl">Choose Your Path</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Master 8 unique skills, each with its own progression tree and powerful abilities.
            Select 3 to focus on and unlock exclusive synergies.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS_DATA.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
              >
                <Link href={`/skills/${skill.id}`}>
                  <Card className="group h-full cursor-pointer overflow-visible transition-all duration-300 hover:-translate-y-1 skill-glow">
                    <CardContent className="p-6">
                      <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-md ${skill.bgClass}/20`}>
                        <Icon className={`h-6 w-6 ${skill.textClass}`} />
                      </div>
                      <h3 className={`mb-2 font-semibold ${skill.textClass}`}>{skill.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {skill.description}
                      </p>
                      <div className="mt-4 flex items-center gap-1 text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                        <span>View Skill Tree</span>
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" asChild>
            <Link href="/skills">
              Explore All Skills
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
