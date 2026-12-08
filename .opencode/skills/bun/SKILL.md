---
name: bun
description: Bun workflow for this project — package install, scripts, test runner, and running packages. Use whenever installing/removing dependencies, running dev/build/check/test, or invoking a CLI, so npm/npx/pnpm/yarn are never used.
---

# Bun

This project uses Bun exclusively. Bun 1.4+ is installed.

## Package manager

```sh
bun install              # install everything from package.json
bun add <pkg>            # runtime dependency
bun add -d <pkg>         # dev dependency
bun remove <pkg>
bun update [pkg]
```

- Commit `bun.lock`. Do not create `package-lock.json`, `pnpm-lock.yaml`, or
  `yarn.lock`.
- Never run `npm`, `npx`, `pnpm`, or `yarn`. Use `bun` / `bunx` instead.

## Scripts

```sh
bun run dev
bun run build
bun run preview
bun run check        # svelte-check + tsc
bun run check:watch
```

`bun <script>` also works, but `bun run <script>` is unambiguous.

## Running packages (replaces npx)

```sh
bunx <pkg>                 # download + run
bunx --bun <pkg>           # force the Bun runtime
bunx shadcn-svelte@latest add button
```

## Tests

```sh
bun test
bun test path/to/file.test.ts
bun test --watch
```

Bun's test runner is built in (`import { test, expect } from "bun:test"`). Do not
add Jest or Vitest unless the user asks.

## Runtime

In server code, prefer Bun built-ins over extra dependencies when they fit:
`Bun.env`, `Bun.file`, `Bun.password`, `Bun.sql` (only if a DB is ever added
here — it should not be, this repo is frontend only).