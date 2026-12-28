---
title: "Welcome to HyperFuze"
description: "The HyperFuze site is now powered by Astro, Tailwind CSS, and Decap CMS on Cloudflare Pages."
pubDate: 2026-12-28
tags:
  - astro
  - tailwind
  - decap-cms
draft: false
---

Welcome to the rebuilt **HyperFuze** website.

This repository is configured with:

- **Astro** with typed Content Collections (`src/content/posts`)
- **Tailwind CSS v4** with `@tailwindcss/vite` and `@tailwindcss/typography`
- **Decap CMS** at `/admin/`, ready for both local editing and GitHub-backed publishing on **Cloudflare Pages**

## Editing Content Locally

Run the Astro dev server alongside the local Decap CMS proxy:

```bash
npm run dev:cms
```

Then open `http://localhost:4321/admin/` to create or edit posts directly from the CMS UI without needing GitHub authentication.
