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

- [ ] Add a test that extracts catalog row IDs and asserts every ID occurs exactly once; assert the four known duplicate IDs are absent from the duplicate set.
- [ ] Add a test that `package.json`'s `audit:content` script invokes both the strict catalog audit and the existing rich grammar content audit.
- [ ] Run the script test file on the current baseline and confirm it fails for the duplicate IDs and missing strict-audit wiring.

### Task 2: Resolve duplicate catalog rows

**Files:**
- Modify: `src/content/catalog.ts`
- Test: `scripts/audit-grammar-content.test.mjs`

- [ ] Compare each duplicate pair with the owning page module's `id`, `category`, `slug`, related IDs and intended navigation semantics.
- [ ] Keep exactly one row for each canonical ID. Preserve the category used by the owning page and the best-supported metadata; merge non-conflicting search aliases/related references where useful without widening scope.
- [ ] Confirm there are 356 minus 4 = 352 catalog rows and 352 unique IDs, unless the live source has changed since this plan was written.

### Task 3: Wire both audits into the actual QA contract

**Files:**
- Modify: `package.json`
- Test: `scripts/audit-grammar-content.test.mjs`

- [ ] Set `audit:content` to run `scripts/content-audit.mjs` and then `scripts/audit-grammar-content.mjs`; use `&&` so a strict failure blocks the rich audit/build.
- [ ] Keep `build`, `build:dev`, `build:github-pages`, `qa:static` and `qa` consuming the same `audit:content` entry point.

### Task 4: Verify

- [ ] Run `npm test`.
- [ ] Run `npm run audit:content`.
- [ ] Run `npm run typecheck`.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build:github-pages` or the repository's supported build verification.
- [ ] Inspect the diff and ensure no grammar article text changed.
- [ ] Record exact commit SHA and CI run results in the audit report.

### Task 5: Review and handoff

- [ ] Perform a separate whole-branch review against this plan and the audit evidence.
- [ ] Create a draft PR; do not merge to `main` without a separate explicit approval.
