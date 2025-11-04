import { Github, Linkedin, Mail } from "lucide-react"
import { siteConfig } from "@/config/site"
import { Button } from "./ui/button"
import { Separator } from "./ui/separator"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/40">
      <div className="container py-8">
        <div className="flex flex-col items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="h-8 w-8 focus-ring"
              aria-label="GitHub"
            >
              <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="h-8 w-8 focus-ring"
              aria-label="LinkedIn"
            >
              <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="h-8 w-8 focus-ring"
              aria-label="Email"
            >
              <a href={siteConfig.links.email}>
                <Mail className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <Separator className="w-24" />
          <p>
            © {currentYear} · {siteConfig.location}
          </p>
        </div>
      </div>
    </footer>
  )
}

