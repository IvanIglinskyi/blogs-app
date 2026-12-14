import { eq } from "drizzle-orm"
import { db } from "../../db"
import { blogs } from "../../db/schema"
import { getCurrentUser } from "./session"
import { readingList } from "../../db/schema"
  
  export const getBlogs = async () => {
    return db.query.blogs.findMany()
  }
  
  export const addBlog = async (title: string, author: string, url: string) => {
    const user = await getCurrentUser()
    if (!user) {
      throw new Error("Not logged in")
    }
    return db.insert(blogs).values({ title, author, url, likes: 0 })
  }
  export const getBlogById = async (id: number) => {
    return db.query.blogs.findFirst({ where: eq(blogs.id, id) })
  }
  export const likeBlog = async (id: number) => {
    const blog = await db.query.blogs.findFirst({ where: eq(blogs.id, id) })
    if (blog) {
        return await db.update(blogs).set({ likes: blog.likes + 1 }).where(eq(blogs.id, id)).returning({ id: blogs.id, likes: blogs.likes } )
    }
    return null
  }
  export const addBlogToReadingList = async (id: number) => {
    const user = await getCurrentUser()
    if (!user) {
      throw new Error("Not logged in")
    }
    if(await db.query.readingList.findFirst({ where: eq(readingList.blogId, id) })) {
      await db.delete(readingList).where(eq(readingList.blogId, id))
    }
    return db.insert(readingList).values({ blogId: id, userId: user.id })
  }
  export const getReadingList = async () => {
    const user = await getCurrentUser()
    if (!user) {
      throw new Error("Not logged in")
    }
    return db.query.readingList.findMany({ where: eq(readingList.userId, user.id) })
  }
  export const markBlogAsRead = async (id: number) => {
    const user = await getCurrentUser()
    if (!user) {
      throw new Error("Not logged in")
    }
    return db.update(readingList).set({ read: true }).where(eq(readingList.id, id))
  }