---
type: project
name: eparv-architecture
description: Core architecture, safety gates, and high-risk areas in eparv
created: 2026-12-04
updated: 2026-12-04
---

- **Stack:** Next.js 16 (App Router) + Payload CMS 3.92 + TypeScript (`strict: true`). Supports SQLite locally (`eparv.db`) and PostgreSQL in production via `DATABASE_ADAPTER`.
- **Generated files (do not hand-edit):** `src/payload-types.ts` (regenerate with `npm run generate:types`) and `src/payload-generated-schema.ts`. Admin import map regenerates via `npm run generate:importmap`.
- **Programmatic city/state pages:** Code-defined in `src/cities/` (99 pages across UP, Bihar, MP, Delhi, Delhi NCR, Hyderabad). `[slug]` catch-all gives registry pages precedence over CMS pages; `src/utilities/reservedSlugs.ts` blocks colliding CMS/CSV slugs.
- **CSV import gate:** Bulk imports create drafts with `approvalStatus: pending`; server-side hooks block publishing pending pages even for Super Admins.
- **Lead capture & RBAC:** All 5 forms share `src/services/leadService.ts` (Zod, honeypot, rate limits, duplicate suppression). Role checks in `src/access/*` run server-side on all API/local-API calls.

**Why:** Changes to access rules, schemas, slug resolution, CSV approval gates, or lead handling carry high regression/security risk.
**How to apply:** Classify work touching those modules as `deep` (Tier 2), inspect callers/tests first, and verify with fresh command output.
