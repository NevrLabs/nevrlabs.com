# nevrlabs.com

Static site for **NevrLabs** (`nevrlabs.com`), deployed on Cloudflare Workers Static Assets.

## Writing a blog post

Add a Markdown file in `posts/` named `YYYY-MM-DD-your-slug.md`:

```markdown
---
title: Your post title
date: 2026-12-26
---

Write plain Markdown paragraphs here.
```

## Build & deploy

```bash
npm run build
npx wrangler deploy
```
