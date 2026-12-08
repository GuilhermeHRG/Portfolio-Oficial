import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  title: "Guilherme Guelere | Desenvolvedor Front-end",
  description:
    "Portfólio de Guilherme Guelere, desenvolvedor front-end.",
  openGraph: {
    title: "Guilherme Guelere | Desenvolvedor Front-end",
    description: "Desenvolvedor front-end: React, TypeScript e Next.js.",
    type: "website",
    locale: "pt_BR",
  },
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
