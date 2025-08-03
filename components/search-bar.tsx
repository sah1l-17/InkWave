"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter } from "lucide-react"

export function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [search, setSearch] = useState(searchParams.get("search") || "")
  const [tag, setTag] = useState(searchParams.get("tag") || "")

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (search) params.set("search", search)
    if (tag) params.set("tag", tag)
    router.push(`/?${params.toString()}`)
  }

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
      <div className="flex gap-4 mb-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search posts... 🔍"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 rounded-full border-0 bg-gray-50"
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Tag filter 🏷️"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="pl-10 rounded-full border-0 bg-gray-50 w-40"
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>
        <Button onClick={handleSearch} className="rounded-full px-6">
          Search
        </Button>
      </div>
    </div>
  )
}
