'use client'
import { useEffect, useState } from 'react'
import { createORPCClient } from '@orpc/client'
import type { RouterClient } from '@orpc/server'
import type { router } from '@/server/router'
import { link } from '@/orpc/orpc'

const client: RouterClient<typeof router> = createORPCClient(link)

export default function Home() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [posts, setPosts] = useState<
    { id: number; title: string; content: string }[]
  >([])

  // 初期ロードで一覧取得
  useEffect(() => {
    client.blog.list().then(setPosts)
  }, [])

  const handleSubmit = async () => {
    if (!title || !content) return
    const newPost = await client.blog.create({ title, content })
    setPosts((prev) => [...prev, newPost])
    setTitle('')
    setContent('')
  }

  return (
    <main >
      <h1>My Blog (oRPC Demo)</h1>

      {/* 投稿フォーム */}
      <section>
        <h2>New Post</h2>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type='submit' onClick={handleSubmit}>Publish</button>
      </section>

      {/* 投稿一覧 */}
      <section>
        <h2>Posts</h2>
        {posts.length === 0 && <p>No posts yet.</p>}
        <ul>
          {posts.map((p) => (
            <li key={p.id}>
              <h3>{p.title}</h3>
              <p>{p.content}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
