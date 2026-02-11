import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'KUNRA - Juegos Xbox por Codigo | Precios Accesibles',
  description: 'Tienda de codigos digitales de videojuegos Xbox a los mejores precios. Entrega inmediata y segura.',
}

export const viewport: Viewport = {
  themeColor: '#CC2222',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}>
        <div className="relative min-h-screen">
          <div className="pointer-events-none fixed inset-0 z-0 bg-background/85" />
          <div className="relative z-10">{children}</div>
        </div>
      </body>
    </html>
  )
}
