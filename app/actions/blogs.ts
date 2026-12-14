"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { addBlog, likeBlog as likeBlogService, addBlogToReadingList as addBlogToReadingListService, markBlogAsRead as markBlogAsReadService} from "../services/blogs"
import { auth } from "@/auth"

export const createBlog = async (prevState: { error: string; success: boolean }, formData: FormData) => {
  const session = await auth()
  if (!session) {
    redirect("/login")
  }
  const title = formData.get("title") as string
  if (!title || title.length < 5) {
    return { error: "Title must be at least 5 characters long", success: false }
  }
  const author = formData.get("author") as string
  if (!author || author.length < 5) {
    return { error: "Author must be at least 5 characters long", success: false }
  }
  const url = formData.get("url") as string
  if (!url || url.length < 5) {
    return { error: "URL must be at least 5 characters long", success: false }
  }
  await addBlog(title, author, url)
  revalidatePath("/blogs")
  return {
    error: "",
    success: true,
  }
}
export const likeBlog = async (formData: FormData)=> {
  const id = formData.get("id") as string
  await likeBlogService(Number(id))
  revalidatePath("/blogs")
  redirect(`/blogs/${id}`)
}
export const searchBlogs = async (formData: FormData)=> {
  const title = formData.get("title") as string
  revalidatePath("/blogs")
  redirect(`/blogs?title=${title}`)
}
export const addBlogToReadingList = async (formData: FormData)=> {
  const id = formData.get("id") as string
  await addBlogToReadingListService(Number(id))
  revalidatePath("/blogs")
  redirect(`/blogs/${id}`)
}
export const markBlogAsRead = async (formData: FormData)=> {
  const id = formData.get("id") as string
  await markBlogAsReadService(Number(id))
  revalidatePath("/me")
  redirect(`/me`)
}
