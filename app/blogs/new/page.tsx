"use client"
import { createBlog } from "@/app/actions/blogs"
import { useState } from "react"
import { useActionState } from "react"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useNotification } from "@/app/components/NotificationContext"
const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, { error: "", success: false })
  const [values, setValues] = useState({ title: "", author: "", url: "" })
  const router = useRouter()
  const { showNotification } = useNotification()
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues({ ...values, [e.target.name]: e.target.value })
  }
  useEffect(() => {
    if (state.success) {
      showNotification("Blog created")
      router.push("/blogs")
    }
  }, [state, showNotification, router])
    return (
      <div className="max-w-2xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Create a new blog</h2>
        <form action={formAction} className="mt-4">
          <div>
            <label className="block text-sm font-medium text-gray-700"  >
              Title
              <input type="text" name="title" required  minLength={5} defaultValue={values?.title} onChange={handleChange} />
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700"  >
              Author
              <input type="text" name="author" required  minLength={5} defaultValue={values?.author} onChange={handleChange} />
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700"  >
              URL
              <input type="text" name="url" required  minLength={5} defaultValue={values?.url} onChange={handleChange} />
            </label>
          </div>
          <button type="submit" data-testid="create-blog-button" className="text-blue-600 hover:underline">Create</button>
          {state?.error && <p className="text-red-500">{state.error}</p>}
        </form>
      </div>
    )
  }
  
  export default NewBlog