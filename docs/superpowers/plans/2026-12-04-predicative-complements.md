# Predicative complements — implementation plan

> Test-first content update; keep the canonical page in draft status.

**Goal:** Resolve Partial unit 421 with a systematic subject/object predication account.

**Architecture:** Expand the existing `predicative-complements` page in `src/content/pages/valency.ts`.

**Spec:** `docs/superpowers/specs/2026-12-04-predicative-complements-design.md`

## Tasks

### 1. Regression test
- [x] Add a focused test for both predicative functions, clitic substitution, group forms, contrastive examples and sources.
- [ ] Record test-only RED for `59c21c08b928b67a3752158372d8c4510c20c66d`.

### 2. Expand the guide
- [ ] Define subject and object predicatives in Portuguese terminology.
- [ ] Add copular and transitive-predicative verb patterns.
- [ ] Add object-clitic and predication diagnostics.
- [ ] Contrast predicatives with direct objects and manner adjuncts.
- [ ] Add source-linked examples and framework/variety caveats.

### 3. Reconcile the audit
- [ ] Update both crosswalk rows for 421 to `mapped — dedicated (draft)`.
- [ ] Remove 421 from the active Partial list and recompute totals.

### 4. Verification
- [ ] Run exact-HEAD Reference QA and static-site validation.
- [ ] Inspect tests, typecheck, lint, content audit, build, sitemap and artifact verification.
- [x] Keep PR #14 open and Draft; leave `main` untouched.

## Current disposition
Not yet resolved. Existing page is a candidate owner; the unit remains Partial until the diagnostic expansion and exact-HEAD CI are complete.
