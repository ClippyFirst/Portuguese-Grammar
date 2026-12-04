# Pragmatic uses of negation — implementation plan

> Test-first content development. The existing canonical page was expanded; its editorial status was not changed.

**Goal:** Resolve Partial unit 390 with a sourced interactional account and reconciled repeated crosswalk rows.

**Architecture:** Expand the canonical `pragmatics-overview` page; reuse the existing dedicated refusal, disagreement and implicature guides. No new page, catalog ID or route was created.

**Spec:** `docs/superpowers/specs/2026-12-04-pragmatic-negation-design.md`

## Tasks

### 1. Regression test
- [x] Add assertions for canonical ownership, propositional vs interactional negation, correction, direct/indirect refusal, mitigation, variety boundaries and source trail.
- [x] Record test-only RED on `bebfa65ca8647beb008510af46eafb3de3ae68bc`: typecheck and lint passed; **279/280 tests passed**; the new assertion failed because the existing page lacked the direct/indirect refusal and interactional-negation coverage. Validate static site [run 47389380059](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47389380059). Reference QA [run 47389379879](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47389379879) passed on the same test-only HEAD.
- [x] Correct the test's Ukrainian terminology selector after the first implementation run exposed a spelling mismatch in the assertion (`істинност` vs `істинність`); no content change was needed for that correction.

### 2. Expand the learner guide
- [x] Explain denial/correction/repair and metalinguistic rejection.
- [x] Explain interactional rejection and turn-management without equating every `não` with interruption.
- [x] Distinguish direct refusal from indirect refusal and link to the existing `refusals` guide.
- [x] Add PT-BR-scoped discussion of pre-/double/post-verbal `não` and multimodal cues; do not generalise to PT-PT/PALOP.
- [x] Add academic source links and cross-links to existing canonical owners.
- [x] Self-review source strength: Cardoso is a multimodal research proposal, Marinho is a literature-based account drawing on Mendes, and Passetti is a doctoral thesis; claims are scoped accordingly.

### 3. Reconcile the audit
- [x] Update both repeated crosswalk rows for unit 390 to `mapped — dedicated (draft)` after verifying the canonical page.
- [x] Remove 390 from the active Partial register and recompute the exact/qualified counts.
- [x] Append an evidence-based adjudication note; preserve unit 198 as an inventory anomaly.
- [x] Verify active register contains **27 IDs** (15 exact `partial`, 12 qualified), matching the crosswalk's current summary.

### 4. Verification
- [x] Exact source/test HEAD `def858b5f668823364710a115c3a31b36048d32f`: Reference QA [run 47390706416](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47390706416) passed typecheck, lint, `audit:content` and production build.
- [x] Exact source/test HEAD: Validate static site [run 47390706429](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47390706429) passed **280/280 tests**, typecheck, lint, static build, sitemap and artifact verification.
- [x] Keep PR #14 open and Draft; leave `main` untouched.

## Current disposition

Unit 390 is structurally mapped to the expanded existing `pragmatics-overview` page. This is not claim-level or publication approval. The PR remains Draft and unmerged. Independent specialist review, comparative PT-PT/PALOP evidence, and deeper corpus/interactional validation remain open.
