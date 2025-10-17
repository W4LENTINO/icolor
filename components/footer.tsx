"use client"

import { motion } from "framer-motion"
import { Palette, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.05 }}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-accent via-primary to-secondary rounded-lg blur-lg opacity-50" />
                <div className="relative bg-gradient-to-r from-accent via-primary to-secondary p-2 rounded-lg">
                  <Palette className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
                ICOLOR
              </span>
            </motion.div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Feito com</span>
              <Heart className="w-4 h-4 text-secondary fill-secondary" />
              <span>para designers e desenvolvedores</span>
            </div>

            <p className="text-sm text-muted-foreground">© 2025 ICOLOR. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
