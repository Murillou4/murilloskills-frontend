import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SKILLS_DATA, getSynergiesForSkills } from "@/lib/skills-data";
import { Check, X, Sparkles, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Calculator() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const toggleSkill = (skillId: string) => {
    if (selectedSkills.includes(skillId)) {
      setSelectedSkills(selectedSkills.filter(id => id !== skillId));
    } else if (selectedSkills.length < 3) {
      setSelectedSkills([...selectedSkills, skillId]);
    }
  };

  const reset = () => setSelectedSkills([]);

  const synergies = getSynergiesForSkills(selectedSkills);
  const selectedSkillsData = selectedSkills.map(id => SKILLS_DATA.find(s => s.id === id)!);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="font-pixel text-xl text-primary mb-4">Build Calculator</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Select 3 skills to see which synergies you'll unlock. 
              In the mod, you can only focus on 3 skills at a time.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold">Choose Your Skills</h2>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">
                    {selectedSkills.length}/3 selected
                  </span>
                  {selectedSkills.length > 0 && (
                    <Button variant="ghost" size="sm" onClick={reset}>
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Reset
                    </Button>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {SKILLS_DATA.map((skill) => {
                  const Icon = skill.icon;
                  const isSelected = selectedSkills.includes(skill.id);
                  const isDisabled = selectedSkills.length >= 3 && !isSelected;

                  return (
                    <motion.div
                      key={skill.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Card 
                        className={`cursor-pointer transition-all duration-200 ${
                          isSelected 
                            ? `border-2 ${skill.borderClass}` 
                            : isDisabled 
                              ? "opacity-50 cursor-not-allowed" 
                              : "hover:-translate-y-0.5"
                        }`}
                        onClick={() => !isDisabled && toggleSkill(skill.id)}
                        data-testid={`skill-card-${skill.id}`}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className={`flex h-10 w-10 items-center justify-center rounded-md ${
                              isSelected ? skill.bgClass : `${skill.bgClass}/20`
                            }`}>
                              <Icon className={`h-5 w-5 ${isSelected ? "text-black" : skill.textClass}`} />
                            </div>
                            <div className="flex-1">
                              <h3 className={`font-medium ${isSelected ? skill.textClass : ""}`}>
                                {skill.name}
                              </h3>
                              <p className="text-xs text-muted-foreground">
                                {skill.perks.length} perks
                              </p>
                            </div>
                            {isSelected && (
                              <div className={`flex h-6 w-6 items-center justify-center rounded-full ${skill.bgClass}`}>
                                <Check className="h-4 w-4 text-black" />
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Your Build
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedSkillsData.length > 0 ? (
                    <>
                      <div className="space-y-2">
                        <h4 className="text-sm text-muted-foreground">Selected Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedSkillsData.map(skill => {
                            const Icon = skill.icon;
                            return (
                              <Badge key={skill.id} className={`${skill.bgClass} text-black gap-1`}>
                                <Icon className="h-3 w-3" />
                                {skill.name}
                              </Badge>
                            );
                          })}
                        </div>
                      </div>

                      {selectedSkills.length < 3 && (
                        <p className="text-sm text-muted-foreground">
                          Select {3 - selectedSkills.length} more skill{3 - selectedSkills.length > 1 ? "s" : ""} to see all synergies
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Click on skills to add them to your build
                    </p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Unlocked Synergies</CardTitle>
                </CardHeader>
                <CardContent>
                  <AnimatePresence mode="wait">
                    {synergies.length > 0 ? (
                      <motion.div
                        key="synergies"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="space-y-4"
                      >
                        {synergies.map(synergy => (
                          <div key={synergy.id} className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Sparkles className="h-4 w-4 text-primary" />
                              <h4 className="font-medium text-primary">{synergy.name}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground">{synergy.description}</p>
                            <Badge variant="outline" size="sm">{synergy.bonus}</Badge>
                          </div>
                        ))}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-sm text-muted-foreground"
                      >
                        {selectedSkills.length < 2 
                          ? "Select at least 2 skills to unlock synergies"
                          : "No synergies available for this combination"
                        }
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
