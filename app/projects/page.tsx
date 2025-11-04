"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { projects, type ProjectCategory } from "@/lib/projects"
import { ProjectCard } from "@/components/project-card"
import { FilterBar } from "@/components/filter-bar"

const categories: ProjectCategory[] = ["All", "ML", "Backend", "Quant", "Data Viz"]

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All")

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects
    return projects.filter((project) =>
      project.category.includes(activeCategory)
    )
  }, [activeCategory])

  return (
    <div className="container py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Projects</h1>
          <p className="text-lg text-muted-foreground">
            A collection of my work across machine learning, backend engineering, quantitative analysis, and data visualization.
          </p>
        </div>
        <FilterBar
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
        {filteredProjects.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No projects found in this category.</p>
          </div>
        )}
      </motion.div>
    </div>
  )
}

