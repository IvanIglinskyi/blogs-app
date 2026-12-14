import { db } from "@/db"
import { users, blogs, readingList } from "@/db/schema"
import { NextResponse } from "next/server"
export async function DELETE() {
    // Вимкнено в production, якщо явно не увімкнено ENABLE_TEST_API=true (e2e у CI на зібраному застосунку)
    if (process.env.NODE_ENV === "production" && process.env.ENABLE_TEST_API !== "true") {
        return NextResponse.json(
            { error: "This endpoint is not available in production" },
            { status: 403 },
          )
    }

    await db.delete(readingList)
    await db.delete(blogs)
    await db.delete(users)
    return new Response("Reset complete", { status: 200 })
}