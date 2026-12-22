---
name: build-ui
description: Build or significantly update customer-facing UI using the existing project's components, design system and responsive patterns. Use when the user asks for a new page, section or component, or a layout change.
---

Build: $ARGUMENTS

## Before implementing
1. Inspect the existing page.
2. Search `src/components/` for reusable components.
3. Inspect the design tokens in `src/app/globals.css`.
4. Check how similar pages are structured.

## During implementation
1. Reuse existing components and colors. Ask before adding new colors.
2. Keep the change focused.
3. Follow the established `type-*` text styles and spacing.
4. Make it responsive, starting with phones.
5. Give photos alt text and keep keyboard focus visible.
6. Read products through `src/db/queries/`. Never hard-code them.

## Before finishing
1. Use the dev server on port 3000 if it's running. Otherwise start it.
2. Inspect the result at 320, 768 and 1440px wide.
3. Run `npm run lint` and `npm run typecheck`.
4. Report what changed and what wasn't tested.