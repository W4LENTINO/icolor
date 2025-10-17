"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { UploadSection } from "@/components/upload-section"
import { PaletteDisplay } from "@/components/palette-display"
import { HowItWorks } from "@/components/how-it-works"
import { Footer } from "@/components/footer"
import { trackVisit } from "@/lib/analytics"

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [extractedColors, setExtractedColors] = useState<
    Array<{
      hex: string
      rgb: string
      population: number
    }>
  >([])

  useEffect(() => {
    trackVisit()
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="relative z-10">
        <Header />

        <HeroSection />

        <UploadSection onImageUpload={setUploadedImage} onColorsExtracted={setExtractedColors} />

        {extractedColors.length > 0 && <PaletteDisplay colors={extractedColors} image={uploadedImage} />}

        <HowItWorks />

        <Footer />
      </div>
    </main>
  )
}
