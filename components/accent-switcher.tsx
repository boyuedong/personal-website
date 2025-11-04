"use client"

import { useEffect, useState } from "react"
import { Palette } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const palettes = [
  {
    id: "1",
    name: "Indigo → Violet → Pink",
    colors: [
      "bg-[hsl(250,95%,68%)]",
      "bg-[hsl(270,91%,65%)]",
      "bg-[hsl(330,81%,60%)]",
    ],
  },
  {
    id: "2",
    name: "Emerald → Teal → Cyan",
    colors: [
      "bg-[hsl(160,84%,39%)]",
      "bg-[hsl(180,90%,50%)]",
      "bg-[hsl(195,100%,50%)]",
    ],
  },
  {
    id: "3",
    name: "Orange → Rose → Pink",
    colors: [
      "bg-[hsl(25,95%,53%)]",
      "bg-[hsl(350,89%,60%)]",
      "bg-[hsl(330,81%,60%)]",
    ],
  },
  {
    id: "4",
    name: "Blue → Cyan → Teal",
    colors: [
      "bg-[hsl(217,91%,60%)]",
      "bg-[hsl(195,100%,50%)]",
      "bg-[hsl(180,90%,50%)]",
    ],
  },
]

export function AccentSwitcher() {
  const [current, setCurrent] = useState("1")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem("accent-palette")
    if (stored) {
      setCurrent(stored)
      document.documentElement.setAttribute("data-accent", stored)
    }
  }, [])

  const handleSelect = (id: string) => {
    setCurrent(id)
    document.documentElement.setAttribute("data-accent", id)
    localStorage.setItem("accent-palette", id)
    setOpen(false)
  }

  const currentPalette = palettes.find((p) => p.id === current) || palettes[0]

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="focus-ring"
          aria-label="Change accent color"
        >
          <Palette className="h-5 w-5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64" align="end">
        <div className="space-y-2">
          <p className="text-sm font-medium">Accent Color</p>
          <div className="grid grid-cols-1 gap-2">
            {palettes.map((palette) => (
              <button
                key={palette.id}
                onClick={() => handleSelect(palette.id)}
                className={cn(
                  "flex items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent focus-ring",
                  current === palette.id && "border-primary bg-accent"
                )}
                aria-label={`Select ${palette.name} palette`}
              >
                <div className="flex gap-1">
                  {palette.colors.map((color, i) => (
                    <div
                      key={i}
                      className={cn("h-6 w-6 rounded-full", color)}
                    />
                  ))}
                </div>
                <span className="text-sm">{palette.name}</span>
              </button>
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

