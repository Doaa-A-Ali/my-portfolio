"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { ExternalLink, Layers, Cpu, Database, Users, Globe, Briefcase } from "lucide-react"

const projects = [
  {
    number: "01",
    title: "Code2Lead",
    subtitle: "Educational Ecosystem",
    role: "Founder & Full-Stack Builder",
    status: "Live & Scaling",
    href: "https://code2lead.me",
    accentColor: "var(--neon-cyan)",
    borderClass: "border-t-[var(--neon-cyan)]",
    glowColor: "rgba(var(--neon-cyan-rgb),0.15)",
    shadowColor: "rgba(var(--neon-cyan-rgb),0.3)",
    icon: Users,
    problem: "Fragmented learning paths lacking real-world project experience and mentorship connectivity.",
    solution: "An integrated platform with structured learning, live projects, and direct mentor engagement.",
    impact: "Mentored 80+ engineers",
    tags: ["Next.js", "Node.js", "MongoDB", "React", "REST API"],
    stats: [
      { label: "Engineers Mentored", value: "80+" },
      { label: "Projects Shipped", value: "12+" },
      { label: "Uptime", value: "99.9%" },
    ],
    mockupBars: [40, 65, 45, 80, 55, 70, 60],
    archNodes: ["Auth Service", "API Gateway", "MongoDB", "Redis Cache", "CDN Layer"],
  },
  {
    number: "02",
    title: "SiSyria",
    subtitle: "Tourism-Tech Platform",
    role: "Co-Founder & Frontend Lead",
    status: "Live",
    href: "#",
    accentColor: "var(--neon-purple)",
    borderClass: "border-t-[var(--neon-purple)]",
    glowColor: "rgba(var(--neon-purple-rgb),0.15)",
    shadowColor: "rgba(var(--neon-purple-rgb),0.3)",
    icon: Globe,
    problem: "Disconnected travel discovery with no unified platform for Syrian tourism experiences.",
    solution: "A full-stack tourism platform with rich UI flows, booking logic, and real-time availability.",
    impact: "Co-founded & scaled UI",
    tags: ["React", "Next.js", "Tailwind", "Node.js", "PostgreSQL"],
    stats: [
      { label: "UI Flows Built", value: "30+" },
      { label: "Destinations", value: "200+" },
      { label: "Load Time", value: "<1.2s" },
    ],
    mockupBars: [55, 70, 60, 85, 45, 75, 65],
    archNodes: ["Next.js SSR", "REST API", "PostgreSQL", "Image CDN", "Auth Layer"],
  },
  {
    number: "03",
    title: "Ben Edeek",
    subtitle: "Hiring Platform",
    role: "Frontend Developer",
    status: "Live",
    href: "#",
    accentColor: "var(--neon-green)",
    borderClass: "border-t-[var(--neon-green)]",
    glowColor: "rgba(var(--neon-green-rgb),0.15)",
    shadowColor: "rgba(var(--neon-green-rgb),0.3)",
    icon: Briefcase,
    problem: "Complex hiring workflows with no performant dashboard to handle high-volume data flows.",
    solution: "Responsive dashboards with deep API integration, real-time filters, and optimized rendering.",
    impact: "Performant at scale",
    tags: ["React", "REST APIs", "Dashboard", "TypeScript", "Recharts"],
    stats: [
      { label: "Dashboard Modules", value: "15+" },
      { label: "API Endpoints", value: "40+" },
      { label: "Render Speed", value: "60fps" },
    ],
    mockupBars: [60, 50, 75, 55, 80, 65, 70],
    archNodes: ["React SPA", "REST APIs", "MySQL", "WebSockets", "Auth JWT"],
  },
]

