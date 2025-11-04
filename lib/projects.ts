export type ProjectCategory = "All" | "ML" | "Backend" | "Quant" | "Data Viz"

export interface Project {
  id: string
  title: string
  description: string
  category: ProjectCategory[]
  tech: string[]
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    id: "chewy-year-review",
    title: "Chewy Year-in-Review",
    description:
      "Multi-agent pipeline for generating personalized year-in-review reports using Snowflake and AWS Bedrock.",
    category: ["ML", "Backend"],
    tech: ["Python", "Snowflake", "AWS Bedrock", "Multi-agent"],
    github: "#", // TODO: Add GitHub link
    demo: "#", // TODO: Add demo link
  },
  {
    id: "hpc-gpu-cpu",
    title: "HPC GPU vs CPU Performance",
    description:
      "Comparative analysis of GPU vs CPU performance in high-performance computing environments using Slurm and PyTorch Lightning.",
    category: ["ML", "Quant"],
    tech: ["Python", "PyTorch", "Slurm", "PL"],
    github: "#", // TODO: Add GitHub link
  },
  {
    id: "thrifter",
    title: "Thrifter",
    description:
      "ML-powered recommendation system with MongoDB backend and React frontend for personalized shopping experiences.",
    category: ["ML", "Backend"],
    tech: ["Python", "MongoDB", "React", "Node.js"],
    github: "#", // TODO: Add GitHub link
    demo: "#", // TODO: Add demo link
  },
  {
    id: "campsite-reviews",
    title: "Campsite Reviews",
    description:
      "Full-stack MERN application for campsite reviews with user authentication and real-time updates.",
    category: ["Backend"],
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "#", // TODO: Add GitHub link
    demo: "#", // TODO: Add demo link
  },
  {
    id: "chinese-mnist",
    title: "ChineseMNIST CNN",
    description:
      "Convolutional Neural Network for recognizing Chinese characters from the MNIST-style dataset.",
    category: ["ML"],
    tech: ["Python", "PyTorch", "CNN"],
    github: "#", // TODO: Add GitHub link
  },
  {
    id: "marketing-mix",
    title: "Marketing Mix Optimizer",
    description:
      "Data visualization and optimization tool for marketing mix modeling using Tableau and SQL analytics.",
    category: ["Data Viz", "Quant"],
    tech: ["SQL", "Tableau", "Optimization"],
    github: "#", // TODO: Add GitHub link
    demo: "#", // TODO: Add demo link
  },
]

