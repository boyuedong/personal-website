"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "./ui/card"
import { siteConfig } from "@/config/site"

const stats = [
  { label: "Location", value: siteConfig.location },
  { label: "Graduation", value: siteConfig.graduation },
  { label: "Interests", value: siteConfig.interests },
]

export function Stats() {
  return (
    <section className="container py-12">
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="glass-card hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  {stat.label}
                </p>
                <p className="text-2xl font-semibold">{stat.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

