"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Github, Linkedin, Mail } from "lucide-react"
import { siteConfig } from "@/config/site"
import { AccentSwitcher } from "./accent-switcher"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
]

export function Header() {
  const pathname = usePathname()

  return (
    <>
      <div className="bg-yellow-500/10 border-b border-yellow-500/20 text-center py-2 px-4">
        <p className="text-sm font-medium text-yellow-600 dark:text-yellow-400">
          ⚠️ Website is getting some changes right now, links don't work! Come back later!
        </p>
      </div>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="font-mono text-lg font-semibold focus-ring rounded-md"
          aria-label="Home"
        >
          {siteConfig.name}
        </Link>
        <nav className="flex items-center gap-2">
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium transition-colors focus-ring rounded-md",
                  pathname === item.href
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="focus-ring"
              aria-label="GitHub"
            >
              <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="focus-ring"
              aria-label="LinkedIn"
            >
              <a href={siteConfig.links.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="focus-ring"
              aria-label="Email"
            >
              <a href={siteConfig.links.email}>
                <Mail className="h-5 w-5" />
              </a>
            </Button>
            <AccentSwitcher />
          </div>
        </nav>
      </div>
    </header>
    </>
  )
}

