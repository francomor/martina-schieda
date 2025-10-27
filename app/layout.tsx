import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { Suspense } from "react"
import { LayoutWrapper } from "@/components/layout-wrapper"

const inter = Inter({ subsets: ["latin"] })
const playfair = Playfair_Display({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Lic. Martina Schieda - Psicóloga",
  description:
    "Psicóloga especializada en derivaciones. Te ayudo a encontrar el profesional adecuado para tus necesidades.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Suspense fallback={<div className="pt-20">{children}</div>}>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </Suspense>
        <Toaster />
      </body>
    </html>
  )
}
