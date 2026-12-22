import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPost } from '@/lib/posts'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const secret = searchParams.get('secret')
  const slug = searchParams.get('slug')

  // Unset DRAFT_SECRET must not match a missing secret parameter
  if (!process.env.DRAFT_SECRET || secret !== process.env.DRAFT_SECRET) {
    return new Response('Invalid token', {
      status: 401,
    })
  }

  if (!slug || !/^\/posts\/[a-z0-9-]+$/.test(slug)) {
    return new Response('Invalid slug', {
      status: 400,
    })
  }

  const postSlug = slug.slice('/posts/'.length)

  if (!getPost(postSlug, true)) {
    return new Response('Post not found', {
      status: 404,
    })
  }

  const draft = await draftMode()
  draft.enable()

  redirect(slug)
}