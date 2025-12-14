import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { SkillsShowcase } from "@/components/home/SkillsShowcase";
import { DailyChallenges } from "@/components/home/DailyChallenges";
import { FeaturesSection } from "@/components/home/FeaturesSection";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <SkillsShowcase />
        <DailyChallenges />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
