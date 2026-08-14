# libernet.xyz

The Libernet website: landing page plus an MDX blog.

Built with the same stack as [`starkom-io`](https://github.com/libernet-xyz/starkom-io) —
Next.js 16, Tailwind v4, MDX, static export — so both sites work the same way.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
npm run lint
```

## Layout

```
app/
  page.tsx            landing page
  chrome.tsx          nav, footer, shared tokens
  hero-visual.tsx     animated gradient card (client component)
  blog/
    page.tsx          blog index
    [slug]/page.tsx   post page
  layout.tsx
  globals.css         theme tokens
content/blog/         posts live here — one .mdx file each
lib/posts.ts          reads frontmatter, sorts by date
public/               logo, favicon
```

## Writing a post

Add a file to `content/blog/`. The filename is the fallback slug.

```mdx
---
title: "Hello, World!"
slug: "hello-world"
date: "2025-10-17"
desc: "Hello from Libernet."
image: "https://example.com/cover.jpg"   # optional
---

## Overview

Regular markdown. **Bold**, [links](https://libernet.xyz), lists, code blocks.
```

Frontmatter matches the existing [`blog`](https://github.com/libernet-xyz/blog) repo
(`title`, `slug`, `date`, `desc`, `image`), so posts there can be copied across as-is —
just rename `.md` to `.mdx`.

The index page and the routes are generated from the folder. Nothing else to register.

### Maths

LaTeX works inline and in display blocks, via `remark-math` + KaTeX:

```
Inline $e^{i\pi} + 1 = 0$, and display:

$$
\frac{d}{dx} x \cdot \log_x(N)
$$
```

KaTeX CSS and its fonts are bundled into the build — no CDN, no runtime fetch.

> KaTeX warns about `\\` inside `$$…$$` (`newLineInDisplayMode`), because in real LaTeX a
> line break does nothing in display mode. It renders fine; to silence it, use an `aligned`
> environment instead of manual `\\`.

## Deploying

**Going live on `libernet.xyz`? Follow [LAUNCH.md](LAUNCH.md)** — it covers the Framer
handover, DNS, and the base-path gotcha in order.

`next.config.ts` sets `output: "export"`, so `npm run build` produces a fully static `./out`
that any host can serve.

- **Netlify** — build `npm run build`, publish `out`
- **Vercel** — import the repo, framework preset **Next.js**
- **Cloudflare Pages** — build `npm run build`, output `out`
- **GitHub Pages** — publish `out` (`.nojekyll` is already in `public/`)

`starkom-io` deploys via a GitHub Action that pushes `out` to `gh-pages`. The same workflow
works here; it is not committed yet so the deployment target can be chosen first.

⚠️ **`libernet.xyz` currently runs on Framer.** Disconnect the domain from the Framer project
before repointing DNS, and decide what happens to the existing Framer CMS blog — this repo
replaces it, so posts need copying across (see above).

## Before launch

- [ ] **The "Quantum Threat" section is unreviewed copy.** Everything else comes from the
      current libernet.xyz; that section was written for this page and needs the same CTO
      review the Starkom copy had.
- [ ] Confirm "All the code lives on GitHub" is accurate for Libernet itself (it is confirmed
      for Starkom).
- [ ] Copy is British English with no contractions, which differs from the current live site
      (it mixes "Decentralization" and "Decentralisation").
