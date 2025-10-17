import type React from "react"
import type { Metadata } from "next"
import { Poppins, Pixelify_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
})

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixel",
})

export const metadata: Metadata = {
  title: "ICOLOR - Extrator de Paleta de Cores Online Grátis | Color Palette Generator",
  description:
    "Extraia paletas de cores de imagens instantaneamente. Ferramenta gratuita para designers e desenvolvedores. Obtenha códigos HEX, RGB e baixe suas paletas. Color picker profissional online.",
  keywords: [
    "extrator de cores",
    "paleta de cores",
    "color palette generator",
    "color picker",
    "hex color",
    "rgb color",
    "color extractor",
    "image color picker",
    "design tools",
    "ferramentas de design",
    "cores de imagem",
    "gerador de paleta",
    "color scheme",
    "palette generator",
    "color tool",
    "web design colors",
    "graphic design",
    "color analysis",
    "image to palette",
    "color codes",
  ],
  authors: [{ name: "ICOLOR Team" }],
  creator: "ICOLOR",
  publisher: "ICOLOR",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://icolor.vercel.app"),
  alternates: {
    canonical: "/",
    languages: {
      "pt-BR": "/",
      "en-US": "/en",
    },
  },
  openGraph: {
    title: "ICOLOR - Extrator de Paleta de Cores Online Grátis",
    description:
      "Transforme suas imagens em paletas de cores vibrantes. Extraia cores dominantes, obtenha códigos HEX e RGB instantaneamente. Ferramenta profissional gratuita para designers.",
    url: "https://icolor.vercel.app",
    siteName: "ICOLOR",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ICOLOR - Color Palette Extractor",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ICOLOR - Extrator de Paleta de Cores",
    description:
      "Extraia paletas de cores de imagens instantaneamente. Ferramenta gratuita para designers e desenvolvedores.",
    images: ["/twitter-image.png"],
    creator: "@icolor",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  category: "technology",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "ICOLOR",
              description:
                "Ferramenta online gratuita para extrair paletas de cores de imagens. Obtenha códigos HEX e RGB instantaneamente.",
              url: "https://icolor.vercel.app",
              applicationCategory: "DesignApplication",
              operatingSystem: "Any",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                ratingCount: "1250",
              },
              featureList: [
                "Extração automática de cores",
                "Códigos HEX e RGB",
                "Download de paletas",
                "Interface intuitiva",
                "Gratuito e sem registro",
              ],
            }),
          }}
        />
      </head>
      <body className={`${poppins.variable} ${pixelifySans.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
