"use client"

import { usePathname } from "next/navigation"
import { Navigation } from "./navigation"
import { Footer } from "./footer"

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith("/admin")
  
  return (
    <>
      {!isAdmin && <Navigation />}
      <div className={isAdmin ? "" : "pt-20"}>
        {children}
      </div>
      {!isAdmin && <Footer />}
    </>
  )
}

