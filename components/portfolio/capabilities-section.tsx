"use client"

import { motion } from "framer-motion"
import { Layers, Server, Cpu, Code2, Palette, GitBranch } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

const capabilities = [
  {
    icon: Server,
    title: "API Design",
    description: "RESTful APIs, GraphQL, and real-time data handling with robust error management.",
    color: "cyan",
    progress: 90,
  },
  {
    icon: Layers,
    title: "Scalable Frontend",
    description: "Component architecture, state management, and performance optimization at scale.",
    color: "purple",
    progress: 95,
  },
  {
    icon: Cpu,
    title: "System Architecture",
    description: "End-to-end system design, database modeling, and infrastructure planning.",
    color: "green",
    progress: 85,
  },
]

const techStack = [
  { name: "JavaScript", icon: Code2, level: 95 },
  { name: "React", icon: Layers, level: 95 },
  { name: "Node.js", icon: Server, level: 90 },
  { name: "Next.js", icon: Layers, level: 92 },
  { name: "Figma", icon: Palette, level: 85 },
  { name: "Git/GitHub", icon: GitBranch, level: 90 },
]

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="relative py-20 px-4 border-t border-white/10">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <span className="text-(--neon-cyan)] text-xs font-medium tracking-wider uppercase">
            Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">
            Technical Expertise
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Specialized skills honed through years of building production-grade applications
          </p>
        </motion.div>

        {/* Capabilities Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`glass-card ${
                capability.color === "cyan"
                  ? "glass-card-cyan"
                  : capability.color === "purple"
                  ? "glass-card-purple"
                  : "glass-card-green"
              } rounded-2xl p-6 group hover:translate-y-1 transition-transform duration-300`}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl ${
                  capability.color === "cyan"
                  ? "bg-(--neon-cyan)]/10"
                  : capability.color === "purple"
                  ? "bg-(--neon-purple)]/10"
                  : "bg-(--neon-green)]/10"
                } flex items-center justify-center mb-4`}
              >
                <capability.icon
                  className={`w-6 h-6 ${
                    capability.color === "cyan"
                      ? "text-(--neon-cyan)]"
                      : capability.color === "purple"
                      ? "text-(--neon-purple)]"
                      : "text-(--neon-green)]"
                  }`}
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-2">
                {capability.title}
              </h3>

              {/* Description */}
              <p className="text-white/60 text-sm mb-4">
                {capability.description}
              </p>

              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${
                    capability.color === "cyan"
                      ? "bg-linear-to-r from-primary to-(--neon-cyan)"
                      : capability.color === "purple"
                      ? "bg-linear-to-r from-secondary to-(--neon-purple)"
                      : "bg-linear-to-r from-(--neon-green) to-(--neon-green)"
                  }`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${capability.progress}%` }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                  viewport={{ once: true }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack */}
        <motion.div variants={itemVariants} className="glass-card glass-card-cyan rounded-3xl p-8">
          <h3 className="text-xl font-semibold text-white mb-6 text-center">
            Tech Stack
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={index}
                className="glass-card rounded-xl p-4 text-center group hover:border-(--neon-cyan)]/30 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <tech.icon className="w-8 h-8 text-(--neon-cyan)] mx-auto mb-2 group-hover:text-(--neon-purple)] transition-colors" />
                <div className="text-white text-sm font-medium mb-2">
                  {tech.name}
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-linear-to-r from-primary to-secondary rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tech.level}%` }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
