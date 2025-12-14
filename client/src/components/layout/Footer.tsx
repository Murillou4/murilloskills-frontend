import { Link } from "wouter";
import { Sword, Github, MessageCircle } from "lucide-react";
import { SiDiscord } from "react-icons/si";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
                <Sword className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-pixel text-xs text-primary">MurilloSkills</span>
            </div>
            <p className="text-sm text-muted-foreground">
              A Minecraft Fabric mod that adds 8 unique RPG skills, daily challenges, and endless progression.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Navigate</h4>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
              <Link href="/skills" className="hover:text-foreground transition-colors">Skills Wiki</Link>
              <Link href="/taverna" className="hover:text-foreground transition-colors">Taverna</Link>
              <Link href="/blog" className="hover:text-foreground transition-colors">Devlog</Link>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Resources</h4>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/calculator" className="hover:text-foreground transition-colors">Build Calculator</Link>
              <a href="#download" className="hover:text-foreground transition-colors">Download Mod</a>
              <a href="#install" className="hover:text-foreground transition-colors">Installation Guide</a>
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Community</h4>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" asChild>
                <a href="https://discord.gg" target="_blank" rel="noopener noreferrer" data-testid="link-discord">
                  <SiDiscord className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" data-testid="link-github">
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <Link href="/taverna" data-testid="link-forum">
                  <MessageCircle className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>Made with passion for the Minecraft community. Not affiliated with Mojang.</p>
        </div>
      </div>
    </footer>
  );
}
