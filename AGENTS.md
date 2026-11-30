# serafimgavrilov.com

Personal site. Astro 7, Svelte 5 islands, TypeScript strict. Static output, no SSR.

```
src/pages/        Astro pages, static markup
src/layouts/      document shell, global tokens
src/components/   Svelte islands
src/lib/          plain TS modules used by islands
```

Conventions are adapted from Santiment's `CONVENTIONS.md` (source of truth in `san-webkit`). Only
the rules that fit this project are kept.

## Commands

Node version is in `.node-version`. Use **pnpm**, never `npm`.

```sh
pnpm dev       # use `astro dev --background` from agents; manage with `astro dev stop|status|logs`
pnpm check     # astro check
pnpm lint      # prettier --check . && eslint . --fix
pnpm format
pnpm build     # check + build
```

Run `pnpm check`, then `pnpm lint`, after a series of edits. Do not hand-sort imports — ESLint
(`import-x/order`) owns the order.

## Code

- **No comments in code.**
- Static content goes in `.astro`. Reach for a Svelte island only for interactivity; hydrate with the
  least eager `client:*` directive that works.
- Imports have no file extensions.

### Svelte components

Order: `TProps` type → `$props()` → contexts → `$state` → `$derived` → one-liner arrow consts →
`onMount` / `$effect` → `function` declarations last.

- Name the props type `TProps`; annotate the destructure with it.
- One-liners are arrow consts. Real functions are `function` declarations, placed last.
- Return the cleanup from `onMount`. Do not use `onDestroy`.
- Blank line between logical blocks, and between props and local state.
- Boolean props as bare attributes; use attribute shorthand (`{href}`).
- Required props take no default. Configurable data takes one.
- Runes only. No Svelte 4 syntax: `export let`, `on:click`, `$:`, `svelte/store`, `<slot>`,
  `$$props`, `$$restProps`, `<svelte:fragment>`, `<svelte:component>`, `createEventDispatcher`,
  `|preventDefault`. `<svelte:element>` is fine.
- New behaviour is `{@attach ...}`, not `use:`.
- Guard browser-only APIs with `BROWSER` from `esm-env` when code can run on the server. No guard
  inside an `$effect` or an attachment.

### Types

- Prefix type aliases with `T`. Generic parameters are plain `T`.
- `type`, never `interface`.
- No function return-type annotations; use `satisfies` for contextual typing.
- No annotation that is already implied; no `?.` or `!` on an already-narrowed value.
- Possibly-absent fields are optional: `field?: T`.
- Callback props get an explicit function type: `onTick: (reading: TReading) => void`.
- No magic numbers. Durations as arithmetic: `2 * 60 * 1000`.
- No `enum` — use a PascalCase `as const` object.
- `UPPER_SNAKE` for scalar and config constants, `PascalCase` for enum-like objects.

### Code shape

- Early-return guards. Return the expression rather than assigning it first. No `async` without an
  `await`.
- `function` declarations, not arrow consts, except for one-liners.
- A lookup set of three or more members goes at module scope as a `Set`; two members is an inline
  `.includes`.
- No `console.log`, no `eslint-disable` for errors local to your change.

## Styling

- Colors go through the tokens in `src/layouts/Base.astro` (`--bg`, `--ink`, `--mute`, `--acc`). No
  hex literals in components or TS; canvas code reads tokens via `getComputedStyle`.
- A component's styling API is its `class` prop; use a CSS custom property for what a class cannot
  express. `:global()` only for third-party markup.
- Do not restate a default or an inherited value.
- Spacing and layout belong to the parent: `gap` on the container, child margins set by the parent.
- Flat style rules; no nested selectors where one selector works. Target by class, unless a single
  unambiguous element makes the class redundant.

## Markup

- Semantic HTML — `article`, `section`, real headings, `button` for actions, `a` for navigation. No
  `div` wrapping a semantic tag, no containers without styling or semantics.
- Never nest interactive content inside an anchor.
- Navigate with a plain `<a href>`. Do not intercept the click.
- Every `target="_blank"` needs a `rel`.
- Extract repeated markup, logic or literals into a component, function or constant.

## Docs

Full documentation: https://docs.astro.build

- [Framework components](https://docs.astro.build/en/guides/framework-components/)
- [Styling](https://docs.astro.build/en/guides/styling/)
- [Routing](https://docs.astro.build/en/guides/routing/)
