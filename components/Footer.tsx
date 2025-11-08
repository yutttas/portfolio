'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-gray-900 text-gray-300 py-12"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2">Yuta Shimada's Portfolio</h3>
            <p className="text-sm text-gray-400">
              AI×開発×クリエイティブで、あなたの「あったらいいな」を実現します。
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <nav className="flex gap-6">
              <a
                href="#home"
                className="text-sm hover:text-white transition-colors"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-sm hover:text-white transition-colors"
              >
                About
              </a>
              <a
                href="#career"
                className="text-sm hover:text-white transition-colors"
              >
                Career
              </a>
              <a
                href="#projects"
                className="text-sm hover:text-white transition-colors"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="text-sm hover:text-white transition-colors"
              >
                Contact
              </a>
            </nav>
            <p className="text-xs text-gray-500">
              &copy; {currentYear} Yuta Shimada. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