function ProjectCard({ 
  project, 
  index, 
  scrollYProgress, 
  totalProjects, 
  isMobile 
}: { 
  project: typeof projects[0]; 
  index: number; 
  scrollYProgress: any; 
  totalProjects: number; 
  isMobile: boolean 
}) {
  
  // Mobile Fallback: Simple static layout
  if (isMobile) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mb-8 rounded-2xl overflow-hidden border-t-2 bg-background shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)]"
        style={{
          borderTopColor: project.accentColor,
        }}
      >
         <div className="relative z-10 p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-5">
                <span className="text-5xl font-black leading-none" style={{ color: project.accentColor }}>{project.number}</span>
                <div>
                   <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                   <p className="text-white/40 text-sm">{project.subtitle}</p>
                </div>
              </div>
            </div>
             <p className="text-white/60 text-sm leading-relaxed mb-4">{project.problem}</p>
             <p className="text-white/60 text-sm leading-relaxed">{project.solution}</p>
         </div>
      </motion.div>
    );
  }

  // --- Desktop Stacking Logic ---
  const start = index / totalProjects;
  
  // Internal animation ref for the X-Ray effect (keeps it tied to the card itself, not the whole section)
  const innerCardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: innerScrollProgress } = useScroll({
      target: innerCardRef,
      offset: ["start end", "end start"],
  });

  // Scale down the card slightly when the NEXT card starts covering it
  const scale = useTransform(scrollYProgress, [(index + 0.2) / totalProjects, (index + 1) / totalProjects], [1, 0.95]);
  const springScale = useSpring(scale, { stiffness: 100, damping: 30 });

  // Dim the underlying card slightly when covered, but keep it mostly opaque so the tab is readable
  const opacity = useTransform(scrollYProgress, [(index + 0.2) / totalProjects, (index + 1) / totalProjects], [1, 0.7]);
  
  // X-Ray reveal tied to inner scroll
  const xRayFrontOpacity = useTransform(innerScrollProgress, [0.3, 0.6], [1, 0]);
  const xRayBackOpacity = useTransform(innerScrollProgress, [0.3, 0.6], [0, 1]);
  const xRayFrontY = useTransform(innerScrollProgress, [0.3, 0.6], [0, -20]);
  const xRayBackY = useTransform(innerScrollProgress, [0.3, 0.6], [20, 0]);

  return (
    <motion.div
      // The crucial sticky setup from your original code, enhanced with dynamic top offset for tabs
      className="sticky mb-12 will-change-transform will-change-opacity"
      style={{
        top: `calc(10vh + ${index * 60}px)`, // Adjust 60px to change how much of the "tab" shows
        zIndex: 10 + index, // Ensure new cards stack ON TOP
        scale: springScale,
        opacity: opacity,
        transformOrigin: "top center"
      }}
    >
      <div 
        ref={innerCardRef}
        className="relative rounded-3xl overflow-hidden border-t-2"
        style={{
          borderTopColor: project.accentColor,
          // CRITICAL: Solid background. No transparency. No blur. This stops text bleeding.
          background: "var(--background)", 
          // Heavy shadow to separate the layers cleanly
          boxShadow: `0 -15px 50px -10px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.05)`,
        }}
      >
        {/* Ambient glow behind card (constrained inside the card) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 60% 40% at 50% 0%, ${project.glowColor}, transparent 70%)`,
          }}
        />

        <div className="relative z-10 p-8 md:p-10 pointer-events-auto">
          {/* Top bar: number + title + live badge + CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-5">
              <span
                className="text-5xl md:text-6xl font-black leading-none"
                style={{ color: project.accentColor, opacity: 0.9 }}
              >
                {project.number}
              </span>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h3>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-(--neon-green)/10 border border-(--neon-green)/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-(--neon-green) animate-pulse" />
                    <span className="text-(--neon-green) text-xs font-medium">{project.status}</span>
                  </div>
                </div>
                <p className="text-white/40 text-sm">{project.subtitle} · {project.role}</p>
              </div>
            </div>

            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-all hover:scale-105"
              style={{
                borderColor: `${project.accentColor}50`,
                color: project.accentColor,
                background: `${project.accentColor}10`,
                boxShadow: `0 0 10px ${project.accentColor}20`
              }}
            >
              <ExternalLink className="w-4 h-4" />
              Live Project
            </a>
          </div>

          {/* Main content grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left: text content */}
            <div className="space-y-6">
              {/* Problem / Solution */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div
                  className="rounded-2xl p-4 border"
                  style={{ background: "rgba(236,72,153,0.05)", borderColor: "rgba(236,72,153,0.2)" }}
                >
                  <p className="text-[#EC4899] text-xs font-semibold uppercase tracking-wider mb-2">Problem</p>
                  <p className="text-white/60 text-sm leading-relaxed">{project.problem}</p>
                </div>
                <div
                  className="rounded-2xl p-4 border"
                  style={{ background: "rgba(34,197,94,0.05)", borderColor: "rgba(34,197,94,0.2)" }}
                >
                  <p className="text-[#22C55E] text-xs font-semibold uppercase tracking-wider mb-2">Solution</p>
                  <p className="text-white/60 text-sm leading-relaxed">{project.solution}</p>
                </div>
              </div>

              {/* Impact stat */}
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-xl border"
                style={{ borderColor: `${project.accentColor}30`, background: `${project.accentColor}08` }}
              >
                <project.icon className="w-5 h-5 shrink-0" style={{ color: project.accentColor }} />
                <span className="text-white/80 text-sm font-medium">{project.impact}</span>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3">
                {project.stats.map((stat, i) => (
                  <div key={i} className="rounded-xl p-3 text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <div className="text-xl font-bold text-white">{stat.value}</div>
                    <div className="text-white/40 text-xs mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full text-xs font-medium border"
                    style={{ color: project.accentColor, borderColor: `${project.accentColor}30`, background: `${project.accentColor}08` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: X-Ray visual panel */}
            <div className="relative rounded-2xl overflow-hidden min-h-70" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
              {/* Grid bg */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(${project.accentColor}30 1px, transparent 1px), linear-gradient(90deg, ${project.accentColor}30 1px, transparent 1px)`,
                  backgroundSize: "24px 24px",
                }}
              />

              {/* FRONT: UI Mockup */}
              <motion.div
                className="absolute inset-0 p-5 flex flex-col gap-3"
                style={{ opacity: xRayFrontOpacity, y: xRayFrontY }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  </div>
                  <div className="flex-1 h-5 rounded bg-white/5 px-2 flex items-center">
                    <span className="text-white/30 text-[10px]">{project.href === "#" ? project.title.toLowerCase().replace(" ", "") + ".app" : "code2lead.me"}</span>
                  </div>
                </div>
                <div className="flex gap-2 flex-1">
                  <div className="w-1/4 rounded-lg bg-white/5 border border-white/10 p-2 space-y-2">
                    {[70, 50, 80, 60, 45].map((w, i) => (
                      <div key={i} className="h-2 rounded-full bg-white/10" style={{ width: `${w}%` }} />
                    ))}
                  </div>
                  <div className="flex-1 rounded-lg bg-white/5 border border-white/10 p-3 flex flex-col gap-2">
                    <div className="flex gap-2 h-16 items-end">
                      {project.mockupBars.map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 rounded-t"
                          style={{
                            height: `${h}%`,
                            background: `linear-gradient(to top, ${project.accentColor}, ${project.accentColor}60)`,
                          }}
                        />
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <div className="flex-1 h-8 rounded-lg bg-white/5 border border-white/10" />
                      <div className="flex-1 h-8 rounded-lg border" style={{ borderColor: `${project.accentColor}30`, background: `${project.accentColor}10` }} />
                    </div>
                  </div>
                </div>
                <div className="text-center text-white/20 text-xs">Frontend UI · Scroll to reveal architecture</div>
              </motion.div>

              {/* BACK: Architecture Diagram */}
              <motion.div
                className="absolute inset-0 p-5 flex flex-col justify-center gap-4"
                style={{ opacity: xRayBackOpacity, y: xRayBackY }}
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-center mb-2" style={{ color: project.accentColor }}>
                  Backend Architecture
                </p>
                <div className="flex flex-col items-center gap-2">
                  {project.archNodes.map((node, i) => (
                    <div key={i} className="flex items-center gap-3 w-full max-w-xs">
                      <div
                        className="flex-1 rounded-lg px-3 py-2 text-center text-xs font-medium border"
                        style={{ color: project.accentColor, borderColor: `${project.accentColor}40`, background: `${project.accentColor}10` }}
                      >
                        {node}
                      </div>
                      {i < project.archNodes.length - 1 && (
                        <div className="w-px h-4 mx-auto" style={{ background: `${project.accentColor}40` }} />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-center gap-4 mt-2">
                  <div className="flex items-center gap-1.5 text-xs text-white/40">
                    <Database className="w-3 h-3" style={{ color: project.accentColor }} />
                    DB Schema
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-white/40">
                    <Cpu className="w-3 h-3" style={{ color: project.accentColor }} />
                    Node.js API
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-white/40">
                    <Layers className="w-3 h-3" style={{ color: project.accentColor }} />
                    Layers
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ArchitecturedEcosystems() {
  const sectionRef = useRef<HTMLDivElement>(null)
  
  // Track scroll for the entire section to manage the scaling depth effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    // Extra padding bottom ensures the last card has enough space to be scrolled past
    <section id="projects" ref={sectionRef} className="relative py-20 px-4 pb-[30vh] border-t border-white/10">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center pt-10"
        >
          <span className="text-[#00E5FF] text-xs font-semibold tracking-[0.2em] uppercase">
            Architected Ecosystems
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-3 mb-4">
            Built from the Ground Up
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-sm">
            Scroll through each ecosystem. Watch the UI reveal the architecture underneath.
          </p>
        </motion.div>

        {/* Sticky stacking container */}
        <div className="relative">
          {projects.map((project, index) => (
            <ProjectCard 
              key={project.number} 
              project={project} 
              index={index} 
              scrollYProgress={scrollYProgress}
              totalProjects={projects.length}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </section>
  )
}