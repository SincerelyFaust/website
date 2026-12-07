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
pnpm install
pnpm dev
```

Open [localhost:3001](http://localhost:3001).

## Project Structure

```text
src/
├── app/          # Routes, layouts, and metadata
├── components/   # Shared UI components
├── features/     # Feature-specific components
└── lib/          # Shared utilities
```

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Preview production build |
| `pnpm deploy` | Deploy to Cloudflare Workers |
| `pnpm check` | Run code quality checks |
| `pnpm format` | Format code |
