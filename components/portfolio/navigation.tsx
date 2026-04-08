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
        <div className="glass-card rounded-full px-6 py-4 border-b border-white/10 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-lg font-semibold text-white">
              Architect.<span className="gradient-text">Doaa</span>
            </span>
          </Link>

          {/* Nav Links - Hidden on mobile */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-white/70 hover:text-white transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <motion.a
            href="#contact"
            className="px-5 py-2 rounded-full text-sm font-medium bg-linear-to-r from-primary to-secondary text-white glow-cyan"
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
