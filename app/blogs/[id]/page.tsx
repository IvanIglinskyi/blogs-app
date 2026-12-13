import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { likeBlog } from "../../actions/blogs"

const BlogPage = async ({params}: {params: Promise<{id: string}>}) => {
    const {id} = await params
    const blog = getBlogById(Number(id))
    if (!blog) {
        notFound()
    }

    return (
        <div>
            <h2>{blog.title}</h2>
            <p>{blog.author}</p>
            <p>{blog.url}</p>
            <p>{blog.likes}</p>
            <form action={likeBlog}>
                <button type="submit" name="id" value={id}>Like</button>
            </form>
        </div>
    )
}
export default BlogPage