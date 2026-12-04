# Pragmatic uses of negation — implementation plan

> Use test-first content development. Keep the existing guide in draft/review status; do not publish it.

**Goal:** Resolve Partial unit 390 with a sourced interactional account and reconciled repeated crosswalk rows.

**Architecture:** Expand the canonical `pragmatics-overview` page; reuse the existing dedicated refusal, disagreement and implicature guides.

**Spec:** `docs/superpowers/specs/2026-12-04-pragmatic-negation-design.md`

## Tasks

### 1. Regression test
- [ ] Add assertions for propositional vs interactional negation, correction, direct/indirect refusal, mitigation, PT-BR scope and source trail.
- [ ] Record test-only RED on the exact test commit and verify the failure is caused by missing learner-facing content.

### 2. Expand the learner guide
- [ ] Explain denial/correction/repair and metalinguistic rejection.
- [ ] Explain interactional rejection and turn-management without equating every `não` with interruption.
- [ ] Distinguish direct refusal from indirect refusal and link to the existing `refusals` guide.
- [ ] Add PT-BR scoped findings on variant negation and multimodal cues; avoid unsupported PT-PT generalisations.
- [ ] Add source links and cross-links to the existing grammar owners.

### 3. Reconcile the audit
- [ ] Update both repeated crosswalk rows for unit 390 to `mapped — dedicated (draft)` after verifying the canonical page.
- [ ] Remove 390 from the active Partial register and recompute the exact/qualified counts.
- [ ] Append an evidence-based adjudication note; preserve unit 198 as an inventory anomaly.

### 4. Verification
- [ ] Run Reference QA and Validate static site on the exact source/test HEAD.
- [ ] Verify all tests, typecheck, lint, content audit, production/static build, sitemap and artifact checks.
- [ ] Keep PR #14 open and Draft; leave `main` untouched.

## Current disposition
Not resolved until the expanded canonical page, repeated crosswalk rows, active register and exact-HEAD CI all agree. All structural progress remains draft-level, not claim-level approval or publication readiness.
