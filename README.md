# Marin Heđeš — Personal Website

Personal portfolio website built with React, TypeScript, and the Next.js App Router, running on Cloudflare Workers via vinext.

**Live:** [marinhedes.com](https://marinhedes.com) · [sincerelyfaust.com](https://sincerelyfaust.com)

## Tech Stack

- vinext / Vite and Cloudflare Workers
- Next.js 16 (App Router and compatibility fallback)
- React 19
- TypeScript
- Tailwind CSS v4
- next-themes
- pnpm

## Getting Started

Use the Node.js version in `.nvmrc` and the pnpm version in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev:vinext
```

Open [http://localhost:3001](http://localhost:3001).

The required `workerd` build scripts are approved in `pnpm-workspace.yaml`.

## Build and Deploy

Test the production build locally:

```bash
pnpm build:vinext
pnpm start:vinext
```

To deploy to Cloudflare Workers:

```bash
pnpm exec cf auth login
pnpm deploy:vinext
```

The deployment script builds the application. For Cloudflare Git integration, use `pnpm run deploy:vinext` as the deploy command and leave the separate build command empty. Use `main` as the production branch if that is your repository's production branch.

The Worker custom domain is declared in `cloudflare.config.ts`. Redirects from `www.marinhedes.com` and `sincerelyfaust.com` are managed by Cloudflare Redirect Rules, not by the application.

`SITE_URL` optionally overrides the canonical production origin; see `.env.example`. The default is `https://marinhedes.com`.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev:vinext` | Start the vinext development server |
| `pnpm build:vinext` | Build for Cloudflare Workers |
| `pnpm start:vinext` | Preview the production build locally |
| `pnpm deploy:vinext` | Build and deploy to Cloudflare Workers |
| `pnpm dev` | Start Next.js for comparison or fallback |
| `pnpm build` | Build with Next.js for fallback |
| `pnpm start` | Start the Next.js production server |
| `pnpm lint` | Run ESLint |
| `pnpm typegen` | Generate Next.js and Cloudflare types |
| `pnpm typecheck` | Generate types and run TypeScript checks |
| `pnpm format` | Format code with Prettier |
| `pnpm check` | Run code quality checks |

The original Next.js toolchain remains available as a local fallback.

## Project Structure

```text
src/
├── app/          # Routes, layouts, and metadata
├── components/   # Shared UI components
├── features/     # Feature-specific components
└── lib/          # Shared utilities
```
