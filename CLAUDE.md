# HTG The Link: prototype

A clickable prototype for client demos and user testing. It will **not** become a production product: keep it simple, but keep the demo reliable.

Before planning or building, read `claude/app-fundamentals.md` and `claude/lists.md` (the product rules; ask before inventing behavior they mark as not yet specified). 

## Working rules

- **Build only the screens the user asks for.** Built screens are registered in `BUILT_SCREENS` in `src/app/router.tsx`.
- Show a plan and wait for approval before building a new stage.
- After each stage run `npm run check` (lint:tokens, validate:data, typecheck, build) and check phone, tablet and desktop widths.
- Do not commit or push unless asked.
- Record open questions and actions for the team in `TODO.md`.
- **US-based content only.** US organizations, places, ZIP codes and (xxx) 555-01xx phone numbers, `example.org` domains. US English spelling in interface text and data ("organization", "color"), even where the spec uses UK spelling.
- Use "Community Partner" and "Provider" in all interface text. Keep the two account types siloed, as the sitemaps in `app-fundamentals.md` describe.

## Running

The app and the style guide are two pages of one Vite build, served under `/htlink/`.

| Command | What it does |
|---|---|
| `npm run dev` | App at http://localhost:5173/htlink/, style guide at `/htlink/style-guide.html` |
| `npm run preview` | Serves the last build at http://localhost:4173/htlink/ |
| `npm run check` | lint:tokens, validate:data, typecheck, then the build |

Restart the dev server after adding a new source folder, or Tailwind may miss its classes.

## Stack

React, TypeScript, Vite, Tailwind v4, shadcn/ui (neutral theme, lucide icons), React Router with hash routing (so refreshing works on any static host), Zustand persisted to localStorage. 

## Code map

- `data/*.csv`: the seed and source of truth. `src/data/seed.ts` parses it.
- `src/domain/`: types and pure logic. **Every state change goes through `src/domain/workflow.ts`**; components never change state directly.
- `src/store/`: the Zustand store, which calls workflow functions, persists and resets.
- `src/app/sitemap.ts`: every screen in both sitemaps; routes and placeholders are built from it. `src/app/paths.ts`: URLs to screens and records; use it rather than writing URLs by hand.
- `src/components/ui/`: shadcn components, only the ones the app uses. `src/components/filters/` and `src/components/flow/` hold pieces shared by several screens; other component folders belong to one screen.
- `src/style-guide/`: the style guide page, read from the real code.

## Data and state

- Keep the user's example rows in the CSVs and add data in the same style. `npm run validate:data` checks the data rules; extend it when adding a rule.
- Resource categories and subcategories are a fixed set from the user's example rows. Don't invent new ones.
- Removing a resource or deleting a list never deletes usage or feedback.
- Derived values (pending feedback, ratings) are computed, never stored.
- Bump `SCHEMA_VERSION` in the store whenever the shape of the seed or state changes; saved data with another version is replaced by the seed.
- User decisions about the data:
  - **Links** are mutual and immediate, with no request step. Profile activity and list names are public.
  - **Saving a resource** doesn't ask "Have I already used this?" (a change from `lists.md`): it's saved as Want to use, with a status dropdown under Save.
  - **Community goals, audiences and barriers** are set lists in `src/domain/types.ts`. Providers fill in a resource's audiences and barriers; they're never derived from tags. Community Partners have audiences from the same list.
  - **Statuses**: Want to use, Currently using, Completed use, Did not finish. An organization that doesn't use a resource removes it from its list, so feedback with used = No is never on a list.
  - **Saved searches** come only from Help me find a resource (`guided-searches.csv`). Deleting them isn't built.
  - **Restart demo** restores the seed straight away and goes home, with no confirmation or toast.

## Demo controls

In the Profile dropdown, so they stay out of the design until opened: view the app as Community Partner or Provider, and Restart demo.

## Layout and styling

- Breakpoints: phone below `md` (logo mark, Explore, My Resources, Profile, menu; search in the menu), tablet `md` (search in the bar, links in the menu), desktop `lg` (the full bar).
- Base style (user decision, from the home feed mockup): light `bg-surface` page, white `rounded-3xl` Card tiles with `shadow-tile`, pill buttons, Poppins headings and Inter text, 1280px page width, dark header (the `dark` class on the header only).
- Lay pages out with default shadcn components. Use a shadcn component before writing a new one (`npx shadcn@latest add <name>`).
- The `shadcn` package isn't installed (user decision): its one stylesheet is copied to `src/components/ui/shadcn.css`. If the CLI adds the package or its `shadcn/tailwind.css` import back, remove them.
- **Theme tokens only**: no hex, rgb or oklch colors, arbitrary Tailwind values (`[...]`) or inline styles in components; `npm run lint:tokens` enforces this. Propose a missing token to the user before adding it to `src/index.css`.
- Style guide: it shows the shadcn components the app uses (user decision). When the app starts using another one, add it to `COMPONENTS` in `src/style-guide/component-demos.tsx`. Type styles are listed by hand in `typography-tab.tsx`; update them when heading or text classes change. No primitives layer (user decision): the color tab shows semantic tokens only.
