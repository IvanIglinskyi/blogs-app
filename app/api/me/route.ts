import { NextResponse } from "next/server"
import { db } from "../../../db"
import { users } from "../../../db/schema"
import { eq } from "drizzle-orm"
import { headers } from "next/headers"

export const GET = async () => {
    const headersList = await headers()
    const authorization = headersList.get("Authorization")
    if (!authorization) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const token = authorization.split(" ")[1]
    const user = await db.query.users.findFirst({ where: eq(users.apiToken, token) })
    if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    return NextResponse.json(user)
}