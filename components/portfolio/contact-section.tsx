"use client"

import { motion } from "framer-motion"
import { Send, FileText, ArrowRight } from "lucide-react"
import { useState } from "react"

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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
}

const projectScopes = [
  "Full Website/App Build",
  "Frontend Development",
  "Backend/API Development",
  "UI/UX Consultation",
  "Technical Mentorship",
  "Other",
]

const budgetRanges = [
  "$1,000 - $5,000",
  "$5,000 - $10,000",
  "$10,000 - $25,000",
  "$25,000+",
  "Let's Discuss",
]

const timelines = [
  "ASAP",
  "1-2 Weeks",
  "1 Month",
  "2-3 Months",
  "Flexible",
]

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    scope: "",
    budget: "",
    timeline: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
  }

  return (
    <section id="contact" className="relative py-20 px-4 border-t border-white/10">
      <motion.div
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* CTA Banner */}
        <motion.div
          variants={itemVariants}
          className="glass-card glass-card-cyan rounded-3xl p-10 text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let&apos;s Build Something That{" "}
            <span className="gradient-text">Actually Works.</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mb-8">
            Currently accepting strategic architectural roles and high-impact project
            collaborations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#inquiry-form"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-medium bg-linear-to-r from-primary to-secondary text-white shadow-[0_0_30px_rgba(var(--neon-cyan-rgb),0.4)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-medium bg-white/5 border border-white/20 text-white hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FileText className="w-4 h-4" />
              View CV
            </motion.a>
          </div>
        </motion.div>

        {/* Inquiry Form */}
        <motion.div
          id="inquiry-form"
          variants={itemVariants}
          className="glass-card glass-card-purple rounded-3xl p-8 md:p-10"
        >
          <div className="text-center mb-8">
            <span className="text-(--neon-purple) text-xs font-medium tracking-wider uppercase">
              Project Inquiry
            </span>
            <h3 className="text-2xl font-bold text-white mt-2">
              Tell Me About Your Project
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name & Email Row */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/60 text-sm mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-(--neon-cyan)/50 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-white/60 text-sm mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-(--neon-cyan)/50 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Project Scope */}
            <div>
              <label className="block text-white/60 text-sm mb-2">
                Project Scope
              </label>
              <div className="flex flex-wrap gap-2">
                {projectScopes.map((scope) => (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => setFormData({ ...formData, scope })}
                    className={`px-4 py-2 rounded-full text-sm transition-all ${
                      formData.scope === scope
                        ? "bg-(--neon-cyan)/20 text-(--neon-cyan) border border-(--neon-cyan)/50"
                        : "bg-white/5 text-white/60 border border-white/10 hover:border-white/30"
                    }`}
                  >
                    {scope}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget & Timeline Row */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white/60 text-sm mb-2">
                  Estimated Budget
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-(--neon-cyan)/50 transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-background">
                    Select Budget Range
                  </option>
                  {budgetRanges.map((budget) => (
                    <option key={budget} value={budget} className="bg-background">
                      {budget}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white/60 text-sm mb-2">
                  Timeline
                </label>
                <select
                  value={formData.timeline}
                  onChange={(e) =>
                    setFormData({ ...formData, timeline: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-(--neon-cyan)/50 transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-background">
                    Select Timeline
                  </option>
                  {timelines.map((timeline) => (
                    <option
                      key={timeline}
                      value={timeline}
                      className="bg-background"
                    >
                      {timeline}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-white/60 text-sm mb-2">
                Project Details
              </label>
              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:outline-none focus:border-[#00E5FF]/50 transition-colors resize-none"
                placeholder="Tell me about your project, goals, and any specific requirements..."
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium bg-linear-to-r from-[#00E5FF] to-[#B026FF] text-white shadow-[0_0_30px_rgba(0,229,255,0.4)] hover:shadow-[0_0_40px_rgba(0,229,255,0.6)] transition-shadow"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Send className="w-4 h-4" />
              Submit Inquiry
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </section>
  )
}
