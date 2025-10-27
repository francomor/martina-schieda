import { getSupabaseServerClient } from "@/lib/supabase-server"
import { BlogCard } from "@/components/blog-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default async function BlogPage() {
  console.log("[v0] Fetching blog posts from database")

  const supabase = await getSupabaseServerClient()

  const { data: posts, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching posts:", error)
    console.error("[v0] Error code:", error.code)
    console.error("[v0] Error message:", error.message)
  } else {
    console.log("[v0] Posts fetched successfully:", posts?.length || 0, "posts found")
    if (posts && posts.length > 0) {
      console.log(
        "[v0] Post slugs:",
        posts.map((p) => p.slug),
      )
    }
  }

  return (
    <main className="min-h-screen pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2" size={20} />
              Volver al inicio
            </Link>
          </Button>
        </div>

        <div className="max-w-4xl mx-auto mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-4 text-balance">Blog</h1>
          <p className="text-xl text-muted-foreground text-pretty">
            Artículos sobre salud mental, bienestar emocional y psicología
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {posts?.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {!posts || posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No hay artículos publicados aún.</p>
          </div>
        ) : null}
      </div>
    </main>
  )
}
