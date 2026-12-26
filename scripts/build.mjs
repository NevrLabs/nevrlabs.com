#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const postsDir = path.join(root, 'posts');
const templatePath = path.join(root, 'src', 'index.html');
const outDir = path.join(root, 'public');
const outPath = path.join(outDir, 'index.html');

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderInline(text) {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a class="text-link" href="$2" target="_blank" rel="noreferrer">$1</a>');
  return out;
}

function renderMarkdown(md) {
  const blocks = md.trim().split(/\n\s*\n/);
  return blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith('## ')) {
        return `<h2>${renderInline(trimmed.slice(3))}</h2>`;
      }
      if (trimmed.startsWith('### ')) {
        return `<h3>${renderInline(trimmed.slice(4))}</h3>`;
      }
      return `<p>${renderInline(trimmed.replace(/\n+/g, ' '))}</p>`;
    })
    .filter(Boolean);
}

function parsePost(filename) {
  const raw = fs.readFileSync(path.join(postsDir, filename), 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    throw new Error(`Post ${filename} is missing YAML frontmatter (--- ... ---)`);
  }
  const meta = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
    meta[key] = val;
  }
  const slug = filename.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
  return {
    slug,
    date: meta.date || '',
    title: meta.title || slug,
    body: renderMarkdown(match[2]),
  };
}

const files = fs.existsSync(postsDir)
  ? fs.readdirSync(postsDir).filter((f) => f.endsWith('.md'))
  : [];

const posts = files
  .map(parsePost)
  .sort((a, b) => b.date.localeCompare(a.date));

const template = fs.readFileSync(templatePath, 'utf8');
const marker = '/* __POSTS_JSON__ */';
if (!template.includes(marker)) {
  throw new Error(`Missing ${marker} placeholder in src/index.html`);
}

const serialized = JSON.stringify(posts, null, 2).replace(/<\//g, '<\\/');
const html = template.replace(marker, `const POSTS = ${serialized};`);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, html, 'utf8');
console.log(`Built public/index.html with ${posts.length} post(s).`);
