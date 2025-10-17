"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToUpload = () => {
    document.getElementById("upload")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="absolute inset-0 gradient-bg opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="inline-block"
              >
                <span className="text-sm font-semibold tracking-wider uppercase bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  Extração de Paleta de Cores
                </span>
              </motion.div>

              <h1 className="text-6xl md:text-8xl font-black leading-none text-balance">
                <span className="block bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
                  TRANSFORME
                </span>
                <span className="block text-foreground mt-2">SUAS IMAGENS</span>
                <span className="block bg-gradient-to-r from-secondary via-primary to-accent bg-clip-text text-transparent mt-2">
                  EM ARTE DIGITAL
                </span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty"
            >
              Arraste sua imagem e descubra as cores que a tornam única. Extraia paletas profissionais em segundos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                size="lg"
                onClick={scrollToUpload}
                className="relative group bg-gradient-to-r from-accent via-primary to-secondary text-white font-bold px-8 py-6 text-lg rounded-full overflow-hidden"
              >
                <span className="relative z-10">Começar Agora</span>
                <div className="absolute inset-0 bg-gradient-to-r from-secondary via-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-20"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
              className="inline-block"
            >
              <ArrowDown className="w-8 h-8 text-primary" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative 3D elements */}
      <motion.div
        className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-accent to-primary opacity-20 blur-3xl float"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4 }}
      />
      <motion.div
        className="absolute bottom-1/4 right-10 w-40 h-40 rounded-full bg-gradient-to-br from-secondary to-primary opacity-20 blur-3xl float"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 5, delay: 1 }}
      />
    </section>
  )
}
