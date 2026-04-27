"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const navLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Capabilities", href: "#capabilities" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
]

export function Navigation() {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <nav className="max-w-6xl mx-auto">
        <div className="glass-card rounded-full px-6 py-4 flex items-center justify-between border border-white/10 shadow-[0_0_30px_rgba(176,38,255,0.1)]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-lg font-bold text-white tracking-tighter">
              ARCHITECT.<span className="text-[#B026FF] group-hover:text-[#E0B0FF] transition-colors">DOAA</span>
            </span>
          </Link>

          {/* Nav Links - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-xs font-bold uppercase tracking-widest text-white/50 hover:text-[#E0B0FF] transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <motion.a
            href="#contact"
            className="px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest bg-linear-to-r from-[#B026FF] to-[#7F00FF] text-white shadow-[0_0_20px_rgba(176,38,255,0.3)] hover:shadow-[0_0_30px_rgba(176,38,255,0.5)] transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Hire Me
          </motion.a>
        </div>
      </nav>
    </motion.header>
  )
}
