"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase-client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, X, Trash2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

interface Comment {
  id: string
  post_id: string
  author_name: string
  author_email: string
  content: string
  approved: boolean
  created_at: string
  blog_posts: {
    title: string
  }
}

export function CommentsManager() {
  const [comments, setComments] = useState<Comment[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchComments()
  }, [])

  const fetchComments = async () => {
    const supabase = createClient()
    const { data, error } = await supabase
      .from("comments")
      .select("*, blog_posts(title)")
      .order("created_at", { ascending: false })

    if (error) {
      toast({
        title: "Error",
        description: "No se pudieron cargar los comentarios",
        variant: "destructive",
      })
    } else {
      setComments(data || [])
    }
    setIsLoading(false)
  }

  const handleApprove = async (id: string, currentStatus: boolean) => {
    const supabase = createClient()
    const { error } = await supabase.from("comments").update({ approved: !currentStatus }).eq("id", id)

    if (error) {
      toast({
        title: "Error",
        description: "No se pudo actualizar el comentario",
        variant: "destructive",
      })
    } else {
      toast({
        title: "Éxito",
        description: currentStatus ? "Comentario rechazado" : "Comentario aprobado",
      })
      fetchComments()
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar este comentario?")) return

    const supabase = createClient()
    const { error } = await supabase.from("comments").delete().eq("id", id)

    if (error) {
      toast({
        title: "Error",
        description: "No se pudo eliminar el comentario",
        variant: "destructive",
      })
    } else {
      toast({
        title: "Éxito",
        description: "Comentario eliminado correctamente",
      })
      fetchComments()
    }
  }

  if (isLoading) {
    return <div>Cargando...</div>
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Moderación de Comentarios</h2>

      <div className="grid gap-4">
        {comments.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center text-muted-foreground">
              No hay comentarios para moderar
            </CardContent>
          </Card>
        ) : (
          comments.map((comment) => (
            <Card key={comment.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-lg">{comment.author_name}</CardTitle>
                      <Badge variant={comment.approved ? "default" : "secondary"}>
                        {comment.approved ? "Aprobado" : "Pendiente"}
                      </Badge>
                    </div>
                    <CardDescription className="mt-1">
                      {comment.author_email} • {new Date(comment.created_at).toLocaleDateString("es-AR")}
                    </CardDescription>
                    <p className="mt-2 text-sm text-muted-foreground">En: {comment.blog_posts?.title}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={comment.approved ? "outline" : "default"}
                      size="icon"
                      onClick={() => handleApprove(comment.id, comment.approved)}
                      title={comment.approved ? "Rechazar comentario" : "Aprobar comentario"}
                    >
                      {comment.approved ? <X className="h-4 w-4" /> : <Check className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDelete(comment.id)}
                      title="Eliminar comentario"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{comment.content}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
