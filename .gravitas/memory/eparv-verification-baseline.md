---
type: project
name: eparv-verification-baseline
description: Verified project commands and observed baseline results for eparv
created: 2026-12-04
updated: 2026-12-04
---

Observed baselines on 2026-12-04:

- `npm run typecheck` (`tsc --noEmit`): passes with 0 errors.
- `npm run test:int` (`vitest run --config ./vitest.config.mts`): passes (`tests/int/api.int.spec.ts` — 1/1 passed).
- `npm run lint` (`eslint .`): exits non-zero due to pre-existing issues across the repo (9 errors, 259 warnings observed). Always run `npx eslint <changed-files>` to verify 0 errors/warnings in modified files, plus `npm run lint` to confirm no regressions.
- `npm run smoke` (`node scripts/smoke-test.mjs`): 61-check end-to-end suite requiring a running server on `http://localhost:3000`.
- `npm run test:e2e` (Playwright): per `docs/TESTING.md`, targets template seed content and is not maintained for Eparv.
- `node scripts/check-dealership-gate.mjs`: validates `data/dealership_cities.json` against the dealership indexing gate.

**Why:** `verify.sh` in the Gravitas skill defaults to `eslint . --max-warnings 0` and generic `vitest run`; without project context that fails on pre-existing lint issues or misses `smoke` / `typecheck`.
**How to apply:** Use `npm run typecheck`, targeted `npx eslint <files>`, and `npm run test:int` for standard verification; add `npm run build` and `npm run smoke` for release/route/full-stack changes.
