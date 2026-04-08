"use client"

import { motion } from "framer-motion"
import { ArrowRight, Users, Code, Globe } from "lucide-react"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

const trustMetrics = [
  { icon: Users, value: "80+", label: "Engineers Mentored" },
  { icon: Code, value: "Full-Stack", label: "React/Node.js" },
  { icon: Globe, value: "Live", label: "Production Ecosystems" },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <motion.div
        className="max-w-6xl mx-auto w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Quote Card */}
          <motion.div
            className="lg:col-span-3 hidden lg:block"
            variants={itemVariants}
          >
            <div className="glass-card glass-card-purple rounded-2xl p-6">
              <div className="text-4xl text-(--neon-purple) mb-4">&ldquo;</div>
              <p className="text-white/80 text-sm leading-relaxed">
                &ldquo;Technical decisions shouldn&apos;t just solve today&apos;s tickets. They
                should establish the foundation for a product&apos;s{" "}
                <span className="text-(--neon-cyan)">entire lifecycle</span>.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Main Hero Content */}
          <motion.div
            className="lg:col-span-6"
            variants={itemVariants}
          >
            <div className="glass-card glass-card-cyan rounded-3xl p-8 md:p-10 text-center">
              {/* Badge */}
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-(--neon-cyan)]/10 border border-(--neon-cyan)]/30 mb-6"
                variants={itemVariants}
              >
                <span className="text-(--neon-cyan)] text-xs font-medium tracking-wider uppercase">
                  Full-Stack Architecture
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6"
                variants={itemVariants}
              >
                I Architect Web Ecosystems That Turn{" "}
                <span className="gradient-text">Ideas Into Real Products</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                className="text-white/70 text-base md:text-lg mb-8 max-w-xl mx-auto"
                variants={itemVariants}
              >
                Full-Stack Architect trained globally by Aga Khan Foundation (AKDN) &amp; RunCodeSchool. I specialize in shipping production-grade platforms.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center mb-10"
                variants={itemVariants}
              >
                <motion.a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-medium bg-linear-to-r from-primary to-secondary text-white shadow-[0_0_30px_var(--neon-cyan)] hover:shadow-[0_0_40px_var(--neon-cyan)] transition-shadow"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Start Strategic Collaboration
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-medium bg-white/5 border border-white/20 text-white hover:bg-white/10 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  See My Work
                </motion.a>
              </motion.div>

              {/* Trust Metrics */}
              <motion.div
                className="flex flex-wrap justify-center gap-6 md:gap-10"
                variants={itemVariants}
              >
                {trustMetrics.map((metric, index) => (
                  <div key={index} className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <span className="text-2xl md:text-3xl font-bold gradient-text-cyan">
                        {metric.value}
                      </span>
                    </div>
                    <span className="text-white/50 text-xs uppercase tracking-wider">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Decorative */}
          <motion.div
            className="lg:col-span-3 hidden lg:block"
            variants={itemVariants}
          >
            <div className="glass-card rounded-2xl p-4 mb-4">
              <div className="aspect-video rounded-xl bg-linear-to-br from-background to-card flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDIwIDAgTCAwIDAgMCAyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ2YXIoLS1uZW9uLWN5YW4pIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCIvPjwvc3ZnPg==')] opacity-50" />
              </div>
            </div>
            <div className="glass-card rounded-2xl p-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-(--neon-cyan)]/20 flex items-center justify-center">
                <Code className="w-4 h-4 text-(--neon-cyan)]" />
              </div>
              <div className="text-xs">
                <div className="text-white/50">Latest Commit</div>
                <div className="text-white/80">feat: production deploy</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quote Bar */}
        <motion.div
          className="mt-8 max-w-3xl mx-auto"
          variants={itemVariants}
        >
          <div className="glass-card glass-card-cyan rounded-2xl px-8 py-5 text-center">
            <p className="text-white/80 text-base md:text-lg">
              &ldquo;Technical decisions shouldn&apos;t solve{" "}
              <span className="text-(--neon-cyan)]">entire lifecycle</span>.&rdquo;
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
