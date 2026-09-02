# Abdelhamid Bennaoum — Portfolio (Next.js)

Personal portfolio built with **Next.js 16 + TypeScript**, fully static
(`output: "export"`), deployed on **Cloudflare Pages** via the native GitHub
integration.

## Architecture

```
GitHub (main) ──► Cloudflare Pages (static out/) ──► https://abdelhamidbennaoum.com
```

- The **Next.js site is 100% static** (no SSR, no API routes, no middleware),
  so it does **NOT** need OpenNext or a Cloudflare Worker/adapter. Cloudflare
  Pages serves the static `out/` directory directly.
- The **contact form** POSTs to `/api/contact`, which is served by an **existing
  standalone Cloudflare Worker** that owns the domain routes and SMTP logic.
  That Worker must remain deployed. This Pages project itself contains **no
  secrets** and requires **no environment variables**.
- **No `wrangler`, no `CLOUDFLARE_API_TOKEN`, no `CLOUDFLARE_API_KEY`, no
  GitHub Actions, and no manual deployment command are used.** Cloudflare
  authenticates through its GitHub integration and handles the build.

## Production build (only command Cloudflare needs)

```bash
npm run build          # output → ./out
```

Build output directory: **`out`**

`npm run build` only builds the static export. It **does not deploy anything**.

## Deploy — GitHub → Cloudflare Pages (automatic)

1. Push this repo to GitHub (`origin` = `abdelhamid123-ab/MyPortfolio`, branch
   `main`).
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git**.
3. Select the repo `abdelhamid123-ab/MyPortfolio`.
4. Save the build settings (below).
5. Cloudflare deploys automatically on every push to `main`.

No local authentication, no API token, and no `wrangler deploy` are involved.

## Exact Cloudflare Dashboard settings

| Setting                  | Value                        |
| ------------------------ | ---------------------------- |
| Production branch        | `main`                       |
| Framework preset         | `Next.js (Static Export)`    |
| **Build command**        | `npm run build`              |
| **Build output directory** | `out`                      |
| Root directory           | (leave empty — repo root)    |
| Environment variables    | (none required)              |
| Deploy command (custom)  | (none — leave empty)         |

> Important: create the project as a **Pages** project via **Connect to Git**
> (NOT a Worker, and NOT `wrangler deploy`). With a fully static Next.js export
> there is no Worker to deploy and OpenNext is not used.

## Environment variables / secrets

- **Pages project:** none required for the static site.
- **Contact form (`/api/contact`):** secrets belong to the **existing
  standalone Worker**, set as Cloudflare **Worker Secrets** on that Worker
  (Dashboard → Workers & Pages → the Worker → Settings → Variables and Secrets),
  never in this repo:

| Secret               | Purpose                     |
| -------------------- | --------------------------- |
| `GMAIL_USER`         | Sender Gmail address        |
| `GMAIL_APP_PASSWORD` | Gmail app password          |

## Cloudflare Pages settings to verify

- **Project name:** `abdelhamid-bennaoum`
- **Production branch:** `main`
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Domain:** set/verify the custom domain for `abdelhamidbennaoum.com` under
  the Pages project's **Custom domains** tab.
- Keep the existing Worker deployed (it serves `/api/contact` and owns the
  domain routes for the form).
# MyPortfolio
