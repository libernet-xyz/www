# Going live on libernet.xyz

## Read this first

**This cannot be published through Framer.** Framer sites are built inside the Framer editor;
there is no way to upload a Next.js app (or an HTML file) and have Framer serve it. Its
custom-code feature only injects snippets into `<head>` / `<body>`.

So going live means **moving the domain off Framer** and pointing it at a host that serves
this repo. Framer's role in the process is only to *release* the domain.

If the goal is instead to keep Framer, then this repo is a reference design and the page has
to be rebuilt by hand inside the Framer editor. Nothing below applies in that case.

---

## Before you start, decide two things

**1. Who owns the repo.** Right now it lives at `stegentili/libernet-xyz-site`. Options:

- Transfer it to the `libernet-xyz` org (Settings → General → Transfer ownership), or
- Add whoever is deploying as a collaborator, or
- They fork it.

**2. What happens to `/blog`.** `libernet.xyz/blog` is a Framer CMS blog. Pointing the apex
domain here takes it offline. Either:

- **Migrate the posts** — copy them into `content/blog/` as `.mdx`. Frontmatter already
  matches the [`blog`](https://github.com/libernet-xyz/blog) repo format, so it is a rename
  from `.md` to `.mdx`. This repo's blog supports LaTeX, so maths-heavy posts survive.
- **Keep the Framer blog** on `blog.libernet.xyz` and move only the apex domain.
- **Accept losing it.**

---

## Option A — GitHub Pages (the workflow is already here)

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `out/` to the
`gh-pages` branch. Steps:

1. **Disconnect the domain in Framer** — Framer → Site Settings → Domains → remove
   `libernet.xyz`. Do this first, or the two configurations fight.

2. **Add the domain to the repo.** Create `public/CNAME` containing exactly:

   ```
   libernet.xyz
   ```

   It has to live in `public/`, not the repo root — the workflow replaces the whole
   `gh-pages` branch on each deploy, so a root-level file would be wiped every time.
   (`starkom-io` does the same thing.)

3. **Clear the base path.** Delete the `BASE_PATH` repository variable
   (Settings → Secrets and variables → Actions → Variables). It exists only so the
   `github.io/libernet-xyz-site/` preview resolves its assets; with a domain at the root it
   must be empty or every asset 404s.

4. **Point DNS** at GitHub, at whoever hosts the domain's DNS:

   | Record | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `<owner>.github.io` |

   Confirm current values against
   [GitHub's docs](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site);
   these change occasionally.

5. **Push.** The workflow redeploys, then in Settings → Pages tick **Enforce HTTPS** once the
   certificate is issued (a few minutes after DNS resolves).

## Option B — Netlify / Vercel / Cloudflare Pages

Simpler if you would rather not manage the workflow. No `CNAME` file and no `BASE_PATH`.

| Host | Build command | Publish directory |
|---|---|---|
| Netlify | `npm run build` | `out` |
| Vercel | *(auto — preset Next.js)* | *(auto)* |
| Cloudflare Pages | `npm run build` | `out` |

Import the repo, add `libernet.xyz` as a custom domain in the host's dashboard, and follow
the DNS records it gives you. Still disconnect the domain from Framer first. Delete
`.github/workflows/deploy.yml` if you go this route, so two systems are not deploying.

---

## Verifying

After DNS propagates (minutes to a few hours):

```bash
curl -sI https://libernet.xyz | head -1              # expect 200
curl -s https://libernet.xyz/blog | grep -o "<title>[^<]*</title>"
```

Check in a browser: the landing page, `/blog`, and one post. Confirm the logo and fonts load
(a broken base path shows as unstyled text).

## Rolling back

Nothing here is destructive to Framer — the Framer project still exists. To revert, point DNS
back and reconnect the domain in Framer.

---

## Still outstanding before this is public

- [ ] **The "Quantum Threat" section on the landing page is unreviewed copy.** The rest comes
      from the current libernet.xyz; that section was written for this page and needs the same
      review the Starkom copy had.
- [ ] The blog post cites Google's March 2026 announcement — worth a second read for tone.
- [ ] Confirm "All the code lives on GitHub" is accurate for Libernet itself.
- [ ] Copy is British English with no contractions, which differs from the current live site.
