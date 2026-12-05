# Reference benchmarks and coverage reassessment — 2026-11-29

**Repository:** `ClippyFirst/Portuguese-Grammar`  
**Baseline branch:** `main`  
**Baseline commit:** `a0ddc6db8580aa93e8d14bcf1154d23d3788013b`  
**Audit work branch:** `audit/coverage-benchmark-2026-11-29`  
**Status:** initial evidence register and reassessment checkpoint; **not** a completion certificate.

## 1. Governing reference framework

Use a descriptive, multilingual benchmark rather than treating one learner syllabus as an exhaustive grammar:

- **Referencial Camões PLE**: https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple-2 — six-level pedagogical reference, useful for learner-facing grammatical, linguistic and pragmatic coverage. It is an open, selected and non-exhaustive inventory, not a complete reference grammar.
- **Gramática do Português** (Fundação Calouste Gulbenkian), Volumes I–III:
  - https://gulbenkian.pt/publications/gramatica-do-portugues-vol-i/
  - https://gulbenkian.pt/publications/gramatica-do-portugues-vol-ii/
  - https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/
  Use its descriptive coverage and treatment of European, Brazilian, Angolan and Mozambican varieties.
- **The Syntax of Portuguese** (Cambridge University Press) and **The Handbook of Portuguese Linguistics** for advanced syntax, null arguments, ellipsis, information structure and variation.
- **Modern Brazilian Portuguese Grammar: A Practical Guide** for learner-facing cross-checks, not as a universal authority for all Portuguese varieties.
- Repository's Undermind research workspace: https://app.undermind.ai/projects/951aec74-4da2-43cd-969c-7dea9b415062?path=%2FPortuguese%20grammar%20reference%20coverage%20for%20Ukrainian%20learners
- Ukrainian-L1 pedagogy research notes: https://app.undermind.ai/projects/951aec74-4da2-43cd-969c-7dea9b415062?path=%2FGrammar%20reference%20pedagogy%20for%20Ukrainian%20L1%20learners

## 2. Existing repository evidence

- `docs/CANONICAL-GRAMMAR-INVENTORY.md` defines 889 canonical coverage units and explicitly says this is an ontology, not a target of 889 separate URLs.
- The inventory requires each unit to have a defensible disposition; merely mentioning a concept in another article does not close it. Fallback does not count as reviewed coverage.
- The live `src/content/catalog.ts` contains 356 row entries but only 352 unique IDs. Four IDs occur twice: `null-direct-objects`, `null-oblique-objects`, `null-possessors`, and `vp-ellipsis`. These duplicates need reconciliation against their metadata and content ownership; do not assume they are harmless.
- The latest exact-main Reference QA log reports 83 page modules and 352 unique page IDs. A module count is not a count of canonical inventory units or verified topics.
- `src/content/generated-pages.ts` remains available as a fallback provider, but the latest exact-main audit reports `dedicated=345`, `generated-special=0`, `generated-generic=0`, `regional=7` across 352 effective catalog entries. Thus the current catalog has dedicated page providers for all 352 unique IDs; this is structural coverage, not claim-level verification. Generated fallback must never be counted as linguistically reviewed content.
- `docs/MASTER-GRAMMAR-AUDIT.md` identifies remaining scope risks including vocative, numerals, prosody/intonation, punctuation/discourse syntax, reported speech, subordinate clause subtypes and word formation. Re-check each against the 889-unit inventory and live content before treating it as still missing.
- Current Reference QA passed on exact main SHA `a0ddc6db8580aa93e8d14bcf1154d23d3788013b` (run 42074818903). The run log reports 83 modules, 352 page IDs, 352 effective catalog entries and 352 unique category/slug paths; its coverage model is `dedicated=345 generated-special=0 generated-generic=0 regional=7`. The Pages deployment workflow failed at `Configure GitHub Pages` after the static build and route verification steps succeeded; this is a Pages configuration blocker, not a grammar-content failure.
- No open pull requests were returned in the live repository check on 2026-11-29.

## 3. Required audit distinctions

For every inventory unit, record:
1. canonical catalog identity and owning article/module;
2. disposition: `dedicated`, `embedded`, `fallback-only`, `catalog-only`, `duplicate`, `out-of-scope`, or `needs-research`;
3. explicit evidence in the article (not a keyword mention);
4. reviewed examples, forms, exceptions and Ukrainian translations;
5. PT-PT / PT-BR / African variety / other scope, register and medium;
6. source locators for high-risk claims.

Do not treat a generated page, catalog entry, passing static audit or number of modules as proof of linguistic coverage.

## 4. First-pass priorities

1. Reconcile all 889 inventory units with the 356 catalog rows and current modules; expose hidden subtopics and avoid one-page-per-unit inflation.
2. Resolve the four duplicate catalog IDs, preserving any legitimate variety-/register-specific distinction through explicit typed metadata or separate canonical identities.
3. Audit the generated-vs-specialized content boundary and report the number of units that are dedicated, embedded, fallback-only, catalog-only or reviewed.
4. Prioritize personal infinitive, clitic placement, null subjects/objects, articles and determiners, subjunctive/future subjunctive, tense/aspect, preposition government, `se`, PT-PT/PT-BR progressive constructions and address forms.
5. Close numerals, vocative/interjections/exclamatives, prosody/intonation, punctuation, reported speech, subordinate-clause subtypes and word formation only where the live inventory-to-content crosswalk confirms a real gap.
6. Treat Ukrainian learner-error claims as evidence-sensitive; distinguish documented errors from transfer hypotheses.

## 5. Completion rule

Do not call the repository grammar-complete until all 889 inventory units have a documented disposition, duplicates are reconciled, fallback-only/catalog-only units are visible, high-risk claims and examples have source review, variety/register boundaries are accurate, and technical QA is separate from linguistic verification.

## 6. Audit references

