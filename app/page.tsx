import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { Skills } from "@/components/skills"
import { HighlightCard } from "@/components/highlight-card"

const highlights = [
  {
    title: "Year-in-Review Multi-Agent Pipeline",
    company: "Chewy",
    description:
      "Built a multi-agent pipeline using Snowflake and AWS Bedrock to generate personalized year-in-review reports for customers.",
    tech: ["Snowflake", "Bedrock", "Multi-agent", "Python"],
  },
  {
    title: "Software Engineer",
    company: "Peak Design",
    description:
      "Developed full-stack features using React, Node.js, Redis, and AWS Lambda. Built scalable backend services and optimized performance.",
    tech: ["React", "Node.js", "Redis", "AWS Lambda"],
  },
  {
    title: "Data Analyst",
    company: "PM Warehouse",
    description:
      "Increased sales by 32% through data-driven insights. Analyzed trends using SQL, Neo4j, and Tableau to optimize inventory and marketing strategies.",
    tech: ["SQL", "Neo4j", "Tableau", "Data Analysis"],
  },
]

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Skills />
      <section className="container py-12">
        <h2 className="text-2xl font-semibold mb-6">Highlights</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((highlight, index) => (
            <HighlightCard
              key={highlight.title}
              title={highlight.title}
              company={highlight.company}
              description={highlight.description}
              tech={highlight.tech}
              index={index}
            />
          ))}
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Boyue Dong",
            jobTitle: "Applied & Computational Math + AI Student",
            alumniOf: {
              "@type": "EducationalOrganization",
              name: "University of Southern California",
            },
            address: {
              "@type": "PostalAddress",
              addressLocality: "Los Angeles",
              addressRegion: "CA",
            },
          }),
        }}
      />
    </>
  )
}

