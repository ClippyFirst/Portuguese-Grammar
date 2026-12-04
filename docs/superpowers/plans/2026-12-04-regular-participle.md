# Regular participle formation — implementation plan

> Follow the repository's test-first content workflow. Keep all teaching material in draft status.

**Goal:** Resolve Partial unit 333 with source-backed learner content and reconciled audit records.

**Architecture:** Expand the existing `participle` page in `src/content/pages/gerund.ts`; preserve the route and catalog ID.

**Spec:** `docs/superpowers/specs/2026-12-04-regular-participle-design.md`

## Tasks

### 1. Regression test
- [x] Add a focused test for -ar/-er/-ir formation, the canonical examples, accent note and auxiliary/agreement distinctions.
- [ ] Record the test-only RED result before implementation. The test commit is `88c949ab7a2d032d0d13153d3cf8639d75821c33`; the associated static workflow is still being checked.

### 2. Expand the canonical page
- [x] Replace the concise helper entry with a structured draft guide.
- [x] Cover -ar → -ado and -er/-ir → -ido.
- [x] Contrast compound tenses, passive agreement and resultative/adjectival agreement.
- [x] Link irregular and double-participle owners; add scoped source notes.

### 3. Reconcile the audit
- [x] Update both repeated crosswalk rows for unit 333 to `mapped — dedicated (draft)`.
- [x] Remove 333 from the active Partial list.
- [x] Correct the stale 213 exception note and current Partial count.
- [x] Record the structural-only disposition and remaining review boundary.

### 4. Verification
- [ ] Confirm the RED run reached the new assertion and failed for the intended missing content.
- [ ] Run exact-HEAD Reference QA and static-site validation on the final documentation/content HEAD.
- [ ] Inspect test totals, typecheck, lint, content audit, production/static build, sitemap and artifact checks.
- [x] Keep PR #14 open, Draft and unmerged; leave `main` untouched.

## Current disposition
Unit 333 is structurally mapped to the expanded canonical draft page. This does not certify every linguistic claim, regional distribution or publication readiness. Specialist review remains open.
