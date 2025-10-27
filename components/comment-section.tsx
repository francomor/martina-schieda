"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { getSupabaseBrowserClient } from "@/lib/supabase"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, User } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Comment {
  id: string
  author_name: string
  content: string
  created_at: string
}

export function CommentSection({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([])
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [content, setContent] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    loadComments()
  }, [postId])

  async function loadComments() {
    const supabase = getSupabaseBrowserClient()
    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", postId)
      .eq("approved", true)
      .order("created_at", { ascending: false })

    if (!error && data) {
      setComments(data)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)

    const supabase = getSupabaseBrowserClient()
    const { error } = await supabase.from("comments").insert({
      post_id: postId,
      author_name: name,
      author_email: email,
      content: content,
      approved: true, // Auto-approve for demo purposes
    })

    if (error) {
      toast({
        title: "Error",
        description: "No se pudo enviar el comentario. Intenta nuevamente.",
        variant: "destructive",
      })
    } else {
      toast({
        title: "Comentario enviado",
        description: "Tu comentario ha sido publicado exitosamente.",
      })
      setName("")
      setEmail("")
      setContent("")
      loadComments()
    }

    setIsSubmitting(false)
  }

  return (
    <div className="mt-12 border-t border-border pt-12">
      <h2 className="text-3xl font-serif font-bold mb-8 flex items-center gap-2">
        <MessageCircle size={28} />
        Comentarios ({comments.length})
      </h2>

      {/* Comment Form */}
      <Card className="p-6 mb-8">
        <h3 className="text-xl font-semibold mb-4">Deja tu comentario</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Nombre *
              </label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email *
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="tu@email.com"
              />
            </div>
          </div>
          <div>
            <label htmlFor="content" className="block text-sm font-medium mb-2">
              Comentario *
            </label>
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              placeholder="Escribe tu comentario aquí..."
              rows={4}
            />
          </div>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Enviando..." : "Publicar comentario"}
          </Button>
        </form>
      </Card>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">Sé el primero en comentar este artículo.</p>
        ) : (
          comments.map((comment) => (
            <Card key={comment.id} className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="text-primary" size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold">{comment.author_name}</span>
                    <span className="text-sm text-muted-foreground">
                      {new Date(comment.created_at).toLocaleDateString("es-AR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{comment.content}</p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
