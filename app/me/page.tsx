import { getCurrentUser } from "../services/session"
import { generateNewToken } from "../actions/users"
import { Suspense } from "react"
import { getReadingList, getBlogById } from "../services/blogs"
import { markBlogAsRead } from "../actions/blogs"
async function MePageList() {
    const user = await getCurrentUser()
    const readingList = await getReadingList()
    return (
        <div className="max-w-2xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-4">My Profile</h2>
            <p className="text-sm text-gray-500">Name: {user?.name}</p>
            <p className="text-sm text-gray-500">Username: {user?.username}</p>
            <div className="border-t border-gray-200 mt-4"></div>
            <h2 className="text-lg font-bold mb-2 mt-4">Reading List</h2>
            <h3>Unread ({readingList.filter((blog) => !blog.read).length}):</h3>
            <ul>
                {readingList.filter((blog) => !blog.read).map(async (blog) => {
                    const blogData = await getBlogById(blog.blogId ?? 0)
                    return (
                        
                        <li key={blog.id}>
                            <div>
                            <a href={"/blogs/" + blog.blogId} target="_blank" rel="noopener noreferrer">{blogData?.title}</a>
                            <form action={markBlogAsRead} className="mt-4 inline-block">
                                <button type="submit" name="id" value={blog.id} className="text-blue-600 hover:underline">Mark as Read</button>
                            </form>
                            </div>
                        </li>
                       
                    )
                })}
            </ul>
            <h3>Read ({readingList.filter((blog) => blog.read).length}):</h3>
            <ul>
                {readingList.filter((blog) => blog.read).map(async (blog) => {
                    const blogData = await getBlogById(blog.blogId ?? 0)
                    return (
                        <li key={blog.id}>
                            <a href={"/blogs/" + blog.blogId} target="_blank" rel="noopener noreferrer">{blogData?.title}</a>
                        </li>
                    )
                })}
            </ul>
            <div className="border-t border-gray-200 mt-4"></div>
            <h2 className="text-lg font-bold mb-2 mt-4">API Token</h2>
            <p>Current token: {user?.apiToken}</p>
            <form action={generateNewToken}>
                <button type="submit" className="text-blue-600 hover:underline">Generate New Token</button>
            </form>
        </div>
    )
}

export default function MePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <MePageList />
        </Suspense>
    )
}
