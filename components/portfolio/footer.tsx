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
    <footer className="relative py-8 px-4 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="glass-card rounded-2xl px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-lg font-semibold text-white">
                Architect.<span className="gradient-text">Doaa</span>
              </span>
            </Link>

            {/* Nav Links */}
            <div className="flex flex-wrap items-center justify-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <motion.a
              href="#contact"
              className="px-5 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-[#00E5FF] to-[#B026FF] text-white glow-cyan"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Hire Me
            </motion.a>
          </div>

          {/* Copyright */}
          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-white/40 text-sm">
              Copyright 2024 All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
