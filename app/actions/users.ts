"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import bcrypt from "bcryptjs"
import { db } from "@/db"
import { users } from "@/db/schema"
import { eq } from "drizzle-orm"
import { auth } from "@/auth"

export const generateNewToken = async () => {
  const session = await auth()
  if (!session?.user?.email) {
    redirect("/login")
  }
  const newToken = crypto.randomUUID()
  await db.update(users).set({ apiToken: newToken }).where(eq(users.username, session.user.email))
  revalidatePath("/me")
}
export type RegisterState = { error: string; field?: "username" | "passwordConfirmation" }

export const registerUser = async (prevState: RegisterState, formData: FormData): Promise<RegisterState> => {
  const username = (formData.get("username") as string)?.trim()
  const name = (formData.get("name") as string)?.trim()
  if (!username || username.length < 4) {
    return { error: "Username must be at least 4 characters long", field: "username" }
  }
  if (!name || name.length < 4) {
    return { error: "Name must be at least 4 characters long" }
  }
  const password = formData.get("password") as string
  const passwordConfirmation = formData.get("passwordConfirmation") as string
  if (password !== passwordConfirmation) {
    return { error: "Passwords do not match", field: "passwordConfirmation" }
  }
  const passwordHash = await bcrypt.hash(password, 10)
  if(await db.query.users.findFirst({ where: eq(users.username, username) })) {
    return { error: "Username already exists", field: "username" }
  }
  await db.insert(users).values({ username, name, passwordHash })

  redirect("/login")
}