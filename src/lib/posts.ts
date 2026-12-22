export type Post = {
  slug: string
  title: string
  content: string
}

// Stand-in for a CMS. `published` is what visitors see; `drafts` holds
// unpublished edits that only appear in draft mode.
const published: Record<string, Post> = {
  'hello-world': {
    slug: 'hello-world',
    title: 'Hello World',
    content: 'This is the PUBLISHED version of the post.',
  },
}

const drafts: Record<string, Post> = {
  'hello-world': {
    slug: 'hello-world',
    title: 'Hello World (unpublished edits)',
    content: 'This is the DRAFT version of the post, visible only in draft mode.',
  },
  'coming-soon': {
    slug: 'coming-soon',
    title: 'Coming Soon',
    content: 'This post has never been published. Draft mode only.',
  },
}

export function getPost(slug: string, draft: boolean): Post | null {
  if (draft) {
    return drafts[slug] ?? published[slug] ?? null
  }
  return published[slug] ?? null
}
