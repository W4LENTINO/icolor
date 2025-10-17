"use client"

import { motion } from "framer-motion"
import { Copy, Download, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface PaletteDisplayProps {
  colors: Array<{ hex: string; rgb: string; population: number }>
  image: string | null
}

export function PaletteDisplay({ colors, image }: PaletteDisplayProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const downloadPalette = () => {
    const paletteData = {
      colors: colors.map((c) => ({
        hex: c.hex,
        rgb: c.rgb,
      })),
      extractedAt: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(paletteData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "palette.json"
    a.click()
  }

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-secondary via-primary to-accent bg-clip-text text-transparent">
              Sua Paleta de Cores
            </h2>
            <p className="text-lg text-muted-foreground">Cores extraídas com sucesso! Clique para copiar.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {colors.map((color, index) => (
              <motion.div
                key={color.hex}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
                  <div
                    className="h-48 w-full transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: color.hex }}
                  />

                  <div className="p-6 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-muted-foreground">HEX</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(color.hex, index * 2)}
                          className="h-8 w-8 p-0"
                        >
                          {copiedIndex === index * 2 ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      <p className="text-lg font-mono font-bold">{color.hex}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-muted-foreground">RGB</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(color.rgb, index * 2 + 1)}
                          className="h-8 w-8 p-0"
                        >
                          {copiedIndex === index * 2 + 1 ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      <p className="text-sm font-mono">{color.rgb}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <Button
              size="lg"
              onClick={downloadPalette}
              className="bg-gradient-to-r from-accent via-primary to-secondary text-white font-bold"
            >
              <Download className="w-5 h-5 mr-2" />
              Baixar Paleta (JSON)
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
