# WorkBot

WorkBot is a web app built with Next.js (App Router), TypeScript, Tailwind CSS
and shadcn/ui. `GET /api/health` reports the deployed commit, and `/settings`
shows the environment and commit.

## Commands

The app lives in `workbot/`; run these commands from that folder. The CI
workflow is at `.github/workflows/check.yml` in the repository root.

| Command                           | What it does                              |
| --------------------------------- | ----------------------------------------- |
| `pnpm install`                    | Install dependencies                      |
| `pnpm dev`                        | Run the development server                |
| `pnpm check`                      | ESLint, Prettier, tsc and next build      |
| `pnpm lint`                       | ESLint only                               |
| `pnpm typecheck`                  | Generate route types, then run tsc        |
| `pnpm format`                     | Rewrite files with Prettier               |
| `pnpm build` / `pnpm start`       | Build for production, then serve it       |
| `pnpm dlx shadcn@latest add NAME` | Generate a component into the source tree |

Run `pnpm check` before every commit. CI runs the same command on pushes to
`main` and on pull requests.

## Conventions

- **Where files go**
  - `src/app/`: routes. A folder is a route, `page.tsx` is its page, `route.ts`
    is an API endpoint and `layout.tsx` wraps its children.
  - `src/components/`: shared components.
  - `src/components/ui/`: shadcn/ui components. They are our code; edit them
    when needed.
  - `src/lib/`: everything else that is shared and is not a component.
- **Imports** use the `@/` alias for anything under `src/`.
- **Server Components by default.** Add `"use client"` only for state, effects,
  event handlers or browser APIs, and put it on the smallest component that
  needs it.
- **Environment variables** are read only in `src/lib/config.ts`. Everything
  else imports `config` from `@/lib/config`. Never commit `.env*` files.
- **Packages** are managed with pnpm. Commit `pnpm-lock.yaml`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
