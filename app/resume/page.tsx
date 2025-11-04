"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Download, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function ResumePage() {
  const [embedError, setEmbedError] = useState(false)

  useEffect(() => {
    // Check if PDF embed is likely to work
    const checkEmbed = () => {
      try {
        const testEmbed = document.createElement("embed")
        testEmbed.src = "/resume.pdf"
        testEmbed.type = "application/pdf"
        testEmbed.style.display = "none"
        document.body.appendChild(testEmbed)
        setTimeout(() => {
          document.body.removeChild(testEmbed)
        }, 100)
      } catch (error) {
        setEmbedError(true)
      }
    }
    checkEmbed()
  }, [])

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = "/resume.pdf"
    link.download = "Boyue-Dong-Resume.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleOpenNewTab = () => {
    window.open("/resume.pdf", "_blank", "noopener,noreferrer")
  }

  return (
    <div className="container py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold">Resume</h1>
            <p className="text-lg text-muted-foreground mt-2">
              Download or view my resume in a new tab.
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleDownload} className="focus-ring">
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
            <Button
              variant="outline"
              onClick={handleOpenNewTab}
              className="focus-ring"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Open in New Tab
            </Button>
          </div>
        </div>
        <Card className="glass-card overflow-hidden">
          <CardContent className="p-0">
            {!embedError ? (
              <embed
                src="/resume.pdf"
                type="application/pdf"
                className="w-full h-[calc(100vh-300px)] min-h-[600px]"
                aria-label="Resume PDF"
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-12 text-center space-y-4 min-h-[600px]">
                <p className="text-lg text-muted-foreground">
                  Unable to display PDF inline. Please download or open in a new tab.
                </p>
                <div className="flex gap-2">
                  <Button onClick={handleDownload} className="focus-ring">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleOpenNewTab}
                    className="focus-ring"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Open in New Tab
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

