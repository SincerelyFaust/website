# Marin Heđeš — Personal Website

My personal website built with React, TypeScript, vinext, and Tailwind CSS, hosted on Cloudflare Workers.

**Live:** [marinhedes.com](https://marinhedes.com) · [sincerelyfaust.com](https://sincerelyfaust.com)

## Tech Stack

- vinext
- React
- TypeScript
- Tailwind CSS
- Cloudflare Workers
- pnpm

## Getting Started

Use the Node.js version in `.nvmrc` and the pnpm version in `package.json`.

```bash
pnpm install --no-frozen-lockfile
pnpm dev
```

Open [localhost:3001](http://localhost:3001).

`pnpm dev` runs vinext on Node.js for everyday development, without the local Cloudflare Worker runtime. Use `pnpm dev:cloudflare` instead when testing Worker-specific behavior or Cloudflare image optimization. Both commands use port 3001; stop one before starting the other. Production builds, previews and deployments still use `vite.config.ts`.

## Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

| Variable             | Required for deployment | Description                                                        |
| -------------------- | ----------------------- | ------------------------------------------------------------------ |
| `GITHUB_STATS_TOKEN` | Yes                     | Authenticates GitHub requests and enables contribution statistics. |

Generate a token with the minimum necessary permissions in [GitHub Settings](https://github.com/settings/tokens). Only grant access to data you intend to expose through the public statistics API.

For production, configure `GITHUB_STATS_TOKEN` as a runtime secret in the Cloudflare Worker dashboard (Workers & Pages → website → Settings → Variables and Secrets). The binding is declared in `cloudflare.config.ts` and must have a value for deployment. Configure it for previews as needed.

For local development, `.env.local` is sufficient; a separate `.dev.vars` file is not needed. Without a local token, only public REST statistics are available, subject to GitHub's unauthenticated rate limit.

Check Worker live logs for `GitHub stats refresh succeeded` or `GitHub stats refresh failed` to verify the configured token, upstream rate limits and retry delays. Never commit actual credentials.

## Build and Deploy

```bash
pnpm build
pnpm deploy
```

The production URL is configured in `src/config/site.ts`, redirects in `next.config.ts`, and the Worker and its custom domain in `cloudflare.config.ts`. Icons are in `public/icons/` and images in `public/images/`.

## Project Structure

```text
src/
├── app/          # Routes, layouts, and metadata
├── components/   # Shared UI components
├── config/       # Site and route configuration
├── features/     # Feature-specific components and data
├── hooks/        # Reusable React hooks
├── lib/          # Shared utilities
└── services/     # External API integrations
```

## Scripts

| Command                | Description                  |
| ---------------------- | ---------------------------- |
| `pnpm dev`             | Start Node.js dev server     |
| `pnpm dev:cloudflare`  | Start Cloudflare dev server  |
| `pnpm build`           | Build for production         |
| `pnpm start`           | Preview production build     |
| `pnpm deploy`          | Deploy to Cloudflare Workers |
| `pnpm check`           | Run code quality checks      |
| `pnpm check:build`     | Run quality checks and build |
| `pnpm typecheck:watch` | Watch TypeScript errors      |
| `pnpm format`          | Format code                  |
