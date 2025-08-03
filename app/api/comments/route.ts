import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { createComment } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const { postId, content } = await request.json()

    if (!postId || !content) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    // Get auth token from cookie
    const token = request.cookies.get("auth-token")?.value
    if (!token) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback-secret") as any
    const userId = decoded.userId

    // Sanitize content (prevent XSS)
    const sanitizedContent = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")

    // Create comment
    await createComment(postId, userId, sanitizedContent)

    return new NextResponse("Comment created", { status: 201 })
  } catch (error) {
    console.error("Comment creation error:", error)
    return new NextResponse("Internal server error", { status: 500 })
  }
}
