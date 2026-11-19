import type React from "react"
import type { Metadata } from "next"
import { Archivo, Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Cursor } from "@/components/cursor"
import { ScrollProgress } from "@/components/scroll-progress"
import "./globals.css"

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display", display: "swap" })
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  title: "Nithish Ragav | AI/ML Engineer",
  description: "Portfolio of Nithish Ragav Narayana Shankar: agentic LLM systems, forecasting and computer vision projects.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${display.variable} ${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans">
        <SmoothScroll />
        <Cursor />
        <ScrollProgress />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
