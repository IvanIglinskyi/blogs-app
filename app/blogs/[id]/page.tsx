import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { likeBlog } from "../../actions/blogs"

type BlogPageProps = {params: Promise<{id: string}>}

const BlogDetails = async ({params}: BlogPageProps) => {
    const {id} = await params
    const blog = await getBlogById(Number(id))
    if (!blog) {
        notFound()
    }

    return (
        <div>
            <h2>{blog?.title}</h2>
            <p>{blog?.author}</p>
            <p>{blog?.url}</p>
            <p>{blog?.likes}</p>
            <form action={likeBlog}>
                <button type="submit" name="id" value={id}>Like</button>
            </form>
        </div>
    )
}

const BlogPage = ({params}: BlogPageProps) => {
    return (
        <Suspense fallback={<p>Loading blog...</p>}>
            <BlogDetails params={params} />
        </Suspense>
    )
}
export default BlogPage
