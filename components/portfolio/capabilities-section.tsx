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
  return (    <section id="capabilities" className="relative py-20 px-4 border-t border-white/10">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <span className="text-[#B026FF] text-xs font-medium tracking-wider uppercase">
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
              className={`glass-card rounded-2xl p-6 group hover:translate-y-1 transition-all duration-300 border border-white/5 hover:border-[#B026FF]/40 shadow-[0_0_20px_rgba(176,38,255,0.05)]`}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-[#B026FF]/10 flex items-center justify-center mb-4 border border-[#B026FF]/20`}
              >
                <capability.icon
                  className={`w-6 h-6 text-[#E0B0FF]`}
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-2">
                {capability.title}
              </h3>
              
              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                {capability.description}
              </p>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-white/40 uppercase tracking-wider">Mastery</span>
                  <span className="text-[#B026FF]">{capability.progress}%</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${capability.progress}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-linear-to-r from-[#B026FF] to-[#E0B0FF] shadow-[0_0_10px_rgba(176,38,255,0.5)]"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills Marquee-like grid */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="glass-card px-4 py-3 rounded-xl border border-white/5 flex items-center gap-3 group hover:border-[#B026FF]/30 transition-all"
            >
              <tech.icon className="w-4 h-4 text-[#B026FF] group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium text-white/80">{tech.name}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
