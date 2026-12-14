import { db } from "@/db"
import { users } from "@/db/schema"
import { NextResponse } from "next/server"
export async function POST() {
    if(process.env.NODE_ENV === "production") {
        return NextResponse.json(
            { error: "This endpoint is not available in production" },
            { status: 403 },
          )
    }
    const user = await db.insert(users).values({
     "username": "testuser",
  "name": "Test User",
  "passwordHash": "testpass123"
    })
    return new Response(JSON.stringify(user), { status: 200 })
}