- [Referencial Camões PLE](https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple-2)
- [Gramática do Português — Vol. I](https://gulbenkian.pt/publications/gramatica-do-portugues-vol-i/)
- [Gramática do Português — Vol. II](https://gulbenkian.pt/publications/gramatica-do-portugues-vol-ii/)
- [Gramática do Português — Vol. III](https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/)
- [Canonical grammar inventory](../CANONICAL-GRAMMAR-INVENTORY.md)
- [Content verification standard](../CONTENT-VERIFICATION.md)
- [Master grammar audit](../MASTER-GRAMMAR-AUDIT.md)
- [Undermind Portuguese coverage research](https://app.undermind.ai/projects/951aec74-4da2-43cd-969c-7dea9b415062?path=%2FPortuguese%20grammar%20reference%20coverage%20for%20Ukrainian%20learners)


## 7. Detailed finding — duplicate canonical catalog IDs

The 356-row `ROWS` block in `src/content/catalog.ts` contains 352 unique IDs. The following four IDs each occur twice:

| ID | First row | Second row | Conflict |
|---|---:|---:|---|
| `null-direct-objects` | line 18, category `syntax` | line 382, category `pronouns` | category ownership differs |
| `null-oblique-objects` | line 19, category `syntax` | line 383, category `syntax` | duplicate identity and metadata |
| `null-possessors` | line 20, category `syntax` | line 384, category `syntax` | duplicate identity and metadata |
| `vp-ellipsis` | line 21, category `syntax` | line 385, category `discourse` | category ownership differs |

This is not just a count discrepancy:
- `TOPIC_BY_ID = new Map(CATALOG.map(...))` silently retains only the last row for a repeated key.
- The canonical page loader iterates `TOPIC_BY_ID.values()`, so the earlier metadata row is not an independent canonical topic.
- The later `null-direct-objects` row changes the category from `syntax` to `pronouns`; the later `vp-ellipsis` row changes it from `syntax` to `discourse`.
- `scripts/content-audit.mjs` contains an explicit duplicate-ID assertion, but `package.json` wires `npm run audit:content` to `scripts/audit-grammar-content.mjs`, not to `content-audit.mjs`.
- `audit-grammar-content.mjs` stores catalog rows in a `Map`, overwriting duplicate IDs. It may report warnings for page metadata, but it does not fail specifically on duplicate catalog IDs.

Therefore the successful Reference QA run on the baseline SHA does not prove this invariant. Before editing, determine the intended single category and metadata for each ID, inspect all module definitions and related-topic references, then remove the redundant rows or assign distinct canonical IDs only if the concepts are genuinely different. Wire the strict duplicate check into the actual QA command and verify that the test fails on the current duplicate state and passes after the repair.

**Disposition:** confirmed structural defect; canonical ownership decision and code repair pending. No source content or catalog row was changed in this checkpoint.


## 8. Exact-main CI evidence — refine the fallback assessment

The full log for Reference QA run [42074818903](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/42074818903) was inspected. On exact baseline SHA `a0ddc6db8580aa93e8d14bcf1154d23d3788013b`, the audit printed:

```text
Coverage model: dedicated=345 generated-special=0 generated-generic=0 regional=7
Grammar content audit passed: 83 modules, 352 pages, 352 catalog entries, 352 unique category/slug paths.
```

This corrects the dated September audit's broad description of fallback use: the generated fallback layer exists, but the current effective catalog entries are not being served by generic fallback according to this run. The 889-unit ontology still requires an explicit unit-to-page/section crosswalk; 352 dedicated page IDs do not prove that all 889 units are substantively explained.

The same QA run did not execute `scripts/content-audit.mjs`; `package.json` wires `audit:content` only to `scripts/audit-grammar-content.mjs`. The former contains a hard duplicate-ID assertion. The latter converts catalog rows to a `Map`, which collapses duplicate IDs and reports 352 catalog entries. Thus the green run is compatible with the duplicate-ID defect and does not validate catalog uniqueness.

**Revised disposition:** dedicated structural page-provider coverage is stronger than the older audit implied; the 889-unit crosswalk and claim-level quality remain open, and the four duplicate catalog IDs remain a confirmed QA blind spot.


## 9. Canonical ontology-to-content crosswalk is still required

The live documentation tree contains the 889-unit `docs/CANONICAL-GRAMMAR-INVENTORY.md`, the catalog and content audits, and historical master/harmonization audits. I did not find a current dedicated matrix that assigns **each numbered inventory unit** to a canonical catalog ID and then to its owning page/section. The inventory itself says that each unit needs a disposition and that a mere mention does not close it.

This is the central remaining coverage task. The current audit's 352 unique catalog IDs and 352 effective page providers cannot be compared numerically with 889 ontology units as if they were the same grain. Build a crosswalk with at least:

| Field | Purpose |
|---|---|
| Inventory unit number and exact label | Stable source requirement |
| Catalog ID | Current canonical learner-facing identity |
| Owning page/module | Exact content location |
| Coverage mode | Dedicated / embedded / fallback / catalog-only / duplicate / out-of-scope |
| Evidence in content | Section or example that actually explains the unit |
| Review state | Draft / reviewed / source-verified / unresolved |
| Variety/register scope | PT-PT, PT-BR, African/national varieties, spoken/written and register |
| Next action | Keep / deepen / merge / split / add / research |

Do not force one-to-one mapping: several ontology units may share a canonical article, but every unit needs an explicit and defensible home. Conversely, one broad article must not be credited with every related unit unless it explains them.

**Disposition:** confirmed documentation/mapping gap; 889-unit crosswalk not yet constructed.


## 10. Duplicate catalog ID repair — implemented on audit branch

The four repeated rows were reconciled against the owning definitions in `src/content/pages/core-production-3.ts`:

| Canonical ID | Correct owner category | Why |
|---|---|---|
| `null-direct-objects` | `pronouns` | The dedicated page explicitly declares `category: "pronouns"`; the earlier catalog row incorrectly classified it as `syntax`. |
| `null-oblique-objects` | `syntax` | Both the dedicated page and canonical category agree on `syntax`. |
| `null-possessors` | `syntax` | The dedicated page and canonical category agree on `syntax`. |
| `vp-ellipsis` | `discourse` | The dedicated page explicitly declares `category: "discourse"`; the earlier catalog row incorrectly classified it as `syntax`. |

The catalog now contains one row per ID. The surviving rows retain the dedicated page's category, slug, titles and summary. Non-conflicting aliases and valid related-topic references from both former rows were consolidated; the obsolete/incorrect category variants were removed. No page body or grammar explanation was changed.

### Regression checks and QA wiring

- Added tests in `scripts/audit-grammar-content.test.mjs` for unique catalog IDs and the actual `audit:content` command contract.
- Updated `package.json` so `audit:content` runs `scripts/content-audit.mjs` (strict duplicate-ID check) before `scripts/audit-grammar-content.mjs` (richer page/content audit), joined with `&&`.
- All existing build/QA scripts already call `audit:content`, so the stricter check now gates those same entry points.

### Source-level verification on the audit branch

Fresh GitHub source reads after the changes report:
- catalog rows: **352**;
- unique catalog IDs: **352**;
- duplicate IDs: **0**;
- categories: **37**;
- `audit:content`: `node scripts/content-audit.mjs && node scripts/audit-grammar-content.mjs`;
- owning page categories match all four surviving catalog categories.

The two newly added regression assertions were evaluated against the pre-fix baseline and both failed as expected: the duplicate list was the four IDs above, and the old `audit:content` command omitted the strict checker. After the fix, the same assertions evaluate to the expected 352/352 unique state and exact command string.

**CI status (verified 2026-11-29):** the post-fix head commit `0d42dd0e82f64ee6bcb1df4edd4b44d72cb3abf6` passed both workflows:
- [Reference QA #46314883481](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46314883481) — success; `npm run audit:content` completed and reported 352 catalog topics, 352/352 effective coverage, 345 dedicated pages + 7 regional pages, and 352 unique category/slug paths.
- [Validate static site #46314883470](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46314883470) — success; typecheck, lint, `npm test`, build, sitemap generation and static artifact verification all passed. The new duplicate-ID and QA-wiring regression tests passed. The full test output reports 204 tests passed, 0 failed.
- Earlier static-validation failures on the first fix attempts were due to the regression test's malformed regular expression; the matcher was corrected and the final workflow above passed.
- GitHub PR [#14](https://github.com/ClippyFirst/Portuguese-Grammar/pull/14) remains **draft** and unmerged.


## 11. 889-unit inventory crosswalk started

The incremental [INVENTORY-CATALOG-CROSSWALK-2026-11-29.md](./INVENTORY-CATALOG-CROSSWALK-2026-11-29.md) now maps inventory sections A (units 1–25) and B (26–48) to candidate catalog IDs/pages. It explicitly separates dedicated, embedded and partial mappings and does not declare unverified topics missing. The first 48 units show why 352 catalog pages cannot be compared numerically with 889 inventory units: multiple inventory requirements are modules within broader pages, while some phrase-level and nominal distinctions remain only partially evidenced.

Next batches are C (articles/determiners/reference, 49–88) and D (adjectives/degree, 89–109), followed by the remaining inventory in order.


The crosswalk has since expanded through section C: units 1–88 (foundations, nouns, articles, determiners and reference) now have incremental dispositions in the same document. The counts are provisional structural mappings; the next pass must verify exact article sections and content closure.


The crosswalk has since expanded through section D: units 1–109 (foundations, nouns, articles/determiners/reference, adjectives/degree) now have incremental dispositions. The most visible remaining partial areas in this first 109-unit slice are phrase/constituent architecture, morphology terminology, anaphoric/cataphoric reference, some determiner scope distinctions, irregular comparative forms and analytic degree. These are audit questions, not final gap declarations.


### Crosswalk progress update — sections A–E (units 1–140)

The incremental crosswalk now covers:
- A. Foundations and grammatical architecture: 1–25
- B. Nouns and nominal morphology: 26–48
- C. Articles, determiners and reference: 49–88
- D. Adjectives and degree: 89–109
- E. Pronouns and pronominal reference: 110–140

Across these five sections, **92 units have a dedicated or plausible embedded candidate owner and 48 remain partial** pending exact section-level verification. These are structural audit dispositions, not 92 certified closures: candidate mappings still require evidence for explanations, forms, constraints, examples, Ukrainian contrast, variation/register and review status.

The pronoun pass found a particularly important distinction: a dedicated pronoun page can establish a topic's owner without closing related subtopics. For example, the inventory separately requires lhe vs o/a, reciprocal pronouns, subject vs object omission, emphatic forms, negative pronouns, o que and free relatives, and discourse-level pronoun reference. These remain partial until the relevant page bodies are checked directly.

**Next sequence:** continue with section F (clitics, 141–160), then G (numerals and quantitative expressions, 161–182), in inventory order. Do not convert partial rows to missing or closed solely from catalog titles or related links.


### Crosswalk progress update — section F (units 141–160)

The clitic pass extends the incremental crosswalk through unit 160. Across sections A–F (units 1–160), the current structural dispositions are **109 dedicated/plausible embedded candidate owners and 51 partial units**. The new section identifies dedicated owners for the clitic inventory, placement, proclisis/enclisis/mesoclisis, imperative, infinitive, gerund, combinations and PT-BR/PT-PT comparison. Partial items remain around relative-clause triggers, full trigger taxonomy, fused-clitic details and register within each variety. These figures remain provisional mappings, not claim-level closure counts.

**Next sequence:** section G, numerals and quantitative expressions (units 161–182).


### Crosswalk progress update — section G (units 161–182)

The numeral pass extends the incremental crosswalk through unit 182. Across sections A–G (units 1–182), the current structural dispositions are **119 dedicated/plausible embedded candidate owners and 63 partial units**. Section G contributes 10 candidate owners and 12 partial units.

The cardinal article contains substantive material on gender agreement, hundreds, `mil`, `milhão/milhões`, the PT-PT/PT-BR long/short scale contrast and approximate quantities. The ordinal and date/time articles also provide dedicated coverage. Remaining partial areas include multiplicative/fractional/collective numerals, decimals and percentages, durations, money and measurements, numerical ranges, and independent numeral phrases. These are not all confirmed gaps: some may be embedded in other modules, and require targeted article-body checks.

**Next sequence:** section H, prepositions and prepositional government (units 183–215). Maintain the distinction between a structural candidate owner and claim-level closure.


## 13. Inventory crosswalk update — section H (units 183–215)

The Portuguese crosswalk now extends through the preposition and government cluster, units 183–215. This batch contains 33 numbered units: 10 dedicated/plausible embedded candidate owners and 23 partial dispositions. These counts describe structural mapping, not certified content closure.

The live page modules show dedicated articles for the system overview and the major prepositions `a`, `de`, `em`, `por`, and `para`; `com` and `sem` share a substantive page; fixed prepositional locutions have a dedicated article; and verb government has a dedicated owner. Adjective government has a catalog owner but still needs a complete article-body check. Several other prepositions are named only in the generic overview, while spatial/temporal systems, noun government, preposition + infinitive selection and general meaning alternations remain partial.

Two source-inventory anomalies were recorded without modifying the canonical inventory:
- Units 191 and 198 both say `sobre`.
- Unit 199 lists `trás` as a preposition, although the inspected content does not establish it as an independent preposition rather than an adverb or part of `por trás de`.

The next inventory batch is section I, contractions and crase (unit 216 onward). The source inventory remains authoritative; do not silently renumber or rewrite it to improve mapping statistics.


## 14. Inventory crosswalk update — section I (units 216–233)

The Portuguese crosswalk now extends through contractions and crase, units 216–233. All 18 units have a dedicated or plausible embedded candidate owner in the current page modules. The contraction module covers the four obligatory preposition + definite-article paradigms, preposition + demonstrative forms and preposition + pronoun forms. The crase module separately covers the overview, obligatory environments, optional/prohibited cases and the masculine-substitution diagnostic.

The article bodies show substantial Ukrainian contrast and explicit PT-PT/PT-BR treatment. Important details include the distinction between article contractions and pronoun contractions, the article-conditioned use of personal/place names, and variety-/analysis-sensitive variation after até. This is strong structural alignment, but each rule and regional claim still requires claim-level source verification.

Cumulative Portuguese crosswalk progress: units 1–233, with **147 dedicated/plausible embedded candidate owners and 86 partial units**. These are structural dispositions, not verified closures. The next batch is section J, verbs and verbal morphology (units 234–265).


## 15. Inventory crosswalk update — section J (units 234–265)

The Portuguese crosswalk now extends through verbs and verbal morphology, units 234–265. This batch has 27 dedicated/plausible embedded candidate owners and 5 partial units. Strong candidate coverage includes the three regular conjugation classes, stem/spelling changes, irregular-verb overview, dedicated pages for ser/estar/ficar/ter/haver/pôr, ir/vir, modal and pronominal verbs, valency/government/argument structure, causatives, raising/control and verb-frame alternations.

The partial units are:
- suppletive paradigms as an explicit system;
- standalone paradigms for fazer and dizer;
- a full lexical-aspect classification and diagnostics;
- productive verbal morphology beyond a general affix overview.

Cumulative Portuguese structural crosswalk progress: units 1–265, with **174 dedicated/plausible embedded candidate owners and 91 partial units**. This remains a structural mapping, not a quality score or claim-level closure. Next is section K, tense and temporal interpretation (units 266–288).


## 16. Inventory crosswalk update — section K (units 266–288)

The Portuguese crosswalk now covers tense and temporal interpretation, units 266–288. This batch has 16 dedicated/plausible embedded candidate owners and 7 partial units. The core present, past, future, conditional, compound tense, tense/aspect and reported-speech paradigms have canonical pages. Partial work remains for present habitual/generic readings, discourse anchoring, anteriority/simultaneity/posteriority across constructions and tense interaction with temporal adverbials.

Cumulative Portuguese structural crosswalk progress: units 1–288, with **190 dedicated/plausible embedded candidate owners and 98 partial units**. The numbers describe structural mapping only, not claim-level closure. Next is section L, mood and modality (units 289–312); keep grammatical mood selection distinct from semantic modality and speech-act function.


## 17. Inventory crosswalk update — section L (units 289–312)

The Portuguese crosswalk now covers mood and modality, units 289–312. This batch has **19 dedicated/plausible embedded candidate owners and 5 partial units**. The strongest coverage is the simple and compound subjunctive paradigms, formation, assertion/non-assertion contrast, trigger logic, imperative forms and modal verbs. Partial areas are the standalone indicative overview, mood selection in relative clauses, independent subjunctive uses, systematic epistemic modality and the semantic range of volitional modality.

The audit distinguishes a grammatical mood from semantic modality and from imperative speech-act force. In particular, a page about modal verbs is not by itself a complete epistemic/deontic/volitional framework. Unit 310 is a plausible embedded mapping, not a certified closure.

Cumulative Portuguese structural crosswalk progress: units 1–312, with **209 dedicated/plausible embedded candidate owners and 103 partial units**. These are structural dispositions only, not claim-level closure. Next is section M, infinitive, gerund and participle (units 313–340).


## 18. Inventory crosswalk update — section M (units 313–340)

The Portuguese crosswalk now covers infinitive, gerund and participle, units 313–340. This batch has **25 dedicated/plausible embedded candidate owners and 3 partial units**. The strongest coverage is personal/impersonal infinitive, control vs raising, causative constructions, reduced infinitival/gerundial clauses, clitic placement, gerund formation and functions, progressive constructions, and irregular/double participles.

The partial areas are a unified infinitive overview, perception-verb infinitives as a construction family, and regular participle formation. Participle agreement is counted as an embedded candidate because the ser passive explicitly marks agreement with the patient and other pages provide adjacent resultative/nominal evidence; the complete interaction remains open for claim-level review.

A metadata/runtime caveat was also found: the catalog contains `infinitival-reduced-clauses`, `gerundial-reduced-clauses` and `modal-clauses`, but their production module marks them `status: draft`. The current loader selects catalog pages from all page modules without filtering that status. These entries are structurally present but need editorial-status reconciliation; no runtime code was changed.

Cumulative Portuguese structural crosswalk progress: units 1–340, with **234 dedicated/plausible embedded candidate owners and 106 partial units**. These are structural dispositions only, not claim-level closure. Next is section N, verbal periphrases and aspectual constructions (units 341–360).


## 19. Inventory crosswalk update — section N (units 341–360)

The Portuguese crosswalk now covers verbal periphrases and aspectual constructions, units 341–360. This batch has **18 dedicated/plausible embedded candidate owners and 2 partial units**. The strongest coverage is the aspect overview, inchoative and repetitive constructions, recent-past `acabar de`, `ir + infinitivo`, progressive structures, other-periphrases, obligation/intentional periphrases and modal verbs.

The main gap is terminative/cessative meaning, especially `deixar de`. A concrete catalog/page mismatch was also identified: the `comecar-a` catalog title advertises começar a / continuar a / deixar de, but its selected page body currently explains only começar a. The title is not evidence that the other two constructions are taught. No content or catalog code was changed.

Cumulative Portuguese structural crosswalk progress: units 1–360, with **252 dedicated/plausible embedded candidate owners and 108 partial units**. These are structural dispositions only, not claim-level closure. Next is section O, `se` and related constructions (units 361–373).


## 20. Inventory crosswalk update — section O (units 361–373)

The Portuguese crosswalk now covers `se` and related constructions, units 361–373. All **13** units have dedicated or plausible embedded candidate owners. The `se.ts` cluster explicitly distinguishes reflexive, reciprocal, pronominal, passive, impersonal and middle uses; the middle page also covers anticausative meaning, while the pronominal page includes lexicalised constructions. Dedicated pages cover passive/impersonal contrast and agreement diagnostics.

The overview and focused pages explicitly address Ukrainian `-ся` false equivalences and PT-PT/PT-BR clitic placement. These are structural mappings only; no unit is certified closed without claim-level review.

Cumulative Portuguese structural crosswalk progress: units 1–373, with **265 dedicated/plausible embedded candidate owners and 108 partial units**. These are structural dispositions only, not claim-level closure. Next is section P, negation (units 374–390).


## 21. Inventory crosswalk update — section P (units 374–390)

The Portuguese crosswalk now covers negation, units 374–390. This batch has **14 dedicated/plausible embedded candidate owners and 3 partial units**. Core sentence negation, negative concord, negative pronouns/adverbs, preverbal/postverbal placement, clitic proclisis and negation-related mood selection have clear owners.

Partial areas are constituent negation, contrastive focus/scope and the wider pragmatic range of negation (refusal, mitigation, disagreement and face-work). The four canonical negation pages provide strong core coverage but do not by themselves close every inventory unit.

Cumulative Portuguese structural crosswalk progress: units 1–390, with **279 dedicated/plausible embedded candidate owners and 111 partial units**. These are structural dispositions only, not claim-level closure. Next is section Q, questions and interrogatives (units 391–412).


## 22. Inventory crosswalk update — section Q (units 391–412)

The Portuguese crosswalk now covers questions and interrogatives, units 391–412. This batch has **20 dedicated/plausible embedded candidate owners and 2 partial units**. Strong coverage includes yes/no and wh-questions, interrogative pronouns, the four `porque) spellings, question word order, inversion, `é que) and PT-BR/PT-PT patterns.

Alternative questions and the pragmatic system of negative questions remain partial. Echo, rhetorical and intonation material is present in catalog-linked pages, but the relevant pages are marked `status: draft`; the current loader does not filter that status. Their structural presence should not be mistaken for editorial approval.

Cumulative Portuguese structural crosswalk progress: units 1–412, with **299 dedicated/plausible embedded candidate owners and 113 partial units**. These are structural dispositions only, not claim-level closure. Next is section R, sentence structure and syntax.


## 23. Inventory crosswalk update — section R (units 413–443)

The Portuguese crosswalk now covers sentence structure and syntax, units 413–443. This batch has **27 dedicated/plausible module-backed owners and 4 partial units**. Strong coverage includes SVO, subject placement, null subjects, direct/indirect objects, valency, argument vs adjunct, inversion, topicalization, clefts/pseudo-clefts, focus, information structure, causatives, raising/control, complex predicates, nominalisation, ellipsis and coordination/subordination.

Partial areas are predicative complements, right dislocation, constituency tests and attachment ambiguity. A source-level loader check also clarified that catalog rows without a page module fall back to a generic generated scaffold; the generator explicitly says this is not equivalent to a dedicated article. Such placeholders are not counted as substantive owners.

The cumulative total through unit 443 is **326 candidate owners and 117 partial**, but is provisional until earlier sections A–Q receive the same module-backed vs generated-fallback check. No code was changed. Next is section S, coordination (units 444–455).


## 24. Inventory crosswalk update — section S (units 444–455)

The Portuguese crosswalk now covers coordination, units 444–455. This batch has **10 dedicated/plausible module-backed owners and 2 partial units**. The strongest coverage is the coordination overview, additive/adversative/alternative conjunctions, explanatory/conclusive classes, coordinated clauses, agreement with coordinated subjects/nouns and discourse markers.

Partial areas are coordinated adjective structures and a systematic punctuation account for coordination. The coordinating page also explicitly warns that a coordinating conjunction does not mechanically determine subjunctive mood; preserve this distinction in later clause/mood mapping.

Cumulative structural crosswalk progress: units 1–455, with **336 candidate owners and 119 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section T, subordination and clause types.


## 25. Inventory crosswalk update — section T (units 456–482)

The Portuguese crosswalk now covers subordination and clause types, units 456–482. This batch has **24 dedicated/plausible module-backed owners and 3 partial units**. Strong coverage includes complement, causal, concessive, conditional, temporal, purpose, consecutive and comparative clauses; restrictive/explanatory relatives; and reduced infinitival, gerundial and participial clauses.

Subject clauses, predicative clauses and free relatives remain partial. Several advanced subordinate pages are substantive handwritten module-backed drafts (conformative, proportional, modal, locative, reduced-clause families, finite/non-finite contrast and subordinate punctuation). The loader selects them by catalog ID without filtering status, but their editorial state remains draft; they are not approved content.

Cumulative structural crosswalk progress: units 1–482, with **360 candidate owners and 122 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section U, relative constructions.


## 26. Inventory crosswalk update — section U (units 483–494)

The Portuguese crosswalk now covers relative constructions, units 483–494. This batch has **11 dedicated/plausible module-backed owners and 1 partial unit**. The strongest coverage is the main relative forms (que, quem, o qual, cujo, onde), o que, preposition + relative, formal pied-piping vs colloquial PT-BR preposition stranding, and restrictive/explanatory interpretation.

Relative-clause mood selection remains partial: the subjunctive pages mention non-specific antecedents and future relative readings, but a full selection system across specificity, polarity, relative type and temporal context was not found. The catalog-only relative-antecedent row is a generated scaffold and is not counted as a substantive owner.

Cumulative structural crosswalk progress: units 1–494, with **371 candidate owners and 123 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section V, passive, impersonal and existential constructions.


## 27. Inventory crosswalk update — section V (units 495–510)

The Portuguese crosswalk now covers passive, impersonal and existential constructions, units 495–510. This batch has **14 dedicated/plausible module-backed owners and 2 partial units**. Strong coverage includes ser passive, passive agent, passive/impersonal se contrast and agreement, existential haver/ter, temporal fazer, general impersonal constructions and resultative estar + participle.

Partial areas are por vs other agent expressions, a systematic meteorological-predicate inventory and é preciso/related impersonal necessity predicates. The existential page includes existe/existem in its scope, but its examples focus on há and colloquial Brazilian ter; full paradigms need claim-level verification.

Cumulative structural crosswalk progress: units 1–510, with **385 candidate owners and 125 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section W, agreement and concordance.


## 28. Inventory crosswalk update — section W (units 511–525)

The Portuguese crosswalk now covers agreement and concordance, units 511–525. All **15** units have dedicated or plausible embedded module-backed owners. Strong coverage includes noun/adjective and determiner agreement, subject–verb agreement, a gente, impersonal haver, passive se, participle agreement, collective nouns and semantic-vs-grammatical agreement.

The expanded `agreement-edge-cases` module is substantive but marked status: draft. Its content is a candidate owner, not editorial approval. Numeral agreement is embedded in cardinal/ordinal form pages; complex quantified NP edge cases still need claim-level review.

Cumulative structural crosswalk progress: units 1–525, with **400 candidate owners and 125 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section X, word formation and derivational morphology.


## 29. Inventory crosswalk update — section X (units 526–545)

The Portuguese crosswalk now covers word formation and derivational morphology, units 526–545. This batch has **15 dedicated/plausible module-backed owners and 5 partial units**. Strong coverage includes prefixation/suffixation, negative prefixes, nominalisation, evaluative suffixes, diminutives, augmentatives, -mente adverbs and compound nouns.

Partial areas are systematic adjectivisation, verbal derivation, compound adjectives, lexical compound verbs and lexicalisation. In particular, syntactic complex predicates are not evidence of lexical compound verbs, and a list of suffixes is not a complete account of productive word formation.

Cumulative structural crosswalk progress: units 1–545, with **415 candidate owners and 130 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section Y, spelling and orthography.


## 30. Inventory crosswalk update — sections X continued and Y (units 546–583)

The Portuguese crosswalk now extends through the full word-formation section and the phonetics/phonology/pronunciation section. Units 546–549 add **3 candidate owners and 1 partial**; units 550–583 add **17 candidate owners and 17 partial**.

The phonetics core has five module-backed pages: overview, vowels, nasal vowels, consonants and stress/prosody. Strong areas are phonetics-vs-phonology, open/closed e/o, nasal vowels/diphthongs, selected consonant contrasts, lexical stress and basic PT-BR/PT-PT differences. Major partial areas are allophone diagnostics, oral diphthongs/triphthongs/glides, full consonant inventory, syllable structure/syllabification, intonation, rhythm, connected speech, elision/linking, IPA and pronunciation lookup.

Cumulative structural crosswalk progress: units 1–583, with **435 candidate owners and 148 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section Z, orthography and punctuation.


## 31. Inventory crosswalk update — section Z (units 584–609)

The Portuguese crosswalk now covers orthography and punctuation, units 584–609. This batch has **19 dedicated/plausible module-backed owners and 7 partial units**. Strong coverage includes alphabet/letter names, grapheme-to-sound rules, core accentuation/diacritics, distinctive accents, capitalization, punctuation overview, comma/colon and punctuation with coordination, subordination and relative clauses.

Partial areas are semicolon, dash, quotation typography, parentheses/brackets, question/exclamation punctuation, ellipsis points and the interaction between punctuation and information structure. The accentuation-advanced and subordinate-clause-punctuation pages are substantive drafts, not reviewed/approved content.

Cumulative structural crosswalk progress: units 1–609, with **454 candidate owners and 155 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section AA, discourse and pragmatics.


## 32. Inventory crosswalk update — section Z continued (units 610–615)

The Portuguese crosswalk now includes the final orthographic units: direct-speech punctuation, hyphenation, word division, compound spelling, Acordo Ortográfico and PT-BR/PT-PT spelling variants. This batch has **4 candidate owners and 2 partial units**. The hyphenation page is substantive handwritten content but remains status: draft. Direct-speech punctuation and word division lack a systematic module-backed treatment.

Cumulative structural crosswalk progress: units 1–615, with **458 candidate owners and 157 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section AA, semantics and interpretation.


## 33. Inventory crosswalk update — section AA (units 616–648)

The Portuguese crosswalk now covers semantics and interpretation, units 616–648. This batch has **21 dedicated/plausible module-backed owners and 12 partial units**. Strong coverage includes tense/aspect, habituality and iteration, phase/resultative constructions, modality, definiteness/specificity/genericity, deixis, quantification and scope.

Partial areas are lexical aspect classes, event structure, states/activities/accomplishments/achievements, general termination, cataphora and semantic/structural/lexical ambiguity. Catalog-only rows such as specificity, discourse-reference and semantic-ambiguity are not counted as substantive owners unless a module-backed page supplies the explanation.

Cumulative structural crosswalk progress: units 1–648, with **479 candidate owners and 169 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section AB, pragmatics.


## 34. Inventory crosswalk update — section AB (units 649–674)

The Portuguese crosswalk now covers pragmatics, units 649–674. This batch has **22 dedicated/plausible module-backed owners and 4 partial units**. Strong coverage includes requests, commands, advice, invitations, permission/prohibition, politeness, directness, social distance, forms of address, pragmatic particles, contextual negation and diminutives.

Partial areas are offers, agreement/disagreement, refusal and a formal account of conversational implicature. The confirmation and particle pages provide useful but selective examples, not an exhaustive inventory.

Cumulative structural crosswalk progress: units 1–674, with **501 candidate owners and 173 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section AC, discourse and text.


## 35. Inventory crosswalk update — section AC (units 675–701)

The Portuguese crosswalk now covers discourse and text, units 675–701. This batch has **18 dedicated/plausible module-backed owners and 9 partial units**. Strong coverage includes topic/comment, theme/rheme, focus, given/new information, anaphoric cohesion, ellipsis, discourse markers, reported speech and tense/deixis/pronoun shifts.

Partial areas are paragraph-level cohesion, narrative/description/exposition/argumentation genres, academic/journalistic/spoken discourse conventions and general paraphrase/reformulation. Direct- and indirect-speech pages are substantive handwritten modules but remain status: draft.

Cumulative structural crosswalk progress: units 1–701, with **519 candidate owners and 182 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section AD, lexical grammar.


## 36. Inventory crosswalk update — section AD (units 702–718)

The Portuguese crosswalk now covers lexical grammar, units 702–718. This batch has **15 dedicated/plausible module-backed owners and 2 partial units**. Strong coverage includes verb–noun and adjective–noun collocations, verb/adjective government, fixed prepositional frames, support-verb examples, multiword expressions and Ukrainian false friends/calques.

Partial areas are lexical variation by register and region. A few collocation examples do not constitute a comprehensive collocation dictionary; the current pages provide a useful grammar-facing core.

Cumulative structural crosswalk progress: units 1–718, with **534 candidate owners and 184 partial units**, provisional pending module-backed recheck of sections A–Q. Next is section AE, variation, standards and registers.


## 37. Inventory crosswalk update — section AE (units 719–743)

The Portuguese crosswalk now covers variation, standards and registers, units 719–743. This batch has **24 dedicated/plausible module-backed owners and 1 partial unit**. Strong coverage includes pluricentric standards, PT-BR/PT-PT, Angola/Mozambique/other Lusophone overviews, address systems, clitic placement, progressive constructions, article use, pronunciation, spelling, agreement and register.

Lexical variation by region remains partial as a structured, source-scoped inventory. Several variation owners, notably agreement edge cases, remain status: draft; regional pages are evidence-scoped overviews rather than complete grammars of every national variety.

The structural crosswalk now reaches the final inventory unit **743/743**, with provisional totals of **558 candidate owners and 185 partial units**. This is not claim-level closure. Sections A–Q still require a module-backed/generated-fallback recheck before the totals can be treated as final. Next phase: audit those earlier sections, then validate claims, examples, sources, Ukrainian contrast, editorial status and QA.

## 18. Inventory crosswalk update — section M (units 313–340)

The Portuguese crosswalk now covers the infinitive, gerund and participle block (units 313–340): **23 dedicated/plausible embedded candidate owners and 5 partial units**. The strongest coverage is the personal/impersonal infinitive contrast, raising/control, causatives, prepositional infinitives, clitic placement, gerund formation and use, PT-BR/PT-PT progressive constructions, irregular/double participles, passive and resultative participles.

The partial areas are an integrated infinitive overview, a full infinitival-clause typology, the explicit ao + infinitivo construction, gerundial clause syntax and regular participle formation. The audit explicitly avoids inferring coverage of ao + infinitivo from the general preposition page, or regular participle formation from the short general participle page.

Cumulative Portuguese structural crosswalk progress: units 1–340, with **232 dedicated/plausible embedded candidate owners and 108 partial units**. These are structural dispositions only. Next is section N, voice and argument structure (units 341–368).

## 19. Inventory crosswalk update — section N (units 341–360)

The Portuguese crosswalk now covers verbal periphrases and aspectual constructions (units 341–360): **14 dedicated/plausible embedded candidate owners and 6 partial units**. Dedicated or embedded coverage is strongest for começar a, voltar a, acabar de (recent past), ir + infinitivo, the PT-BR/PT-PT progressive patterns, andar a, ficar a, vir a, estar para and haver de.

Partial areas include an integrated aspectual-periphrasis overview, continuative constructions (especially continuar a), terminative constructions (including deixar de), and the PT-BR ter que counterpart. The audit explicitly keeps acabar de's recent-past meaning separate from a general terminative aspect category. It also flags a possibly unresolved related-page reference to aspect-overview for a separate link-integrity check.

Cumulative Portuguese structural crosswalk progress: units 1–360, with **246 dedicated/plausible embedded candidate owners and 114 partial units**. These are structural dispositions only. Next is section O, se and related constructions (units 361–372).

## 20. Inventory crosswalk update — section O (units 361–373)

The Portuguese crosswalk now covers se and related constructions (units 361–373): **12 dedicated/plausible embedded candidate owners and 1 partial unit**. Dedicated pages cover reflexive, reciprocal, pronominal, passive, impersonal and middle se, as well as passive/impersonal agreement. The overview and focused pages also cover diagnostics and Ukrainian false-equivalent traps.

The only partial area is the semantic separation of middle and anticausative se: the existing page groups the labels and gives causative alternations, but does not fully establish whether the inventory intends distinct semantic classes. Conditional conjunction se is explicitly distinguished from the clitic system.

Cumulative Portuguese structural crosswalk progress: units 1–373, with **258 dedicated/plausible embedded candidate owners and 115 partial units**. These are structural dispositions only. Next is section P, negation (unit 374 onward).

## 21. Inventory crosswalk update — section P (units 374–390)

The Portuguese crosswalk now covers negation (units 374–390): **14 dedicated/plausible embedded candidate owners and 3 partial units**. Strong coverage includes sentence negation, negative concord, negative indefinites, preverbal/postverbal patterns, negative pronouns/adverbs, clitic placement and mood selection under negation.

Partial areas are constituent scope, a systematic contrastive-negation account and pragmatic/interactional uses beyond a brief correction example. The audit keeps negative concord distinct from logical cancellation and constituent negation distinct from sentence negation.

Cumulative Portuguese structural crosswalk progress: units 1–390, with **272 dedicated/plausible embedded candidate owners and 118 partial units**. These are structural dispositions only. Next is section Q, questions and interrogatives (units 391–412).

## 22. Inventory crosswalk update — section Q (units 391–412)

The Portuguese crosswalk now covers questions and interrogatives (units 391–412): **18 dedicated/plausible embedded candidate owners and 4 partial units**. Strong coverage includes yes/no and wh questions, interrogative pronouns, question word order, inversion, é que, por que orthographic forms and PT-BR/PT-PT patterns.

Partial areas are echo questions, alternative questions, rhetorical questions and a systematic question-intonation curriculum. The audit does not treat one negative-question example or a brief mention of intonation as proof of full pragmatic/phonological coverage.

Cumulative Portuguese structural crosswalk progress: units 1–412, with **290 dedicated/plausible embedded candidate owners and 122 partial units**. These are structural dispositions only. Next is section R, sentence structure and syntax (unit 413 onward).

## 23. Inventory crosswalk update — section R (units 413–443)

The Portuguese crosswalk now covers sentence structure and syntax (units 413–443): **27 dedicated/plausible embedded candidate owners and 4 partial units**. Strong coverage includes SVO, subject placement/pro-drop, object functions, valency, argument vs adjunct, inversion, topicalization, clefts, focus/information structure, causatives, raising/control, complex predicates, nominalization, ellipsis, coordination and subordination.

Partial areas are predicative complements as a syntactic class, right dislocation, a systematic inventory of constituent tests and structural ambiguity/attachment diagnostics. The audit explicitly avoids treating isolated omission/movement examples as proof of a complete constituency-test framework.

Cumulative Portuguese structural crosswalk progress: units 1–443, with **317 dedicated/plausible embedded candidate owners and 126 partial units**. These are structural dispositions only. Next is section S, coordination (units 444–455).

## 24. Inventory crosswalk update — section S (units 444–455)

The Portuguese crosswalk now covers coordination (units 444–455): **12 dedicated/plausible embedded candidate owners and 0 structurally partial units**. The dedicated conjunction page classifies additive, adversative, alternative, explanatory and conclusive coordination; other owners cover coordinated clauses, agreement, punctuation and discourse connectives.

This is a structural mapping result, not claim-level closure. Further depth checks remain for coordinated adjective phrases, complex noun phrases, agreement variants and punctuation in longer coordinated structures.

Cumulative Portuguese structural crosswalk progress: units 1–455, with **329 dedicated/plausible embedded candidate owners and 126 partial units**. Next is section T, subordination and clause types (unit 456 onward).

## 25. Inventory crosswalk update — section T (units 456–482)

The Portuguese crosswalk now covers subordination and clause types (units 456–482): **24 dedicated/plausible embedded candidate owners and 3 partial units**. The partial areas are subject clauses, predicative clauses and comparative clauses; the referenced comparative-clauses ID was not found in the inspected page modules.

Important editorial qualification: eight candidate owners in this section have status=draft (conformative, proportional, modal, locative and the reduced-clause overview/infinitive/gerund/participle pages). They are structural candidates, not published coverage or closure. The audit records the missing comparative-clauses target rather than treating a related-page link as an existing owner.

Cumulative Portuguese structural crosswalk progress: units 1–482, with **354 dedicated/plausible embedded candidate owners and 128 partial units**. These are structural dispositions only. Next is section U, relative constructions (units 483–494).

## 26. Inventory crosswalk update — section U (units 483–494)

The Portuguese crosswalk now covers relative constructions (units 483–494): **11 dedicated/plausible embedded candidate owners and 1 partial unit**. Dedicated coverage exists for que, quem, o qual, cujo and onde; embedded coverage includes o que, preposition + relative, pied-piping/stranding, restrictive vs explanatory interpretation, punctuation and antecedent selection.

The partial area is a systematic mood-selection framework across relative-clause types and antecedent classes. The audit also preserves the register distinction between formal PT pied-piping and colloquial PT-BR stranded-preposition patterns.

Cumulative Portuguese structural crosswalk progress: units 1–494, with **365 dedicated/plausible embedded candidate owners and 129 partial units**. These are structural dispositions only. Next is section V, passive, impersonal and existential constructions (unit 495 onward).

## 27. Inventory crosswalk update — section V (units 495–510)

The Portuguese crosswalk now covers passive, impersonal and existential constructions (units 495–510): **14 dedicated/plausible embedded candidate owners and 2 partial units**. Strong coverage includes ser passive, por-agent expression, passive/impersonal se, diagnostics, existential haver/ter, existir, temporal fazer, general impersonal predicates and resultative estar + participle.

Partial areas are agent expressions beyond por and a systematic inventory of meteorological predicates. The audit explicitly distinguishes eventive passive (ser + participle) from resultative state (estar + participle).

Cumulative Portuguese structural crosswalk progress: units 1–510, with **379 dedicated/plausible embedded candidate owners and 131 partial units**. These are structural dispositions only. Next is section W, agreement and concordance (units 511–525).

## 28. Inventory crosswalk update — section W (units 511–525)

The Portuguese crosswalk now covers agreement and concordance (units 511–525): **15 dedicated/plausible embedded candidate owners and 0 structurally partial units**. The candidate owners include nominal agreement, subject–verb agreement, determiner agreement, mixed-gender and coordinated-subject patterns, collective nouns, a gente, haver, se, numeral and participle agreement, and complex NP heads.

This is a structural mapping result, not claim-level closure. Further checks remain for predicative agreement, variation between formal and notional agreement, and participle agreement across compound, passive, adjectival and resultative environments.

Cumulative Portuguese structural crosswalk progress: units 1–525, with **394 dedicated/plausible embedded candidate owners and 131 partial units**. Next is section X, word formation and derivational morphology (unit 526 onward).

## 29. Inventory crosswalk update — section X (units 526–549)

The Portuguese crosswalk now covers word formation and derivational morphology (units 526–549): **19 dedicated/plausible embedded candidate owners and 5 partial units**. Strong coverage includes prefixation/suffixation, productive negative prefixes, evaluative suffixes, diminutives/augmentatives, nominalization, adjectival/verbal derivation, -mente adverbs, conversion, lexicalisation and orthographic assimilation.

Partial areas are compounding, compound nouns/adjectives/verbs and systematic neologism formation. The audit keeps derivation and compounding separate: productive affix patterns do not prove coverage of compound formation.

Cumulative Portuguese structural crosswalk progress: units 1–549, with **413 dedicated/plausible embedded candidate owners and 136 partial units**. These are structural dispositions only. Next is section Y, phonetics, phonology and pronunciation (unit 550 onward).

## 30. Inventory crosswalk update — section Y (units 550–583)

The Portuguese crosswalk now covers phonetics, phonology and pronunciation (units 550–583): **17 dedicated/plausible embedded candidate owners and 17 partial units**. Strongest coverage is vowel quality, broad unstressed-vowel reduction, nasal vowels/diphthongs, selected consonant contrasts, stress classes and selected PT-BR/PT-PT/regional pronunciation differences.

Partial areas include phoneme/allophone diagnostics, oral diphthongs, triphthongs, glides, the full consonant inventory, syllable structure/syllabification, prosody, intonation, rhythm, connected speech, phonetic elision/linking, IPA transcription, pronunciation lookup and unfamiliar-word decoding. The audit explicitly separates spelling-based reading rules from phonological inventory and connected-speech processes.

Cumulative Portuguese structural crosswalk progress: units 1–583, with **430 dedicated/plausible embedded candidate owners and 153 partial units**. These are structural dispositions only. Next is section Z, orthography and punctuation (units 584–615).

## 31. Inventory crosswalk update — section Z (units 584–615)

The Portuguese crosswalk now covers orthography and punctuation (units 584–615): **26 dedicated/plausible embedded candidate owners and 6 partial units**. Strong coverage includes alphabet, grapheme-sound rules, accentuation/diacritics, capitalization, core syntactic punctuation, AO90 and PT-BR/PT-PT spelling variants.

Partial areas are quotation marks, parentheses/brackets, question/exclamation mark conventions, ellipsis points, direct-speech punctuation and word division. Two candidate pages (advanced accentuation and hyphenation) are status=draft, so they are structural candidates rather than publication-ready coverage.

Cumulative Portuguese structural crosswalk progress: units 1–615, with **456 dedicated/plausible embedded candidate owners and 159 partial units**. These are structural dispositions only. Next is section AA, semantics and interpretation (unit 616 onward).

## 32. Inventory crosswalk update — section AA (units 616–648)

The Portuguese crosswalk now covers semantics and interpretation (units 616–648): **19 dedicated/plausible embedded candidate owners and 14 partial units**. Strong coverage includes tense/aspect, habituality, iteration, inception, resultatives, modality, definiteness, specificity, genericity, deixis, anaphora, quantification and scope.

Partial areas include lexical aspect classes/event structure, states/activities/accomplishments/achievements, continuation/termination, evidential interpretation, cataphora and a general semantic/structural/lexical ambiguity framework. The audit does not treat examples of perfective/imperfective tense or local polysemy as evidence of a complete event-structure or ambiguity system.

Cumulative Portuguese structural crosswalk progress: units 1–648, with **475 dedicated/plausible embedded candidate owners and 173 partial units**. These are structural dispositions only. Next is section AB, pragmatics (unit 649 onward).

## 33. Inventory crosswalk update — section AB (units 649–674)

The Portuguese crosswalk now covers pragmatics (units 649–674): **19 dedicated/plausible embedded candidate owners and 7 partial units**. Strong coverage includes speech acts, requests, commands, advice, invitations, permission/prohibition, correction, politeness, directness, social distance, forms of address, pragmatic particles, tense/mood functions, diminutives and register.

Partial areas are offers, agreement/disagreement, confirmation, refusal, hedging, pragmatic uses of negation and conversational implicature. The audit does not treat a general speech-act page as proof that each interactional act has been taught with its own forms and response sequences.

Cumulative Portuguese structural crosswalk progress: units 1–674, with **494 dedicated/plausible embedded candidate owners and 180 partial units**. These are structural dispositions only. Next is section AC, discourse and text (units 675–701).

## 34. Inventory crosswalk update — section AC (units 675–701)

The Portuguese crosswalk now covers discourse and text (units 675–701): **19 dedicated/plausible embedded candidate owners and 8 partial units**. Strong published coverage includes discourse overview, topic/comment, focus, given/new information, contrastive focus, anaphoric/lexical cohesion, textual reference, ellipsis, discourse markers and sequencing.

Partial areas include paragraph-level cohesion, narrative/description/exposition/argumentation genres, academic/journalistic prose and spoken-discourse organization. Six candidate owners for direct/indirect/reported speech, deictic/pronoun shift and paraphrase depend on draft-status pages; they are not publication-ready coverage.

Cumulative Portuguese structural crosswalk progress: units 1–701, with **513 dedicated/plausible embedded candidate owners and 188 partial units**. These are structural dispositions only. Next is section AD, lexical grammar (unit 702 onward).

## 35. Inventory crosswalk update — section AD (units 702–718)

The Portuguese crosswalk now covers lexical grammar (units 702–718): **14 dedicated/plausible embedded candidate owners and 3 partial units**. Strong coverage includes collocations, verb–noun and adjective–noun patterns, verb/adjective government, fixed prepositional frames, lexicalised constructions, support/light verbs, false friends and register/region-sensitive lexical choice.

Partial areas are the broader multiword-expression taxonomy, formulaic sequences and an explicit lexical-calque framework. The audit distinguishes collocations from idioms and formulaic sequences rather than treating the former as a complete phraseology curriculum.

Cumulative Portuguese structural crosswalk progress: units 1–718, with **527 dedicated/plausible embedded candidate owners and 191 partial units**. These are structural dispositions only. Next is section AE, variation, standards and registers (units 719–743).

## 36. Inventory crosswalk update — section AE (units 719–743)

The Portuguese crosswalk now covers variation, standards and registers (units 719–743): **19 dedicated/plausible embedded candidate owners and 6 partial units**. Strong coverage includes pluricentric Portuguese, PT-BR/PT-PT, Angola, Mozambique, other Lusophone varieties, normative vs descriptive variation, frequency, register, address systems, clitic placement, progressive constructions, article use, spelling and syntax.

Partial areas include broader social variation, systematic spoken/written comparison, comprehensive regional pronunciation, agreement variation, discourse-pragmatic variation and a consistent claim-level evidence/provenance system for regional assertions. Regional pages correctly caution against unsupported generalizations; illustrative examples are not automatically evidence of unique national norms.

Cumulative Portuguese structural crosswalk progress: units 1–743, with **546 dedicated/plausible embedded candidate owners and 197 partial units**. These are structural dispositions only. Next is section AF, contrastive Ukrainian learner needs and transfer (unit 744 onward).

## 37. Inventory crosswalk update — section AF (units 744–781)

The Portuguese crosswalk now covers adverbs and adverbial locutions (units 744–781): **36 dedicated/plausible embedded candidate owners and 2 partial units**. Strong coverage includes adverb classes, degree, position, scope, -mente formation, sentence/epistemic/evaluative/connective functions and interrogative/relative/negative adverbs.

Partial areas are adverbial modification of noun phrases and adverbial register variation. Eight candidate owners depend on review/draft pages (time/manner/locutions and scope/sentence/epistemic/connective/-mente deep dives), so they are not publication-ready closure.

Cumulative Portuguese structural crosswalk progress: units 1–781, with **582 dedicated/plausible embedded candidate owners and 199 partial units**. These are structural dispositions only. Next is section AG, conjunctions and connective expressions (units 782–813).


## 38. Inventory crosswalk update — section AG (units 782–813)

The Portuguese crosswalk now covers conjunctions and connective expressions (units 782–813): **15 dedicated/plausible embedded candidate owners and 17 partial units**. Structural owners exist for coordinating/subordinating conjunctions and the main causal, temporal, conditional, concessive, purpose, comparative and consecutive clause families.

The most important unresolved issue is taxonomic: the coordinating overview groups some connective adverbs with conjunctions. Modern syntactic diagnostics distinguish fixed-position conjunctions from mobile connective adverbs such as porém, contudo, todavia, portanto and por isso. Explanatory/conclusive coordination also has competing traditional and modern analyses. Correlative patterns, asyndetic coordination, multi-member coordination, fixed locutions and conjunction-specific Ukrainian false equivalents remain partial.

Four candidate owners (conformative, proportional, modal and locative clauses) and the subordinate-clause punctuation page are explicitly draft-status. They must not be counted as reviewed/published closure.

Cumulative Portuguese structural crosswalk progress: units 1–813, with **597 dedicated/plausible embedded candidate owners and 216 partial units**. These are structural dispositions only, not claim-level closure. Next is section AH, interjections and exclamative expressions (units 814–830).

Sources for the section-level reassessment include Ciberdúvidas on [conjunctions and connective adverbs](https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/conjuncoes-correlativas-conjuncoes-subordinativas-e-adverbios-conectivos/38273), [conclusive coordination vs consecutive subordination](https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/coordenadas-explicativas-e-subordinadas-consecutivas/35035), and [correlative nem... nem](https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/coordenacao-correlativa-nem-nem/38821).


## 39. Inventory crosswalk update — section AH (units 814–830)

The Portuguese crosswalk now covers interjections and exclamative expressions (units 814–830): **0 reviewed/published structural closures and 17 partial units**. A draft interjections page contains a definition and isolated examples for reactions, attention-getting and greetings; a separate draft exclamatives page covers que/como constructions. Focused exclamative word-order and sentence-type/intonation owners are also draft-status.

The remaining gaps are not simply a lack of examples. The reference still needs clear boundaries between primary and secondary interjections, interjections and pragmatic particles, and interjections and ordinary lexical items used interjectionally. Functional coverage is sparse for fear, agreement/disagreement, hesitation, discourse management, vocative combinations, farewell formulas, interjectional locutions, punctuation and Ukrainian false equivalents.

Cumulative Portuguese structural crosswalk progress: units 1–830, with **597 dedicated/plausible embedded candidate owners and 233 partial units**. These are structural dispositions only. Next is section AI, sentence types, polarity and illocutionary force (units 831–853).


## 40. Inventory crosswalk update — section AI (units 831–853)

The Portuguese crosswalk now covers sentence types, polarity and illocutionary force (units 831–853): **4 dedicated/plausible embedded published owners and 19 partial units**. The strongest published coverage is the declarative baseline, yes/no and wh-interrogatives, imperative paradigms and sentence negation.

Most advanced distinctions remain unresolved. Focused pages for exclamatives, rhetorical questions, imperative softening, sentence type vs speech act/intonation/punctuation, illocutionary force and grammaticalisation are draft-status; the minimal-answer page is review-status. Catalog candidates for question tags, biased polar questions, echo questions and some marked sentence types were not matched to a reviewed page body in the inspected modules.

Cumulative Portuguese structural crosswalk progress: units 1–853, with **601 dedicated/plausible embedded candidate owners and 252 partial units**. These are structural dispositions only. Next is section AJ, advanced discourse and information-structure constructions (units 854–889).


## 41. Inventory crosswalk update — section AJ (units 854–863)

Section AJ adds phrase-internal and discourse structures. One unit (ellipsis types) has a plausible embedded published owner; nine remain partial. Existing adjective/adverb position, noun formation, information-structure and direct-speech pages do not constitute full phrase-structure, apposition, adjective-complement or free-indirect-discourse coverage.

Cumulative Portuguese structural progress: units 1–863, with **602 dedicated/plausible embedded candidate owners and 261 partial units**. These are structural dispositions only.

## 42. Inventory crosswalk update — section AK (units 864–875)

Section AK adds prepositional locutions and marked syntactic/rhetorical patterns. The published compound-prepositions page is a dedicated owner for unit 864, with stable frames, complement patterns and examples. Unit 865 remains partial because the page does not provide a systematic account of lexicalisation/compositionality and syntactic status. The remaining rhetorical figures (pleonasm, hyperbaton/anastrophe, prolepsis, anacoluthon, syllepsis, asyndeton, polysyndeton and syntactic anaphora) are not closed by adjacent word-order, agreement or cohesion material.

Cumulative Portuguese structural progress: units 1–875, with **603 dedicated/plausible embedded candidate owners and 272 partial units**. These are structural dispositions only.

## 43. Inventory crosswalk update — section AL (units 876–889)

Section AL completes the 889-unit structural pass. Only the published discourse-markers page is counted as a dedicated/plausible embedded owner in this batch. Null direct/oblique objects, null possessors, VP ellipsis, bare nominals and PT-BR topic-subject constructions have substantive dedicated bodies in `core-production-3.ts`, but all are draft-status. Emphatic affirmation, biased polar questions, definite/indefinite/expletive null subjects and secondary stress also have substantive but draft-status candidate pages. Minimal answers have two candidate bodies with different editorial statuses (one review, one draft); reconcile before closure.

Final cumulative structural crosswalk: **889/889 units inspected; 604 dedicated/plausible embedded candidate owners; 285 partial units**. This is a completed structural mapping pass, not full claim-level linguistic verification, editorial approval or publication readiness.


## 44. Content-quality follow-ups — section AL and personal infinitive (2026-11-30)

- PR #16 refines four substantive but draft-status pages (null direct objects, null prepositional arguments, null possessors, VP ellipsis). It addresses terminology, argument/adjunct and construction boundaries, PT-BR/PT-PT caution, and examples that previously illustrated gapping rather than VP ellipsis. Exact-head Reference QA passed.
- PR #17 fixes a concrete paradigm/example contradiction in the personal-infinitive page and adds Infopédia and Ciberdúvidas source locators. Exact-head Reference QA passed.
- PR #15 corrects the `começar a` catalog/body mismatch, but the content coverage of `continuar a` and `deixar de` remains a distinct gap.

These changes do not change article statuses or close the remaining structural/claim-level gaps. All three follow-ups are draft and unmerged; human linguistic review and route/render verification remain required.



---

## Live refresh — 2026-11-30, exact-head QA and dependency audit

### Current PR state

All seven PRs remain open, draft and unmerged. Every PR has zero submitted reviews and zero inline review threads.

| PR | Base SHA | Current head SHA | Exact-HEAD workflow evidence | Dependency / disposition |
|---|---|---|---|---|
| [#14](https://github.com/ClippyFirst/Portuguese-Grammar/pull/14) | `main` `a0ddc6db8580aa93e8d14bcf1154d23d3788013b` | `68d0516a5d3eeb54aed2c607819597799cedacc2` | Reference QA success; Validate static site success | Audit/canonical-ID repair base |
| [#15](https://github.com/ClippyFirst/Portuguese-Grammar/pull/15) | #14 `68d0516a5d3eeb54aed2c607819597799cedacc2` | `56efb0287c63e64bda35afbff2199e3a924a3061` | Reference QA success | Catalog title now matches the `começar a` page; `continuar a` and `deixar de` remain distinct content gaps |
| [#16](https://github.com/ClippyFirst/Portuguese-Grammar/pull/16) | #14 `68d0516a5d3eeb54aed2c607819597799cedacc2` | `0b86c7db68b7893a0e3e9147f0fed6bb257bf563` | Reference QA success | Four draft pages refined; no publication-status change |
| [#17](https://github.com/ClippyFirst/Portuguese-Grammar/pull/17) | #14 `68d0516a5d3eeb54aed2c607819597799cedacc2` | `ed53eca8a78a7605f68eeb53b0503ff57a8f893c` | Reference QA success | Personal-infinitive contrast corrected; no publication-status change |
| [#18](https://github.com/ClippyFirst/Portuguese-Grammar/pull/18) | PR metadata still records `4c6e6f7866db9e446366a47033eb1eb7b50f09e7`; current #14 base is `68d0516a5d3eeb54aed2c607819597799cedacc2` | `6ddb4b16073edfe8dff85434aae929dec41eed8a` | Reference QA success | Compare against current #14 head: diverged, 1 commit ahead / 3 behind; synchronize before integration |
| [#19](https://github.com/ClippyFirst/Portuguese-Grammar/pull/19) | PR metadata still records `4c6e6f7866db9e446366a47033eb1eb7b50f09e7`; current #14 base is `68d0516a5d3eeb54aed2c607819597799cedacc2` | `6e577ec154f9217f988be99f216bdf1f1077043a` | Reference QA success | Compare against current #14 head: diverged, 2 commits ahead / 3 behind; synchronize before integration |
| [#20](https://github.com/ClippyFirst/Portuguese-Grammar/pull/20) | #14 `68d0516a5d3eeb54aed2c607819597799cedacc2` | `2854cb060509288a00f86299750b3e6ece6a46f5` | Reference QA success | Latest `se` overview proclisis-trigger precision pass |

All seven currently report mergeable, but #18 and #19 are demonstrably behind/diverged from the current audit base. Treat them as requiring synchronization even though GitHub's mergeability flag is true. No synchronization or merge was performed. No Validate static site run was returned for PRs #15–#20 on their exact current heads; do not infer it from PR #14's run.

### Structural coverage and editorial limits

- The 889-unit inventory crosswalk is complete as a **structural mapping pass**: 604 dedicated/plausible embedded candidate owners and 285 partial units.
- The catalog repair leaves 352 catalog entries with 352 unique IDs; strict duplicate-ID regression coverage is now wired into the content audit. Exact-head PR #14 QA passed both Reference QA and Validate static site.
- The 285 partial units remain open; some candidate owners are draft or review status and cannot be counted as reviewed/published closure.
- PRs #16–#20 are bounded content corrections/refinements. They do not close the 285 partial units, do not certify the entire corpus and do not justify raising draft pages to verified.
- PR #15 resolves the title/body mismatch for `começar a`; it does not add substantive coverage for `continuar a` or `deixar de`.

### Next audit actions

1. Synchronize PRs #18 and #19 with the current #14 base, then rerun their exact-head QA and recheck the diff for unintended changes.
2. Continue claim-level review of the highest-risk partial units, starting with clitic placement/`se`, subjunctive and null arguments/ellipsis; keep PT-PT, PT-BR and African varieties explicitly scoped.
3. Resolve draft/review dependencies and the duplicate minimal-answer candidates before counting those units as reviewed.
4. Keep all PRs draft and unmerged until human linguistic review, route/render checks and release gates are complete.


---

## 2026-12-04 follow-up — syntactic and rhetorical construction figures (units 866–875)

- Strengthened the existing canonical draft page `syntactic-rhetorical-figures` in `src/content/pages/syntax.ts`; the page was already module-backed. Added the ordinary postverbal-subject counterexample `Chegou ontem a encomenda`, a pleonastic-redundancy example, and an explicit distinction between asyndeton and the broader relation of parataxis. Tightened the syntax-first diagnostic before stylistic interpretation.
- Units **866, 867, 868, 870, 872, 873 and 875** now map to this dedicated draft owner. The page distinguishes pleonasm from regular topic–clitic doubling; marked hyperbaton/anastrophe from ordinary word order; anacoluthon from left dislocation; and asyndeton from polysyndeton/parataxis.
- **869 remains Partial**: `prolepsis/prolepse` is terminologically unstable across syntactic and narrative-rhetorical descriptions. The existing topicalization guide avoids claiming a separate syntactic construction without specialist reconciliation.
- Added a regression test against the canonical page in `syntax.ts`. A temporary duplicate page copy in `syntax-advanced.ts` was removed after exact-head content audit caught the duplicate ID; the audit now reports duplicate owner filenames for easier diagnosis.
- Structural coverage for the 143-unit Partial-family set increases from **130/143 (90.9%) to 137/143 (95.8%)**. **6** Partial-family IDs remain: 198, 320, 583, 830, 869 and 888. The full crosswalk remains 1,320 rows / 889 unique inventory IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts.
- The canonical guide remains `draft`; no editorial status was upgraded. These are structural mappings, not claim-level validation, specialist approval or publication readiness. Exact-head Reference QA and static-site validation must pass before treating this batch as verified.


## 2026-12-04 follow-up — secondary stress (unit 888)

- Expanded the existing `stress-phonology` page in `src/content/pages/phonetics.ts`; no new page or catalog ID was created.
- The page now distinguishes secondary prominence from primary lexical stress and orthographic accent, and scopes the rhythmic pattern across varieties: Major (2026) for PT-BR; Abaurre & Galves (1998) for comparative PT-BR/PT-PT variation; and Vigário & Martínez-Paricio (2024) for the limits of rhythmic secondary stress in current PT-PT speech.
- Unit **888** now maps to the existing embedded draft owner. The page is explicitly `draft`; acoustic, style-specific and claim-level specialist review remain open.
- Added a regression test for the variety distinction and source locators. Exact-head Reference QA and static-site validation passed on `df4d127`; the static workflow completed 294/294 tests, build, sitemap generation and artifact verification.
- Structural coverage of the 143-unit Partial-family worklist rises from **137/143 (95.8%) to 138/143 (96.5%)**; **5** remain Partial: 198, 320, 583, 830 and 869 (3 exact `partial`, 2 qualified).


## 2026-12-04 follow-up — infinitival clauses (unit 320)

- Expanded the existing `infinitival-reduced-clauses` page in `src/content/pages/subordinate-production-4.ts`; no duplicate page or catalog ID was created.
- Added a function-based typology of argument/nominal infinitival clauses (subject, object and selected complements) and adverbial infinitival clauses (purpose, time, cause, concession, condition and manner).
- Added subject-relation diagnostics for shared/controlled subjects vs independently expressed subjects with the personal infinitive; distinguished purpose `para + infinitivo` from verbal-complement `pedir para + infinitivo`; and compared infinitival with finite/subjunctive alternatives.
- Added Bick, *Portuguese Syntax*, §7.2.1, and Silvano & Cunha (2020) on completive/final infinitives with `para` in European Portuguese. A regression test checks the core typology and contrasts.
- Unit **320** now maps to a dedicated draft owner. The page remains `draft`; claim-level verification and specialist review remain open.
- Exact-head Reference QA and static-site validation passed on source HEAD `e75f8e3`; static validation completed **295/295 tests**, build, sitemap generation and artifact verification.
- Structural coverage of the 143-unit Partial-family worklist rises from **138/143 (96.5%) to 139/143 (97.2%)**; **4** remain Partial: 198, 583, 830 and 869 (2 exact `partial`, 2 qualified).


## 2026-12-04 follow-up — interjections and prolepsis (units 830 and 869)

- Expanded the existing `interjections` page in `src/content/pages/fundamentals-production.ts` with a Ukrainian–Portuguese function-based equivalence matrix, register/variety caveats, and a predicted-transfer risk ledger. **Unit 830 remains Partial** because these are explicitly hypotheses, not observed learner errors; empirical learner evidence or a documented learner-error corpus is still required.
- Expanded the existing `syntactic-rhetorical-figures` page in `src/content/pages/syntax.ts` to distinguish syntactic prolepsis/anticipation, narrative prolepsis and rhetorical pre-emption. The syntactic use is documented as a traditional label for fronting a constituent from a subordinate clause into a preceding clause/topic-comment structure; the page contrasts it with anacoluthon.
- Added sources: Kleppa (2020), Müller (2024) and Infopédia for prolepsis; Ciberdúvidas, Dudka (2010) and Só Português for interjection functions and variety/register caveats.
- Added regression tests for the interjection matrix and the three-way prolepsis distinction. Exact-head Reference QA and static-site validation passed on source/test HEAD `2c02db8`: **297/297 tests**, typecheck, lint, content audit, production build, sitemap and artifact verification.
- Unit **869** now maps to a dedicated draft owner. Unit **830** remains Partial. Structural coverage rises from **139/143 (97.2%) to 140/143 (97.9%)**; **3** remain Partial: 198, 583 and 830 (1 exact `partial`, 2 qualified).


## 2026-12-05 adjudication — duplicate inventory label (unit 198)

- Compared `docs/CANONICAL-GRAMMAR-INVENTORY.md` on `main`, at the audit baseline `a0ddc6db8580aa93e8d14bcf1154d23d3788013b`, and on the audit branch. All three contain the same consecutive inventory sequence: 191 `sobre`, 192 `entre`, 193 `até`, 194 `desde`, 195 `contra`, 196 `perante`, 197 `sob`, 198 `sobre`, 199 `trás`.
- Unit 198 is therefore a source-level duplicate label, not a newly discovered grammatical sense. No evidence in the canonical inventory or current owner page identifies a different intended preposition for 198.
- **Disposition:** retain the canonical inventory byte-for-byte; do not renumber or silently replace the label. In the crosswalk, unit 198 is now a `cross-link` alias to unit 191, with an explicit note that it does not require an independent article. The existing `prep-other` page remains the sole content owner.
- This resolves the inventory-accounting anomaly without claiming a new grammatical concept. The 889 numbered IDs remain traceable; the two IDs 191/198 refer to one repeated label. The 199 `trás` classification remains a separate terminology question and is not silently folded into this decision.
- Partial-family disposition: **141/143 accounted for (98.6%)**, with **2 genuine Partial items remaining: 583 and 830**. Unit 198 is removed from the active Partial list as an adjudicated duplicate alias, not counted as a new page closure. Historical snapshots above are retained as dated records.
- No grammar content page, catalog entry or source-inventory line was changed in this adjudication. This is a crosswalk/governance correction only.


## 2026-12-05 follow-up — regional audio corpus access (unit 583)

- Refined the evidence gap: usable audio corpora do exist; the remaining gap is token-level retrieval and provenance, not a lack of audio resources.
- Added AD-CLUP as a key PT-PT source. Veloso & Martins (2013) describe 141 collected dialect samples, 69 publicly exposed samples at that time, with audio, narrow phonetic/orthographic transcription, maps and speaker/geographic metadata. Their 2012 inter-judge study lists 20 actual short audio stimuli (about 3 seconds each) for schwa deletion, rhotics, intervocalic stops and final-syllable devoicing, and reports seven trained transcribers' judgements. The paper gives the lexical strings but not stable per-stimulus file URIs.
- Added CORAA NURC-SP (21 audio files with aligned multilevel transcripts, 1971–1977, CC BY-NC-ND) and Perfil Sociolinguístico da Fala Bracarense (90 hours of aligned spontaneous speech around Braga; WAV/EXB download route; CC BY-NC-ND).
- Retained PORTULAN Spoken Portuguese as a multi-variety aligned audio source and PALMA as a contemporary African-variety corpus/search resource; the page now distinguishes direct audio access from transcript/search access and records licence limitations.
- Expanded the learner-facing audio matrix and added regression assertions for the resource links and the unresolved clip-URI requirement.
- **Unit 583 remains Partial.** Next evidence task: inspect the public AD-CLUP archive and the relevant downloadable corpus packages, map each target to an exact sample ID/file and timecode, verify speaker/region/context metadata and licensing, and attach stable source links. No filenames or timestamps are inferred.
- Structural totals remain **141/143 (98.6%)**; genuine Partial items remain **583 and 830**.


### Unit 583 — AD-CLUP sample index and phenomenon atlas located (2026-12-05)

- The live AD-CLUP archive exposes a public sample index at `https://cl.up.pt/arquivo/arquivo/indice.html`, with numbered sample pages and location labels.
- The archive also publishes a phenomenon table (`https://cl.up.pt/arquivo/como/tabela_fenomenos.pdf`) and detailed descriptions (`https://cl.up.pt/arquivo/arquivo/fenomenostexto.pdf`). Its 2013 methodology paper says each public sample page includes WAV, sociodemographic metadata, orthographic/phonetic/aligned transcription, maps and a linguistic description.
- This means stable sample IDs and per-sample audio pages exist. The unresolved task is to join the 20 stimulus phrases listed in the 2012 inter-judge study to the exact archive sample IDs and within-recording timecodes, then check speaker/region metadata. The poster itself gives phrases but no archive IDs; no mapping has been invented.
- The canonical draft and regression test now link/assert the index, phenomenon atlas and methodology paper. Unit 583 remains Partial until the phrase-to-sample join and specialist review are completed.


## 2026-12-05 follow-up — learner evidence for interjections (unit 830)

- Added two relevant empirical studies to the canonical interjections page, while preserving the distinction between learner use, comprehension difficulty and actual error.
- Gomes & Silva (2014) report two interjection occurrences in a written intensification dialogue produced by six C1 learners, including the example “Umm! Só de pensar nisso babo-me toda!”. Their overall conclusion is that attenuation/intensification mechanisms were used correctly and effectively; this does not document a false-equivalent error.
- Duarte & Carvalho (2018) analyze 14 informal-conversation transcripts and questionnaires from 164 PLE learners. One Ukrainian-L1 learner was in classroom group B. The study lists interjection “ai” at the start of reported speech as a comprehension obstacle, but does not attribute a misused interjection to the Ukrainian participant. The marked incorrect uses of “pronto” and “tipo” concern discourse markers, not interjections.
- Added both source records and a learner-evidence note to the interjections page; extended regression tests to require the exact caveats and source links.
- **Unit 830 remains Partial:** empirical data now establish learner production and comprehension relevance, but no confirmed Ukrainian–Portuguese interjection false-equivalence error has been documented. A reproducible corpus query or learner-error dataset with contextual tokens and L1 metadata is still needed.
- Structural totals remain **141/143 (98.6%)**; genuine Partial items remain **583 and 830**.


### Unit 830 — direct COPLE2 Ukrainian-L1 transcript inspection (2026-12-05)

- COPLE2's public spoken directory lists 12 XML transcripts; Mendes et al. (2016) report 24 spoken informants, including two Ukrainian-L1 learners. The corresponding records are `ua006_md001.xml` and `es062-CU_ua008.xml`.
- Inspected turn-level XML: `who="ua006"` and `who="ua008"` identify the Ukrainian participants; utterances carry start/end times and link to WAV audio.
- Observed `ah`, `hum`, `hã?` and `eh pá` in their turns, with contexts/times added to the canonical page. Examples are compatible with turn opening, hesitation, clarification and colloquial discourse; none is a defensible interjection error.
- A corpus-wide CQL query for `[form="ai"]` returned 12 matches, none in the two Ukrainian-L1 transcript files. The transcript markup also encodes some forms in a vocalization-description tier, so the two XML files were checked directly rather than relying only on lexical CQL.
- The empirical sample is only two learners and cannot establish a population-wide absence of errors. **Unit 830 remains Partial** until a specific erroneous Ukrainian–Portuguese interjection mapping is observed in a larger sample or documented error dataset.
- Structural totals remain **141/143 (98.6%)**; genuine Partial items remain **583 and 830**.


### Unit 583 — public AD-CLUP sample geography quantified (2026-12-05)

- The live public index contains 69 sample entries across 17 locality labels.
- Counts: Porto 18, Braga 10, Viseu 6, Aveiro 6, Lisboa 5, Viana do Castelo 4, Vila Real/Bragança/Faro 3 each, Leiria/Coimbra/Funchal 2 each, and São Miguel/Ribeira Brava/Porto Santo/Portalegre/Terceira 1 each.
- 63/69 entries (91.3%) are mainland localities; 6/69 (8.7%) are island localities. Porto and Braga alone account for 28/69 (40.6%); the four largest localities account for 40/69 (58.0%).
- The archive index warns that some entries are read testimonies and locality precision varies. Therefore this distribution is descriptive of the public sample index, not a representative dialect survey.
- Added the locality table and regression assertions to the draft. The target-stimulus-to-sample-ID/timecode join is still missing; Partial remains.


## 2026-12-06 focused completion pass — units 583 and 830

- **583:** reconciled the crosswalk against the canonical regional pronunciation page and official AD-CLUP transcript records. The confirmed count is **14/20 exact phrase-level matches**, including stimulus #7 `arreligiosa` in sample 38; four phrase stimuli remain unmatched (#4, #6, #9, #10), two one-word matches remain ambiguous (#16/#17), and all 20 audio offsets remain unresolved. Updated the repeated crosswalk rows so they no longer contradict the 14-match page evidence. Unit 583 remains Partial because source-clip IDs/timecodes and specialist acoustic verification are not published in the IJA paper/poster or available in the inspected public transcript set.
- **830:** added Marques (2015), a Universidade de Lisboa dissertation describing ten semi-structured interviews, including five group-II participants who explicitly identified Ukrainian as their mother tongue. Available excerpts include `ã: claro` and `pois` from E2.1; these are hesitation/response markers, not primary interjections or errors. Full transcript PDFs are stated to be on an accompanying CD and were not available in the web copy; no audio/timecodes were inferred. This supplements the two time-aligned COPLE2 Ukrainian-L1 speakers and the separately qualified Caltabiano (2024) interviews. No Ukrainian–Portuguese false-equivalence misuse is established. Unit 830 remains Partial because the specific target error is not evidenced and the page remains draft.
- Both units now have updated canonical-page/source coverage, regression assertions and crosswalk/register decisions. This is substantive content and evidence completion, **not** permission to falsify the remaining Partial dispositions. Exact-HEAD CI is required after these changes.


## 2026-12-06 final primary-source verification — units 583 and 830

- **583:** inspected the original 2012 SLE poster directly. Its Table 1 labels 1–20 are experimental stimulus numbers (five each for schwa, rhotics, intervocalic stops and final devoicing), not AD-CLUP archive sample IDs. It identifies each stimulus by a short word/phrase (e.g. #6 “e estava tudo revoltado”, #9 “quando isto encerra”), and reports seven judges' IPA decisions and consensus. The poster/paper do not provide the source recording IDs or within-recording offsets. Cross-matching against official archive orthographic transcripts therefore supports 14 exact phrase matches, but cannot legitimately manufacture the remaining source IDs or timecodes. Four phrase matches remain unconfirmed and two one-word occurrences are ambiguous. **583 remains Partial for a demonstrable provenance gap**, not because the stimulus list or IJA outcomes are unknown.
- **830:** located the open official repository bitstream for Marques (2015), Appendix 4 “Dados das entrevistas do Grupo II”: [PDF](https://repositorio.ulisboa.pt/bitstream/10451/18458/13/ulfl183092_tm_Anexo%204-%20dados%20do%20grupo%20II.pdf). This corrects the earlier statement that all transcript material was confined to a CD. The appendix table explicitly labels E2.1–E2.5 as Ukrainian L1 and publishes thematic transcript excerpts from all five. Inspected examples: E2.2 “oh minha querida”, “oh marido”, “ã: ah todos dias”, “hum hum”; E2.5 “ah não”. “ai aqui tem muito...” is the quoted bus passenger's speech, and “ah, já vou” is reported speech by friends; neither is an utterance by the Ukrainian-L1 interviewees. The appendix is a selected thematic transcript, not a complete continuous transcript/audio set, and has no timecodes. The Ukrainian-L1 learner examples are contextually plausible vocative, response, backchannel and hesitation uses; no false-equivalence misuse is demonstrated. **830 remains Partial for the narrower target-error claim**, not for lack of accessible L1-confirmed speech evidence.
- Updated the canonical page, linked the open appendix, expanded regression tests, corrected unit-830 crosswalk evidence and appended this correction to the Partial register. Exact-HEAD CI must pass before claiming validation.
