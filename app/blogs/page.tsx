import { Suspense } from "react"
import { getBlogs } from "../services/blogs"
import { searchBlogs } from "../actions/blogs"
import Link from "next/link"

type BlogsPageProps = {
  searchParams: Promise<{
    title?: string;
  }>;
};

const BlogList = async ({ searchParams }: BlogsPageProps) => {
  const { title } = await searchParams
  const blogs = await getBlogs()
  const filteredBlogs = title ? blogs.filter(blog => blog.title.includes(title)) : blogs
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Blogs</h2>
      <div className="mb-4">
        <form action={searchBlogs}>
          <input type="text" name="title" defaultValue={title} data-testid="filter-input" />
          <button type="submit" data-testid="search-button" className="text-blue-600 hover:underline">Search</button>
        </form>
      </div>
      <ul className="space-y-2" data-testid="blogs-list">
        {[...filteredBlogs].sort((a, b) => b.likes - a.likes).map(blog => (
          <li key={blog.id} className="border rounded p-3 hover:bg-gray-50">
            <Link href={`/blogs/${blog.id}`} className="text-blue-600 hover:underline">{blog.title}</Link>
            <p className="text-sm text-gray-500">{blog.author}</p>
            <p className="text-sm text-gray-500">{blog.url}</p>
            <p className="text-sm text-gray-500">{blog.likes} likes</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

const Blogs = ({ searchParams }: BlogsPageProps) => {
  return (
    <Suspense fallback={<p>Loading blogs...</p>}>
      <BlogList searchParams={searchParams} />
    </Suspense>
  )
}
export default Blogs
