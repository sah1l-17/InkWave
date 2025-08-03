import { getBlogPost, getComments } from "@/lib/database"
import { BlogPost } from "@/components/blog-post"
import { CommentSection } from "@/components/comment-section"
import { notFound } from "next/navigation"

interface BlogPageProps {
  params: { id: string }
}

export default async function BlogPage({ params }: BlogPageProps) {
  const post = await getBlogPost(params.id)

  if (!post) {
    notFound()
  }

  const comments = await getComments(params.id)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <BlogPost post={post} />
        <CommentSection postId={params.id} comments={comments} />
      </div>
    </div>
  )
}
