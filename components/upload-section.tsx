"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { motion } from "framer-motion"
import { Upload, ImageIcon } from "lucide-react"
import { Button } from "@/components/ui/button"

interface UploadSectionProps {
  onImageUpload: (image: string) => void
  onColorsExtracted: (colors: Array<{ hex: string; rgb: string; population: number }>) => void
}

const extractColorsFromImage = async (
  imageUrl: string,
): Promise<Array<{ hex: string; rgb: string; population: number }>> => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = "anonymous"

    img.onload = async () => {
      try {
        // Dynamically import ColorThief
        const ColorThief = (await import("colorthief")).default

        const colorThief = new ColorThief()

        // Get palette of up to 9 colors
        const palette = colorThief.getPalette(img, 9)

        console.log("[v0] ColorThief extracted palette:", palette)

        // Convert to our format
        const result = palette.map((color: number[], index: number) => {
          const [r, g, b] = color
          const hex = `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`
          return {
            hex,
            rgb: `rgb(${r}, ${g}, ${b})`,
            population: 1000 - index * 100, // Approximate population based on order
          }
        })

        console.log("[v0] Formatted colors:", result)
        resolve(result)
      } catch (error) {
        console.error("[v0] Error in color extraction:", error)
        reject(error)
      }
    }

    img.onerror = () => {
      reject(new Error("Failed to load image"))
    }

    img.src = imageUrl
  })
}

export function UploadSection({ onImageUpload, onColorsExtracted }: UploadSectionProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)

  const extractColors = async (imageUrl: string) => {
    setIsProcessing(true)
    try {
      console.log("[v0] Starting color extraction...")
      const colors = await extractColorsFromImage(imageUrl)
      console.log("[v0] Extracted colors:", colors)
      onColorsExtracted(colors)
    } catch (error) {
      console.error("[v0] Error extracting colors:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith("image/")) return

      const reader = new FileReader()
      reader.onload = async (e) => {
        const imageUrl = e.target?.result as string
        setPreview(imageUrl)
        onImageUpload(imageUrl)
        await extractColors(imageUrl)
      }
      reader.readAsDataURL(file)
    },
    [onImageUpload],
  )

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const file = e.dataTransfer.files[0]
      if (file) handleFile(file)
    },
    [handleFile],
  )

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  return (
    <section id="upload" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-accent via-primary to-secondary bg-clip-text text-transparent">
              Extraia Suas Cores
            </h2>
            <p className="text-lg text-muted-foreground">Arraste uma imagem ou clique para fazer upload</p>
          </div>

          <motion.div whileHover={{ scale: 1.02 }} className="relative">
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`
                relative border-4 border-dashed rounded-3xl p-12 transition-all duration-300
                ${
                  isDragging
                    ? "border-primary bg-primary/10 scale-105"
                    : "border-border bg-card hover:border-primary/50"
                }
              `}
            >
              {preview ? (
                <div className="space-y-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative rounded-2xl overflow-hidden max-h-96"
                  >
                    <img src={preview || "/placeholder.svg"} alt="Preview" className="w-full h-full object-contain" />
                    {isProcessing && (
                      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
                        <div className="text-center space-y-4">
                          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                          <p className="text-lg font-semibold">Extraindo cores...</p>
                        </div>
                      </div>
                    )}
                  </motion.div>

                  <Button
                    onClick={() => {
                      setPreview(null)
                      onColorsExtracted([])
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Carregar Nova Imagem
                  </Button>
                </div>
              ) : (
                <div className="text-center space-y-6">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
                    className="inline-block"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-accent via-primary to-secondary rounded-full blur-2xl opacity-50" />
                      <div className="relative bg-gradient-to-r from-accent via-primary to-secondary p-6 rounded-full">
                        {isDragging ? (
                          <ImageIcon className="w-16 h-16 text-white" />
                        ) : (
                          <Upload className="w-16 h-16 text-white" />
                        )}
                      </div>
                    </div>
                  </motion.div>

                  <div className="space-y-2">
                    <p className="text-2xl font-bold">{isDragging ? "Solte a imagem aqui!" : "Arraste sua imagem"}</p>
                    <p className="text-muted-foreground">ou clique no botão abaixo</p>
                  </div>

                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileInput}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload">
                      <Button
                        asChild
                        size="lg"
                        className="bg-gradient-to-r from-accent via-primary to-secondary text-white font-bold cursor-pointer"
                      >
                        <span>Importar Imagem</span>
                      </Button>
                    </label>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
