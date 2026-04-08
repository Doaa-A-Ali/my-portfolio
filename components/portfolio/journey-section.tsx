"use client"

import { Suspense } from "react"
import { motion } from "framer-motion"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, useGLTF, Float } from "@react-three/drei"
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
              className="glass-card p-6 rounded-2xl border-l-4 border-(--neon-cyan)] bg-(--background)/80 backdrop-blur-xl"
            >
              <h3 className="text-4xl font-black text-white mb-2 tracking-tight">Doaa Ali</h3>
              <p className="text-(--neon-cyan)] font-medium tracking-widest uppercase text-sm mb-6">Full-Stack Architect</p>
              
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-(--neon-cyan)]/10 text-(--neon-cyan)] border border-(--neon-cyan)]/30">
                  AKDN Certified
                </span>
                <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-(--neon-purple)]/10 text-(--neon-purple)] border border-(--neon-purple)]/30">
                  RunCodeSchool
                </span>
              </div>
            </motion.div>

            {/* 3D Canvas Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 w-full rounded-2xl relative overflow-hidden border border-white/10 glass-card bg-linear-to-b from-(--neon-cyan)]/5 to-transparent"
              style={{ boxShadow: `inset 0 0 40px rgba(var(--neon-cyan-rgb), 0.05)` }}
            >
              {/* Decorative corners */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-(--neon-cyan)/50" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-(--neon-cyan)/50" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-(--neon-cyan)/50" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-(--neon-cyan)/50" />
              
              <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] text-(--neon-cyan)]/40 uppercase tracking-[0.3em]">Interactive Model</span>

              {/* The Magic 3D Canvas */}
              <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <pointLight position={[-10, -10, -10]} color="var(--neon-purple)" intensity={2} />
                <pointLight position={[10, -10, 10]} color="var(--neon-cyan)" intensity={2} />
                
                <Suspense fallback={<Loader />}>
                  {/* حاولي تفعيل هذا السطر بعد إضافة ملفك */}
                  {/* <ArchitectModel />  */}
                  
                  <Environment preset="city" />
                  {/* يتيح للمستخدم تحريك النموذج بالماوس */}
                  <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
                </Suspense>
              </Canvas>
            </motion.div>

          </div>

          {/* ========================================== */}
          {/* RIGHT COLUMN: The Journey Timeline (SCROLL) */}
          {/* ========================================== */}
          <div className="lg:col-span-7 py-4 pl-4 md:pl-10 relative">
            
            {/* The Timeline Line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-linear-to-b from-primary via-secondary to-transparent opacity-30 hidden md:block" />

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black text-white mb-12"
            >
              The <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-secondary">Journey</span>
            </motion.h2>

            <div className="space-y-12">
              
              {/* Milestone 1 */}
              <Milestone 
                icon={<GraduationCap />}
                title="Foundation & Instruction"
                color="var(--neon-cyan)"
                content="Successfully completed intensive Frontend Architecture training, and was immediately hired as a Technical Instructor."
              />

              {/* Milestone 2 */}
              <Milestone 
                icon={<Code />}
                title="Architecting at Scale"
                color="var(--neon-purple)"
                content="Now a Frontend Architect specializing in building scalable interfaces, optimizing complex API flows, and shipping production-grade platforms."
              />

              {/* Milestone 3 */}
              <Milestone 
                icon={<Layers />}
                title="Core Philosophy"
                color="var(--neon-green)"
                content="My journey is defined by a relentless pursuit of strategic goals. I prioritize performance, accessibility, and ensuring high-quality traits live in every detail of the architecture."
              />

              {/* Milestone 4 (Impact Block) */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative p-6 rounded-2xl glass-card border border-(--neon-cyan)]/20 bg-(--neon-cyan)]/5"
              >
                <div className="absolute -left-11.25 top-6 w-4 h-4 rounded-full bg-(--neon-cyan)] shadow-[0_0_15px_rgb(var(--neon-cyan-rgb))] hidden md:block" />
                <h4 className="text-(--neon-cyan)] font-bold mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5" /> The Impact
                </h4>
                <p className="text-white/80 leading-relaxed text-sm">
                  From a top graduate at Damascus University (Computer Technologies) and the AKDN/RunCodeSchool program, to a Technical Instructor mentoring 2 full cohorts <span className="text-(--neon-cyan)] font-bold">(80+ students)</span> at Bytes4Future.
                </p>
              </motion.div>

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