import { eq } from "drizzle-orm"
import { db } from "../../db"
import { blogs } from "../../db/schema"
  
  export const getBlogs = async () => {
    return db.query.blogs.findMany()
  }
  
  export const addBlog = async (title: string, author: string, url: string) => {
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