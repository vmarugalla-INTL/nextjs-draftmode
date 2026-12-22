# Next.js Draft Mode Demo

A small Next.js (App Router) example showing how to preview unpublished content with [Draft Mode](https://nextjs.org/docs/app/guides/draft-mode). Visitors see published posts. Editors who enable draft mode see the unpublished version, with a banner to exit.

The content lives in memory in [src/lib/posts.ts](src/lib/posts.ts), so no CMS or database is needed to run the demo.

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env.local` in the project root with a secret for enabling draft mode:

   ```bash
   DRAFT_SECRET=demo-secret
   ```

   `DRAFT_SECRET` is required. If it is unset, the enable route rejects every request.

3. Start the dev server:

   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Demo Walkthrough

| URL | Normal mode | Draft mode |
| --- | --- | --- |
| `/posts/hello-world` | Published version | Draft version (yellow banner shown) |
| `/posts/coming-soon` | 404 (never published) | Draft-only post (yellow banner shown) |

To try it:

1. Open `/posts/hello-world`. The published title and text appear.
2. Open `/posts/coming-soon`. It returns 404.
3. Enable draft mode by visiting:
   `http://localhost:3000/api/draft?secret=demo-secret&slug=/posts/hello-world`
   The browser is redirected to the post, which now shows the draft content and a banner.
4. Click **Exit draft mode** in the banner. You are redirected to the home page, and the published content is shown again.

The home page links to both posts.

## How Draft Mode Works

The feature is split across four pieces:

### 1. Content source ([src/lib/posts.ts](src/lib/posts.ts))

`getPost(slug, draft)` returns the draft version when `draft` is `true`, and the published version otherwise. A post with no published version (`coming-soon`) is only returned in draft mode. In a real project, this function would call your CMS, using a preview endpoint or token when in draft mode.

### 2. Enable route ([src/app/api/draft/route.ts](src/app/api/draft/route.ts))

`GET /api/draft` turns draft mode on. It:

- Rejects the request with `401` unless `secret` matches `DRAFT_SECRET`. This stops anyone from switching on draft mode.
- Rejects invalid slugs with `400`, and missing posts with `404`.
- Calls `draftMode().enable()`, which sets an httpOnly cookie, then redirects to the post.

### 3. Post page ([src/app/posts/[slug]/page.tsx](src/app/posts/[slug]/page.tsx))

The page reads `draftMode()` to learn whether the request came from a draft-mode browser, then calls `getPost` with that value. The read is inside a `<Suspense>` boundary, which Cache Components requires for runtime data.

### 4. Banner and exit route

- [PreviewBanner.tsx](src/app/components/PreviewBanner.tsx) renders in the root layout and shows only when draft mode is on. Its **Exit draft mode** button submits a form.
- [exit-draft/route.ts](src/app/api/draft/exit-draft/route.ts) handles the `POST`, calls `draftMode().disable()`, and redirects to `/`.

## Scripts

- `npm run dev`: start the development server
- `npm run build`: create a production build
- `npm start`: run the production build
- `npm run lint`: run ESLint

## Learn More

- [Next.js Draft Mode docs](https://nextjs.org/docs/app/guides/draft-mode)
- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
