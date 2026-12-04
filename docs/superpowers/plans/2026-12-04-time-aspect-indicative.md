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
- [x] Add assertions for a canonical indicative overview and its simple/compound tense coverage.
- [x] Add `já/ainda` semantic and crosswalk reconciliation regression tests.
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

### Verification results

- **TDD RED:** test-only HEAD `d31609f` failed at the three missing content contracts (271 passed, 3 failed; [Validate static site run 47369995186](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47369995186)).
- **Exact-HEAD static validation:** HEAD `bd235ff` passed [Validate static site run 47371895670](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47371895670): 276/276 tests and 60/60 additional checks, with build, sitemap and artifact verification successful.
- **Exact-HEAD Reference QA:** HEAD `bd235ff` passed [Reference QA run 47371895697](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47371895697): typecheck, lint, content audit and production build.
- Content audit reports 83 modules, 424 pages, 424 catalog entries and 424 unique category/slug paths. It still reports 7 broken related references in other existing pages; lint reports one unused `CAMOES_PLE` variable in `reference-production-2.ts`. These warnings are outside this change set and did not fail QA.

## Rulings

- **Ruling:** Reuse `lexical-aspect-classes` for unit 263 — the canonical page already owns the concept; a second page would duplicate the taxonomy and split navigation. If the expanded owner still proves too broad in specialist review, split only with a new explicit inventory decision.
- **Ruling:** Expand `time-adverbs` and `ja-ainda` for unit 288 — both are the existing canonical owners for temporal anchoring and the já/ainda contrast; a separate third page would duplicate the same examples and scope.
- **Ruling:** Add `indicative-overview` for unit 289 — the existing contrast page and tense paradigms did not provide one coherent map of the indicative system.
- **Ruling:** Recompute catalog size from the canonical `ROWS` array — the old crosswalk header's 376 count was stale; the verified current count is 424 unique IDs.

## Self-review

- **Critical:** none found.
- **Important:** none found in implementation or exact-HEAD checks.
- **Minor / open:** 7 existing content-audit related-reference warnings and one existing lint warning remain outside this scope; specialist claim review and an independent linguistic reviewer are still needed before publication.
- **Assessment:** ready to remain as a draft PR; not ready to merge or publish until specialist content review is complete.

### Task 5: Verification
- [x] Run the focused grammar-content tests and full static-site validation.
- [x] Run Reference QA (typecheck, lint, content audit and production build).
- [x] Inspect exact-head workflow results; both workflows passed on HEAD `bd235ff`.
- [x] Keep PR #14 draft and unmerged.
