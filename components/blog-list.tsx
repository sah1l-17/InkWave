import { getBlogPosts } from "@/lib/database"
import { BlogCard } from "@/components/blog-card"

interface BlogListProps {
  searchParams: { search?: string; tag?: string }
}

export async function BlogList({ searchParams }: BlogListProps) {
  const posts = await getBlogPosts(searchParams)

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-2xl font-semibold text-gray-600 mb-2">No posts found</h3>
        <p className="text-gray-500">Be the first to share something amazing!</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  )
}
