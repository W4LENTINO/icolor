"use client"

import { motion } from "framer-motion"
import { Upload, Sparkles, Palette } from "lucide-react"

const steps = [
  {
    icon: Upload,
    title: "Faça Upload",
    description: "Arraste e solte sua imagem ou clique para fazer upload de qualquer arquivo de imagem.",
  },
  {
    icon: Sparkles,
    title: "Processamento IA",
    description: "Nossa tecnologia avançada analisa sua imagem e identifica as cores mais predominantes.",
  },
  {
    icon: Palette,
    title: "Receba sua Paleta",
    description: "Obtenha uma paleta profissional com códigos HEX e RGB prontos para usar em seus projetos.",
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
              Como Funciona
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Três passos simples para extrair paletas de cores profissionais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative bg-card border border-border rounded-3xl p-8 text-center space-y-6">
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-gradient-to-r from-accent via-primary to-secondary rounded-2xl blur-lg opacity-50" />
                    <div className="relative bg-gradient-to-r from-accent via-primary to-secondary p-4 rounded-2xl">
                      <step.icon className="w-12 h-12 text-white" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-6xl font-black text-primary/20">0{index + 1}</div>
                    <h3 className="text-2xl font-bold">{step.title}</h3>
                    <p className="text-muted-foreground text-pretty">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
