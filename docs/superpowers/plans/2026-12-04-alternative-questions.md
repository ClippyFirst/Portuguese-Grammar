# Alternative questions — implementation plan

> Use test-first content development. Keep the new page in draft status.

**Goal:** Resolve Partial unit 408 with source-backed learner content and reconciled audit records.

**Architecture:** Add a canonical `alternative-questions` page to the existing questions module and catalog.

**Spec:** `docs/superpowers/specs/2026-12-04-alternative-questions-design.md`

## Tasks

### 1. Regression test
- [x] Add a focused test for canonical ownership, choice-question examples, answer types and boundaries with polar/wh/tag questions.
- [x] Record test-only RED for `3efe09769c99f4109f5335224144dd7a023420e1`: typecheck and lint passed; test failed only because the canonical page was not yet present (`277 passed, 1 failed`). [Static run 47383651826](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47383651826).

### 2. Add the learner guide
- [x] Define alternative interrogatives and the role of disjunctive coordination.
- [x] Cover two-or-more option selection and the `ou não` yes/no variant.
- [x] Explain indirect alternatives with `se`, plus phrase/clause alternatives and optional `ou...ou`.
- [x] Distinguish ordinary declarative disjunction, polar questions, wh-questions and tag questions.
- [x] Add source links and qualify regional/prosodic limits.

### 3. Reconcile the audit
- [x] Add a catalog row and preserve existing question routes.
- [x] Update the crosswalk row for unit 408 to `mapped — dedicated (draft)`.
- [x] Remove 408 from the active Partial list and recompute totals.

### 4. Verification
- [x] Exact-HEAD Reference QA [47384504695](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47384504695) and Validate static site [47384504660](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47384504660) succeeded on `925cf62`.
- [x] 279/279 unit tests and 60/60 additional static checks passed; typecheck, lint, content audit, build, sitemap and artifact verification all succeeded.
- [x] Keep PR #14 open and Draft; leave `main` untouched.

## Current disposition
Not yet resolved. A candidate guide is designed, but unit 408 remains Partial until the canonical page, catalog route, crosswalk and exact-HEAD CI are verified.
