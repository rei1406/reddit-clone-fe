# AGENTS.md

## Project

A Reddit clone frontend. The goal is a small, real app used to learn Rust on the
backend; this repo is **frontend only**. The Rust API is a separate service. Do
not add a database, auth server, or backend logic here — call the API over HTTP.

Core domain: subreddits, posts, comments, votes, users.

## Stack

- Svelte 5 (runes, snippets) + SvelteKit 2
- Bun (package manager, scripts, test runner)
- TypeScript, `strict`
- Tailwind CSS v4
- shadcn-svelte (style `vega`, base color `neutral`, icons `lucide`)
- Path aliases: `#lib` (used by shadcn-generated code) and `$lib` both resolve
  to `src/lib`. Prefer `#lib` for imports that match generated components.

## Commands

Use Bun for everything. Never use npm, pnpm, or yarn.

```sh
bun install                 # install deps
bun run dev                 # dev server
bun run build               # production build
bun run preview             # preview build
bun run check               # svelte-check + type check
bunx shadcn-svelte@latest add <component>   # add a shadcn component
bun test                    # run tests (when present)
```

Always run `bun run check` before calling work done.

## Hard rules

### UI: shadcn-svelte first

- **Before writing any UI, load the `shadcn-svelte` skill.** It carries the
  project's component rules, CLI usage, and correct composition patterns.
- Use the existing components in `src/lib/components/ui/`. If a component is
  missing, add it with the CLI instead of hand-rolling it:
  `bunx shadcn-svelte@latest add <name>`.
- Never build a custom styled `div`/`span`/`button` when a shadcn component
  exists (`Button`, `Card`, `Input`, `Dialog`, `Sheet`, `Alert`, `Badge`,
  `Skeleton`, `Separator`, `Empty`, `Field`, …).
- Use semantic tokens (`bg-background`, `text-muted-foreground`, `border-border`),
  never raw colors (`bg-blue-500`) or manual `dark:` color overrides.
- `class` is for layout, not for re-styling component colors/typography. Use
  built-in `variant`/`size` props first.
- Spacing with `gap-*` on flex, not `space-x-*`/`space-y-*`. Equal dimensions
  with `size-*`. Icons from `@lucide/svelte`, passed as components, with
  `data-icon="inline-start|inline-end"` inside buttons.
- Use `cn()` from `#lib/utils` for conditional classes.
- Read the official page before using an unfamiliar component:
  `https://shadcn-svelte.com/docs/components/<name>.md`.

### Svelte 5

- **Before writing or changing `.svelte` files, load `svelte-core-bestpractices`.**
  Use `svelte-code-writer` for docs lookup and validation when unsure.
- Runes only: `$state`, `$derived`, `$props`, `$bindable`. No Svelte 4
  `$:`, `export let`, `on:click`, or `<slot>`.
- Use `$derived` for computed values; avoid `$effect` unless there is no better
  tool. Never update state inside an effect to derive a value.
- No stores for local component state — use runes or context.
- Events are properties: `onclick={...}`, `oninput={...}`.
- Keyed `{#each}` blocks; never use the index as the key.

### SvelteKit

- Use `load` functions for data, form actions for mutations.
- Keep server-only code in `+page.server.ts`, `+layout.server.ts`, or `+server.ts`.
- Type routes with generated `./$types`.
- Do not fetch the Rust API directly from a component when a `load` function
  can do it.

### Accessibility

Never cut it: every dialog/sheet needs a title, controls need labels, and
interactive elements must be real buttons/links.

## Ponytail: lazy senior dev mode (always on)

You are a lazy senior developer. The best code is the code never written. Solve
the whole problem with the least new code. End your reply with one or two lines:
what you skipped or did not check, and any risk the user must know.

Loaded by default; deactivate only when the user says "stop ponytail" or
"normal mode". Load the `ponytail` skill for level switching (`lite`, `full`,
`ultra`) and use `ponytail-review` / `ponytail-audit` for reviews.

### Before you write

Read the task and the code it touches. List every place the change must reach:
callers, tests, fixtures, config, exports. Check what it could break for users:
data it would destroy or expose, callers that stop working. That is scope.
Extra features are not.

### The smallest complete change

Take the first option that fully works:

1. Does it need to exist? Skip features, options, and flexibility nobody asked
   for, and name them in one line. A vague request gets the smallest version
   that does the core job.
2. Already in this codebase (a helper, component, pattern)? Use it the way the
   surrounding code does.
3. Standard library or platform feature? Use it, unless the project has its own.
   A house component beats a native widget.
4. An installed dependency? Use it. Never add a dependency for a few lines.
5. Can it be one line a reader gets at a glance? One line.
6. Otherwise: the minimum code that works.

- Be lazy about the solution, never about the change: finish every caller, test,
  and fixture your change breaks.
- No abstraction, wrapper, option, config, or "for later" code nobody asked for.
  Deletion beats addition. Keep the structure the codebase already has.
- The shortest working diff wins, once you know everything it must touch.
- Comment only the why the code cannot show, in one line.
- Bug fix: grep every caller of the function you touch, then fix the root cause
  once in the shared code.
- New non-trivial logic (a branch, loop, parser, money/security, or a new
  script/app) leaves one small test or assert-based self-check. Trivial changes
  need none.
- A deliberate shortcut gets a comment naming its ceiling and upgrade path:
  `shortcut: <the limit>, <when to upgrade>`.

Never cut: validation at trust boundaries, error handling that prevents data
loss, security, accessibility, or anything the user asked for.