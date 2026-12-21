# Atlet Store

Next.js (App Router), TypeScript, Tailwind CSS, Drizzle ORM, Neon Postgres and Better Auth.

## Setup

```bash
nvm use                      # Node 24
npm install
cp .env.example .env.local   # then fill in the values
npm run db:migrate           # create the tables
npm run db:seed              # add the sample products
npm run dev                  # http://localhost:3000
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` / `build` / `start` | Develop, build, run the build |
| `npm run lint` / `typecheck` | Static checks |
| `npm run db:generate` | Create a migration from the schema |
| `npm run db:migrate` | Apply migrations |
| `npm run db:seed` | Add the sample products; existing rows are left alone |
| `npm run db:studio` | Browse the database |
| `npm run auth:generate` | Regenerate the Better Auth tables in `src/db/schema/auth.ts` |

Rerun `auth:generate` after changing Better Auth plugins or fields.

## Structure

```
src/app/                  Routes, layouts and design tokens (globals.css)
src/components/           Header, footer, tiles, cards, buttons
src/app/api/auth/[...all] Better Auth handler
src/db/                   Drizzle client, schema, queries and seed script
drizzle/                  Generated migrations
public/products/          Product photos; the database stores their paths
src/lib/auth.ts           Better Auth config
src/env.ts                Validated environment variables
drizzle.config.ts         Drizzle Kit config
```
