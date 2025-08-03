import { CommentForm } from "@/components/comment-form"
import { CommentList } from "@/components/comment-list"

interface Comment {
  id: string
  content: string
  author_name: string
  created_at: string
}

interface CommentSectionProps {
  postId: string
  comments: Comment[]
}

export function CommentSection({ postId, comments }: CommentSectionProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Comments ({comments.length}) 💬</h2>
      <CommentForm postId={postId} />
      <CommentList comments={comments} />
    </div>
  )
}
