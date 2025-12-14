import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SKILLS_DATA } from "@/lib/skills-data";
import { Link, useParams } from "wouter";
import { ArrowLeft, Zap, Lock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

function SkillTree({ skillId }: { skillId: string }) {
  const skill = SKILLS_DATA.find(s => s.id === skillId);
  
  if (!skill) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold mb-4">Skill Not Found</h2>
        <Button asChild>
          <Link href="/skills">Back to Skills</Link>
        </Button>
      </div>
    );
  }

  const Icon = skill.icon;

  return (
    <div className="mx-auto max-w-4xl">
      <Button variant="ghost" size="sm" className="mb-6" asChild>
        <Link href="/skills">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Skills
        </Link>
      </Button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className={`mb-8 border-2 ${skill.borderClass}/30`}>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className={`inline-flex h-20 w-20 items-center justify-center rounded-lg ${skill.bgClass}/20`}>
                <Icon className={`h-10 w-10 ${skill.textClass}`} />
              </div>
              <div className="flex-1">
                <h1 className={`font-pixel text-xl mb-2 ${skill.textClass}`}>{skill.name}</h1>
                <p className="text-muted-foreground">{skill.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <h2 className="font-pixel text-sm text-primary mb-6">Skill Tree</h2>
      
      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />
        
        <div className="space-y-6">
          {skill.perks.map((perk, index) => (
            <motion.div
              key={perk.level}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="relative pl-16"
            >
              <div className={`absolute left-6 top-4 h-4 w-4 rounded-full border-2 ${skill.borderClass} bg-background flex items-center justify-center`}>
                <Check className={`h-2.5 w-2.5 ${skill.textClass}`} />
              </div>
              
              <Card className="overflow-visible">
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Badge variant="outline" size="sm">Level {perk.level}</Badge>
                    {perk.isActive && (
                      <Badge size="sm" className={`${skill.bgClass} text-black`}>
                        <Zap className="h-3 w-3 mr-1" />
                        Active
                      </Badge>
                    )}
                  </div>
                  <h3 className="font-semibold mb-1">{perk.name}</h3>
                  <p className="text-sm text-muted-foreground">{perk.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {skill.activeAbility && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="mt-12"
        >
          <h2 className="font-pixel text-sm text-primary mb-6">Active Ability</h2>
          <Card className={`border-2 ${skill.borderClass}/50`}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className={`flex h-12 w-12 items-center justify-center rounded-md ${skill.bgClass}/20`}>
                  <Zap className={`h-6 w-6 ${skill.textClass}`} />
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold mb-1 ${skill.textClass}`}>{skill.activeAbility.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{skill.activeAbility.description}</p>
                  <p className="text-xs text-muted-foreground">
                    Cooldown: <span className="text-foreground">{skill.activeAbility.cooldown}</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}

function SkillsList() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="font-pixel text-xl text-primary mb-4">Skills Wiki</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore all 8 skills, their progression paths, and unique abilities.
          Click on any skill to view its complete skill tree.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {SKILLS_DATA.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.4 }}
            >
              <Link href={`/skills/${skill.id}`}>
                <Card className="group h-full cursor-pointer overflow-visible transition-all duration-300 hover:-translate-y-1 skill-glow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-lg ${skill.bgClass}/20`}>
                        <Icon className={`h-7 w-7 ${skill.textClass}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold mb-1 ${skill.textClass}`}>{skill.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {skill.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" size="sm">{skill.perks.length} Perks</Badge>
                          {skill.activeAbility && (
                            <Badge size="sm" className={`${skill.bgClass}/20 ${skill.textClass}`}>
                              <Zap className="h-3 w-3 mr-1" />
                              Active Ability
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  const params = useParams();
  const skillId = params.skillId as string | undefined;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        {skillId ? <SkillTree skillId={skillId} /> : <SkillsList />}
      </main>
      <Footer />
    </div>
  );
}
