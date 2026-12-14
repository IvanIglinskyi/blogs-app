import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { likeBlog, addBlogToReadingList } from "../../actions/blogs"

type BlogPageProps = {params: Promise<{id: string}>}

const BlogDetails = async ({params}: BlogPageProps) => {
    const {id} = await params
    const blog = await getBlogById(Number(id))
    if (!blog) {
        notFound()
    }

    return (
        <div className="max-w-2xl mx-auto p-6" data-testid="blog-detail">
            <h2 className="text-2xl font-bold mb-4" data-testid="blog-title">{blog.title}</h2>
            <p className="text-sm text-gray-500" data-testid="blog-author">{blog.author}</p>
            <p className="text-sm text-gray-500">{blog.url}</p>
            <p className="text-sm text-gray-500">{blog.likes} likes</p>
            <form action={likeBlog} className="mt-4">
                <button type="submit" name="id" value={id} className="text-blue-600 hover:underline">Like</button>
            </form>
            <form action={addBlogToReadingList} className="mt-4">
                <button type="submit" name="id" value={id} data-testid="add-to-reading-list-button" className="text-blue-600 hover:underline">Add to Reading List</button>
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
