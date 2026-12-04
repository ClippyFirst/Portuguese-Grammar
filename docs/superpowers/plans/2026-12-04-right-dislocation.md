# Right dislocation — implementation plan

> Test-first development. Add a dedicated draft owner only after confirming the existing topic/focus pages do not cover the right periphery.

**Goal:** Resolve Partial unit 428 with a source-backed account of Portuguese right dislocation and reconcile both repeated crosswalk rows.

**Architecture:** Add `right-dislocation` to `src/content/pages/syntax.ts` and `src/content/catalog.ts`; add cross-links to `topicalization` and `information-structure`. No duplicate topic/focus guide.

**Spec:** `docs/superpowers/specs/2026-12-04-right-dislocation-design.md`

## Tasks

### 1. Regression test
- [ ] Add assertions for the right-dislocation page, syntactic correlates, right-peripheral/prosodic diagnostics, variety caveats, contrasts and academic sources.
- [ ] Run the test-only commit and record the expected RED.

### 2. Learner page
- [ ] Define right dislocation / antitopic and the core clause-plus-right-peripheral-phrase pattern.
- [ ] Explain overt/null subject correlates and clitic/full-pronoun correlations without claiming one universal template.
- [ ] Add PT-PT and PT-BR examples with evidence scope clearly labelled.
- [ ] Distinguish right dislocation from left dislocation, inverted subjects, afterthoughts and heavy-NP shift.
- [ ] Add source notes, common mistakes and reciprocal links.

### 3. Reconcile the audit
- [ ] Update both repeated crosswalk rows for 428 to `mapped — dedicated (draft)`.
- [ ] Remove 428 from the active Partial register and recompute exact/qualified counts.
- [ ] Append a dated adjudication note and verify the active register matches the crosswalk.

### 4. Verification
- [ ] Run Reference QA and Validate static site on the exact source/test HEAD.
- [ ] Confirm all tests, typecheck, lint, content audit, production build, static artifact and sitemap checks.
- [ ] Update this plan with exact workflow runs; keep PR #14 Draft and `main` untouched.

## Current disposition

Not yet implemented. Structural mapping will not imply claim-level approval or publication readiness. Specialist review and broader corpus evidence for both major varieties remain open.
