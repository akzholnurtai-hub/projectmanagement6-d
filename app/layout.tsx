import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "../src/index.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Жоба Басқару Жүйесі",
  description: "Жобаларды және тапсырмаларды басқару жүйесі",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

import "./globals.css"


import './globals.css'