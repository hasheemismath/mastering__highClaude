---
name: add-column
description: Add a column to a database table in this project, from schema edit to applied migration. Use when the user wants to store a new piece of information about products, categories or stock.
---

# Add a database column

Request: $ARGUMENTS

The user is new to databases. Explain each step in one or two plain sentences.

## 1. Decide what the column is

- Read the table in `src/db/schema/` first. If the information is already stored, for example in the `details` JSON of `products`, say so and ask before storing it twice.
- Work out the type and whether the column is optional or required. Ask only if the request doesn't make it clear.

| Need | Write |
| --- | --- |
| Optional | `integer("weight_grams")` |
| Required, and one default is true for most rows | `boolean("is_active").default(true).notNull()` |
| Required, but each row needs its own value | Use the two-migration path below |

Never invent a default such as `0` or `""` just to make a required column work.

## 2. Edit the schema and generate the migration

1. Add the column: camelCase in TypeScript, snake_case in the database.
2. Run `npm run db:generate -- --name <short_name>`.

## 3. Review, then stop

Show the new SQL file and explain what it does. It should contain only the change that was asked for. Warn clearly about any `DROP`, `DELETE` or type change, because these can lose data.

Wait for the user's OK before running `npm run db:migrate`.

## 4. Apply and finish

1. Run `npm run db:migrate`. The Neon websocket warning is normal; look for `migrations applied successfully!`.
2. If new products need the value, add it to `src/db/seed.ts`. Seeding skips existing rows, so it won't fill in the new column for them.
3. Run `npm run lint` and `npm run typecheck`.
4. Tell the user that the website won't show or use the column until `src/db/queries/products.ts` and the pages do. Change those only if asked.

## Required, with a different value in each row

1. Add the column as optional and apply it with steps 2 to 4.
2. Have the user fill in every row with `npm run db:studio`, or give you the values. Don't make values up.
3. Once no row is empty, add `.notNull()`, then generate, review and apply a second migration.

If the second migration says the column contains null values, nothing was changed. Fill in the missing rows and run it again.
