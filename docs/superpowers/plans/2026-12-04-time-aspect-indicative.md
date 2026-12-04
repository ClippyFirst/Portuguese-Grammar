# Time, lexical aspect and indicative mood Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Resolve Partial units 263, 288 and 289 with source-backed learner content and reconciled audit records.

**Architecture:** Extend the canonical lexical-aspect and time-adverb pages; add one dedicated indicative overview page. Preserve stable routes and use the existing catalog/page-loader architecture.

**Tech Stack:** TypeScript content modules, Node.js tests, GitHub Actions Reference QA and static-site validation.

**Spec:** `docs/superpowers/specs/2026-12-04-time-aspect-indicative-design.md`

## Global Constraints
- Preserve canonical catalog identities and stable page paths.
- Do not infer linguistic correctness from structural mapping or green CI.
- Distinguish PT-PT and PT-BR where supported; avoid categorical claims from tendencies.
- Keep pages draft pending claim-level specialist review.
- Do not merge, close, retarget, publish, or modify `main`.

## Review Focus
- Lexical aspect belongs to the whole predicate and can shift with arguments; test object-bounded vs unbounded readings.
- `por` and `durante` show variation; do not encode one universal regional rule.
- `já/ainda` relate to expectation and reference time, not only direct Ukrainian translations.
- Indicative is not a synonym of certainty or past/present tense; include future and modal readings.
- PT-PT and PT-BR differ in terminology and some tense/periphrastic distributions; avoid a single undifferentiated paradigm.

---

### Task 1: Regression tests
**Files:**
- Modify: `scripts/audit-grammar-content.test.mjs`

- [x] Add assertions for the four lexical-aspect classes and predicate-sensitive diagnostics.
- [x] Add assertions for temporal location, reference time, frequency and duration.
- [x] Add assertions for a canonical indicative overview and its finite-tense coverage.
- [x] Observe the new assertions fail on the pre-implementation content (test-only HEAD `d31609f`; 271 passed, 3 failed).

### Task 2: Lexical aspect and temporal adverbs
**Files:**
- Modify: `src/content/pages/semantics.ts`
- Modify: `src/content/pages/adverbs-production-2.ts`
- Modify: `src/content/pages/adverbs.ts`

- [x] Add predicate-sensitive lexical-aspect diagnostics, including `durante` vs `em` tests and bounded/unbounded objects.
- [x] Expand time adverbials by deictic/anaphoric anchoring, frequency, duration, boundaries and tense interaction.
- [x] Expand `já/ainda` with expectation, presupposition, polarity, reference-time and context contrasts.
- [x] Link peer-reviewed and specialist sources; avoid unsupported frequency claims.

### Task 3: Indicative overview
**Files:**
- Modify: `src/content/pages/moods.ts`
- Modify: `src/content/catalog.ts`

- [x] Add `indicative-overview` with indicative function, tense map, compound forms, future/modal uses and PT-PT/PT-BR terminology.
- [x] Link to existing tense paradigms and `indicative-vs-subjunctive`; avoid duplicate paradigms.

### Task 4: Audit reconciliation
**Files:**
- Modify: `docs/audits/current/INVENTORY-CATALOG-CROSSWALK-2026-11-29.md`
- Modify: `docs/audits/current/PARTIAL-CROSSWALK-CONFLICT-REGISTER-2026-12-03.md`

- [x] Verify the actual page bodies and update the canonical crosswalk rows for units 263, 288 and 289.
- [x] Remove these IDs from the active Partial list after page and catalog evidence supported mapping.
- [x] Recompute active Partial counts: 31 total (19 exact `partial`, 12 qualified).

### Current verification state

- TDD RED confirmed on test-only HEAD `d31609f`: 271 passed, 3 failed exactly at the three missing content contracts ([Validate static site run 47369995186](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47369995186)).
- Reference QA passed on implementation HEAD `775d262` ([run 47370772027](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47370772027)).
- Static-site validation on `775d262` was still running when this plan was updated. Regression checks were subsequently extended on HEAD `3298166`; exact-HEAD CI must be checked before marking verification complete.

### Task 5: Verification
- [ ] Run the focused grammar-content tests and full static-site validation.
- [ ] Run Reference QA (typecheck, lint, content audit and production build).
- [ ] Inspect exact-head workflow results; do not claim a pass from historical runs.
- [ ] Keep PR #14 draft and unmerged.
