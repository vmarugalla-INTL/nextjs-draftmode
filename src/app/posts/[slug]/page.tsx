import { Suspense } from 'react'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPost } from '@/lib/posts'

async function PostContent({ slug }: { slug: string }) {
  const { isEnabled } = await draftMode()

  const post = getPost(slug, isEnabled)

  if (!post) notFound()

  return (
    <main>
      <h1>{post.title}</h1>
      <article>{post.content}</article>
    </main>
  )
}

async function PostLoader({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <PostContent slug={slug} />
}

export default function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  return (
    <Suspense>
      <PostLoader params={params} />
    </Suspense>
  )
}