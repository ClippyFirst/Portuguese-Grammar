# Predicative complements — implementation plan

> Test-first content update; keep the canonical page in draft status.

**Goal:** Resolve Partial unit 421 with a systematic subject/object predication account.

**Architecture:** Expand the existing `predicative-complements` page in `src/content/pages/valency.ts`.

**Spec:** `docs/superpowers/specs/2026-12-04-predicative-complements-design.md`

## Tasks

### 1. Regression test
- [x] Add a focused test for both predicative functions, clitic substitution, group forms, contrastive examples and sources.
- [x] Record test-only RED for `59c21c08b928b67a3752158372d8c4510c20c66d`: typecheck/lint passed; 278 tests passed and the new assertion failed on a non-canonical label (`complemento predicativo do complemento direto`). Corrected the test to the standard labels `predicativo do sujeito` / `predicativo do complemento direto` in commit `907368e`.

### 2. Expand the guide
- [x] Define subject and object predicatives in Portuguese terminology.
- [x] Add copular and transitive-predicative verb patterns.
- [x] Add object-clitic and predication diagnostics.
- [x] Contrast predicatives with direct objects and manner adjuncts.
- [x] Add source-linked examples and framework/variety caveats.

### 3. Reconcile the audit
- [x] Update both crosswalk rows for 421 to `mapped — dedicated (draft)`.
- [x] Remove 421 from the active Partial list and recompute totals.

### 4. Verification
- [x] Exact-HEAD Reference QA [47384504695](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47384504695) and Validate static site [47384504660](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47384504660) succeeded on `925cf62`.
- [x] 279/279 unit tests and 60/60 additional static checks passed; typecheck, lint, content audit, build, sitemap and artifact verification all succeeded.
- [x] Keep PR #14 open and Draft; leave `main` untouched.

## Current disposition
Not yet resolved. Existing page is a candidate owner; the unit remains Partial until the diagnostic expansion and exact-HEAD CI are complete.
