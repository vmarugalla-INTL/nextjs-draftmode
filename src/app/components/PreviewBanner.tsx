import { draftMode } from 'next/headers'

export default async function PreviewBanner() {

  const { isEnabled } = await draftMode()

  if (!isEnabled) return null

  return (
    <div
      style={{
        background: '#fff3cd',
        padding: '12px',
        textAlign: 'center',
      }}
    >
      You are viewing unpublished content. Preview Mode is enabled.{' '}
      <form
        action="/api/draft/exit-draft"
        method="POST"
        style={{ display: 'inline' }}
      >
        <button type="submit">Exit draft mode</button>
      </form>
    </div>
  )
}