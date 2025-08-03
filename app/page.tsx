import { Suspense } from "react"
import { BlogList } from "@/components/blog-list"
import { SearchBar } from "@/components/search-bar"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage({
  searchParams,
}: {
  searchParams: { search?: string; tag?: string }
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
            VulnaBlog ✨
          </h1>
          <p className="text-xl text-gray-600 mb-8">Share your thoughts with the world 🌍</p>
          <div className="flex gap-4 justify-center">
            <Link href="/auth/login">
              <Button variant="outline" size="lg" className="rounded-full bg-transparent">
                Login 🔐
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button
                size="lg"
                className="rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Get Started 🚀
              </Button>
            </Link>
          </div>
        </div>

        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-12">
          <SearchBar />
        </div>

        {/* Blog Posts */}
        <Suspense fallback={<div className="text-center">Loading posts... 📚</div>}>
          <BlogList searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  )
}
