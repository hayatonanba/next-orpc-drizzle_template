import { os } from '@orpc/server'
import { db } from '../orpc/client'
import { posts } from './db/schema'
import {
  insertPostSchema,
  selectPostSchema,
  selectPostsSchema,
} from './db/schema'

// Create
const createPost = os
  .input(insertPostSchema)               // drizzle-zod 由来の入力型
  .output(selectPostSchema)              // 返却もDBの型で
  .handler(async ({ input }) => {
    const [row] = await db
      .insert(posts)
      .values({ title: input.title, content: input.content })
      .returning()
    return row
  })

// List
const listPosts = os
  .output(selectPostsSchema)
  .handler(async () => {
    const rows = await db
      .select()
      .from(posts)
    return rows
  })

export const router = {
  blog: {
    create: createPost,
    list: listPosts,
  },
}