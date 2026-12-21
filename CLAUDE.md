# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Requires Node 24 (`.nvmrc`). If `npm` is missing in a non-interactive shell, run `. ~/.nvm/nvm.sh && nvm use` first.

- `npm run dev` / `npm run build` / `npm run start`
- `npm run lint`; for one file, `npm run lint -- src/path/file.ts`
- `npm run typecheck`: runs `next typegen` before `tsc`, because global route types such as `LayoutProps<"/">` are generated. Bare `tsc` can fail or use stale types.
- `npm run db:generate`, then `npm run db:migrate`: create and apply migrations (output in `drizzle/`)
- `npm run db:seed`: add the sample catalog; rows that already exist are left alone
- `npm run auth:generate`: regenerate `src/db/schema/auth.ts` from the Better Auth config

No test runner is configured.

`npm run build` needs valid environment variables: it loads the auth route, which imports `src/env.ts`, which throws if any are missing or invalid. Copy `.env.example` to `.env.local`. Lint and typecheck work without them.

## Architecture

An online store with a homepage and product pages. No Better Auth sign-in methods are enabled.

The server modules form one chain: `src/env.ts` → `src/db/index.ts` → `src/lib/auth.ts` → `src/app/api/auth/[...all]/route.ts`. Importing any of them validates the environment, so keep them out of client components.

- **Environment**: add new variables to the Zod schema in `src/env.ts` and to `.env.example`, and read them through `env`. `drizzle.config.ts` is the exception: it runs outside Next, so it loads `.env.local` itself with dotenv.
- **Database**: Drizzle uses Neon's WebSocket `Pool` driver, not `neon-http`, because orders and stock will need interactive transactions. Don't swap it.
- **Schema**: every table file in `src/db/schema/` must be re-exported from `src/db/schema/index.ts`. Drizzle Kit, the `db` client and the Better Auth adapter all read the schema from there.
- **Auth tables**: `src/db/schema/auth.ts` is generated, so don't edit it by hand. After changing plugins or fields in `src/lib/auth.ts`, run `auth:generate`, then `db:generate` and `db:migrate`.

### Database conventions

- **Migrations**: change the schema, run `db:generate`, review the SQL, then run `db:migrate`. Don't use `drizzle-kit push`, and don't edit a migration that has been applied.
- **Prices**: integer US cents (`price_cents`). Format them with `formatPrice` from `src/lib/format-price.ts`.
- **Stock**: lives in its own `stock` table, one row per product. A missing row means out of stock.
- **Categories**: each product has exactly one. Homepage collections are editorial content in `src/lib/homepage.ts`, not categories.
- **Images**: store paths to files in `public/`, such as `/products/hoodie.jpg`, never imported files.
- **Storefront reads**: put them in `src/db/queries/`, cached with `use cache`, `cacheLife("minutes")` and `cacheTag("products")`. The product page's `ensureStatic` rejects uncached reads and the `seconds` preset.
- **Stock for checkout**: cached stock is for display only. Code that sells stock must read it uncached, in a transaction.
- **Seeding**: `src/db/seed.ts` must stay safe to rerun and never overwrite existing rows.
- **Builds**: `next build` needs the database reachable, migrated and holding at least one product.

## Next.js configuration

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, which change how routes are written:

- Data fetching is dynamic by default. Opt in to caching with `use cache`, `cacheLife` and `cacheTag`.
- Don't export `runtime` from route files; it is unsupported with Cache Components.
- Client-side navigation hides recent routes instead of unmounting them, so component state (forms, open dialogs) persists.
- `<Link>` prefetches only a route's static shell unless given `prefetch={true}`.

See `cacheComponents.md` and `partialPrefetching.md` in `node_modules/next/dist/docs/app/api-reference/config/next-config-js/`.

Tailwind CSS 4 runs through a Turbopack loader rule in `next.config.ts`, not PostCSS. There is no `tailwind.config` file; styles start from `src/app/globals.css`.
