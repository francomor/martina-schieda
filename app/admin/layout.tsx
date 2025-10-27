import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Panel de Administración - Lic. Martina Schieda",
  description: "Panel de administración para gestionar el sitio web",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
