"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { addBlog, likeBlog as likeBlogService} from "../services/blogs"

export const createBlog = async (formData: FormData) => {
  const title = formData.get("title") as string
  const author = formData.get("author") as string
  const url = formData.get("url") as string
  addBlog(title, author, url)
  revalidatePath("/blogs")  
  redirect("/blogs")
}
export const likeBlog = async (formData: FormData)=> {
  const id = formData.get("id") as string
  likeBlogService(Number(id))
  revalidatePath("/blogs")
  redirect(`/blogs/${id}`)
}
export const searchBlogs = async (formData: FormData)=> {
  const title = formData.get("title") as string
  revalidatePath("/blogs")
  redirect(`/blogs?title=${title}`)
}