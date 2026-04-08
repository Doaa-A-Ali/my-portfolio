"use client"

import { motion } from "framer-motion"
import { Github, Heart, Compass, ExternalLink, Layers, Users } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

const projects = [
  {
    icon: Github,
    iconBg: "bg-[var(--neon-cyan)]/10",
    iconColor: "text-[var(--neon-cyan)]",
    borderColor: "glass-card-cyan",
    title: "Code2Lead",
    badge: "Editor",
    description:
      "An educational platform empowering aspiring developers with structured learning paths and real-world project experience.",
    tags: ["React", "Node.js", "MongoDB"],
    links: [
      { label: "Demo", href: "#" },
      { label: "Docs", href: "#" },
    ],
  },
  {
    icon: Heart,
    iconBg: "bg-[var(--neon-purple)]/10",
    iconColor: "text-[var(--neon-purple)]",
    borderColor: "glass-card-purple",
    title: "SiSyria",
    badge: "Co-Founder",
    description:
      "Tourism-tech platform revolutionizing travel discovery. Co-founded and built the complete frontend, scaling complex UI flows for seamless user journeys.",
    tags: ["React", "Next.js", "Tailwind"],
    links: [
      { label: "Live", href: "#" },
      { label: "Source", href: "#" },
    ],
  },
  {
    icon: Compass,
    iconBg: "bg-[var(--neon-green)]/10",
    iconColor: "text-[var(--neon-green)]",
    borderColor: "glass-card-green",
    title: "Ben Edeek",
    badge: "Frontend Dev",
    description:
      "Hiring platform with robust API integration and responsive dashboards. Built performant interfaces handling complex data flows.",
    tags: ["React", "REST APIs", "Dashboard"],
    links: [
      { label: "Demo", href: "#" },
      { label: "Case Study", href: "#" },
    ],
  },
]

export function OtherProjects() {
  return (
    <section className="relative py-20 px-4 border-t border-white/10">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Other Ecosystems
          </h2>
          <p className="text-white/50">
            Supporting projects and contributions
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`glass-card ${project.borderColor} rounded-2xl p-6 group hover:translate-y-1 transition-transform duration-300`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl ${project.iconBg} flex items-center justify-center`}
                  >
                    <project.icon className={`w-5 h-5 ${project.iconColor}`} />
                  </div>
                  <span className="px-2 py-0.5 rounded text-xs bg-white/10 text-white/60">
                    {project.badge}
                  </span>
                </div>
                <motion.a
                  href="#"
                  className="text-white/30 hover:text-white/70 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-white/60 text-sm mb-5 line-clamp-3">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-2 py-1 rounded-md text-xs bg-white/5 text-white/50 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 pt-4 border-t border-white/10">
                {project.links.map((link, linkIndex) => (
                  <a
                    key={linkIndex}
                    href={link.href}
                    className="text-xs text-white/50 hover:text-(--neon-cyan)] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Beyond Code Section */}
        <motion.div
          variants={itemVariants}
          className="mt-12 glass-card glass-card-purple rounded-2xl p-8"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="glass-card rounded-xl p-4 text-center">
                  <div className="text-xs text-white/40 uppercase tracking-wider mb-1">
                    01
                  </div>
                  <div className="text-lg font-semibold text-white">Next.js</div>
                  <div className="w-full h-1 bg-white/10 rounded-full mt-2">
                    <div className="w-[90%] h-full bg-linear-to-r from-primary to-secondary rounded-full" />
                  </div>
                </div>
                <div className="glass-card rounded-xl p-4 text-center">
                  <div className="text-xs text-white/40 uppercase tracking-wider mb-1">
                    02
                  </div>
                  <div className="text-lg font-semibold text-white">React</div>
                  <div className="w-full h-1 bg-white/10 rounded-full mt-2">
                    <div className="w-[95%] h-full bg-linear-to-r from-primary to-secondary rounded-full" />
                  </div>
                </div>
                <div className="glass-card rounded-xl p-4 text-center">
                  <div className="text-xs text-white/40 uppercase tracking-wider mb-1">
                    03
                  </div>
                  <div className="text-lg font-semibold text-white">AI/Tech</div>
                  <div className="w-full h-1 bg-white/10 rounded-full mt-2">
                    <div className="w-[80%] h-full bg-linear-to-r from-primary to-secondary rounded-full" />
                  </div>
                </div>
                <div className="glass-card rounded-xl p-4 text-center">
                  <div className="text-xs text-white/40 uppercase tracking-wider mb-1">
                    03
                  </div>
                  <div className="text-lg font-semibold text-white">TypeScript</div>
                  <div className="w-full h-1 bg-white/10 rounded-full mt-2">
                    <div className="w-[85%] h-full bg-linear-to-r from-[#00E5FF] to-[#B026FF] rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <span className="text-[#EC4899] text-xs font-medium uppercase tracking-wider">
                Services
              </span>
              <h3 className="text-2xl font-bold text-white mt-2 mb-4">
                Beyond Code
              </h3>
              <p className="text-white/60 text-sm mb-4">
                I don&apos;t just write code; I design decisions, guiding
                countless developers at each step of the pages.
              </p>
              <p className="text-white/50 text-sm">
                <span className="text-[#00E5FF]">Client Communication:</span>{" "}
                Bridging the gap between technical and accessible implementations for teams of 5 to 80+ engineers.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
