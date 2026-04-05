import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bottle Filling System — HMI Dashboard',
  description: 'ESP32 · FreeRTOS · Ladder Logic · Live Dashboard',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#111217] text-[#d0d7de] antialiased min-h-screen">
        {children}
      </body>
    </html>
  )
}