import { getSupabaseServerClient } from "@/lib/supabase-server"
import { notFound } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, Calendar } from "lucide-react"
import { CommentSection } from "@/components/comment-section"
import { MarkdownRenderer } from "@/components/markdown-renderer"

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const supabase = await getSupabaseServerClient()

  const { data: post, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single()

  if (error || !post) {
    notFound()
  }

  const formattedDate = new Date(post.created_at).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <main className="min-h-screen pt-20">
      <article className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Button variant="ghost" asChild>
              <Link href="/blog">
                <ArrowLeft className="mr-2" size={20} />
                Volver al blog
              </Link>
            </Button>
          </div>

          <div className="relative aspect-video rounded-2xl overflow-hidden mb-8">
            <Image src={post.image_url || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
          </div>

          <div className="flex items-center gap-2 text-muted-foreground mb-4">
            <Calendar size={18} />
            <time>{formattedDate}</time>
          </div>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6 text-balance">{post.title}</h1>

          {post.excerpt && <p className="text-xl text-muted-foreground mb-8 leading-relaxed">{post.excerpt}</p>}

          <MarkdownRenderer content={post.content} />

          <CommentSection postId={post.id} />
        </div>
      </article>
    </main>
  )
}
