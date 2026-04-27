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
            <div className="glass-card rounded-2xl p-6 border-l-2 border-[#B026FF] shadow-[0_0_20px_rgba(176,38,255,0.1)]">
              <div className="text-4xl text-[#B026FF] mb-4">&ldquo;</div>
              <p className="text-foreground/80 text-sm leading-relaxed">
                &ldquo;Technical decisions shouldn&apos;t just solve today&apos;s tickets. They
                should establish the foundation for a product&apos;s{" "}
                <span className="text-[#E0B0FF]">entire lifecycle</span>.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Main Hero Content */}
          <motion.div
            className="lg:col-span-6"
            variants={itemVariants}
          >
            <div className="glass-card rounded-3xl p-8 md:p-10 text-center border-t-2 border-[#B026FF] shadow-[0_0_40px_rgba(176,38,255,0.15)]">
              {/* Badge */}
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B026FF]/10 border border-[#B026FF]/30 mb-6"
                variants={itemVariants}
              >
                <span className="text-[#E0B0FF] text-xs font-medium tracking-wider uppercase">
                  Full-Stack Architecture
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6"
                variants={itemVariants}
              >
                I Architect Web Ecosystems That Turn{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-[#B026FF] to-[#E0B0FF]">Ideas Into Real Products</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                className="text-foreground/70 text-base md:text-lg mb-8 max-w-xl mx-auto"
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
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-medium bg-linear-to-r from-[#B026FF] to-[#7F00FF] text-white shadow-[0_0_20px_rgba(176,38,255,0.4)] hover:shadow-[0_0_30px_rgba(176,38,255,0.6)] transition-all"
                >
                  Start a Project
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Metrics Card */}
          <motion.div
            className="lg:col-span-3"
            variants={itemVariants}
          >
            <div className="grid grid-cols-1 gap-4">
              {trustMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="glass-card p-4 rounded-xl border border-white/5 hover:border-[#B026FF]/30 transition-all group"
                >
                  <metric.icon className="w-5 h-5 text-[#B026FF] mb-2 group-hover:scale-110 transition-transform" />
                  <div className="text-xl font-bold text-white">{metric.value}</div>
                  <div className="text-xs text-foreground/60">{metric.label}</div>
                </div>
              ))}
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
