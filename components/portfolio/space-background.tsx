"use client"

import { motion } from "framer-motion"
import { useEffect, useState, useRef, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { PerspectiveCamera } from "@react-three/drei"
import * as THREE from "three"

// ==========================================
// 1. مكون النظام الكوكبي المستقبلي (بديل الكريستالة)
// ==========================================
function NeonPlanetSystem() {
  const planetGroupRef = useRef<THREE.Group>(null)
  const atmosRef = useRef<THREE.Mesh>(null)
  const satelliteSystemRef = useRef<THREE.Group>(null)
  const satelliteRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    // 1. دوران الكوكب والحلقات حول نفسها
    if (planetGroupRef.current) {
      planetGroupRef.current.rotation.y += 0.005
      // حركة طفو خفيفة للأعلى والأسفل
      planetGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05
    }
    
    // 2. دوران الغلاف الجوي (Atmosphere) بشكل مختلف
    if (atmosRef.current) {
      atmosRef.current.rotation.y -= 0.002
      atmosRef.current.rotation.z -= 0.002
      atmosRef.current.rotation.x += 0.001
    }

    // 3. دوران القمر (Satellite) حول الكوكب
    if (satelliteSystemRef.current) {
      satelliteSystemRef.current.rotation.y -= 0.008 // سرعة الدوران حول الكوكب
    }

    // 4. دوران القمر حول نفسه
    if (satelliteRef.current) {
      satelliteRef.current.rotation.x += 0.01
    }
  })

  // مصفوفة الحلقات الـ 9 مجهزة بألوان البورتفوليو (بنفسجي وأزرق)
  const rings = [
    { radius: 1.4, tube: 0.1, opacity: 0.9, color: "#B026FF" },
    { radius: 1.5, tube: 0.06, opacity: 0.8, color: "#00E5FF" },
    { radius: 1.7, tube: 0.04, opacity: 0.7, color: "#7F00FF" },
    { radius: 1.6, tube: 0.02, opacity: 0.6, color: "#00E5FF" },
    { radius: 1.9, tube: 0.02, opacity: 0.5, color: "#B026FF" },
    { radius: 2.0, tube: 0.04, opacity: 0.4, color: "#7F00FF" },
    { radius: 2.12, tube: 0.04, opacity: 0.3, color: "#00E5FF" },
    { radius: 2.2, tube: 0.06, opacity: 0.2, color: "#B026FF" },
    { radius: 2.4, tube: 0.1, opacity: 0.1, color: "#7F00FF" },
  ]

  return (
    // تم وضع النظام بالكامل في يمين-الوسط ليتناسب مع الكروت
    <group position={[2, 0, -3]} rotation={[0.2, -0.1, 0.1]}>
      
      {/* --- مجموعة الكوكب والحلقات والغلاف الجوي --- */}
      <group ref={planetGroupRef}>
        
        {/* 1. الكوكب الأساسي (Sphere) */}
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.8, 64, 64]} />
          {/* لون داكن جداً يميل للبنفسجي ليعكس الإضاءة */}
          <meshStandardMaterial color="#120424" roughness={0.6} metalness={0.4} />
        </mesh>

        {/* 2. الغلاف الجوي (Atmosphere) - شبكة مضيئة */}
        <mesh ref={atmosRef}>
          <sphereGeometry args={[0.95, 32, 32]} />
          <meshBasicMaterial color="#B026FF" transparent opacity={0.15} wireframe={true} />
        </mesh>

        {/* 3. توهج خارجي ناعم */}
        <mesh>
          <sphereGeometry args={[1.05, 32, 32]} />
          <meshBasicMaterial color="#00E5FF" transparent opacity={0.05} blending={THREE.AdditiveBlending} />
        </mesh>

        {/* 4. الحلقات الـ 9 */}
        {rings.map((ring, index) => (
          <mesh key={index} rotation={[Math.PI / 1.8, 0, 0]}>
            <torusGeometry args={[ring.radius, ring.tube, 16, 100]} />
            <meshBasicMaterial 
              color={ring.color} 
              transparent 
              opacity={ring.opacity} 
              side={THREE.DoubleSide} 
            />
          </mesh>
        ))}
      </group>

      {/* --- مجموعة القمر الصناعي (Satellite) --- */}
      <group ref={satelliteSystemRef} rotation={[0.1, 0, 0]}>
        <mesh ref={satelliteRef} position={[3, 0, 0]} castShadow receiveShadow>
          {/* حجم القمر */}
          <sphereGeometry args={[0.25, 32, 32]} />
          {/* قمر أزرق نيون ساطع */}
          <meshStandardMaterial color="#00E5FF" roughness={0.2} metalness={0.8} emissive="#00E5FF" emissiveIntensity={0.5} />
          {/* إضاءة خاصة تصدر من القمر */}
          <pointLight color="#00E5FF" intensity={0.5} distance={5} />
        </mesh>
      </group>

      {/* إضاءة المشهد */}
      <ambientLight intensity={0.3} color="#B026FF" />
      <directionalLight position={[-5, 5, 5]} intensity={3} color="#ffffff" castShadow />
    </group>
  )
}

// ==========================================
// 2. واجهة النجوم
// ==========================================
interface Star {
  id: number
  x: number
  y: number
  size: number
  delay: number
}

// ==========================================
// 3. المكون الرئيسي (الخلفية المدمجة)
// ==========================================
export function SpaceBackground() {
  const [stars, setStars] = useState<Star[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const generatedStars: Star[] = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 3,
    }))
    setStars(generatedStars)
  }, [])

  if (!mounted) return null

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* خلفية داكنة */}
      <div className="absolute inset-0 bg-[#050505]" />
      
      {/* الدوائر المضيئة (Neon Glows) */}
      <motion.div
        className="absolute w-[800px] h-[800px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0, 229, 255, 0.15) 0%, transparent 70%)",
          filter: "blur(120px)",
          top: "-20%",
          left: "-10%",
        }}
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(176, 38, 255, 0.15) 0%, transparent 70%)",
          filter: "blur(120px)",
          top: "30%",
          right: "-10%",
        }}
        animate={{ x: [0, -30, 0], y: [0, 50, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0, 229, 255, 0.1) 0%, transparent 70%)",
          filter: "blur(100px)",
          bottom: "10%",
          left: "20%",
        }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* النجوم (Stars) */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            width: star.size,
            height: star.size,
            left: `${star.x}%`,
            top: `${star.y}%`,
          }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* الأرضية الشبكية (3D Grid floor) */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-[50vh] overflow-hidden"
        style={{ perspective: "500px" }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 229, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 229, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            transform: "perspective(500px) rotateX(60deg)",
            transformOrigin: "center top",
          }}
          animate={{ backgroundPosition: ["0px 0px", "0px 50px"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
        <div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, #050505 0%, transparent 30%, transparent 70%, #050505 100%)",
          }}
        />
      </div>

      {/* ============================================== */}
      {/* استدعاء الكوكب المستقبلي (Neon Planet System) */}
      {/* ============================================== */}
      <div className="absolute inset-0 z-10">
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <Suspense fallback={null}>
            <NeonPlanetSystem />
          </Suspense>
        </Canvas>
      </div>

    </div>
  )
}