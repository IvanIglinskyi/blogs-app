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
  const blogs  = await getBlogs()
  const filteredBlogs = title ? blogs.filter(blog => blog.title.includes(title)) : blogs
  return (
    <>
      <form action={searchBlogs}>
        <input type="text" name="title" defaultValue={title} />
        <button type="submit">Search</button>
      </form>
      <ul>
        {[...filteredBlogs].sort((a, b) => b.likes - a.likes).map(blog => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
            {blog.author}
            {blog.url}
          </li>
        ))}
      </ul>
    </>
  )
}

const Blogs = ({ searchParams }: BlogsPageProps) => {
  return (
    <div>
      <h2>Blogs</h2>
      <Suspense fallback={<p>Loading blogs...</p>}>
        <BlogList searchParams={searchParams} />
      </Suspense>
    </div>
  )
}
export default Blogs
