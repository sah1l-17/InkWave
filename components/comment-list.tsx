import { Card, CardContent } from "@/components/ui/card"
import { User, Calendar } from "lucide-react"

interface Comment {
  id: string
  content: string
  author_name: string
  created_at: string
}

interface CommentListProps {
  comments: Comment[]
}

export function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-2">💭</div>
        <p className="text-gray-500">No comments yet. Be the first to share your thoughts!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <Card key={comment.id} className="bg-white/50 backdrop-blur-sm border-white/20">
          <CardContent className="pt-4">
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <User className="w-4 h-4" />
                <span className="font-medium">{comment.author_name}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{new Date(comment.created_at).toLocaleDateString()}</span>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">{comment.content}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
