# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm install
npx prisma generate    # writes the client to generated/prisma (gitignored); needed before dev/build
npx prisma db push     # sync schema to MySQL; there is no prisma/migrations folder
npm run dev            # http://localhost:3000
npm run build
npm run lint           # npx eslint <path> for a single file
```

No test framework is configured.

Copy `.env.example` to `.env` and set `DATABASE_URL` (MySQL/MariaDB), `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`.

## Architecture

A Thai-language e-commerce course app: Next.js 16 App Router, React 19, Prisma 7, better-auth, Zustand, Tailwind 4 and shadcn. UI text, validation messages and many comments are in Thai; write new user-facing text in Thai.

**Layouts.** There is no `src/app/layout.tsx`. The route groups `(front)` and `(auth)` each have their own root layout with `<html>`/`<body>`, fonts and `globals.css`, so changes to global markup or fonts go in both. Only `(front)` renders the navbar.

**Cache Components.** `next.config.ts` sets `cacheComponents: true`. Request-time data must sit under a Suspense boundary (`loading.tsx` or explicit `<Suspense>`). This is why the `(front)` layout wraps `Navbar`, which reads the session through `headers()`, and why the product page calls `connection()` before querying.

**Data sources.**
- Products come from MySQL through Prisma in a Server Component. `picture` holds a filename under `public/product-image/`.
- Courses are fetched from `api.codingthailand.com`. New remote image hosts must be added to `images.remotePatterns` in `next.config.ts`.

**Prisma 7.** The client is imported from `generated/prisma/client`, not `@prisma/client`, and connects through the MariaDB driver adapter. Use the singleton in `src/lib/prisma.ts`. The CLI reads the database URL from `prisma.config.ts`, since the datasource block in the schema has none. `Decimal` values (e.g. `product.price`) must be converted with `Number()` before being passed to Client Components.

**Auth.** `src/lib/auth.ts` (server, Prisma adapter, email/password with `autoSignIn: false`) is exposed at `app/api/auth/[...all]`. Client Components use `src/lib/auth-client.ts`; Server Components call `auth.api.getSession({ headers: await headers() })`. No route is protected.

**Cart.** Client-only: a Zustand store in `src/lib/cart-store.ts` persisted to `localStorage` (`skill-cart`). Confirming an order just clears it; nothing reaches the server. Anything rendering persisted cart state during SSR needs a mounted guard to avoid hydration mismatches (see `CountCartItem.tsx`).

**Components.** Shared sections and shadcn primitives (`components/ui`) are in `src/components`; route-specific ones are in `src/app/(front)/components`. `components.json` sets the shadcn style `radix-luma` with Remix Icon, though existing code also uses `lucide-react`. `@/*` maps to `src/*`.

## Local database

On this machine MariaDB is a portable install in `%LOCALAPPDATA%\mariadb-portable`, not a Windows service. Run `start-db.cmd` there after a reboot.

## Known gaps

- `next.config.ts` sets `output: "standalone"` for the `Dockerfile`; the Docker build itself has not been tested.
