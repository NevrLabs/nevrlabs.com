# nevrlabs.com

Static site for **NevrLabs** (`nevrlabs.com`), built with **Bun** and deployed on Cloudflare Workers Static Assets via the Cloudflare CLI (`cf`).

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
bun install
bun run build
bun run deploy
```
