# Implementation plan — constituent diagnostics and attachment ambiguity

**Date:** 2026-12-04  
**Branch:** `audit/coverage-benchmark-2026-11-29`

## Work completed

1. Added two regression tests in `scripts/audit-grammar-content.test.mjs` for unit 442 and unit 443.
2. TDD RED on test-only HEAD `bfe2e45141910e5a4f1f74968c4c62eb5c8990bb`: 281/283 passed; the two new assertions failed at the missing constituent diagnostics and missing attachment analysis. Validate static site run [47409395097](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47409395097). Reference QA run [47409395617](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47409395617) passed.
3. Expanded `phrase-constituents` in `src/content/pages/fundamentals.ts` with substitution, movement, coordination, clefting and question-answer diagnostics, examples and explicit cautions.
4. Expanded existing `ambiguity-diagnostics` in `src/content/pages/semantics.ts` with verbal vs nominal PP attachment parses, coordination ambiguity, a relative-clause repair, context/prosody caveats and a cross-link to the constituent guide.
5. Reconciled both repeated crosswalk rows for each unit to `mapped — dedicated (draft)`.
6. Removed 442 and 443 from the active Partial register and recomputed progress to 119/143 (83.2%), 24 IDs remaining (12 exact and 12 qualified).

## Self-review and limitations

- No new content page or catalog entry was necessary.
- Unit 443 reuses `ambiguity-diagnostics`, which also supports unit 646; the two inventory units are related but not identical. The general semantic/structural map and specific PP attachment lesson remain clearly separated.
- Constituent tests are not exceptionless: movement, clefting and question-answer patterns can be restricted by information structure, construction type and prosody. The text presents them as converging diagnostics rather than mechanical proof.
- PT-BR/PT-PT-specific frequency claims are not made; examples illustrate syntactic structures shared across the varieties.
- Both pages remain draft. Independent specialist review, source verification and publication readiness are still open.

## Verification

- [ ] Validate static site green on final HEAD.
- [ ] Reference QA green on final HEAD.
- [ ] Recheck repeated-row counts and Partial register after final commit.
