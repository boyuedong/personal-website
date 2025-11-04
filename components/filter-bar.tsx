"use client"

import { motion } from "framer-motion"
import { Badge } from "./ui/badge"
import { cn } from "@/lib/utils"
import type { ProjectCategory } from "@/lib/projects"

interface FilterBarProps {
  categories: ProjectCategory[]
  activeCategory: ProjectCategory
  onCategoryChange: (category: ProjectCategory) => void
}

export function FilterBar({
  categories,
  activeCategory,
  onCategoryChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <motion.button
          key={category}
          onClick={() => onCategoryChange(category)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-colors focus-ring",
            activeCategory === category
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          )}
          aria-label={`Filter by ${category}`}
          aria-pressed={activeCategory === category}
        >
          {category}
        </motion.button>
      ))}
    </div>
  )
}

