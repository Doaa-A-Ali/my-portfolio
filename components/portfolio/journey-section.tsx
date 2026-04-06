"use client"

import { motion } from "framer-motion"
import { Briefcase, GraduationCap, Award, Code, Users, Zap } from "lucide-react"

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

const skills = {
  technical: [
    { name: "Technical Core", items: ["Clean Architecture", "Performance Profiling", "Component Design", "Component & Lifecycle"] },
    { name: "Leadership", items: ["Team Mentorship", "Best Practices", "Agile Workflows", "Code Reviews"] },
  ],
}

export function JourneySection() {
  return (
    <section id="about" className="relative py-20 px-4">
      <motion.div
        className="max-w-6xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Profile Card */}
          <motion.div
            variants={itemVariants}
            className="glass-card glass-card-purple rounded-2xl p-8"
          >
            {/* Avatar & Name */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#B026FF] p-0.5">
                <div className="w-full h-full rounded-2xl bg-[#0B1120] flex items-center justify-center">
                  <span className="text-2xl font-bold gradient-text">DA</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Doaa Ali</h3>
                <p className="text-[#00E5FF] text-sm">Full-Stack Architect</p>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="px-3 py-1 rounded-full text-xs bg-[#00E5FF]/10 text-[#00E5FF] border border-[#00E5FF]/30">
                AKDN Certified
              </span>
              <span className="px-3 py-1 rounded-full text-xs bg-[#B026FF]/10 text-[#B026FF] border border-[#B026FF]/30">
                RunCodeSchool
              </span>
            </div>
          </motion.div>

          {/* Journey Content */}
          <motion.div
            variants={itemVariants}
            className="glass-card glass-card-cyan rounded-2xl p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-6">The Journey</h2>
            
            <p className="text-white/70 leading-relaxed mb-6">
              Successfully completed intensive Frontend Architecture training, immediately hired as a Technical Instructor.
            </p>

            <p className="text-white/70 leading-relaxed mb-6">
              Now a Frontend Architect specializing in building scalable interfaces, optimizing complex API flows, and shipping production-grade platforms.
            </p>

            <p className="text-white/70 leading-relaxed mb-6">
              My journey has been defined by a relentless pursuit of the goals defined as a goal, fit those years, creating new strategies at each tier and continuing at one's own pace or another. That&apos;s why I prioritize performance, accessibility, and traits live in every detail.
            </p>

            <div className="glass-card rounded-xl p-5 border border-[#00E5FF]/20">
              <p className="text-white/80 text-sm leading-relaxed">
                From a top graduate at Damascus University (Computer Technologies) and the AKDN/RunCodeSchool program, to a Technical Instructor mentoring 2 full cohorts (80+ students) at Bytes4Future.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={itemVariants}
          className="mt-10 grid md:grid-cols-2 gap-6"
        >
          {skills.technical.map((category, index) => (
            <div
              key={index}
              className="glass-card rounded-xl p-6"
            >
              <h4 className="text-white/50 text-xs font-medium uppercase tracking-wider mb-4">
                {category.name}
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    className="flex items-center gap-2 text-white/70 text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00E5FF]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
