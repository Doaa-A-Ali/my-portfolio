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
    iconBg: "bg-[#B026FF]/10",
    iconColor: "text-[#E0B0FF]",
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
    iconBg: "bg-[#BF40BF]/10",
    iconColor: "text-[#E0B0FF]",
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
    iconBg: "bg-[#7F00FF]/10",
    iconColor: "text-[#E0B0FF]",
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
  return (    <section className="relative py-20 px-4 border-t border-[#B026FF]/10">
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
              className={`glass-card rounded-2xl p-6 group hover:translate-y-1 transition-all duration-300 border border-white/5 hover:border-[#B026FF]/30 shadow-[0_0_20px_rgba(176,38,255,0.05)]`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${project.iconBg} ${project.iconColor} border border-[#B026FF]/20`}>
                    <project.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#B026FF] transition-colors">
                    {project.title}
                  </h3>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold px-2 py-1 rounded bg-white/5 border border-white/10">
                  {project.badge}
                </span>
              </div>

              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed mb-6 h-20 overflow-hidden">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="text-[10px] font-bold text-[#E0B0FF] bg-[#B026FF]/5 px-2 py-0.5 rounded border border-[#B026FF]/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                {project.links.map((link, linkIndex) => (
                  <a
                    key={linkIndex}
                    href={link.href}
                    className="text-xs font-bold text-white/40 hover:text-[#B026FF] transition-colors flex items-center gap-1.5 group/link"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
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
