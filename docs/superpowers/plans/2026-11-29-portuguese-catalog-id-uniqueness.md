# Portuguese catalog ID uniqueness and QA integration — implementation plan

> **For agentic workers:** Execute inline with superpowers:executing-plans. Follow test-driven development for each behavior change.

**Goal:** Eliminate duplicate canonical topic IDs from the Portuguese catalog and make the existing strict uniqueness audit part of the command used by CI/builds.

**Architecture:** Keep `src/content/catalog.ts` as the canonical catalog. The strict source-text audit in `scripts/content-audit.mjs` becomes the authoritative `audit:content` command; the richer page/content audit remains part of the same command sequence so neither check is lost. Remove duplicate rows only after comparing their metadata to the owning page definitions and references.

**Tech Stack:** Node.js ESM, npm scripts, Node test runner.

**Spec:** `docs/audits/current/REFERENCE-BENCHMARKS-AND-COVERAGE-REASSESSMENT-2026-11-29.md`

## Global Constraints
- Do not change `main`; work only on `audit/coverage-benchmark-2026-11-29`.
- Preserve the canonical IDs and slugs unless the content proves that two distinct concepts were incorrectly conflated.
- Do not invent a category split or rename IDs merely to suppress duplicates.
- Preserve both content audit checks; do not replace the richer audit with the strict checker.
- Keep linguistic content unchanged in this structural repair.

## Review Focus
- Duplicate catalog IDs must fail CI instead of being silently collapsed by `Map`.
- Duplicate IDs in page modules must remain detectable.
- Related IDs and essential/comparison IDs must still resolve after duplicate rows are removed.
- Page category/slug metadata must agree with the surviving catalog row.
- The existing content audit's warnings and coverage output must remain available.

---

### Task 1: Add regression tests for canonical catalog identity and QA wiring

**Files:**
- Modify: `scripts/audit-grammar-content.test.mjs`
- Test: `scripts/audit-grammar-content.test.mjs`

- [x] Add a test that extracts catalog row IDs and asserts every ID occurs exactly once; assert the four known duplicate IDs are absent from the duplicate set.
- [x] Add a test that `package.json`'s `audit:content` script invokes both the strict catalog audit and the existing rich grammar content audit.
- [ ] Run the script test file on the current baseline and confirm it fails for the duplicate IDs and missing strict-audit wiring.

### Task 2: Resolve duplicate catalog rows

**Files:**
- Modify: `src/content/catalog.ts`
- Test: `scripts/audit-grammar-content.test.mjs`

- [x] Compare each duplicate pair with the owning page module's `id`, `category`, `slug`, related IDs and intended navigation semantics.
- [x] Keep exactly one row for each canonical ID. Preserve the category used by the owning page and the best-supported metadata; merge non-conflicting search aliases/related references where useful without widening scope.
- [x] Confirm there are 356 minus 4 = 352 catalog rows and 352 unique IDs, unless the live source has changed since this plan was written.

### Task 3: Wire both audits into the actual QA contract

**Files:**
- Modify: `package.json`
- Test: `scripts/audit-grammar-content.test.mjs`

- [x] Set `audit:content` to run `scripts/content-audit.mjs` and then `scripts/audit-grammar-content.mjs`; use `&&` so a strict failure blocks the rich audit/build.
- [x] Keep `build`, `build:dev`, `build:github-pages`, `qa:static` and `qa` consuming the same `audit:content` entry point.

### Task 4: Verify

- [x] Run `npm test`.
- [x] Run `npm run audit:content`.
- [x] Run `npm run typecheck`.
- [x] Run `npm run lint`.
- [x] Run `npm run build:github-pages` or the repository's supported build verification.
- [x] Inspect the diff and ensure no grammar article text changed.
- [x] Record exact commit SHA and CI run results in the audit report.

### Task 5: Review and handoff

- [x] Perform a separate whole-branch review against this plan and the audit evidence.
- [x] Create a draft PR; do not merge to `main` without a separate explicit approval.

## Verification record — 2026-11-30

- Catalog rows after duplicate reconciliation: **352 rows / 352 unique IDs**.
- The four affected page definitions in `src/content/pages/core-production-3.ts` have matching `id`, `slug` and category metadata with their surviving catalog rows: `null-direct-objects` (pronouns), `null-oblique-objects` (syntax), `null-possessors` (syntax), `vp-ellipsis` (discourse). All four page modules remain `status: draft`; the catalog repair does not upgrade their editorial status.
- Exact PR HEAD verified: `bb7aece5ed2dc93be88c4fd1c27e773275bf42f7`.
- Reference QA run [#485](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46396477893) completed successfully.
- Validate static site run [#325](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46396477886) completed successfully. Its job log confirms `npm test`, `npm run build:github-pages`, typecheck, lint, static build, sitemap generation and artifact verification passed.
- The test run reports 204 script tests and 60 additional tests; the job completed successfully.
- The strict/rich content audit reports 83 modules, 352 pages, 352 catalog entries and 352 unique category/slug paths. This is structural/technical QA, not claim-level linguistic sign-off.
- The baseline-red test run was not captured in the available evidence; the regression tests and QA wiring are present and pass on the final branch.

The catalog ID repair and QA integration are technically verified on this PR HEAD. Editorial review of the 889-unit inventory remains a separate, ongoing task.
