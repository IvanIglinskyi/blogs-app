const blogs = [
    { id: 1, title: "nest.js utilizes React Server Components", author: "John Doe", url : "https://nextjs.org",likes: 0 },
    { id: 2, title: "next.js is built on top of React", author: "Jane Doe", url : "https://nextjs.org",likes: 0 },
    { id: 3, title: "next.js supports both static and dynamic rendering", author: "John Doe", url : "https://nextjs.org",likes: 0 },
  ]
  
  let nextId = 4
  
  export const getBlogs = () => {
    return blogs
  }
  
  export const addBlog = (title: string, author: string, url: string) => {
    blogs.push({ id: nextId++, title, author, url, likes: 0 })
  }
  export const getBlogById = (id: number) => {
    return blogs.find(blog => blog.id === id)
  }
  export const likeBlog = (id: number) => {
    const blog = blogs.find(blog => blog.id === id)
    if (blog) {
        blog.likes++
    }
    
  }