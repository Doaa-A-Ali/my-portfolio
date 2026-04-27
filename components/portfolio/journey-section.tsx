"use client"

import { Suspense } from "react"
import { motion } from "framer-motion"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, useGLTF, Float, MeshDistortMaterial } from "@react-three/drei"
import { Briefcase, GraduationCap, Code, Layers, Zap } from "lucide-react"

// ==========================================
// 3D Model Component
// ==========================================
function ArchitectModel() {
  // هنا نضع مسار ملف الـ 3D الخاص بك الموجود في مجلد public
  // إذا لم تكوني قد رفعتيه بعد، سيظهر خطأ، لذا يمكنك استبدال المسار بمسار ملفك
  const { scene } = useGLTF("/doaa-model.glb") 
  
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      {/* تحكمي بحجم النموذج من خلال scale */}
      <primitive object={scene} scale={1.2} position={[0, -1, 0]} />
    </Float>
  )
}

// Fallback loader while 3D model is loading
function Loader() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="var(--neon-cyan)" wireframe />
    </mesh>
  )
}

// ==========================================
// Main Section Component
// ==========================================
export function JourneySection() {
  return (
    <section id="about" className="relative py-20 px-4 border-t border-white/10">
      
      {/* Background Grid Effect */}
      {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(110,123,141,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(110,123,141,0.1)_1px,transparent_1px)] bg-size-[40px_40px] [mask-radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" /> */}

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* ========================================== */}
          {/* LEFT COLUMN: Holographic 3D Display (STICKY) */}
          {/* ========================================== */}
          <div className="lg:col-span-5 sticky top-24 h-[80vh] flex flex-col gap-6">
            
            {/* Header / Badges */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-6 rounded-2xl border border-white/10 bg-[#140A23]/60 backdrop-blur-xl shadow-[0_0_30px_rgba(176,38,255,0.2)]"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-linear-to-br from-[#B026FF] to-[#7F00FF] flex items-center justify-center text-2xl font-black text-white shadow-[0_0_20px_rgba(176,38,255,0.5)] border-2 border-white/20">
                  DA
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Doaa Ali</h3>
                  <div className="inline-block px-2 py-0.5 rounded bg-orange-500/80 text-[10px] font-bold text-white uppercase tracking-tighter">
                    Full-Stack Architect
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  AKDN Certified
                </span>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30">
                  RunCodeSchool
                </span>
              </div>
            </motion.div>

            {/* Decorative Canvas Container (Optional, but kept for depth) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 w-full rounded-2xl relative overflow-hidden border border-white/5 bg-transparent"
            >
              {/* This space is intentionally empty or could hold a secondary 3D element */}
            </motion.div>
          </div>

          {/* ========================================== */}
          {/* RIGHT COLUMN: Content Timeline */}
          {/* ========================================== */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card p-10 rounded-3xl border border-white/10 bg-[#140A23]/40 backdrop-blur-md shadow-[0_0_40px_rgba(176,38,255,0.1)] relative overflow-hidden">
              {/* Background Petal Texture (Simulated with a div) */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-600/10 blur-3xl rounded-full" />
              
              <h2 className="text-4xl font-black text-white mb-8 tracking-tight">The Journey</h2>

              <div className="space-y-8">
                <div className="flex items-start gap-4 group">
                  <div className="mt-1.5">
                    <GraduationCap className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-lg text-white/80 leading-relaxed">
                    Successfully completed intensive <span className="text-white font-bold">Frontend Architecture</span> training, immediately hired as a Technical Instructor.
                  </p>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="mt-1.5">
                    <Code className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-lg text-white/80 leading-relaxed">
                    Now a <span className="text-white font-bold">Frontend Architect</span> specializing in building scalable interfaces, optimizing complex API flows, and shipping production-grade platforms.
                  </p>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="mt-1.5">
                    <Zap className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-lg text-white/80 leading-relaxed">
                    My journey has been defined by a relentless pursuit of the goals defined as a goal, fit those years, creating new strategies at each tier and continuing at one's own pace or another. That's why I prioritize performance, accessibility, and traits live in every detail.
                  </p>
                </div>
              </div>

              {/* Internal Highlight Box */}
              <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-4 group">
                <Briefcase className="w-6 h-6 text-white/20 mt-1" />
                <p className="text-sm text-white/60 leading-relaxed">
                  From a top graduate at Damascus University (Computer Technologies) and the AKDN/RunCodeSchool program, to a Technical Instructor mentoring 2 full cohorts (80+ students) at Bytes4Future.
                </p>
              </div>

              {/* Bottom Decorative Border (As seen in the image) */}
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-20 grayscale sepia brightness-50" />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

// ==========================================
// Helper Component for Timeline
// ==========================================
function Milestone({ icon, title, content, color }: { icon: any, title: string, content: string, color: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="relative group"
    >
      {/* Timeline Dot */}
      <div 
        className="absolute -left-11.25 top-1.5 w-4 h-4 rounded-full bg-background border-2 z-10 transition-colors duration-300 hidden md:block"
        style={{ borderColor: color, boxShadow: `0 0 10px ${color}40` }}
      />
      
      <div className="flex gap-4">
        <div className="mt-1 p-3 rounded-xl bg-white/5 border border-white/10 h-fit shrink-0 group-hover:scale-110 transition-transform duration-300" style={{ color: color }}>
          {icon}
        </div>
        <div>
          <h4 className="text-xl font-bold text-white mb-2">{title}</h4>
          <p className="text-white/60 leading-relaxed text-sm">{content}</p>
        </div>
      </div>
    </motion.div>
  )
}