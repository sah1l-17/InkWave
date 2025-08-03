import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, MessageCircle } from "lucide-react"

interface BlogPost {
  id: string
  title: string
  content: string
  author_name: string
  created_at: string
  tags: string[]
  comment_count: number
}

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.id}`}>
      <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white/70 backdrop-blur-sm border-white/20">
        <CardHeader>
          <CardTitle className="line-clamp-2 text-lg">{post.title}</CardTitle>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              {post.author_name}
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(post.created_at).toLocaleDateString()}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 line-clamp-3 mb-4">{post.content.substring(0, 150)}...</p>
          <div className="flex items-center justify-between">
            <div className="flex gap-2 flex-wrap">
              {post.tags.slice(0, 2).map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <MessageCircle className="w-4 h-4" />
              {post.comment_count}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
