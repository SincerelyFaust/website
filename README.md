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
└── lib/          # Shared utilities
```

## Scripts

| Command                | Description                  |
| ---------------------- | ---------------------------- |
| `pnpm dev`             | Start development server     |
| `pnpm build`           | Build for production         |
| `pnpm start`           | Preview production build     |
| `pnpm deploy`          | Deploy to Cloudflare Workers |
| `pnpm check`           | Run code quality checks      |
| `pnpm check:build`     | Run quality checks and build |
| `pnpm typecheck:watch` | Watch TypeScript errors      |
| `pnpm format`          | Format code                  |
