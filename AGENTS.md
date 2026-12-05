<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# GRAVITAS Engineering Runtime (Eparv)

This repository uses the **Gravitas** reliability workflow (`.agents/skills/gravitas/SKILL.md`). Always activate and follow it for implementation, debugging, refactoring, review, and migration tasks.

## Core Invariants

1. **Ground before mutating:** Read target files, callers, and relevant tests before editing. Never act on assumed file state.
2. **Stay in declared scope:** Keep edits strictly within the agreed task scope.
3. **Completion needs fresh evidence:** Never claim a task is done, fixed, or passing without running the relevant project validators *after* the final edit and observing the output.
4. **Never exact-retry a failure:** Diagnose root cause and log failed approaches in `SESSION_FAILURES.md` before changing strategy.
5. **Mark uncertainty:** State unverified checks or environment limits explicitly (e.g., if `npm run smoke` was not run against a live server).

## Effort & Risk Profiles

- **Default profile:** `balanced` (adaptive planning, targeted + affected verification).
- **Escalate to `deep` (Tier 2) + explicit user checkpoint** when touching:
  - Auth & server-side RBAC (`src/access/**`, `src/collections/Users*`)
  - Payload schema, migrations, or DB config (`src/collections/**`, `src/migrations/**`, `src/payload.config.ts`)
  - Lead pipeline & rate limiting (`src/services/lead*`, `src/services/rateLimiter*`, `src/endpoints/**`)
  - CSV import approval & publish gates (`src/services/csvImport*`, `src/endpoints/**`)
  - Routing, redirects, headers, or sitemaps (`next.config.ts`, `redirects.ts`, `next-sitemap.config.cjs`)
  - Broad programmatic city/state changes (`src/cities/**`, `src/utilities/reservedSlugs.ts`)

## Project Validators (Verified Commands)

Do not assume generic commands; use this repository's declared scripts:

| Check | Command | Notes |
| --- | --- | --- |
| Type check | `npm run typecheck` | Runs `tsc --noEmit` (baseline: 0 errors) |
| Targeted lint | `npx eslint <changed-files>` | Must have 0 new errors/warnings in touched files |
| Full lint | `npm run lint` | Repo has pre-existing lint warnings/errors; verify no regression |
| Integration tests | `npm run test:int` | Runs Vitest (`vitest.config.mts`) |
| Dealership gate | `node scripts/check-dealership-gate.mjs` | Run when changing `data/dealership_cities.json` or gate rules |
| Production build | `npm run build` | Runs `next build` + `next-sitemap` postbuild |
| End-to-end smoke | `npm run smoke` | Requires running server on `:3000`; preferred over `npm run test:e2e` |

After Payload collection/global/field changes, run `npm run generate:types`. After admin UI component changes, run `npm run generate:importmap`.

## Project Memory & Session Files

- **Persistent memory index:** `GRAVITAS_MEMORY.md` (details under `.gravitas/memory/`). Read at session start for non-obvious project constraints.
- **Session failure log:** `SESSION_FAILURES.md` (ephemeral, gitignored). Log dead ends immediately.
- **Task contracts (for multi-step/high-risk work):** `.gravitas/sessions/<task-id>/` (`contract.json`, `state.json`, `evidence.jsonl`, `failures.jsonl`).

## Reporting Format

For non-trivial engineering tasks, report:
- `## What Changed` — modified files and behavior delta
- `## Evidence` — verbatim command output / counts observed after final edits
- `## Why` — rationale for key decisions
- `VERDICT: PASS` or `VERDICT: FAIL -- <reason>`
