import type React from "react"
import "./globals.css"
import { Caveat } from "next/font/google"

const caveat = Caveat({ subsets: ["latin"], variable: "--font-handwriting" })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={caveat.variable}>
      <body>{children}</body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.app'
    };
