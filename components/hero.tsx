"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Download, ExternalLink } from "lucide-react"
import { Button } from "./ui/button"
import { siteConfig } from "@/config/site"
import { useState } from "react"

export function Hero() {
  const [imageError, setImageError] = useState(false)

  return (
    <section className="container py-20 md:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="text-xl text-muted-foreground">
            Applied & Computational Math + AI · USC
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            {siteConfig.bio}
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="focus-ring">
              <Link href="/projects">
                View Projects
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="focus-ring">
              <Link href="/resume">
                Download Resume
                <Download className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative h-64 w-64 md:h-80 md:w-80 rounded-full overflow-hidden glass-card border-2 border-border/50 shadow-2xl bg-muted">
            {!imageError ? (
              <Image
                src="/headshot.jpg"
                alt={`${siteConfig.name} headshot`}
                fill
                className="object-cover"
                priority
                unoptimized
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="flex items-center justify-center h-full w-full text-muted-foreground">
                <span className="text-lg">Photo</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

