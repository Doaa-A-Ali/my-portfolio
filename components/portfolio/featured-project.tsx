"use client"

import { motion } from "framer-motion"
import { ExternalLink, CheckCircle, Layers, Cpu, Database, Palette } from "lucide-react"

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

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

const techTags = [
  { name: "Next.js", color: "cyan" },
  { name: "React", color: "cyan" },
  { name: "Node.js", color: "green" },
  { name: "UI/UX Architecture", color: "purple" },
]

const features = [
  { icon: Layers, text: "Advanced Auth Flow" },
  { icon: Cpu, text: "Deep API Integration Layer" },
  { icon: Database, text: "Real-time Order Dashboard" },
  { icon: Palette, text: "95th Percentile Performance" },
]

export function FeaturedProject() {
  return (
    <section id="projects" className="relative py-20 px-4 border-t border-white/10">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <span className="text-(--neon-cyan) text-xs font-medium tracking-wider uppercase">
            Case Study
          </span>
        </motion.div>

        {/* Main Featured Card */}
        <motion.div
          variants={itemVariants}
          className="glass-card glass-card-cyan rounded-3xl p-8 md:p-10"
        >
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Left Content */}
            <div>
              {/* Title & Status */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Code2Lead Ecosystem
                </h2>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-(--neon-green)/10 border border-(--neon-green)]/30">
                  <span className="w-2 h-2 rounded-full bg-(--neon-green) animate-pulse" />
                  <span className="text-(--neon-green) text-xs font-medium">Live & Scaling</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-white/70 text-base mb-6 leading-relaxed">
                Built a complete educational ecosystem from 0 to 1. Bridged UI/UX design with robust Node.js backend logic to serve 80+ aspiring developers.
              </p>

              {/* Link */}
              <motion.a
                href="https://code2lead.me"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-(--neon-cyan)] hover:text-(--neon-cyan)]/80 mb-8"
                whileHover={{ x: 5 }}
              >
                <span className="text-sm">code2lead.me</span>
                <ExternalLink className="w-4 h-4" />
              </motion.a>

              {/* Problem / Solution */}
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="glass-card rounded-xl p-4">
                  <h4 className="text-(--neon-purple)] text-xs font-medium uppercase tracking-wider mb-2">
                    The Problem
                  </h4>
                  <p className="text-white/60 text-sm">
                    Fragmented learning paths lacking real-world project experience and mentorship connectivity.
                  </p>
                </div>
                <div className="glass-card rounded-xl p-4">
                  <h4 className="text-(--neon-green)] text-xs font-medium uppercase tracking-wider mb-2">
                    The Solution
                  </h4>
                  <p className="text-white/60 text-sm">
                    An integrated platform with structured learning, live projects, and direct mentor engagement.
                  </p>
                </div>
              </div>

              {/* Features */}
              <div>
                <h4 className="text-white/50 text-xs font-medium uppercase tracking-wider mb-4">
                  Key Architectural Features
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-white/70 text-sm"
                    >
                      <CheckCircle className="w-4 h-4 text-(--neon-cyan)]" />
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative">
              {/* Mockup Container */}
              <div className="glass-card rounded-2xl p-4 h-full min-h-75 flex flex-col">
                {/* Browser Chrome */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-white/5 rounded-md px-3 py-1 text-xs text-white/40">
                      code2lead.me
                    </div>
                  </div>
                </div>
                
                {/* Dashboard Preview */}
                <div className="flex-1 bg-linear-to-br from-background to-card rounded-xl p-4 relative overflow-hidden">
                  {/* Grid Background */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="w-full h-full bg-[linear-gradient(rgba(var(--neon-cyan-rgb),0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(var(--neon-cyan-rgb),0.1)_1px,transparent_1px)] bg-size-[20px_20px]" />
                  </div>
                  
                  {/* Dashboard Elements */}
                  <div className="relative z-10 space-y-3">
                    <div className="flex gap-3">
                      <div className="flex-1 h-16 rounded-lg bg-linear-to-r from-(--neon-cyan)]/20 to-(--neon-purple)]/20 border border-(--neon-cyan)]/20" />
                      <div className="flex-1 h-16 rounded-lg bg-white/5 border border-white/10" />
                    </div>
                    <div className="h-24 rounded-lg bg-white/5 border border-white/10 flex items-end p-3 gap-2">
                      {[40, 65, 45, 80, 55, 70, 60].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t bg-linear-to-t from-(--neon-cyan)] to-(--neon-purple)]"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <div className="w-1/3 h-12 rounded-lg bg-(--neon-green)]/20 border border-(--neon-green)]/30" />
                      <div className="flex-1 h-12 rounded-lg bg-white/5 border border-white/10" />
                    </div>
                  </div>

                  {/* Floating Numbers */}
                  <div className="absolute bottom-4 right-4 flex gap-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-(--neon-cyan)]">1</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-(--neon-purple)]">2</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Tags */}
          <div className="mt-8 pt-8 border-t border-white/10">
            <div className="flex flex-wrap gap-3">
              {techTags.map((tag, index) => (
                <span
                  key={index}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                    tag.color === "cyan"
                      ? "bg-(--neon-cyan)/10 text-(--neon-cyan) border border-(--neon-cyan)/30"
                      : tag.color === "green"
                        ? "bg-(--neon-green)/10 text-(--neon-green) border border-(--neon-green)/30"
                      : tag.color === "purple"
                      ? "bg-(--neon-purple)/10 text-(--neon-purple) border border-(--neon-purple)/30"
                      : ''
                  }`}
                >
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
