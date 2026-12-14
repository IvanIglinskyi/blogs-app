import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getUserWithBlogs } from "../../services/users"

type UserPageProps = { params: Promise<{ id: string }> }

// Читає params, тому живе всередині <Suspense>, а не блокує prerender сторінки
const UserDetails = async ({ params }: UserPageProps) => {
  const { id } = await params
  const user = await getUserWithBlogs(Number(id))

  if (!user) {
    notFound()
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Username: {user.username}</p>
      <h3>Blogs</h3>
      <ul>
        {user.blogs.map((blog: any) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
            {blog.likes && <strong> (likes: {blog.likes})</strong>}
          </li>
        ))}
      </ul>
    </div>
  )
}

const UserPage = ({ params }: UserPageProps) => {
  return (
    <Suspense fallback={<p>Loading user...</p>}>
      <UserDetails params={params} />
    </Suspense>
  )
}
export default UserPage