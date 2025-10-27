import Link from "next/link"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Calendar } from "lucide-react"

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  image_url: string
  created_at: string
}

export function BlogCard({ post }: { post: BlogPost }) {
  const formattedDate = new Date(post.created_at).toLocaleDateString("es-AR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <Link href={`/blog/${post.slug}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full flex flex-col">
        <div className="relative aspect-video">
          <Image src={post.image_url || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <Calendar size={16} />
            <time>{formattedDate}</time>
          </div>
          <h3 className="text-xl font-semibold mb-2 line-clamp-2">{post.title}</h3>
          <p className="text-muted-foreground line-clamp-3 flex-1">{post.excerpt}</p>
          <div className="mt-4">
            <span className="text-primary font-medium hover:underline">Leer más →</span>
          </div>
        </div>
      </Card>
    </Link>
  )
}
