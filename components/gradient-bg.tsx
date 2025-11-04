"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function GradientBg() {
  const [accent, setAccent] = useState("1")

  useEffect(() => {
    const stored = localStorage.getItem("accent-palette")
    if (stored) {
      setAccent(stored)
      document.documentElement.setAttribute("data-accent", stored)
    } else {
      document.documentElement.setAttribute("data-accent", "1")
    }

    const observer = new MutationObserver(() => {
      const current = document.documentElement.getAttribute("data-accent")
      if (current) setAccent(current)
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-accent"],
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute inset-0 gradient-bg-1"
        animate={{
          backgroundPosition: ["0% 0%", "100% 100%"],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        style={{
          backgroundSize: "200% 200%",
        }}
      />
      <motion.div
        className="absolute -top-1/2 -left-1/2 w-full h-full rounded-full blur-3xl opacity-30 gradient-bg-2"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -bottom-1/2 -right-1/2 w-full h-full rounded-full blur-3xl opacity-30 gradient-bg-2"
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}

