"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const navLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Capabilities", href: "#capabilities" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
]

export function Footer() {
  return (
    <footer className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="glass-card rounded-2xl px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-lg font-bold text-white tracking-tighter">
                ARCHITECT.<span className="text-[#B026FF]">DOAA</span>
              </span>
            </Link>

            {/* Nav Links */}
            <div className="flex flex-wrap items-center justify-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-[#E0B0FF] transition-colors"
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

          {/* Copyright */}
          <div className="mt-8 pt-8 border-t border-white/5 text-center">
            <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.2em]">
              © 2026 DOAA ALI • ARCHITECTING EXCELLENCE
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
