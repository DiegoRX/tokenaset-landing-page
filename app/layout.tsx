import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'TokenAset',
  description: 'Puente entre las finanzas tradicionales y la eficiencia de la blockchain. Liquidación, tesorería y custodia para instituciones reguladas.',
  generator: 'v0.app',
  icons: {
    icon: 'https://i.postimg.cc/hP60RMdt/Diseno-sin-titulo-removebg-preview.png',
    apple: 'https://i.postimg.cc/hP60RMdt/Diseno-sin-titulo-removebg-preview.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
