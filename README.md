# Marin Heđeš — Personal Website

Personal portfolio website built with React, TypeScript, and vinext’s Next.js-compatible App Router, running on Cloudflare Workers.

**Live:** [marinhedes.com](https://marinhedes.com) · [sincerelyfaust.com](https://sincerelyfaust.com)

## Tech Stack

- vinext / Vite and Cloudflare Workers
- Next.js-compatible App Router APIs and types (via vinext)
- React 19
- TypeScript
- Tailwind CSS v4
- next-themes
- pnpm

## Getting Started

Use the Node.js version in `.nvmrc` and the pnpm version in `package.json`.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3001](http://localhost:3001).

The required `workerd` build scripts are approved in `pnpm-workspace.yaml`.

For the first installation after converting from the separate Next.js runtime, run
`pnpm install --no-frozen-lockfile` and commit the regenerated `pnpm-lock.yaml`.
Review any additional build-script approval requests and run `pnpm audit` before deployment.

## Build and Deploy

Test the production build locally:

```bash
pnpm build
pnpm start
```

To deploy to Cloudflare Workers:

```bash
pnpm exec cf auth login
pnpm deploy
```

The deployment script builds the application. For Cloudflare Workers Builds:

| Setting | Value |
| --- | --- |
| Worker name | `website` |
| Production branch | `main` |
| Build command | Leave empty |
| Deploy command | `pnpm run deploy` |
| Preview command | `pnpm exec vinext-cloudflare previews deploy` |
| PNPM_VERSION | `12.26.0` |
| NODE_VERSION | `26.13.0` (also pinned in `.nvmrc`) |

Update the existing Worker’s deploy command before triggering a deployment of this version.

The Worker custom domain is declared in `cloudflare.config.ts`. Redirects from `www.marinhedes.com` and `sincerelyfaust.com` are managed by Cloudflare Redirect Rules, not by the application.

`SITE_URL` optionally overrides the canonical production origin; see `.env.example`. The default is `https://marinhedes.com`. Set it as a plain-text build variable or export it before manual deployment. The Worker configuration passes it as a text binding.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the vinext development server |
| `pnpm build` | Build for Cloudflare Workers |
| `pnpm start` | Preview the production build locally |
| `pnpm deploy` | Build and deploy to Cloudflare Workers |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Fix lint issues |
| `pnpm typegen` | Generate vinext and Cloudflare types |
| `pnpm typecheck` | Generate types and run TypeScript checks |
| `pnpm format` | Format code with Prettier |
| `pnpm format:check` | Check formatting |
| `pnpm knip` | Check unused code and dependencies |
| `pnpm check` | Run code quality checks |

The separate Next.js runtime is not installed. Imports such as `next/image`, `next/link`,
`next/font/google`, and `Metadata`, as well as `next.config.ts`, are intentional vinext
compatibility APIs. The Next.js-oriented ESLint rules remain in use.

## Project Structure

```text
src/
├── app/          # Routes, layouts, and metadata
├── components/   # Shared UI components
├── features/     # Feature-specific components
└── lib/          # Shared utilities
```
