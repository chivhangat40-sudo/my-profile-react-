import * as React from "react"
import { motion } from "framer-motion"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "./carousel"
import { Card, CardContent } from "./card"
import { ChevronRight } from "lucide-react"
interface Project {
  id: number
  title: string
  description: string
  image: string
  tech: string[]
  link?: string
  github?: string
  cpanel?: string
  netlify?: string
  other?: { name: string; github?: string; cpanel?: string }[]
  video?: string
}
interface Gallery4Props {
  projects?: Project[]
}
const defaultProjects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration",
    image:
      "https://images.unsplash.com/photo-1460925895917-adf4e565db91?w=500&h=300&fit=crop",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "https://github.com/chivhangat40-sudo",
  },
  {
    id: 2,
    title: "AI Chat Application",
    description: "Real-time chat app with AI-powered responses",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
    tech: ["React", "WebSocket", "OpenAI", "Express"],
    link: "https://github.com/chivhangat40-sudo",
  },
  {
    id: 3,
    title: "Data Analytics Dashboard",
    description: "Interactive dashboard for real-time data visualization",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=500&h=300&fit=crop",
    tech: ["React", "D3.js", "PostgreSQL", "Python"],
    link: "https://github.com/chivhangat40-sudo",
  },
  {
    id: 4,
    title: "Mobile Fitness App",
    description: "Cross-platform fitness tracking application",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop",
    tech: ["React Native", "Firebase", "TypeScript"],
    link: "https://github.com/chivhangat40-sudo",
  },
  {
    id: 5,
    title: "Social Media Platform",
    description: "Community-driven social networking platform",
    image:
      "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=500&h=300&fit=crop",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
    link: "https://github.com/chivhangat40-sudo",
  },
  {
    id: 6,
    title: "Music Streaming Service",
    description: "High-fidelity music streaming with smart playlists",
    image:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&h=300&fit=crop",
    tech: ["React", "Web Audio API", "Node.js", "Redis"],
    link: "https://github.com/chivhangat40-sudo",
  },
  {
    id: 7,
    title: "Markdown Blog",
    description: "A fast, modern markdown-powered blog platform with live preview and easy publishing.",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=500&h=300&fit=crop",
    tech: ["React", "Markdown", "Vite", "Tailwind CSS"],
    link: "https://github.com/chivhangat40-sudo/markdown-blog",
  },
  {
    id: 8,
    title: "Blog API + React",
    description: "RESTful Blog API with a React frontend for seamless content management.",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=500&h=300&fit=crop",
    tech: ["React", "Express", "MongoDB", "REST API"],
    link: "https://github.com/chivhangat40-sudo/blog-api-react",
  },
  {
    id: 9,
    title: "My Profile (React)",
    description: "Personal profile site built with React, featuring projects, skills, and contact info.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&h=300&fit=crop",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    link: "https://github.com/chivhangat40-sudo/my-profile-react",
  },
]
const Gallery4 = ({ projects = defaultProjects }: Gallery4Props) => {
  const [api, setApi] = React.useState<any>(null)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }
  return (
    <motion.div
      className="w-full"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
    >
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        setApi={setApi}
        className="relative w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {projects.map((project) => (
            <CarouselItem
              key={project.id}
              className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <motion.div
                variants={cardVariants}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="overflow-hidden border-0 bg-gradient-to-br from-slate-900 to-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <CardContent className="p-0">
                    {}
                    <div className="relative h-48 md:h-56 overflow-hidden">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      />
                      {}
                      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/40 via-cyan-600/30 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                      {}
                      <div className="absolute inset-0 border-2 border-transparent bg-gradient-to-r from-violet-500 via-cyan-500 to-violet-500 bg-clip-border opacity-0 hover:opacity-20 transition-opacity duration-300" />
                    </div>
                    {}
                    <div className="p-4 md:p-6">
                      {}
                      <motion.h3
                        className="text-lg md:text-xl font-bold text-white mb-2 truncate"
                        whileHover={{ color: "#06b6d4" }}
                      >
                        {project.title}
                      </motion.h3>
                      {}
                      <p className="text-slate-300 text-sm md:text-base mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      {}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.slice(0, 3).map((tech, idx) => {
                          const isReact = tech.toLowerCase().includes("react");
                          const repo = project.github ? project.github.replace(/\/$/, "") : null;
                          const href = repo && isReact ? `${repo}/search?q=react&type=code` : repo || null;
                          const content = (
                            <motion.span
                              key={idx}
                              className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-violet-500/20 to-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium"
                              whileHover={{
                                scale: 1.05,
                                borderColor: "#06b6d4",
                              }}
                            >
                              {tech}
                            </motion.span>
                          );
                          return href ? (
                            <a key={idx} href={href} target="_blank" rel="noopener noreferrer" className="inline-block">
                              {content}
                            </a>
                          ) : (
                            content
                          );
                        })}
                      </div>
                      {}
                      <div className="flex items-center gap-3">
                        {project.github ? (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 bg-slate-900/50 px-3 py-1 rounded-md border border-white/5 hover:bg-cyan-600 hover:text-white transition-colors"
                          >
                            View Code
                          </a>
                        ) : null}
                        {(project.demo || project.netlify || project.cpanel) && (
                          <motion.a
                            href={project.demo || project.netlify || project.cpanel}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 bg-slate-900/50 px-3 py-1 rounded-md border border-white/5 hover:bg-violet-600 hover:text-white transition-colors"
                          >
                            Demo
                          </motion.a>
                        )}
                        {project.video && (
                          <motion.a
                            href={project.video}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 bg-slate-900/50 px-3 py-1 rounded-md border border-white/5 hover:bg-rose-600 hover:text-white transition-colors"
                          >
                            Video
                          </motion.a>
                        )}
                        {}
                        {!project.github && !project.cpanel && (
                          <motion.a
                            href={project.link || "#"}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-white transition-colors group"
                            whileHover={{ x: 5 }}
                          >
                            View Project
                            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </motion.a>
                        )}
                      </div>
                      {}
                      {project.other && project.other.length > 0 && (
                        <div className="mt-4 space-y-2">
                          {project.other.map((o, i) => (
                            <div key={i} className="flex items-center justify-between bg-slate-900/30 px-3 py-2 rounded-md">
                              <span className="text-sm text-white">{o.name}</span>
                              <div className="flex items-center gap-2">
                                {o.github && (
                                  <a href={o.github} target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-300 underline">GitHub</a>
                                )}
                                {o.cpanel && (
                                  <a href={o.cpanel} target="_blank" rel="noopener noreferrer" className="text-sm text-violet-300 underline">Demo</a>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
        >
          <CarouselPrevious className="bg-gradient-to-br from-violet-600 to-cyan-600 text-white border-0 hover:from-violet-500 hover:to-cyan-500 hover:scale-110 transition-all" />
          <CarouselNext className="bg-gradient-to-br from-violet-600 to-cyan-600 text-white border-0 hover:from-violet-500 hover:to-cyan-500 hover:scale-110 transition-all" />
        </motion.div>
      </Carousel>
    </motion.div>
  )
}
export default Gallery4