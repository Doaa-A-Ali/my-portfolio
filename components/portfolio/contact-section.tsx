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
          className="glass-card rounded-3xl p-10 text-center mb-12 border-t-2 border-[#B026FF] shadow-[0_0_50px_rgba(176,38,255,0.15)]"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let&apos;s Build Something That{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#B026FF] to-[#E0B0FF]">Actually Works.</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mb-8">
            Currently accepting strategic architectural roles and high-impact project
            collaborations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#inquiry-form"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-medium bg-linear-to-r from-[#B026FF] to-[#7F00FF] text-white shadow-[0_0_30px_rgba(176,38,255,0.4)]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-medium bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FileText className="w-4 h-4 text-[#E0B0FF]" />
              View Resume
            </motion.a>
          </div>
        </motion.div>

        {/* Inquiry Form */}
        <motion.div
          id="inquiry-form"
          variants={itemVariants}
          className="glass-card rounded-3xl p-8 border border-white/10 shadow-[0_0_40px_rgba(176,38,255,0.05)]"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Doaa Ali"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#B026FF]/50 transition-colors"
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Email Address</label>
                <input
                  type="email"
                  placeholder="doaa@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#B026FF]/50 transition-colors"
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Project Scope</label>
              <div className="flex flex-wrap gap-2">
                {projectScopes.map((scope) => (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => setFormData({ ...formData, scope })}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                      formData.scope === scope
                        ? "bg-[#B026FF] text-white shadow-[0_0_15px_rgba(176,38,255,0.4)]"
                        : "bg-white/5 text-white/40 border border-white/10 hover:border-[#B026FF]/30"
                    }`}
                  >
                    {scope}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Message / Details</label>
              <textarea
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#B026FF]/50 transition-colors resize-none"
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-linear-to-r from-[#B026FF] to-[#7F00FF] text-white font-bold tracking-widest uppercase text-sm shadow-[0_0_30px_rgba(176,38,255,0.2)] hover:shadow-[0_0_40px_rgba(176,38,255,0.4)] transition-all flex items-center justify-center gap-3 group"
            >
              Send Mission Briefing
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </motion.div>
    </section>
  )
}
