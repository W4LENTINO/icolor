"use client"

import { motion } from "framer-motion"

export function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.05 }}>
          <span className="text-3xl font-bold bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent font-[family-name:var(--font-pixel)]">
            ICOLOR
          </span>
        </motion.div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-sm font-medium hover:text-primary transition-colors">
            Home
          </a>
          <a href="#upload" className="text-sm font-medium hover:text-primary transition-colors">
            Extrair Cores
          </a>
          <a href="#how" className="text-sm font-medium hover:text-primary transition-colors">
            Como Funciona
          </a>
        </nav>
      </div>
    </motion.header>
  )
}
