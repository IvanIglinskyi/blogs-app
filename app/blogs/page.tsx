import { getBlogs } from "../services/blogs"
import { searchBlogs } from "../actions/blogs"
import Link from "next/link"

const Blogs = async({
  searchParams
}: {
  searchParams: Promise<{title?:string}>
}) => {
  const blogs = getBlogs()
  const {title} = await searchParams
  const filteredBlogs = title ? blogs.filter(blog => blog.title.includes(title)) : blogs
  return (
    <div>
      <h2>Blogs</h2>
      <form action={searchBlogs}>
        <input type="text" name="title" defaultValue={title} />
        <button type="submit">Search</button>
      </form>
      <ul>
        {filteredBlogs.sort((a, b) => b.likes - a.likes).map(blog => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
            {blog.author} 
            {blog.url}
            
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Blogs
