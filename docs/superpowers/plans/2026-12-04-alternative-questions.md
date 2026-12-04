# Alternative questions — implementation plan

> Use test-first content development. Keep the new page in draft status.

**Goal:** Resolve Partial unit 408 with source-backed learner content and reconciled audit records.

**Architecture:** Add a canonical `alternative-questions` page to the existing questions module and catalog.

**Spec:** `docs/superpowers/specs/2026-12-04-alternative-questions-design.md`

## Tasks

### 1. Regression test
- [x] Add a focused test for canonical ownership, choice-question examples, answer types and boundaries with polar/wh/tag questions.
- [ ] Record the test-only RED result for the corrected test commit `3efe09769c99f4109f5335224144dd7a023420e1`.

### 2. Add the learner guide
- [ ] Define alternative interrogatives and the role of disjunctive coordination.
- [ ] Cover two-or-more option selection and the `ou não` yes/no variant.
- [ ] Explain indirect alternatives with `se`, plus phrase/clause alternatives and optional `ou...ou`.
- [ ] Distinguish ordinary declarative disjunction, polar questions, wh-questions and tag questions.
- [ ] Add source links and qualify regional/prosodic limits.

### 3. Reconcile the audit
- [ ] Add a catalog row and preserve existing question routes.
- [ ] Update the crosswalk row for unit 408 to `mapped — dedicated (draft)`.
- [ ] Remove 408 from the active Partial list and recompute totals.

### 4. Verification
- [ ] Run exact-HEAD Reference QA and static-site validation.
- [ ] Inspect tests, typecheck, lint, content audit, build, sitemap and artifact verification.
- [x] Keep PR #14 open and Draft; leave `main` untouched.

## Current disposition
Not yet resolved. A candidate guide is designed, but unit 408 remains Partial until the canonical page, catalog route, crosswalk and exact-HEAD CI are verified.
