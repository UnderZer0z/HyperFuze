# HyperFuze

Static website built with **Astro**, **Tailwind CSS v4**, and **Decap CMS**, configured for **Cloudflare Pages**.

## Project Structure

```text
├── functions/
│   └── api/
│       ├── auth.js             # Cloudflare Pages Function: starts GitHub OAuth
│       └── callback.js         # Cloudflare Pages Function: completes GitHub OAuth
├── public/
│   ├── admin/
│   │   ├── index.html          # Decap CMS entry point (/admin/)
│   │   └── config.yml          # Decap CMS collections & backend config
│   ├── image/
│   │   └── hyperfuze-logo.svg  # Brand logo
│   └── images/uploads/         # Uploaded CMS media
├── src/
│   ├── content.config.ts       # Astro Content Collections schemas
│   ├── content/games/          # Game listings managed via Decap CMS
│   ├── content/developers/     # Developer profiles managed via Decap CMS
│   ├── content/posts/          # Markdown posts managed via Decap CMS
│   ├── layouts/BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── games/              # Game, genre, and game detail pages
│   │   ├── developers/         # Developer directory and profiles
│   │   └── posts/
│   └── styles/global.css       # Tailwind CSS v4 and site styles
└── astro.config.mjs
```

## Development

```bash
npm install
npm run dev        # Astro dev server (http://localhost:4321)
npm run dev:cms    # Astro dev server + local Decap CMS proxy (http://localhost:4321/admin/)
npm run check      # Astro & TypeScript diagnostics
npm run build      # Production build to ./dist
npm run preview    # Preview production build locally
```

## Managing Games and Developers

Open `/admin/` to add or edit games and developer profiles. Games can be assigned a
developer, one or more genres, a release status, a cover image, and an optional website.
The site creates game detail pages at `/games/<slug>`, genre pages at
`/games/genres/<genre>`, and developer profiles at `/developers/<slug>`. The initial
game entries are examples based on the homepage reference and can be edited or removed
in the CMS. The developer profile template is a draft and is not shown publicly.

## Deploying to Cloudflare Pages

1. Connect the `UnderZer0z/HyperFuze` repository in **Cloudflare Pages**.
2. Set build configuration:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION` = `22`
3. Attach your custom domain (`hyperfuze.com`) in Cloudflare Pages.

## Enabling Decap CMS GitHub OAuth in Production

The OAuth proxy endpoints live in `functions/api/auth.js` and `functions/api/callback.js` and deploy automatically with Cloudflare Pages Functions.

1. In GitHub, go to **Settings → Developer settings → OAuth Apps → New OAuth App**:
   - **Homepage URL:** `https://hyperfuze.com`
   - **Authorization callback URL:** `https://hyperfuze.com/api/callback`
2. In your Cloudflare Pages project (**Settings → Variables and Secrets**), add:
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET` (as a Secret)
3. Redeploy and open `https://hyperfuze.com/admin/` to sign in with GitHub.
