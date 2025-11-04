"use client"

import { motion } from "framer-motion"
import { Badge } from "./ui/badge"

const skills = [
  "Python",
  "SQL",
  "Java",
  "C++",
  "JS/TS",
  "AWS",
  "Snowflake",
  "PyTorch",
  "Tableau",
  "Git",
]

export function Skills() {
  return (
    <section className="container py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        <h2 className="text-2xl font-semibold">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              <Badge variant="secondary" className="text-sm px-3 py-1">
                {skill}
              </Badge>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

