# Right dislocation — implementation plan

> Test-first development. Add a dedicated draft owner only after confirming the existing topic/focus pages do not cover the right periphery.

**Goal:** Resolve Partial unit 428 with a source-backed account of Portuguese right dislocation and reconcile both repeated crosswalk rows.

**Architecture:** Add `right-dislocation` to `src/content/pages/syntax.ts` and `src/content/catalog.ts`; add cross-links to `topicalization` and `information-structure`. No duplicate topic/focus guide.

**Spec:** `docs/superpowers/specs/2026-12-04-right-dislocation-design.md`

## Tasks

### 1. Regression test
- [x] Add assertions for the right-dislocation page, syntactic correlates, right-peripheral/prosodic diagnostics, variety caveats, contrasts and academic sources.
- [x] Test-only HEAD `9e2b29cf4fde457f1b63f9fe743b962242c01789` produced the expected RED: **280/281 tests passed**; the new assertion failed because the dedicated `right-dislocation` owner did not yet exist. Validate static site [run 47399146930](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47399146930); Reference QA [run 47399146921](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47399146921) passed on the same test-only HEAD.

### 2. Learner page
- [x] Define right dislocation / antitopic and the core clause-plus-right-peripheral-phrase pattern.
- [x] Explain overt/null subject correlates and clitic/full-pronoun correlations without claiming one universal template.
- [x] Add PT-PT and PT-BR examples with evidence scope clearly labelled.
- [x] Distinguish right dislocation from left dislocation, inverted subjects, afterthoughts and heavy-NP shift.
- [x] Add source notes, common mistakes and reciprocal links; register the page in the catalog and link it from both existing topic/focus guides.
- [x] Self-review source scope: De Rosa's typological examples are not presented as corpus frequency evidence because the analysed heritage-speaker written corpus contained no antitopics; Garassino is used as a Romance overview, not as a Portuguese-specific corpus study.

### 3. Reconcile the audit
- [x] Update both repeated crosswalk rows for 428 to `mapped — dedicated (draft)`.
- [x] Remove 428 from the active Partial register and recompute exact/qualified counts.
- [x] Append a dated adjudication note; active register contains **26 IDs** (14 exact `partial`, 12 qualified), with no 428 row; crosswalk reports 0 mapped-vs-Partial conflicts.

### 4. Verification
- [x] Exact source/test HEAD `bcf02c98f7486be54e73dd00448eab41a5b54bd3`: Reference QA [run 47399874938](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47399874938) passed typecheck, lint, `audit:content` and production build.
- [x] Exact source/test HEAD: Validate static site [run 47399874909](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47399874909) passed **281/281 tests**, typecheck, lint, static build, sitemap and artifact verification.
- [x] Keep PR #14 open and Draft; leave `main` untouched.

## Current disposition

Unit 428 is structurally mapped to the dedicated `right-dislocation` draft page. This is not claim-level or publication approval. The PR remains Draft and unmerged. Independent specialist review, broader corpus evidence for spontaneous interaction in PT-PT/PT-BR, and finer prosodic/structural analysis remain open.
