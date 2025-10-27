"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { BlogPostsManager } from "@/components/blog-posts-manager"
import { CommentsManager } from "@/components/comments-manager"
import { logout } from "@/app/admin/actions"

export function AdminDashboard() {
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    await logout()
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Panel de Administración</h1>
            <Button variant="outline" onClick={handleLogout} disabled={isLoggingOut} className="gap-2 bg-transparent">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">{isLoggingOut ? "Cerrando..." : "Cerrar sesión"}</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
            <TabsTrigger value="posts">Entradas</TabsTrigger>
            <TabsTrigger value="comments">Comentarios</TabsTrigger>
          </TabsList>

          <TabsContent value="posts" className="mt-0">
            <BlogPostsManager />
          </TabsContent>

          <TabsContent value="comments" className="mt-0">
            <CommentsManager />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
