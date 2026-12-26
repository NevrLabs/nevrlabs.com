# nevrlabs.com

Static site for **NevrLabs** (`nevrlabs.com`), deployed on Cloudflare Workers Static Assets using the Cloudflare CLI (`cf`).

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
npm install
npm run build
npx cf deploy --prebuilt
```
