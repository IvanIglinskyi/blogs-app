import { Suspense } from "react"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { getCurrentUser } from "../services/session"
import { generateNewToken } from "../actions/users"
import { getReadingList, getBlogById } from "../services/blogs"
import { markBlogAsRead } from "../actions/blogs"

async function MePageList() {
    await connection()
    const user = await getCurrentUser()
    if (!user) {
        redirect("/login")
    }

    const readingList = await getReadingList()
    const entries = await Promise.all(
        readingList.map(async (item) => ({
            ...item,
            title: (await getBlogById(item.blogId ?? 0))?.title ?? "",
        })),
    )
    const unread = entries.filter((entry) => !entry.read)
    const read = entries.filter((entry) => entry.read)

    return (
        <div className="max-w-2xl mx-auto p-6" data-testid="user-profile">
            <h2 className="text-2xl font-bold mb-4">My Profile</h2>
            <p className="text-sm text-gray-500" data-testid="user-name">Name: {user.name}</p>
            <p className="text-sm text-gray-500" data-testid="user-username">Username: {user.username}</p>

            <section className="border-t border-gray-200 mt-4" data-testid="reading-list-section">
                <h2 className="text-lg font-bold mb-2 mt-4">Reading List</h2>
                {entries.length === 0 && (
                    <p data-testid="empty-reading-list">Your reading list is empty</p>
                )}

                <div data-testid="unread-section">
                    <h3>Unread ({unread.length}):</h3>
                    {unread.length === 0 && entries.length > 0 && (
                        <p data-testid="no-unread-blogs">No unread blogs</p>
                    )}
                    <ul>
                        {unread.map((entry) => (
                            <li key={entry.id}>
                                <a href={"/blogs/" + entry.blogId} target="_blank" rel="noopener noreferrer">{entry.title}</a>
                                <form action={markBlogAsRead} className="mt-4 inline-block">
                                    <button
                                        type="submit"
                                        name="id"
                                        value={entry.id}
                                        data-testid={`mark-read-${entry.id}`}
                                        className="text-blue-600 hover:underline"
                                    >
                                        Mark as Read
                                    </button>
                                </form>
                            </li>
                        ))}
                    </ul>
                </div>

                <div data-testid="read-section">
                    <h3>Read ({read.length}):</h3>
                    <ul>
                        {read.map((entry) => (
                            <li key={entry.id}>
                                <a href={"/blogs/" + entry.blogId} target="_blank" rel="noopener noreferrer">{entry.title}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="border-t border-gray-200 mt-4" data-testid="api-token-section">
                <h2 className="text-lg font-bold mb-2 mt-4">API Token</h2>
                {user.apiToken ? (
                    <div data-testid="token-display">
                        <code data-testid="api-token">{user.apiToken}</code>
                    </div>
                ) : (
                    <p data-testid="no-token-message">No token generated yet</p>
                )}
                <form action={generateNewToken}>
                    <button type="submit" data-testid="generate-token-button" className="text-blue-600 hover:underline">
                        Generate New Token
                    </button>
                </form>
            </section>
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
