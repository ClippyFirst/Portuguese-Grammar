# Portuguese Grammar Repository Completion Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Bring Portuguese-Grammar to an evidence-backed, structurally complete, region-aware, and technically verified reference state for Ukrainian-speaking learners.

**Architecture:** Keep the current Portuguese page/catalog architecture and stable routes. Integrate the duplicate-ID/strict-QA audit branch with the focused content corrections, finish the 889-unit crosswalk, then audit remaining partial units, regional accuracy, and user-facing release quality.

**Tech Stack:** TypeScript, Markdown content modules, Node.js, repository Reference QA, static-site validation, GitHub Actions.

**Spec:** PR #14 audit/coverage benchmark and the repository's current content/catalog standards.

## Global Constraints

- Preserve canonical catalog identities and stable page paths.
- Do not infer linguistic correctness from structural mapping or green CI.
- Distinguish PT-PT and PT-BR explicitly wherever their grammar or usage differs.
- Do not treat every partial inventory unit as a missing article; it may be embedded content, depth, evidence, or navigation.
- Keep draft/review statuses conservative and evidence-based.
- Use specialist grammar/dictionary sources for contested claims and examples.
- Do not merge, close, retarget, or publish PRs without explicit approval.
- Verify the exact final HEAD of every integration branch with both required workflows.

## Review Focus

- A catalog can have unique IDs while page content remains shallow or semantically mis-scoped.
- PRs can be green on old base commits while the current audit branch has moved.
- PT-PT proclisis and PT-BR proclisis are not governed by one identical trigger list.
- A form can be valid in one variety but wrong in another or in the stated construction.
- A successful static build does not prove live routing, accessibility, or deployment.

---

### Task 1: Consolidate PR #14–20 on one current integration branch

**Files:** catalog, page modules, tests, audit/crosswalk documents.

- [x] Reconcile exact current PR #14 head with the older base SHAs of #15–20; the six focused diffs were confirmed independent and replayed onto the current #14 head.
- [x] Port #15 catalog metadata correction, #16 null-argument/ellipsis refinements, #17 personal-infinitive correction, #18 clitic-placement sources, #19 future-subjunctive examples, and #20 proclisis-trigger precision onto one branch based on the current #14 head.
- [x] Preserve each PR's focused scope; apply only the six changed files, with a one-row catalog patch for #15.
- [x] Add/retain regression tests for unique catalog IDs and the corrected linguistic examples; add a connective-syntax regression test for AG.
- [x] Run Reference QA and Validate static site on the exact final integrated HEAD `46b3d43b8c669317d54d300cc5bb50562de6241b`; both workflows passed.
- [ ] Keep the original PRs open/draft until the integration result is reviewed; do not merge or close them.

### Task 2: Complete the 889-unit structural crosswalk

**Files:** PR #14 audit/crosswalk and catalog mapping.

- [x] Reconcile all 889 benchmark units with the current 352 catalog entries and current page owners.
- [x] Continue from the next unreviewed section after AG; verify section boundaries and unit counts.
- [x] Give each unit a disposition: dedicated, embedded, partial, absent, duplicate, out of scope, or research required.
- [ ] Resolve the **current 58 Partial-family units** by distinguishing missing claims from insufficient depth, examples, source evidence, inventory anomalies, draft/review status, or navigation.
- [ ] Verify the reverse mapping so every content page has a justified canonical/support/deprecated disposition.
- [ ] Do not claim completion from the 889/889 structural mapping alone.

### Task 3: Complete high-risk claim-level review

**Files:** content modules and evidence/claim audit.

- [ ] Verify null direct objects, null prepositional arguments, null possessors, and VP ellipsis with explicit antecedent/context examples.
- [ ] Verify `vermos` vs `virmos`, personal infinitive, future subjunctive, and irregular paradigms.
- [ ] Verify PT-PT `vemo-nos` and the -mos + -nos → -mo-nos rule with direct sources.
- [ ] Verify PT-PT proclisis triggers and keep PT-BR's broader distribution distinct.
- [ ] Review `se` constructions, clitic placement in complex predicates, mesoclisis, and agreement.
- [ ] Review `ser/estar`, `ter/haver`, tense/aspect, subjunctive, personal `a`, articles, and high-impact Ukrainian translations.
- [ ] For every correction, record the exact claim, source locator, variety, decision, and remaining uncertainty.

### Task 4: Complete corpus and catalog disposition

**Files:** `src/content/catalog.ts`, content modules, audit scripts.

- [ ] Re-count all current modules, page definitions, catalog rows, IDs, and generated routes from the live branch.
- [ ] Verify the old September audit finding of 132 missing topics is obsolete or still applicable; do not reuse it without a fresh count.
- [ ] Classify any fallback, draft, stub, or short page against its advertised scope.
- [ ] Remove filler-generation behavior or replace it with evidence-backed generation only; never emit identical placeholder grammar pages.
- [ ] Verify every catalog link and related-topic link resolves to a real page.
- [ ] Enforce unique IDs, unique paths, and justified reverse mapping in strict QA.

### Task 5: Complete PT-PT/PT-BR variation review

**Files:** regional metadata, clitic/verb/pronoun/tense content, source ledger.

- [ ] Audit all material claims for the variety they actually describe.
- [ ] Review clitic placement, proclisis/enclisis/mesoclisis, pronoun systems, null arguments, progressive constructions, tense/aspect, and address forms.
- [ ] Avoid presenting PT-PT as a universal baseline or PT-BR as one uniform variety.
- [ ] Distinguish normative recommendations, frequency, register, region, and speaker variation.
- [ ] Keep unresolved evidence gaps visible.

### Task 6: Complete technical, browser, accessibility, and SEO QA

**Files:** QA scripts, build workflows, routes, navigation, generated artifacts.

- [ ] Verify current npm scripts and exact-HEAD Reference QA plus Validate static site.
- [ ] Check generated sitemap, routes, canonical URLs, and search/index artifacts.
- [ ] Test home, category listings, comparison pages, key grammar articles, complex tables, and cross-links.
- [ ] Test mobile/desktop, keyboard, focus, zoom 200%, accessible names, contrast, and reduced motion.
- [ ] Record browser/version, viewport, URL, date, result, and defects; keep the gate open if browser access is unavailable.

### Task 7: Final review and release readiness

- [ ] Re-check PR dependencies, base/head, review state, and exact-head CI.
- [ ] Perform whole-branch review; fix Critical/Important findings with RED→GREEN tests.
- [ ] Record deferred minors and unresolved linguistic/source limitations.
- [ ] Prepare a release-readiness report.
- [ ] Ask for explicit merge/publish approval; do not merge or deploy before it.


## Progress record — 2026-12-01: structural crosswalk verified

The live PR #14 head `56009a27ca4950620fffc2396cdb6d004dc94d12` contains the complete section-by-section crosswalk in `docs/audits/current/INVENTORY-CATALOG-CROSSWALK-2026-11-29.md`. Its sections A–AL account for all 889 inventory units and assign each a structural disposition. The cumulative result is 604 dedicated/plausible embedded candidate owners and 285 partial units. The catalog baseline is 352 entries with 352 unique IDs.

The first three structural-mapping subtasks above are therefore checked. The 285 partial units have **not** been resolved; reverse mapping of every content page has **not** been independently verified; and the crosswalk is not claim-level linguistic validation or publication approval. Those items remain open.

Exact-head technical evidence for PR #14 at `56009a27ca4950620fffc2396cdb6d004dc94d12`:
- Reference QA: [run 46519202081](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46519202081) — success.
- Validate static site: [run 46519202141](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46519202141) — success.

PR #14 remains open and draft. No branch synchronization, merge, close, or change to `main` was performed.


## Progress record — 2026-12-01: first foundations partial-resolution batch

Reviewed inventory units 2, 3 and 8 against the actual page bodies on the live audit branch. The crosswalk now records why each remains partial and the precise content needed: (2) explicit lexeme/grammatical-word/word-form distinction; (3) a unified lemma–stem–inflectional-ending analysis; (8) a phrase/constituent framework with heads, nesting and diagnostics. Existing pages are relevant but do not establish those claims. No catalog IDs or article statuses were changed. This is one bounded batch under Task 2; the 285-partial resolution checkbox remains open.

Evidence: `parts-of-speech` and `sentence-basics` in `src/content/pages/fundamentals.ts`; `word-formation-affixes` in `src/content/pages/word-formation.ts`; `valency-overview` in `src/content/pages/valency.ts`. Crosswalk commit: `6e13dc6cf3845b17756b753615d304ee26e11edc`. Both required workflows passed on the then-current exact PR #14 HEAD `5ab30b58a059f569265edb7094e23d04b5c08db0`: [Reference QA run 46598533535](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46598533535) and [Validate static site run 46598533823](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46598533823).


## Progress record — 2026-12-01: morphology units 4–5

Added a page-body explanation to `word-formation-affixes` defining morpheme and distinguishing derivation from inflection. The examples contrast same-lexeme forms (`casa → casas`, `falo → falamos`) with new lexemes (`feliz → infeliz`, `formar → formação`), and flag allomorphy/opaque segmentation. Updated crosswalk units 4 and 5 accordingly; the 285-partial-unit parent item remains open. A regression test was introduced first and failed on the pre-change content (Validate static site run 46601512698, Test step: missing morpheme definition). Subsequent typecheck caught a misplaced test-driven content insertion; that was corrected and a duplicate removed. The final content/test HEAD `a3a80720fc43553f740667d15c51b6f38ddbc97a` passed both required workflows: [Reference QA 46602306898](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46602306898) and [Validate static site 46602306895](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46602306895).


## Progress record — 2026-12-01: grammatical-category unit 6 audit

Completed one bounded Task 2 source audit for inventory unit 6. Compared the live `gender-number-person` and `verb-system` owners with the distributed tense, aspect, mood and agreement topics. The former explicitly explains gender, number and person (including semantic vs grammatical person for `você`); the `verb-system` overview is only a brief orientation, while tense/mood/progressive and agreement material is distributed among specialist pages. No unified map relates nominal categories, verbal categories and agreement, so unit 6 remains partial. The inventory's reference to case-like relations must not be misread as a Portuguese nominal case paradigm: grammatical relations are mainly expressed through syntax, prepositions and clitics. No article body, catalog ID or review status was changed. Crosswalk update: `5563fe6ae37136e5b6dedf0a77af99d4a82cf7f2`.


## Progress record — 2026-12-01: phrase/constituent unit 8 source-tree audit

Completed one bounded Task 2 audit of inventory unit 8 against the live `fundamentals.ts` and `valency.ts` owners. `sentence-basics` describes clause functions and SVO order; `parts-of-speech` notes a nominal word chain; `valency-overview` and `argument-vs-adjunct` distinguish predicate arguments from freer modifiers. None supplies a phrase/constituent definition, head/dependent architecture, nested NP/VP/PP bracketing, or constituent diagnostics. The gap is therefore structural, not simply a missing noun/verb/preposition article. Keep unit 8 partial. Smallest adequate content follow-up: one phrase/constituent overview with bracketed examples, head/dependent labels and qualified diagnostics, while preserving the distinction between phrase category, clause function and valency. Crosswalk update: `2389b2f8fa932e2a9de1a51d59adb8c067ad6fd7`.


## Progress record — 2026-12-01: inventory unit 27 gender vs natural sex audit

Inspected the live `common-epicene` and `professions-gender` page owners in `src/content/pages/nouns.ts`. They show common-gender forms (`o/a estudante`, `o/a artista`) and paired profession forms, but do not explicitly distinguish grammatical gender as an agreement class from the sex/gender of the referent, nor explain epicene nouns whose grammatical gender remains fixed regardless of referent sex. Unit 27 therefore remains partial. The crosswalk now records the exact omission and the smallest adequate content follow-up; no article, catalog ID, or review status was changed. This is a structural/content-depth audit, not a claim that all Portuguese gender usage has been verified.


**Progress record (2026-12-01):** Completed one bounded Task 2 page-body audit for inventory unit 29 (gender of borrowed nouns). Live `noun-gender` and `gender-vs-ukrainian` owners cover grammatical gender, agreement and Ukrainian contrasts, but not loanword gender assignment/adaptation. Unit 29 remains partial; next content follow-up should explain sourced assignment tendencies and lexical exceptions without inventing a universal ending rule. Crosswalk updated; no page, catalog ID or status changed.


**Progress record (2026-12-01):** Completed a bounded Task 2 depth audit of inventory unit 28 (gender of professions and personal nouns). The live pages provide paired `professor/professora`, common-gender `estudante`, and `médica`, and warn against a universal suffix rule. They do not yet establish contemporary distribution, institutional style preferences or regional/register variation. Keep mapped — dedicated/embedded, with depth review open. Crosswalk updated; no article or catalog ID changed.


**Progress record (2026-12-01):** Completed one bounded Task 2 page-body audit for inventory unit 30 (gender of proper names). The live `articles-proper-names` page covers gender/agreement of personal names and nicknames; `articles-geography` gives fixed gender and agreement for toponyms. These are real embedded owners, but the material is framed mainly around article use and does not form a unified account of lexical gender, referent gender and agreement across proper-name classes. Unit 30 remains partial; the crosswalk records the precise boundary and smallest follow-up. No article, catalog ID or status changed.


**Progress record (2026-12-01):** Completed one bounded depth check for inventory unit 31 (Portuguese gender vs Ukrainian). The dedicated contrast page states the central mismatch principle but illustrates it with only `o problema` and `a foto`; `agreement-na` supplies the useful error `uma problema séria` → `um problema sério`. Unit 31 remains mapped/dedicated for topic presence, with representative false-equivalence coverage still open. No article, ID or status changed.

## Progress record — 2026-12-01: noun-number units 32–41

Completed a bounded Task 2 body audit of units 32–41 against the live noun-number, plural-formation, -ão-plurals and irregular-plurals owners. Units 32–37 have dedicated or explicit embedded coverage for number, regular plural patterns, consonant-final patterns, -ão subclasses and irregular plural formation. Units 38, 40 and 41 remain partial: stem alternation lacks a systematic subclass explanation, and singularia tantum/pluralia tantum are not explicitly taught. The unit 39 example-placement defect has since been corrected and protected by a regression test. Findings and the direct dictionary locator are recorded in `INVENTORY-CATALOG-CROSSWALK-2026-11-29.md`. No content, ID or review status changed.

## Implementation record — 2026-12-01: correct Portuguese `crise → crises`

Moved `crise → crises` into the regular vowel-final plural examples and removed it from the invariant-form examples in both `noun-number` and `irregular-plurals`. Added a regression test that checks the correct section and asserts that neither invariant section contains `crise`. The test was first run RED (205 passed, 1 expected failure) and then passed after the content correction. Exact-head Reference QA and static validation both passed on implementation commit `8131821` (run IDs 46653543834 and 46653543887). Unit 39 is now closed for this issue; units 38, 40 and 41 remain partial.


## Progress record — 2026-12-01: noun-number units 38–41

Completed one bounded Task 2 page-body audit. The live owners contain examples for stem alternation, invariant spelling and plural-only lexical forms, but units 38–41 remain partial for the reasons recorded in `docs/audits/current/INVENTORY-CATALOG-CROSSWALK-2026-11-29.md`. No content, catalog ID or review status changed.


## Progress record — 2026-12-01: inventory unit 43 collective nouns

The live `agreement-special` page already contains real but narrow collective-noun coverage: `a maioria` and `um grupo` with singular formal vs plural notional agreement. It does not teach the semantic noun class or its lexical/contextual range. Unit 43 remains partial; no new page or catalog identity was added. See `docs/audits/current/INVENTORY-CATALOG-CROSSWALK-2026-11-29.md`.


## Progress record — 2026-12-01: noun classes and multi-noun phrases (units 45–48)

Completed a bounded live-body audit of units 45, 46 and 48. Unit 45 remains partial: the proper-name article page teaches article distribution, not the general proper/common noun-class distinction. Unit 46 has a substantive dedicated compound-nouns owner with structure-sensitive plural patterns. Unit 48 remains partial: compound morphology does not teach syntactic multi-noun phrases (coordination, apposition, noun complements or stacked nominal groups). Unit 47 was not reclassified. Evidence and scope boundaries are recorded in `INVENTORY-CATALOG-CROSSWALK-2026-11-29.md`. No content, catalog ID or review status changed.


## Progress record — 2026-12-02: inventory units 44 and 47

Added a dedicated `nouns/abstract-nouns` page for inventory unit 44 and registered it in the canonical catalog. It defines abstract vs concrete reference, distinguishes qualities/states/feelings/processes/events/concepts/relations, explains why abstractness does not determine countability, and cross-links to the existing `articles/abstract-nouns` page. That existing article remains the separate owner for article selection; the two scopes are not conflated. The new page remains `draft`.

Expanded the existing `agreement-na` page for unit 47 into an integrated nominal-agreement map: noun gender/number vs dependent determiner/adjective forms; mixed-noun agreement; pronoun reference as a separate anaphoric relation; and the boundary between internal NP agreement and subject–verb agreement. Existing specialist pages retain detailed determiner, adjective and noun-number paradigms.

Added regression tests for both inventory units in `scripts/noun-inventory-44-47.test.mjs`. The crosswalk rows now identify the explicit owners and remaining review limits. This is one bounded content batch, not closure of all 285 partial units or linguistic sign-off. Exact-head Reference QA and Validate static site for the final integrated HEAD remain pending.


**Verification record — 2026-12-02:** The regression suite was first run RED on test-only commit `8cb3eaaab8805eacc61d49a4ba1347e7ba3d50ba` (Validate static site run 363): the three new checks failed because unit 44 had no dedicated semantic owner/catalog row and unit 47 lacked the integrated agreement explanation. After implementing the page, catalog entry, cross-links and agreement expansion, the exact integrated HEAD `b560f469c9823f5ba5c1a761c1b91087895d384c` passed both workflows: [Validate static site run 377](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46891862731) and [Reference QA run 552](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46891862804). The static workflow's typecheck, lint, test, build, sitemap generation and artifact verification all succeeded. The new abstract-nouns page remains `draft`; no review-status promotion, merge, `main` update or publication occurred.


## Progress record — 2026-12-02: PR consolidation and AG content refinement

The current PR #14 branch was advanced from its prior HEAD `9f6ed0a76c35ded73755efd6debe67596d73ed7d` by six focused commits carrying the content diffs from PRs #15–20. The integration preserved the newer PR #14 audit baseline and applied only the six changed files; the `comecar-a` metadata was patched as a single catalog row rather than copying the stale full catalog. The consolidated changes are on `audit/coverage-benchmark-2026-11-29`; `main` remains untouched. Exact-head Reference QA passed on the first integrated commit `b920c16babd32e45b72ed30f615de147baefdec4`, while Validate static site was still running at the time of this record. A subsequent AG content refinement and regression test advanced the branch again; both workflows must be checked on that final HEAD before the integration is called verified.

The 889-unit crosswalk already contained section AG (units 782–813) and a source-backed review of the adversative and conclusive connective sets. The next work therefore was not to repeat the structural map, but to repair the learner-facing `coordinating` article: distinguish `mas` from mobile connective adverbs, add matched positional examples, scope `pois`, and remove an invalid explanatory example. Units 788–790 and 802 remain partial pending broader claim-level validation; the change does not mark them closed. Next section: AH (units 814–830).


**Exact-head verification — 2026-12-02:** The final integrated HEAD `46b3d43b8c669317d54d300cc5bb50562de6241b` passed [Reference QA 46974691554](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46974691554) and [Validate static site 46974691546](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46974691546). Typecheck, lint, tests, static build, sitemap generation and static artifact verification all succeeded. PR #14 remains draft/unmerged; `main` was not changed. The six source PRs #15–20 remain open/draft pending the maintainer's decision on their administrative closure; their content diffs are included in #14.


## Progress record — 2026-12-02: AH interjection refinement (units 815–818, 820, 825–827)

Reviewed the actual draft owner in `src/content/pages/fundamentals-production.ts` and refined its learner-facing account. Added a qualified primary/secondary distinction (without presenting it as a universal taxonomy), interjectional locutions, lexical items used interjectionally, and contrasts among autonomous interjections, pragmatic particles and discourse markers. Added attention-getter/vocative examples distinguishing `Olá, João!` from `Ó João, espera!`, with source-backed punctuation notes and PT-BR `ô` variation. Added direct dictionary and Ciberdúvidas sources plus a regression test.

The page remains `draft`; units 815–818, 820, 825–827 remain partial — draft candidates. Units 819, 821–824 and 828–830 retain their gaps. No catalog identity, slug, route, review status or `main` content changed. This is not closure of section AH.

Implementation commits: page refinement `588bc65bca9b37cf7c89bf738c17231517478afa`; regression test `2c686990d5a7f2c0137044133662acb1e1851af9`; wording polish `d58e5e17974ab78236c51e2d2498af6d2b999f96`; crosswalk update `427cc4ef42ce2622b7fe0725f39fe5aa5bab43b4`. Exact final HEAD verification is required after this plan update.


## Progress record — 2026-12-02: AH expanded response, exclamative and punctuation coverage

Expanded the existing draft interjections page with greeting/farewell formulas; surprise, admiration and disapproval; fear alongside pain/relief; agreement, disagreement and hesitation; discourse-management examples; cautious PT-PT/PT-BR register associations; and contextual Ukrainian correspondences. The page explicitly distinguishes communicative formulas from primary interjections, response tokens from discourse markers, and functional translations from one-to-one equivalence claims. Added Ciberdúvidas and SciELO source locators.

Expanded the exclamatives page with productive patterns: que + NP/adjective; como + predicate; tão + adjective/adverb; agreeing tanto/a/os/as + noun; invariant adverbial tanto; quão/quanto; evaluative que ... que clauses; elliptical fragments; rhetorical/echo question boundaries; and exclamative vs interjection distinctions. Added agreement and polarity examples and direct Ciberdúvidas references.

Expanded the exclamative word-order page to show canonical order, no obligatory subject–verb inversion, focus/topicalisation and elliptical fragments. Expanded the sentence-type/punctuation page with interjection boundaries, vocative commas, ó + vocative, comma-integrated vs separately punctuated Ah, and Portuguese closing exclamation punctuation.

Added regression tests covering these page-level distinctions and updated AH crosswalk units 814, 819, 821–824, 828–830. All 17 AH units remain partial; the relevant pages remain `draft`. No catalog IDs, routes, review states or `main` content were changed. Intermediate static-test runs on earlier commits failed because the newly added assertions were evaluated before the corresponding production content was fully integrated; see subsequent exact-head verification rather than treating those intermediate failures as final.


## Progress record — 2026-12-02: AI learner-content refinement — units 835, 836, 841, 852 and 853

Refined five existing draft owners in the AI sentence-type / polarity / illocutionary-force batch.

- **Optative wishes (835):** distinguished `Que + conjuntivo`, `Oxalá + conjuntivo`, `Tomara que + conjuntivo`, and `Quem me dera` with an infinitive vs a `que` clause. Added the contrast `Quem me dera ter mais tempo!` / `Quem me dera que fosses feliz!`, grounded in Ciberdúvidas' optative and infinitive/complement-clause guidance.
- **Hortative constructions (836):** contrasted joint-action `Vamos começar` with literal motion `Vamos ao mercado`; explained that formulaic `vamos ver` / `vamos dizer` can serve discourse-management functions. The added corpus source is specifically spoken Brazilian Portuguese from Fortaleza, not evidence for all Portuguese varieties.
- **Fragments and verbless utterances (841):** added an adjectival response fragment (`Muito giro`) and separated contextually recoverable ellipsis from standalone nominal/exclamative reactions. The page warns against mechanically positing the same silent verb in every fragment.
- **Illocutionary force (852):** added a declarative `Está frio aqui` whose interpretation may be a report, complaint or indirect request depending on context, shared knowledge and intonation.
- **Grammaticalisation (853):** added the lexical/discourse contrast `Olha o carro!` / `Olha, não sei` and a polyfunctionality example with `aliás`. Added specialist sources by Fagard, Lopes, and Mendes & Lejeune; the page explicitly avoids treating grammaticalisation as a single obligatory linear path for every discourse marker.

Added five regression checks in `scripts/audit-grammar-content.test.mjs` and updated AI crosswalk rows 835, 836, 841, 852 and 853. The tests' target distinctions were checked against the fetched pre-change and post-change source text; the repository's node:test suite and CI have not yet been run on the resulting exact HEAD, because these GitHub contents-API commits did not create an Actions run. Treat this as content progress, not a verified green build.

**Disposition remains conservative:** all five owners remain `draft`; the AI crosswalk still has 4 mapped/plausible units and 19 partial units overall. No catalog identity, slug, route, review status or `main` content changed. Claim-level linguistic review, complete PT-BR/PT-PT/PALOP coverage and review of the remaining AI partial units are still open.


## Progress record — 2026-12-02: AI confirmation tags and echo questions — units 843–844

Inspected and refined the existing draft owners `question-tags` and `echo-questions` in `src/content/pages/coverage-closure-production-3.ts`.

- **Question tags (843):** added the PT-PT contrasts `A Joana saiu, não saiu?`, `A Joana saiu, não é?` and `A Joana não saiu, pois não?`; explained that the European Portuguese inventory does not simply copy English polarity reversal and that `pois não?` follows negative statements in the cited standard description. Added colloquial PT-BR `né?` with an explicit register label and a caution that Brazilian `pois não` can have other interactional uses. Added direct Ciberdúvidas and Linguagem.pt sources plus Célia Márcia Gonçalves Nunes Lôbo's University of Goiás thesis on the Brazilian interactional construction `pois não`; the page explicitly distinguishes that use from the PT-PT negative-confirmation tag.
- **Echo questions (844):** added partial wh-in-situ clarification alongside repeated-word echoes; contrasted a context-dependent `Moras onde?` with a fresh neutral `Onde é que moras?`; and compared PT-PT `Vais chegar a que horas?` with PT-BR `Você comeu o quê?`. The page explicitly notes that wh-in-situ has a broader distribution in PT-BR and must not always be labelled an echo. Added the European Portuguese IARI questionnaire and Figueiredo Silva & Grolla's study of Brazilian Portuguese.
- Added two regression checks, updated crosswalk rows 843–844, and corrected the interim note so these draft page bodies are no longer described as unconfirmed.

**Disposition remains conservative:** units 843 and 844 remain partial because both focused pages are still `draft`; claim-level prosody, register and PALOP review remain open. No catalog identity, slug, route, review status or `main` content changed.


## Progress record — 2026-12-02: AJ phrase coordination and zeugma — units 860–861

Extended the pass into section AJ after the AI refinements.

- **Coordination of phrases vs clauses (860):** the published `coordination` page now identifies the syntactic unit linked by the coordinator. Added examples for nominal groups (`O João e o Pedro`), adjectival groups (`interessante e completo`) and two clauses (`O João saiu agora e o Rui está a descansar`), plus a diagnostic contrasting a coordinated group that fills one function with clauses that each have their own predication. Sources: Ciberdúvidas on constituent coordination and Eckhard Bick's *Portuguese Syntax*.
- **Ellipsis and zeugma (861):** the published `ellipsis` page now treats zeugma as a subtype of ellipsis where the omitted term has already been expressed, including a same-sentence example and a warning about ambiguous distant antecedents. Added Ciberdúvidas' specialist answer on cross-clausal zeugma.
- Added two regression checks and updated AJ rows 860–861. Unit 860 is now mapped to a plausible embedded owner; unit 861 remains mapped as plausible embedded. AJ therefore has 2 mapped/plausible units and 8 partial units; cumulative structural counts are 603/260 through unit 863, 604/271 through unit 875, and 605/284 through unit 889. These are structural dispositions only.

Both pages are published owners; this does not close the remaining AJ phrase-structure units (854–859), free indirect discourse (862), or denotative words/particles (863). Claim-level review and variety coverage remain open.


## Progress record — 2026-12-02: AK syntax, rhetorical constructions and locution analysis — units 865–875

Extended the advanced syntax/style pass with a deliberately conservative split between published embedded owners and a new draft guide.

- **Prepositional locutions (865):** expanded the published `compound-prepositions` explanation to distinguish degrees of lexicalisation and semantic transparency, complement frames, and verb-selected prepositional arguments. Added Hardarik Blühdorn's USP study on Portuguese prepositions/locutions. Unit 865 is now a plausible embedded owner; detailed borderline classification remains open.
- **Rhetorical syntax guide (866–868, 870, 872–873, 875):** added catalogued draft page `syntactic-rhetorical-figures`. It introduces figures of construction and contrasts pleonasm (including its expressive/informative uses and clitic doubling), hyperbaton/anastrophe, anacoluthon, asyndeton and polysyndeton. It explicitly separates grammatical structure from stylistic effect, avoids treating all pleonasm as error, and distinguishes ordinary inversion or regular left dislocation from marked figures. Specialist references include Ciberdúvidas on pleonasm, anacoluthon/hyperbaton, asyndeton/polysyndeton and hyperbaton in Ricardo Reis.
- **Prolepsis / topicalisation (869):** refined the published topicalisation page to distinguish left dislocation with resumptive clitics from narrative `prolepse` (anticipation of later events). The inventory label remains partial pending specialist reconciliation of the unstable term; no false claim that ordinary topicalisation is a dedicated syntactic prolepsis.
- **Silepsis (871):** expanded the published special-agreement page with a contrast between regular agreement and agreement with the nearer embedded noun (`Gotas de água pesadas e frias` / `Gotas de água pesada e fria`), with Ciberdúvidas support. Now a plausible embedded owner.
- **Rhetorical anaphora (874):** expanded the published cohesion page to distinguish referential anaphora from repeated initial material in successive syntactic segments; added the current Ciberdúvidas example `tão leve, tão fresca, tão feliz`. Now a plausible embedded owner.
- Added five regression tests before the content changes; the initial test-only workflow run failed all five expected new assertions (229 tests, 224 pass, 5 fail). Production content was then added, and the page-boundary test selectors were corrected before the final verification run.
- Updated AK crosswalk rows and running structural counts: 4 mapped/dedicated-plausible owners and 8 partial units in AK; cumulative **608 dedicated/plausible embedded owners and 281 partial units** across units 1–889. These are structural dispositions, not linguistic closure or a quality score.

The new rhetorical-figures page intentionally remains `draft`; its seven mapped units remain partial until editorial review and publication. Unit 869 also remains partial. No canonical IDs were renamed, no routes or review states were changed, and `main` remains untouched.


**Exact-head verification and review — 2026-12-02**

Final AK HEAD: `3c4395b147ad3005c3a655e78619952239e1dcb9`.

- Reference QA [run 46983654935](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46983654935): success (install, typecheck, lint, `audit:content`, build).
- Static validation [run 46983654896](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46983654896): success; 229/229 Node tests and 60/60 additional checks passed, with typecheck, lint, static build, sitemap and artifact verification all green.
- Reviewed the changed-file diff, catalogue identity, page-loader compatibility, crosswalk arithmetic and conservative draft/mapped dispositions. No dedicated reviewer subagent was available in this session; this was an inline self-review, not an independent second-party review.
- PR #14 remains open/draft/unmerged and mergeable; the PR head and branch ref match the verified SHA. No changes to `main`.


## Progress record — 2026-12-03: AL claim-level refinement (units 876–888)

Continued the AL pass on the existing PR #14 branch. The current work is content-depth refinement, not a reclassification or publication step.

- **876 — null direct objects:** clarified that object omission does not make a transitive predicate intransitive; distinguished anaphoric and situational recovery, generic readings, null-complement anaphora and DP/clitic alternatives. Added direct specialist references by Cyrino & Matos (2016) and related BP research.
- **877 — null oblique arguments:** sharpened the selected-PP argument vs optional adjunct distinction and retained the governing preposition in lexical frames; cautioned against applying the narrower research term *null indirect object* to every missing PP.
- **878 — null possessors:** separated internally unexpressed possessors, external possessor subjects and dative external possessors. Added the EP/BP contrast from Morais & Lima-Salles (2016): subject possessors occur in both varieties, while dative external possessors are not part of the core BP pattern.
- **879 — VP ellipsis:** distinguished V-stranding VP ellipsis from null-object/DP ellipsis, null-complement anaphora and gapping; retained the reported EP/BP differences with verbal sequences.
- **883 — bare nominals:** added kind/generic, weak existential, institutional/fixed and predicative readings; explicitly limited the number-neutral bare-singular discussion to the BP research context (Ferreira 2021), not a universal Portuguese rule.
- **884 — Brazilian topic-subject:** corrected the example taxonomy. “Essa casa bate muito sol” is the sourced candidate; “Essa casa, bate muito sol nela” is left dislocation; “Esse livro eu já li” is topicalized object; “Essa cidade tem muitos problemas” is not a standalone diagnostic. Added USP and SciELO sources.
- **885–887 — null-subject subtypes:** expanded the integrated null-and-expletive-subjects guide with the definite/indefinite/expletive distinction, generic null subjects, and the PT-BR/PT-PT contrast (“É assim que faz o doce” / “É assim que se faz o doce”). Corrected the crosswalk to the actual integrated page owner; did not infer separate page bodies from catalog labels.
- **888 — secondary stress:** added a distinction between pretonic secondary prominence and written accent marks to stress-phonology, with Roy C. Major (2026) on Brazilian Portuguese rhythm. The crosswalk now records it as embedded coverage and leaves variety/style review open.
- Updated AL crosswalk evidence for units 876–888. Structural counts remain **608 dedicated/plausible owners and 281 partial units** across 1–889; no unit was promoted to closed or published.

Regression coverage: added eight tests in scripts/audit-grammar-content.test.mjs before the content edits. The GitHub contents API commits did not trigger Actions runs for the test-only commits, and this environment has no workflow-dispatch action or local checkout to execute npm test; therefore RED→GREEN and exact-HEAD CI are **not verified** in this pass. The assertions and source changes still require execution in the repository CI/local environment before merge. No reviewer subagent was available. PR #14 remains draft/open/unmerged; main is untouched.


**AL verification addendum — 2026-12-03:** manually evaluated all eight new AL content assertions against the current remote source texts in the GitHub-connected runtime; all eight assertion groups returned true. This is a focused content-string check only, not execution of the Node test suite, typecheck, lint, build, or static-site workflow. Exact current PR #14 HEAD after these changes: `648881fe8d0064a482e15bf25de5c9399cdf3e39`. `fetch_commit_workflow_runs` returned no push or pull-request workflow runs for this commit. The earlier AK CI runs do not validate this new HEAD.

## Progress record — 2026-12-03: AL closure of affirmation and polar responses — units 880–882

Continued the bounded final block of the 889-unit inventory and reconciled the actual loaded page bodies rather than relying on catalog labels.

- **880 — emphatic affirmation:** added a canonical draft page 'emphatic-affirmation' in 'src/content/pages/syntax.ts' and retained concise coverage in 'emphasis-focus'. The dedicated page distinguishes contrastive 'sim' from the PT-PT finite-verb reduplication strategy ('O João vai vir, vai.'), explicitly not generalised to PT-BR. Added Kato, Martins & Nunes, *The Syntax of Portuguese*, chapter 7, and Anna Maria Martins's specialist paper on EP verb reduplication. Claim-level, variety and register review remain open.
- **881 — biased polar questions:** added a canonical draft page 'biased-polar-questions' in 'src/content/pages/questions.ts' and retained a concise summary in 'questions-yesno'. The page covers contextual positive/negative answer bias, PT-BR/PT-PT examples, the difference from tag questions, and the warning that negative marking alone does not prove a fixed speaker expectation. Added the Cambridge chapter 7 source. Specialist review remains open.
- **882 — minimal yes/no answers:** expanded 'minimal-answers' in 'src/content/pages/syntax-closure-2.ts' to distinguish 'sim/não' particles from verb-echo answers and the ability of a verb answer to counter a negative polar question ('— Não vais sair? — Vou.'). Added Cambridge chapter 7 and the study “Responding to Polar Questions in Brazilian Portuguese: É-responses and repeats”. Kept the page's 'review' status. 'minimal-yes-no-answers' has no second page body confirmed and remains a catalog-only duplicate candidate; no ID or route was silently changed.
- Updated crosswalk rows 880–882 and added an explicit owner-reconciliation note. Overall structural counts remain **608 dedicated/plausible owners and 281 partial units** across 1–889; no units were promoted to closed or published.

**Regression and verification record:** the prior Actions run on the previous AL head reported 7 failures among 238 tests. Inspection showed that new AL tests searched for literal backslash-n sequences instead of newline page boundaries; final page() entries and raw object entries also use different closing delimiters. Corrected the selectors, made the Ukrainian assertion case-insensitive, and added five further regression tests for units 880–882 and their canonical page owners. The focused remote source-assertion check now returns **13/13 true** across the AL units 876–888 and the dedicated 880–881 pages. The audit-grammar-content file now contains 40 tests. This is not execution of node --test, the full npm suite, typecheck, lint or build. No Actions run has been returned for the exact current HEAD; treat the branch as unverified until the actual suite and workflows execute. main remains untouched.

Current exact branch HEAD after this pass: aa116fe2f0e7d29bca31b76f73b74c32fcb93112.


**Self-review — 2026-12-03 (author review; no independent reviewer subagent available):**
- Strengths: canonical page IDs for 880 and 881 now resolve to substantive draft bodies in already-loaded page modules; broader parent guides cross-link to them; examples are variety-labelled and source-backed; unit 882 retains one substantive review-status owner rather than duplicating the answer system.
- Critical issues found: none in the reviewed source excerpts.
- Important open items: exact-HEAD Node suite, typecheck, lint and build have not run; the catalog identity 'minimal-yes-no-answers' still has no second page body and needs a deliberate alias/route decision; units 880–882 remain draft/review rather than closed.
- Assessment: **not ready to merge**. Keep PR #14 draft until exact-HEAD CI is green and the remaining catalog alias is resolved or explicitly accepted by maintainers.

## CI-driven correction — 2026-12-03

The first exact-head CI attempt after adding the 880–881 pages found two issues that source-string assertions did not detect:

1. The inserted objects in 'syntax.ts' and 'questions.ts' had duplicated/missing array object openers. The typecheck exposed these syntax errors. Restored the existing page-array boundaries in commits 8d51bbb and ee2ada5.
2. After the syntax repair, typecheck and lint passed, but content audit correctly reported duplicate page IDs for 'emphatic-affirmation' and 'biased-polar-questions'. Investigation found that both canonical pages already existed in 'src/content/pages/reference-production-2.ts'; my initial owner search had missed that module. Removed the accidental duplicate page objects from 'syntax.ts' and 'questions.ts', retained their concise embedded summaries, and moved the new substantive coverage into the pre-existing canonical pages in 'reference-production-2.ts'.

Also resolved the unit 882 duplication conservatively: 'minimal-answers' in 'syntax-closure-2.ts' remains the sole substantive review-status owner; 'minimal-yes-no-answers' in 'reference-production-2.ts' is now a short draft alias that points to 'minimal-answers'. This preserves the legacy route without maintaining a second independent grammar explanation.

Added a regression test for the alias and updated the 880–881 canonical-page tests to inspect 'reference-production-2.ts'. The test file now contains 41 tests. The focused source assertion check on the post-repair branch returned 11/11 true across the selected AL content groups. Typecheck and lint passed on the pre-duplicate-cleanup head; content audit failed only on those duplicate IDs. The subsequent cleanup has not yet been validated by a new exact-head Actions run. Keep PR #14 draft until Reference QA and static-site workflows complete successfully.

Current source/crosswalk head at this corrective record: 287a4c7356b100097d5229bc700063d5b0589892.

## Canonical-owner reconciliation follow-up — 2026-12-03

A broader page-module search found that 'emphatic-affirmation', 'biased-polar-questions' and 'minimal-yes-no-answers' already had page bodies in 'reference-production-2.ts'. This module was not included in the initial candidate-file search, which caused the earlier duplicate-ID audit failure.

- Removed the accidental duplicate 'emphatic-affirmation' and 'biased-polar-questions' page objects from 'syntax.ts' and 'questions.ts'. Their concise parent-guide explanations remain.
- Moved the expanded PT-PT/PT-BR emphatic affirmation coverage and the contextual biased-polar-question treatment into the original canonical pages in 'reference-production-2.ts'.
- Kept 'minimal-answers' as the sole substantive review-status page and converted 'minimal-yes-no-answers' into a short draft alias that links conceptually to the canonical owner. Updated tests and crosswalk accordingly.
- The earlier exact-head run at 'ee2ada5' confirmed typecheck and lint success, but content audit failed on the duplicate page IDs; static build then stopped at the same content-audit gate. The duplicate entries have since been removed.
- Current branch HEAD: '811c11d72afafd5cc81bd69713f3381c8361616a'. Exact-head Reference QA run 46987626764 and static-site run 46987626687 are queued. Do not mark this pass complete or merge until both runs finish green.

## Final AL verification and unit 889 depth pass — 2026-12-03

### Exact-HEAD verification after canonical-owner reconciliation

At HEAD '3e68e18c894e292c68e06fc0d14d70175489d21d', both required workflows completed successfully:

- Reference QA run 46987748631: dependency install, typecheck, lint, content audit and production build all passed.
- Static-site run 46987748585: dependency install, typecheck, lint, full test suite, static build, sitemap generation and static-artifact verification all passed.
- The test file contained 41 tests at that HEAD. The exact-HEAD run is the verification evidence; prior source-string spot checks are supplemental only.
- PR #14 remains open/draft/unmerged. Its branch is mergeable and is 341 commits ahead of main at this snapshot; main remains untouched.

### Unit 889 — discourse markers and discourse-marker functions

Refined the existing canonical 'discourse-markers' page in 'src/content/pages/discourse.ts'; preserved its ID, slug, route and draft status.

- Expanded 'então' to distinguish temporal sequencing, inference/conclusion, transition and turn-management uses.
- Clarified context-dependent functions of 'afinal', 'aliás' and 'enfim'; added a warning not to treat afinal and enfim as interchangeable.
- Added 'portanto' as an inferential/conclusive connective and described its mobility and punctuation in PT-PT, while noting that grammatical classification differs across traditional, school and reference-grammar frameworks.
- Added 'contudo' as a contrastive connective adverb with initial and medial positions, explicitly contrasting its mobility with conjunction 'mas'.
- Added an explicit terminology caveat: PT-BR grammatical traditions may classify some items differently; use the broader term 'conector' where theoretical frameworks differ.
- Added six direct sources: Ciberdúvidas on portanto, connective adverbs, and contudo/todavia/porém; two peer-reviewed studies on afinal/enfim; and a 2024 SciELO study of textual relations in interaction.
- Added one regression test covering the functional distinctions, examples, variety qualification and source locators. The test file now contains 42 tests.

Crosswalk row 889 remains structurally 'mapped — dedicated'; this pass improves the existing owner but does not close every discourse marker, register, prosodic or regional claim. No inventory unit is promoted to closed/published, and the structural totals remain 608 dedicated/plausible owners and 281 partial units pending the next verified recalculation.

Current post-edit HEAD is expected to be validated by fresh exact-HEAD Reference QA and static-site workflows; do not use the green runs for the previous HEAD as verification of these new edits. PR #14 stays draft pending the new runs.

### Exact-HEAD verification — discourse-marker refinement

The first Reference QA attempt on the intermediate content commit exposed a missing opening object brace before the following 'information-structure' page in 'discourse.ts'. Restored the page-array boundary and reran both workflows on exact HEAD '62549dbda6b2525b28f19f8aa84434bc59a57a6d'.

- Reference QA run 47101904495: **success** — dependency installation, typecheck, lint, content audit and production build.
- Validate static site run 47101904720: **success** — dependency installation, typecheck, lint, complete test step (42 test definitions in the repository test file), static build, sitemap generation and static-artifact verification.
- The corrected question-mark assertion uses a literal character class; the final test file contains 42 tests.
- No workflow or test failure remains on the verified exact HEAD. Intermediate failed runs on c2b6da9/7fdcd0a/658004a are superseded by the successful run on 62549db.
- PR #14 remains open/draft/unmerged; no merge or change to main.

\n\n## 2026-12-03 implementation — phrase / constituent structure (unit 8)\n\nAdded `phrase-constituents` as a canonical draft guide in `src/content/pages/fundamentals.ts` and registered it in `src/content/catalog.ts`. The guide defines constituents, heads and dependents; separates phrase category from clause function and valency; explains nested NP/PP/AdjP/AdvP groups; and treats VP as a useful but theory-dependent model. Added bracketed analyses, PT-PT/PT-BR progressive examples, Ukrainian contrast and links to Eckhard Bick's Portuguese syntax manuals. Added a regression test to `scripts/audit-grammar-content.test.mjs`. Unit 8 moves from partial to mapped — dedicated (draft); claim-level diagnostics and editorial review remain open, as do separate units 9–11. Section A is now 11 mapped / 14 partial; cumulative structural disposition is 609 / 280. Exact-head CI is pending for this batch.\n

**Verification note — unit 8 implementation (2026-12-03):** the phrase-guide regression test boundary was corrected in commit `38aab6ed662037f97672e0d3711c991f48c3208d`. Remote source checks confirm one catalog row, 355 unique catalog IDs, all related IDs resolve, and the test file contains 43 test definitions. The GitHub Contents API commits did not create Actions runs for this exact head; this environment exposes no workflow-dispatch action. Therefore exact-head typecheck, lint, test execution and static build remain **pending**, despite the prior exact-head green workflows on `6a7a7ab`. Keep PR #14 draft until the new code/test head is validated.


**Self-review adjustment — phrase guide regression strategy (2026-12-03):** removed the added test that only grepped learner-facing prose for selected words. That was a brittle change detector, not a behavioural test. The repository's real `audit:content` path already checks the canonical page provider, catalog identity, category/slug consistency, unique IDs and resolvable related-topic references; exact-head Reference QA has passed those checks. The test file therefore returns to 42 tests. This is a deliberate quality correction, not a dropped route check. The static-site workflow's complete test run passed on the immediately preceding content/test HEAD `82d887e6dfa1e98c31a51034bb1288b36d5ad57d`; this final review adjustment now requires fresh exact-head CI. The TDD RED phase was not observed for this batch, so it is not claimed as strict TDD completion.


## 2026-12-03 implementation — NP, VP and PP (inventory units 9–11)

Added three canonical draft pages in `src/content/pages/syntax.ts` and registered them in `src/content/catalog.ts`.

- **Unit 9 — `noun-phrase`:** NP head and dependents; determinatives, numerals, adjective position and meaning, PP and relative-clause dependents, deverbal-noun arguments, agreement, and the difference between NP category and its clause-level function.
- **Unit 10 — `verb-phrase`:** AUX and lexical MV; infinitive, gerund and participle chains; PT-PT/PT-BR progressive patterns; clitic placement in verb chains; main-verb valency; explicit qualification of VP constituency and phase/modal verbs.
- **Unit 11 — `prepositional-phrase`:** P + complement; NP, pronoun, infinitive and finite-clause complements; PP as verb/noun/adjective argument, adjunct, and NP/AP dependent; explicit caveat on competing analyses of PP headedness.

Grounding: Eckhard Bick, *Portuguese Syntax*, sections 5, 6.1 and 6.3; VISL syntax manual; Tycho Brahe / Portuguese Syntactic Annotation PP projections; Linguagem.pt clitic-placement overview and Barreiro et al. on Portuguese verbal compounds. Source links are included on the corresponding pages.

Crosswalk rows 9–11 now map to dedicated draft owners. Section A has 14 mapped and 11 partial units. Cumulative structural dispositions are 612 dedicated/plausible owners and 277 partial units. The catalog has 358 rows and 358 unique IDs; all related IDs on the three new pages resolve. These are structural mappings, not claim-level closure or publication sign-off. All three pages remain drafts.

Process note: the strict TDD RED phase was not captured before authoring this batch. The repository content audit and exact-head CI are used for validation, but I do not claim strict TDD compliance. Keep PR #14 draft until both workflows pass on the final documentation-inclusive HEAD.


**CI correction — shared helper imports (2026-12-03):** first exact-head Reference QA run 47110978654 failed at TypeScript because the existing `syntax.ts` module imported only the `GrammarPage` type and the new entries also called shared `ex` and `mistake` helpers. Added the missing import from `../helpers` in commit `e8f42d5f61a9159e10e9c0aa9112f69591b168fa`. This was a real code issue caught by CI; the previous run is not a pass. The static-site workflow on the preceding head was still running at the time of correction. Fresh exact-head Reference QA and static-site workflows are required before completion.


## 2026-12-03 implementation — clause and predicate architecture (units 12, 15, 18, 19, 22, 25)

Added six canonical draft guides and registered them in the catalog:

- **12 — `clause-structure`:** distinguishes `oração` from `frase`, finite/non-finite clauses, main/subordinate clauses and predication; retains the framework caveat around one-word predications.
- **15 — `predicate-structure`:** distinguishes `predicado` from `predicador`, with intransitive, copular and object-related predication.
- **18 — `oblique-complements`:** defines selected PP arguments, governed prepositions and argument/adjunct contrasts; warns that optionality alone is not a reliable diagnostic.
- **19 — `predicative-complements`:** distinguishes subject and object predicative complements, copular and complex-transitive frames, and manner adjuncts.
- **22 — `vocative-structure`:** separates vocative from subject and forms of address; covers initial/medial/final and standalone positions, comma placement, and scopes `ó` to PT-PT evidence.
- **25 — `sentence-types-overview`:** maps declarative, interrogative, exclamative, imperative and optative forms; separates grammatical type, polarity, intonation, punctuation and illocutionary force.

Primary source grounding: Eckhard Bick / VISL Portuguese Syntax chapters on clause types, verbal constituents and argument/adjunct structure; Ana Sofia Carvalho's research abstract on the European Portuguese vocative; ISCTE Cadernos de Língua Portuguesa on comma use. Source links are embedded in the corresponding pages.

Added four regression tests covering clause/sentence distinction, predicate/predicator terminology, oblique and predicative complement owners, vocative punctuation and sentence-type vs speech-act distinctions. Strict TDD RED was not captured before implementation; no claim of strict TDD completion is made.

Crosswalk Section A moves from 14 mapped / 11 partial to **20 mapped / 5 partial**. Cumulative structural dispositions move from 612/277 to **618 mapped/dedicated-plausible and 271 partial**. Catalog gains six rows (expected 364 unique IDs). These are structural mappings only: all six new pages remain drafts and require claim-level review. PR #14 remains draft and unmerged; `main` is untouched. Exact-head CI is required after the documentation and test commits.


**Static test correction — sentence-type page boundary (2026-12-03):** the first static-site run on HEAD `e7b1da3ff2124ad3a32f1ecae1c44dc313c3ce27` passed typecheck, lint and content audit, but its test step reported 248/249 passing. The only failure was the new sentence-type test's end-boundary selector: the page array ends with an object close without a trailing comma. Corrected the selector in `a9667ff58352c0e4082782438337b6a45006cce4`. This is a test-selector correction; the failing run is not counted as passing. Fresh exact-HEAD Reference QA and static-site validation are required.


**Second static test correction — polarity assertion (2026-12-03):** after the page-boundary fix, the exact-head static run `47115985998` reached the full test step but reported 248/249 passing. The remaining assertion used the too-narrow Ukrainian substring `полярност`, while the guide correctly uses inflected forms such as `полярність/полярності`. Widened the assertion to `/полярн/` in commit `ac53be9d473bc485cadb869f913f2abaadc25bcd`. Typecheck and lint passed on the preceding head; fresh exact-head workflows are required.


**Exact-HEAD verification — six clause/predicate guides (2026-12-03):** after both test-selector corrections, HEAD `2e7dc18178281dd7b363ae7e6aa5a10abee7c2a3` passed both required workflows. Reference QA [47116232796](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47116232796) passed install, typecheck, lint, `audit:content` and production build. Static-site validation [47116232758](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47116232758) passed install, typecheck, lint, all 249 tests, static build, sitemap generation and artifact verification. The two earlier static test failures were corrected and are superseded; no failure remains on this verified HEAD. The plan update itself is documentation-only and will require fresh exact-head CI before the PR is considered fully current.


## 2026-12-03 implementation — lexical morphology and grammatical categories (units 2, 3, 6)

Added three canonical draft pages to `src/content/pages/fundamentals.ts`, registered in the catalog:

- `lexeme-word-and-word-form`: lexeme vs word-form vs dictionary lemma, lexical vs grammatical/function words, inflection vs derivation, and the ambiguity of the term “grammatical word”.
- `lemma-stem-ending`: lemma, stem, theme vowel and ending, with regular `fal-a-mos`, `com-e-mos`, `part-i-mos` analyses and caveats for irregular stems and alternative segmentation.
- `grammatical-categories`: gender, number, person, tense, aspect, mood, definiteness and agreement across nominal/verbal domains; synthetic vs analytic expression; no imported Ukrainian noun-case paradigm.

Primary grounding: Bassani (2026), *Oxford Handbook of the Portuguese Language*; Bick, *Portuguese Syntax*; VISL Portuguese syntax/morphology manual; PortiLexicon-UD; Mateus & d'Andrade, *Portuguese Morphology: Inflection*. Source links are embedded in the pages.

Three regression tests were added. Catalog is now 367 rows / 367 unique IDs with no duplicate category/slug paths. All related IDs on these three new pages resolve. Section A is structurally mapped **25/25, 0 partial**; cumulative structural dispositions are **621 mapped/dedicated-plausible and 268 partial**. This is a structural inventory result, not claim-level review or publication closure. All three pages remain drafts. Strict TDD RED was not captured before implementation and is not claimed. Exact-head CI is pending.


**CI correction log — morphology batch (2026-12-03):** first exact-head QA attempts exposed a missing comma between adjacent page objects in `fundamentals.ts` (TypeScript TS1005 at the start of the first appended page). Also corrected two related-topic IDs in the grammatical-categories guide to use catalog-backed `tense-aspect`, `adjective-agreement` and `agreement-sv`. The syntax and link corrections are committed in `3e0e7d2`. The failed intermediate workflow is not counted as passing; fresh exact-head QA and static-site validation are required.


**Static test selector correction — progressive examples (2026-12-03):** on source/test HEAD `3e0e7d2`, Reference QA passed typecheck, lint, content audit and production build. Static validation passed typecheck and lint but one new test failed because it expected lowercase infinitival phrases `estar a estudar` / `estar estudando`, while the examples are complete sentences `Estou a estudar` / `Estou estudando`. Corrected the assertions to match the actual examples in `09b0e4d`. The intermediate static run is not counted as passing; fresh exact-head CI is required.


## 2026-12-03 implementation — grammatical gender classes (units 27, 29, 30)

Added the canonical draft page `noun-gender-classes` in `src/content/pages/nouns.ts` and catalog. It separates grammatical gender from referent sex; contrasts common-gender, overcommon and epicene nouns; explains assignment of gender to loanwords; and treats gender/agreement in personal and place names with regional/style caveats around articles before personal names. It rejects -o/-a as deterministic assignment rules.

Sources linked in the page: Linguagem.pt's Portuguese noun/gender taxonomy; peer-reviewed work on grammatical gender in European Portuguese; and Skahill's corpus-based study of Brazilian Portuguese nominal Anglicisms. Added a regression test for the class contrasts and examples.

Section B units 26–48: 16 mapped / 7 partial (units 27, 29 and 30 moved from partial to dedicated draft owners; remaining partials are 38, 39, 40, 41, 43, 45 and 48). Catalog is 368 rows / 368 unique IDs. Cumulative structural dispositions are 624 mapped/dedicated-plausible and 265 partial. This is structural mapping only; the page remains draft and needs claim-level review. Exact-head CI pending.


**Regression-test boundary correction — extending fundamentals module (2026-12-03):** static run `47124668923` on HEAD `340b9e1` passed typecheck and lint but failed one older sentence-type test (252/253). That test used the end of the entire `fundamentals.ts` array as its page boundary; appending the new morphology pages made that boundary stale. Changed it to stop at the next page ID, `lexeme-word-and-word-form`, in `c68a365`. The failure is a test selector issue, not a grammar-content or typecheck failure; the intermediate run is not counted as passing. Fresh exact-head CI is required.


## 2026-12-03 implementation — noun number and nominal classes (units 38–41, 43, 45, 48)

Added two canonical draft pages in `src/content/pages/nouns.ts` and registered them:

- `noun-number-classes`: stem alternations and plural allomorphy (`cão/cães`, `anel/anéis`, `caráter/caracteres`); invariant spelling with agreement (`o lápis novo / os lápis novos)); singularia tantum and pluralia tantum; documented PT-BR agreement variation with `óculos/férias`.
- `noun-classes-and-collectives`: common vs proper nouns; lexical collectives vs quantificational heads; syntactic vs notional agreement; coordination, apposition, noun complements and nested multi-noun phrases.

Sources linked in-page: *Fundamentos de Gramática do Português* on number inflection; a USP study documenting variation with `óculos/férias`; Linguagem.pt on agreement; and Ciberdúvidas on `um grupo de` / `a maioria de`.

Added two regression tests. Section B units 26–48 now have 23 mapped / 0 partial; cumulative structural dispositions are 631 mapped/dedicated-plausible and 258 partial. Catalog is 370 rows / 370 unique IDs. These are structural mappings only, not claim-level review or publication closure; both new pages remain drafts. Exact-head CI pending.


## 2026-12-03 implementation — articles, discourse reference and determiner contrasts (units 56–57, 65–66, 68–69, 73, 75, 82, 84–85)

Added four canonical draft guides:

- `anaphora-cataphora`: backward vs forward reference, article/pronoun/demonstrative chains, antecedent accessibility, ambiguity and associative bridging.
- `article-prepositions-fixed-expressions`: four definite-article contraction series, demonstrative contractions, non-contraction where an article is the subject of an infinitive clause, and fixed expressions with/without articles.
- `demonstrative-discourse-reference`: speaker/addressee/distant spatial deixis, textual anaphora/cataphora, proposition reference and PT-BR/PT-PT caveats.
- `determiner-contrasts-negative-distributive`: nenhum, cada, ambos, mesmo and próprio with scope, agreement, distribution and register distinctions.

Added four regression tests. Sources linked in-page include Ciberdúvidas and DGE on anaphora/cataphora; Linguagem.pt on contractions; Valentim's *Manual of Deixis in Romance Languages* and Fragoso (2018) on demonstratives; and Portuguese reference grammar/research on ambos, mesmo and próprio.

Section C units 49–88 now have 40 mapped / 0 partial. Units 56, 57, 65, 66, 69, 73, 75, 82, 84 and 85 moved from partial; unit 68 upgraded from embedded candidate to dedicated draft owner. Cumulative structural dispositions are 641 mapped/dedicated-plausible and 248 partial. Catalog is 374 rows / 374 unique IDs, no duplicate category/slug paths; all related IDs on the four new pages resolve. Structural mapping is not claim-level review or publication closure; all four pages remain drafts. Exact-head CI pending.


## 2026-12-03 implementation — adjective degree and compound adjectives (Section D, units 102, 106, 108)

- Expanded the live irregular-adjectives guide in src/content/pages/adjectives.ts: distinguishes the standard irregular comparative set (melhor, pior, maior, menor) from analytic alternatives; records the broader use of mais pequeno, the more restricted contrastive use of mais grande, and cautions against treating mais bom/mais mau as neutral replacements.
- Added the dedicated draft guide analytic-adjective-degree in src/content/pages/adjectives-production-2.ts and registered its unique catalog row. It covers comparative superiority/inferiority/equality, intensity, excess, sufficiency, semantic gradability, and the distinction between tão + adjective and tanto + quantitative phrase.
- Replaced the generated-only compound-adjective scaffold with a substantive draft page compound-adjectives in the existing module. It distinguishes compounds from coordination and treats adjective compounds, colour compounds, agreement patterns, and orthographic verification; it avoids presenting one inflection rule as universal.
- Updated the live inventory crosswalk: Section D now has **21/21 structural owners**; units 102 and 106 move from partial, and unit 108 now has a module-backed owner. This is structural mapping only; no unit is marked claim-level closed or published.
- Added a regression test for the analytic-degree, irregular-comparison and compound-adjective distinctions. Catalog now has **375 rows / 375 unique IDs** (one new identity); exact-head Reference QA, static-site tests and production build have not yet run for this batch.
- Source grounding linked in the guides: Fundação Calouste Gulbenkian, Gramática do Português, Vol. I; Instituto Camões, Referencial Camões PLE; and Acordo Ortográfico da Língua Portuguesa, Base XV. Detailed claim-level review and regional-frequency checks remain open.
- The implementation commits are 59a10c3 (irregular comparatives), 106254c (two adjective guides), aaeb772 (catalog), 7142fe5 (regression test), and e8469d2 (crosswalk). Fresh exact-HEAD CI is required; keep PR #14 draft and unmerged.


**Canonical-owner and syntax correction — adjective batch (2026-12-03):** the first CI pass identified a missing closing page-object delimiter in the appended adjective module; corrected it in fbce9c0. The next content audit then detected an existing canonical compound-adjectives page in coverage-closure-production-3.ts, so the richer page body was moved into that canonical owner and the accidental duplicate was removed from adjectives-production-2.ts (53158c3, a3b5c98). The regression test now reads the canonical module-backed page (e7d03a8). The earlier failures are not counted as passes; fresh exact-HEAD CI is required.


**Final delimiter correction and exact-source verification (2026-12-03):** removing the duplicate compound page left one extra closing page delimiter in adjectives-production-2.ts. Corrected the array terminator in commit 342fe40. On exact source/test HEAD 342fe40f33a7b1d77d38fed0b898e1d1f10a7534, Reference QA [47160698435](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47160698435) passed dependency installation, typecheck, lint, content audit and production build. Validate static site [47160698246](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47160698246) passed dependency installation, typecheck, lint, the full test suite, static build, sitemap generation and artifact verification. Both workflows passed on the same exact source/test HEAD; later crosswalk/plan-only changes require their own exact-head checks before claiming full-branch verification.


## 2026-12-03 Partial reconciliation and regression audit

- Re-read the current inventory crosswalk at row level. It contains 1,320 data rows but only 889 distinct unit IDs; 431 rows are repeats. A provisional last-occurrence count finds 240 Partial-family units (183 exact `partial`, 57 qualified variants). This is not yet a canonicalized status total; repeated rows still need semantic reconciliation. The earlier 246 Partial figure is historical, not the current normalized diagnostic.
- Audited AH (units 814–830): the canonical `interjections` page in `fundamentals-production.ts` already has a broad learner taxonomy, contextual examples, PT-BR/PT-PT labels, punctuation/vocative distinctions, and a multi-source trail. It remains a draft because PALOP coverage, fuller usage evidence, and claim-level review are not complete; no false-friend claim is inferred without learner evidence.
- Audited AI (units 831–853): substantive draft owners exist for rhetorical questions, exclamative word order, optatives, hortatives, question tags, echo questions, sentence fragments, speech-act/intonation/punctuation distinctions, and grammaticalisation case studies. Draft status remains appropriate pending specialist claim review and fuller regional/prosodic evidence.
- Audited AL (units 876–889): found distinct draft owners for null direct objects, null prepositional arguments, null possessors, VP ellipsis, bare nominals, and Brazilian topic-subject constructions; a shared integrated owner for null-subject subtypes; and embedded secondary-stress coverage. Important distinctions are present, but licensing diagnostics, regional distribution, and source-level review remain open. The minimal-answer legacy ID is a route/alias page; `minimal-answers` remains the substantive owner.
- Added three regression tests to `scripts/audit-grammar-content.test.mjs` for interjection taxonomy/source trail, sentence-type and speech-act distinctions, and late Partial syntax owners. These tests guard current distinctions; they do not certify completeness or change publication status.
- No content page was promoted, no Partial unit was marked claim-level closed, and no catalog IDs were added. The crosswalk and this plan record the diagnostic explicitly. Next work should reconcile repeated crosswalk rows before any bulk status updates, then tackle the highest-value claim gaps in AH/AI/AL and other clusters.


### Section H — other prepositions and Partial reconciliation (2026-12-03)

- Replaced the minimal `prep-other` helper entry with a full canonical draft page body in `src/content/pages/prepositions.ts`; no duplicate page ID and no new catalog row.
- Added semantic/functional contrasts and examples for `sobre` (spatial, topical and abstract), `entre` (spatial, temporal and choice-set; `entre X e Y)), `até` (endpoint, quantitative maximum and adverbial inclusion), `desde` (spatial/temporal origin), `contra` (opposition/contact), `perante` (presence/institutional contexts), `sob` (literal/figurative), and `trás` (traditional inventory vs `por trás de` / `para trás`).
- Added a semantic comparison table, common learner errors, Ukrainian contrasts, and sources from the Portuguese DGE terminology dictionary, Ciberdúvidas and Infopédia dictionary entries. The page remains `draft`; no claim-level completeness or publication readiness is asserted.
- Added one test-first regression test for the missing contrasts. It failed on the pre-change page at the first missing example (`sobre a mesa`); after the page expansion, its expected terminology was aligned with the actual Ukrainian explanation. The subsequent exact-head static run is the verification gate.
- Crosswalk units 191–197 now map to the dedicated draft owner; unit 199 maps to an embedded draft owner with its inventory/usage caveat. Unit 198 remains Partial because the inventory repeats `sobre` (unit 191). Units 200–208, 210, and 213–215 remain Partial; the new page does not claim to close the full spatial/temporal system, causal/purpose contrasts, noun government or prepositional complement inventory.
- After this focused pass, provisional last-occurrence normalization is **232 Partial-family units** (176 exact `partial`, 56 qualified Partial variants), down from 240. This is still a diagnostic count, not a canonicalized total, because 1,320 crosswalk rows represent 889 IDs and 141 repeated IDs have conflicting statuses; 44 of those conflicts are specifically mapped-vs-Partial. Do not bulk-resolve them without row-by-row evidence.
- Earlier AH/AI/AL audit and regression tests remain in place; no page in those sections was promoted. No changes to `main`; PR #14 remains draft and unmerged.


### Section E targeted review — reciprocal, negative and discourse reference (2026-12-03)

- Inspected all nine current Partial rows in E against the actual page owners. Kept 116 (`lhe` vs `o/a`) Partial because the contrast page remains too short for the required PT-BR colloquial object strategies/lheísmo; kept 120 because subject and object omission require separate licensing/discourse diagnostics; kept 121 because contrastive/tonic/emphatic forms are not yet consolidated; kept 134–135 because the full free-relative paradigm (`o que`, `quem`, `quanto`) is not demonstrated; kept 140 because topic continuity/deixis in connected discourse needs more explicit treatment.
- Reclassified unit 119 after inspecting the dedicated `se-reciprocal` owner in `src/content/pages/se.ts`: it explicitly distinguishes reciprocal from reflexive readings, covers plural/coordinate subjects, BR `a gente se`, disambiguators and alternatives, and shows ambiguous `mataram-se`.
- Reclassified unit 139 after inspecting `anaphora-cataphora` in `src/content/pages/discourse.ts`: it directly covers competing antecedents, gender/number/semantic/discourse accessibility, and an ambiguous `ela` example; DGE and Ciberdúvidas sources are present.
- Expanded `negation-ninguem` in `src/content/pages/negation.ts` to distinguish independent pronouns from determiners, add `Nenhum deles respondeu` and `Não vi nenhum`, and clarify the preverbal/postverbal negative-concord pattern. Added Ciberdúvidas references. Unit 125 now maps to this dedicated owner; claim-level review remains open.
- Added a regression test for the independent-pronoun vs determiner distinction. The test-first check failed before the content change on the missing `Nenhum deles respondeu` example; the page was then expanded to satisfy the contract.
- With units 119, 125 and 139 structurally mapped, the provisional last-occurrence Partial-family count is **229** (173 exact `partial`, 56 qualified variants). This is still not a canonical total because the crosswalk has 1,320 rows for 889 IDs and 141 conflicting repeated IDs, including 44 mapped-vs-Partial conflicts.


### Crosswalk conflict register — 2026-12-03

- Recomputed repeated-row conflicts directly from the crosswalk Status column (not the candidate-owner column). Confirmed **141 IDs with conflicting statuses**, of which **44 are mapped-vs-Partial conflicts**. The remaining 97 differ among mapped subtypes/labels.
- Added `docs/audits/current/PARTIAL-CROSSWALK-CONFLICT-REGISTER-2026-12-03.md`, listing all 141 IDs, distinct statuses and source row numbers, with the 44 mapped-vs-Partial cases prioritised separately.
- This register is intentionally diagnostic: it does not auto-resolve a row pair, promote a status, or treat later rows as inherently authoritative. It specifies a page-first adjudication protocol.
- Corrected an important audit pitfall: the crosswalk's columns are Unit | Inventory unit | Candidate catalog ID/page | Status | Evidence. Conflict calculations must read the fourth data cell (Status), not the third (candidate ID). The 141/44 figures are confirmed using the correct column.


### Partial conflict adjudication — first page-level pass (2026-12-03)

- Re-opened the canonical page bodies for infinitival and gerundial constructions and compared them with both repeated crosswalk rows.
- Resolved unit 322 (`ver/ouvir/sentir` perception-verb infinitives) as **mapped — embedded**: `impersonal-infinitive` explicitly covers a separate perceived participant and supplies `Vi-os chegar` / `Ouvi a porta fechar-se`. Finite-complement and regional checks remain open.
- Resolved unit 324 (`ao + infinitivo`) as **mapped — embedded**: `infinitive-prepositions` explicitly defines its temporal use and gives personal-infinitive examples; the reduced-infinitive page independently corroborates it.
- Resolved unit 329 (gerundial clauses) as **mapped — dedicated**: the dedicated `gerundial-reduced-clauses` owner covers independent gerundial predication, simultaneity, manner, contextual causal/conditional readings, subject identification and distinction from the progressive.
- Retained Partial for 320 (no integrated infinitival-clause typology), 341 (no usable overview of the full aspectual phase system), 343/349 (continuative class and `continuar a` are named but not explained), 357 (PT-BR `ter que` lacks paired construction-specific treatment), and 368 (middle vs anticausative scope is not separately diagnosed).
- Updated the crosswalk dispositions and conflict register. The repeated-status baseline is now 138 conflicting IDs, including 41 mapped-vs-Partial conflicts; the other 97 remain mapped-subtype/label conflicts.
- These are structural dispositions only. No draft page was published, and no claim-level closure was asserted.


### Partial conflict adjudication — questions and coordination punctuation (2026-12-03)

- Resolved unit 407 as `mapped — dedicated`: the dedicated `echo-questions` page covers reactive repetition, surprise, clarification and contextual wh-in-situ; `sentence-type-vs-intonation` provides complementary prosodic framing.
- Resolved unit 409 as `mapped — embedded`: the yes/no question page explicitly teaches negative/bias-oriented polar questions with PT-BR/PT-PT examples, a neutral comparison and context/prosody/discourse caveats. Response-polarity patterns remain a depth check.
- Resolved unit 410 as `mapped — dedicated`: the rhetorical-question page distinguishes information-seeking from obvious-answer, evaluative and reproachful functions.
- Resolved unit 411 as `mapped — embedded`: the sentence-type/intonation page covers interrogative prosody, echo/surprise and the difference between prosody and punctuation. A detailed contour inventory remains open.
- Resolved unit 454 as `mapped — embedded`: the punctuation page contrasts comma use with `mas` and no comma with `e`; the conjunction page adds connector-placement notes.
- Retained Partial for 451 because coordinated predicate adjectives are exemplified but coordinated attributive adjective phrases/shared modification/agreement diagnostics are not systematically taught. Retained 464 pending verification of a module-backed `relative-quem` owner; a crosswalk/catalog reference alone is insufficient.
- The cumulative repeated-status conflict register now records **133** conflicting IDs, including **36** mapped-vs-Partial cases. These are structural adjudications only, not publication or claim-level closure.


### Partial conflict adjudication — free relatives (2026-12-03)

- Resolved unit 464 as `mapped — embedded` after locating and reading the actual module-backed `relative-quem` page (editorial status `review`). It explicitly distinguishes `Quem quiser pode participar` as a free relative without an overt nominal antecedent from antecedent-bearing relative clauses.
- Retained a depth caveat for the broader `o que` / `quanto` paradigm and diagnostics; one example does not certify exhaustive coverage.
- The repeated-status register now contains **132** conflicting IDs, including **35** mapped-vs-Partial conflicts. The cumulative adjudication has resolved nine mapped-vs-Partial conflicts; this remains structural mapping, not publication or claim-level closure.


### Partial conflict adjudication — derivation and compound nouns (2026-12-03)

- Resolved unit 537 (`adjectivisation`) as `mapped — embedded`: `word-formation-affixes` explicitly teaches `-ável/-ível`, `-oso` and `-al`, with examples and category-change framing. Base diagnostics/productivity remain depth checks.
- Resolved unit 538 (`verbal derivation`) as `mapped — embedded`: the same page teaches `-izar`, `-ecer` and `-ificar` with examples; base restrictions and semantic subclasses remain open.
- Resolved unit 542 (`compound nouns`) as `mapped — dedicated`: the `compound-nouns` page defines internal structures and component-sensitive plural formation with concrete examples.
- Retained Partial for 451 (coordinated adjectives lacks systematic attributive/shared-modification and agreement coverage), 541 (compound nouns do not establish a general cross-class compounding system), and 545 (lexicalisation is mentioned but semantic opacity/productivity loss are not systematically taught).
- The repeated-status register now contains **129** conflicting IDs, including **32** mapped-vs-Partial conflicts. No publication status or claim-level closure changed.


### Partial conflict adjudication — epistemic and pragmatic functions (2026-12-03)

- Resolved unit 636 as `mapped — embedded`: `modality-overview` explicitly covers epistemic possibility via `poder + infinitivo` and `Ele pode estar em casa`; evidential source types and inference-strength contrasts remain open.
- Resolved unit 660 as `mapped — embedded`: the `question-tags` page teaches confirmation checks across PT-PT and PT-BR patterns (`não é?`, verb repetition, `pois não?`, `né?`); dialogue sequencing remains a depth check.
- Resolved unit 664 as `mapped — embedded`: `politeness` gives conditional indirect requests and `register-and-directness` contrasts styles; a full hedge inventory remains open.
- Resolved unit 669 as `mapped — embedded`: `pragmatics-overview` explicitly treats corrective negation and `negation-nao` covers sentence/constituent negation; refusal, mitigation, disagreement and rhetorical negation remain open.
- The repeated-status register now contains **125** conflicting IDs, including **28** mapped-vs-Partial conflicts. These are structural mappings, not claim-level closures.


### Partial adjudication — conservative scope review (2026-12-03)

- Resolved 24 repeated-row disagreements by retaining `partial` where the page evidence covers only a subset of the inventory unit: 320, 341, 343, 349, 357, 451, 541, 545, 583, 601, 609, 628, 701, 712, 713, 715, 717, 718, 729, 731, 737, 738, 740 and 742.
- Resolved three more conflicts as page-backed mappings: 368 (anticausative `se`, explicitly defined in `se-middle`), 599 (semicolon rule in `punctuation`) and 743 (country/source scoping in `pluricentric`).
- The only remaining mapped-vs-Partial disagreement is 581 (pronunciation of unfamiliar words): the crosswalk points to `reading-rules`, but the canonical module-backed page owner was not located. Leave it unresolved pending source verification.
- Recalculation from the canonical Status column (not last-row-wins) gives 1,320 data rows, 889 unique inventory IDs, 98 IDs with any repeated-status conflict, and one mapped-vs-Partial conflict. These are structural adjudications only; publication readiness and claim-level completeness remain separate.


### Partial adjudication — unfamiliar-word pronunciation (2026-12-03)

- Resolved unit 581 conservatively as `partial`. The `reading-rules` page exists in `spelling.ts` as a compact helper-defined page and teaches selected grapheme correspondences (notably c/g before different vowels); `phonetics-overview` explains the influence of position, stress, lexeme and variety. Neither page establishes a general unfamiliar/loan-word strategy, morphology-aware decoding or exception handling.
- The final mapped-vs-Partial conflict is now resolved. Recalculation of the canonical Status column gives 1,320 data rows, 889 unique IDs, 97 IDs with other repeated-status differences, and **zero mapped-vs-Partial conflicts**. The 97 mapped-subtype/candidate-label conflicts remain open for their own adjudication; no claim-level completeness or publication readiness is implied.


### Additional Partial page-owner audit — 30 structural mappings (2026-12-03)

- Promoted 30 Partial-only units to mapped after reading canonical page bodies: 116, 121, 140, 151, 160, 177, 181, 201–207, 210, 214, 265, 268, 269, 281, 283–285, 299, 303, 309, 311, 313, 375 and 387.
- Evidence spans pronoun object contrast and tonic/emphatic forms; discourse anaphora; relative-clause/clitic triggers; PT-BR/PT-PT clitic register; cardinal determiners and large-number scale; temporal/directional/causal/purpose/instrumental/source/manner prepositions; preposition + infinitive; PP complements; verbal derivation; habitual/generic present; tense relations; relative mood; independent subjunctive; epistemic and volitional modality; infinitive choice; constituent and contrastive negation.
- Kept caveats for all broader inventories (e.g. colloquial object strategies, full numerical classes, spatial/temporal preposition systems, full tense reference model, evidential scales and scope diagnostics). Mapping does not mean exhaustive teaching.
- The canonical crosswalk still has 1,320 data rows and 889 unique IDs; there are 97 repeated-status conflicts, zero mapped-vs-Partial conflicts, and 196 unique Partial-family IDs remaining.


### Further Partial page-owner audit — 12 structural mappings (2026-12-03)

- Mapped 494 (relative-clause mood) to future-subjunctive and trigger pages, retaining the full clause-type selection matrix as a depth check.
- Mapped 647 (lexical ambiguity) to the false-friends page's explicit context-dependent polysemy examples; a full homonymy/polysemy taxonomy remains open.
- Mapped 10 conjunction units: 782, 785, 788, 789, 790, 802, 803, 806, 808 and 813. The coordinating/subordinating pages explicitly distinguish core conjunction classes, connective adverbs, explanatory/conclusive uses, correlatives and selected fixed locutions. Consolidated diagnostics and full inventories remain open.
- Current crosswalk totals: 1,320 data rows, 889 unique IDs, 97 repeated-status conflicts, zero mapped-vs-Partial conflicts, and 184 unique Partial-family IDs remaining.


### Additional Partial review — interaction and text genres (2026-12-03)

- Re-read canonical page bodies in `pragmatics.ts` and `discourse.ts` for 12 units: 654, 658, 661, 673 and 686, 688–694.
- Kept all 12 units Partial. Existing pages provide adjacent coverage (requests/invitations, pragmatic particles, indirect requests, anaphora, discourse markers, tense/aspect and reported speech), but do not demonstrate the requested full scope: offer/refusal sequences, agreement/disagreement mitigation, implicature diagnostics, paragraph-level progression, narrative/descriptive/expository/argumentative structures, academic/journalistic conventions, or spoken turn-taking/repair.
- This was a page-body negative adjudication pass; no page content, catalog entries or crosswalk statuses were changed. Do not promote a unit merely because a related page contains useful examples.
- The crosswalk baseline at this pass remains 1,320 data rows, 889 unique IDs, 97 repeated-status conflicts, zero mapped-vs-Partial conflicts and 184 Partial-family IDs; no new crosswalk calculation was performed.


### Sentence-type and illocutionary-force Partial adjudication — 12 dedicated draft owners (2026-12-03)

- Re-read actual page bodies and source lists in `syntax-production.ts`, `coverage-closure-production-3.ts`, `sentence-types-production.ts` and `sentence-types-production-2.ts`.
- Changed 12 crosswalk units to **mapped — dedicated candidate**: 833, 835, 841, 843, 844, 845, 846, 848, 849, 850, 852 and 853. These are structural owner mappings only. All corresponding owners remain `status: "draft"`; no page was published and no unit was declared claim-level closed.
- Retained Partial for 836, 837, 838, 840, 842, 847 and 851. Reasons: no dedicated hortative owner; adjacent rather than systematic directive taxonomy; no explicit affirmative polarity system; no marked-declarative taxonomy; minimal-answer owner remains review-status; imperative-softening draft has a thin body and three Ciberdúvidas citations on punctuation/interjections rather than mitigation; no consolidated PT-BR/PT-PT sentence-type comparison.
- The imperative-softening source mismatch is a concrete reason not to map ID 847 yet. Do not treat a source list's presence as evidence that it supports the page's claims.
- Recalculated crosswalk: **1,320 data rows, 889 unique IDs, 97 repeated-status conflicts, zero mapped-vs-Partial conflicts, 172 unique Partial-family IDs**.
- No catalog IDs, routes, publication states or `main` content changed. PR #14 remains draft.


### Null arguments, ellipsis and related reference structures — 11 owner mappings (2026-12-03)

- Inspected actual bodies in `core-production-3.ts`, `reference-production-2.ts`, `coverage-closure-production-2.ts` and `phonetics.ts`.
- Changed 11 units to mapped candidate: 876–881 and 883–887. Dedicated draft owners cover null direct/oblique objects, null possessors, VP ellipsis, emphatic affirmation, biased polar questions and bare nominals/topic-subject constructions. One integrated draft owner covers three separate null-subject inventory units (885–887); this is one page owner, not three duplicate pages.
- Retained Partial for 882 because its canonical `minimal-answers` owner is still review-status, and for 888 because secondary stress is embedded in the general stress page with only a BP-specific source and no PT-PT/style-specific evidence.
- All mapped candidate owners remain draft. This records structural ownership only, not claim-level closure or publication approval.
- Recalculated crosswalk: 1,320 data rows, 889 unique IDs, 97 repeated-status conflicts, zero mapped-vs-Partial conflicts and 161 unique Partial-family IDs.


### Interjection system Partial adjudication — 16 structural owner mappings (2026-12-03)

- Inspected the full `interjections` body (12 use cases, 49 examples, 10 sources) and the punctuation owner (4 use cases, 14 examples, 2 references).
- Changed 16 units to mapped candidates: 814–829. ID 814 has the dedicated interjection-system owner; IDs 815–827 and 829 are embedded in the interjections guide; ID 828 is embedded in the sentence-type/punctuation draft. The interjections page remains `status: "draft"`; these are structural mappings only.
- Retained Partial for 830 because Ukrainian-Portuguese correspondences are functional/contextual, not demonstrated one-to-one false friends, and there is no learner-evidence ledger.
- Open gaps remain in full inventories, transcription/prosody, regional/register boundaries (especially PALOP), response-token/discourse-marker taxonomy and complete punctuation coverage.
- Recalculated crosswalk: 1,320 data rows, 889 unique IDs, 97 repeated-status conflicts, zero mapped-vs-Partial conflicts and 145 unique Partial-family IDs.


### AJ Partial body audit — phrase-internal and discourse structures (2026-12-03)

- Re-read actual loaded bodies for units 854–859 and 862–863 across `syntax.ts`, `coverage-closure-production-3.ts`, `adjectives-production-2.ts`, `nouns.ts` and `discourse.ts`; used the explicit phrase-level distinctions in `noun-phrase`, `prepositional-phrase`, `attributive-adjectives`, `predicative-adjectives`, `coordination` and `ellipsis` as evidence.
- Kept all eight units Partial. Existing material is real but incomplete: no full AP/AdvP internal structure; no systematic noun/adjective complement taxonomy and selection diagnostics; no integrated nominal-modifier taxonomy; no apposition system; no free-indirect-discourse analysis; and no denotative-word/particle taxonomy.
- Units 860 (phrase vs clause coordination) and 861 (ellipsis vs zeugma) remain plausible embedded mappings, with the wider construction inventories open.
- No learner-facing content, catalog identity, route, publication status or crosswalk disposition changed. This is a conservative negative adjudication, not a claim that related pages contain no useful teaching material.
- Aggregate crosswalk figures remain 1,320 rows / 889 unique IDs / 145 Partial-family IDs / 97 mapped-subtype conflicts / zero mapped-vs-Partial conflicts.


### Phonetics Partial body audit — units 551, 557–560 and 568–581 (2026-12-03)

- Inspected the actual five canonical page bodies in `phonetics.ts`: overview, vowels, nasal vowels/diphthongs, consonants and stress; also checked adjacent reading-rule, contraction, punctuation, question and clitic material.
- Kept all 16 units Partial. Existing pages cover the graph/phoneme/realization distinction, selected vowel and consonant patterns, nasal diphthongs, stress and broad variety notes, but not the requested full inventories or diagnostics: allophony, oral diphthongs/triphthongs/glides, consonant inventory, syllable structure/syllabification, phrase prosody/intonation/rhythm, connected speech, phonetic elision/linking, IPA method or pronunciation lookup/unfamiliar-word workflow.
- Explicitly distinguished grammatical/orthographic contractions and clitic placement from phonetic connected-speech processes. Neither can substitute for a sound-level account.
- No learner-facing content, catalog IDs, routes, page statuses or crosswalk dispositions changed. This is a conservative scope audit, not a claim that the existing phonetics guides lack value.
- Aggregate crosswalk figures remain 1,320 rows / 889 unique IDs / 145 Partial-family IDs / 97 mapped-subtype conflicts / zero mapped-vs-Partial conflicts.


### Orthography and semantics Partial body audit (2026-12-03)

- Inspected `punctuation` in `spelling.ts`, `aspect-overview` and `reference-overview` in `semantics.ts`, `adverb-scope` in `adverbs-deep.ts`, and adjacent direct-speech, reading-rule, relative-clause and tense/aspect material.
- Kept 20 units Partial: punctuation marks and information structure (601–605, 609–610, 612); lexical/grammatical meaning and lexical event structure (616, 619–624, 628–629); and reference/ambiguity diagnostics (642, 645–646).
- Explicitly distinguished syntactic ellipsis from ellipsis points, orthographic contractions from phonetic processes, broad aspect examples from lexical-aspect class diagnostics, and scope examples from a general semantic ambiguity framework.
- No learner-facing content, catalog identities, routes, publication states or crosswalk dispositions changed. This is a conservative body audit, not a finding that the related pages lack useful coverage.
- Aggregate crosswalk figures remain 1,320 rows / 889 unique IDs / 145 Partial-family IDs / 97 mapped-subtype conflicts / zero mapped-vs-Partial conflicts.


### Lexical variation and multiword-expression Partial body audit — five units (2026-12-03)

- Inspected the actual bodies for collocations-overview, verb-noun-collocations and false-friends in lexical-grammar.ts; speech-acts and register-and-directness in pragmatics.ts; discourse-markers in discourse.ts; and PT-BR/PT-PT plus PALOP regional pages in regional.ts.
- Kept units 712, 713, 715, 717 and 718 Partial. The repository has real adjacent teaching content, but lacks (respectively) a broad multiword-expression taxonomy; a function/register/variety-aware formulaic-sequence inventory and productive retrieval progression; a lexical-calque taxonomy and transfer-detection method; systematic lexical register sets; and a source-scoped PT-BR/PT-PT/PALOP lexical comparison.
- No learner-facing page, catalog identity, route, publication status or crosswalk status changed. This is a conservative scope adjudication, not a finding that the existing pages are empty or unusable.
- Aggregate crosswalk figures remain 1,320 rows / 889 unique IDs / 145 Partial-family IDs / 97 mapped-subtype conflicts / zero mapped-vs-Partial conflicts.


### Coordination figures and false-equivalent conjunctions — Partial adjudication (2026-12-03)

- Inspected `coordination` and `syntactic-rhetorical-figures` in `syntax.ts`, plus `coordinating` and `subordinating` in `conjunctions.ts`.
- Reconciled units 804 (asyndesis) and 805 (polysyndesis/repeated coordinators) from Partial to **mapped — dedicated (draft)** because the dedicated `syntactic-rhetorical-figures` draft explicitly defines, contrasts and exemplifies both patterns. The page remains draft; this is structural ownership only, not claim-level closure or publication approval.
- Kept unit 812 (false-equivalent conjunctions) Partial: no conjunction-specific Ukrainian–Portuguese contrastive inventory or context-sensitive diagnostics were found.
- Updated the crosswalk in place (no duplicate status rows) and refreshed the aggregate: 1,320 rows / 889 unique IDs / 143 Partial-family IDs / 97 mapped-subtype conflicts / zero mapped-vs-Partial conflicts.
- No learner-facing page content, route or publication status changed.


### Adverbial noun-phrase modification and register Partial body audit — two units (2026-12-03)

- Inspected the actual adverb and quantifier page bodies in `adverbs.ts`, `adverbs-deep.ts` and `determiners.ts`.
- Kept unit 771 Partial: existing material correctly separates degree adverbs from nominal quantifiers but does not analyse adverb-like NP modifiers, their attachment/scope or category diagnostics.
- Kept unit 781 Partial: adverb position/scope and limited variety notes do not amount to register-labelled adverb/adverbial-locution inventories.
- No learner-facing page, catalog identity, route, publication status or crosswalk mapping changed. Aggregate remains 1,320 rows / 889 unique IDs / 143 Partial-family IDs / 97 mapped-subtype conflicts / zero mapped-vs-Partial conflicts.


### Complete Partial inventory reconciliation — 2026-12-03

- Re-parsed every row in the canonical crosswalk table (1,320 rows; 889 unique inventory IDs), grouped repeated rows by unit ID, and checked distinct status labels rather than applying a last-row-wins rule.
- The current reconciled result is **143 unique Partial-family IDs**: 123 exact `partial` plus 20 qualified Partial labels (15 draft candidates, one review candidate, one review/alias candidate, one embedded draft candidate, one inventory anomaly and one unmapped candidate).
- The table has 97 IDs with differing repeated status labels and **zero** mapped-vs-Partial conflicts. The full 143-unit index, grouped by domain and with qualified statuses preserved, is in `PARTIAL-CROSSWALK-CONFLICT-REGISTER-2026-12-03.md` under “Повний актуальний реєстр Partial”.
- Historical notes that report 145 are a pre-reconciliation snapshot; units 804 and 805 have since been reconciled to `mapped — dedicated (draft)`. They are structurally assigned but not publication-ready. Unit 812 remains Partial.
- Unit 198 (`sobre`) is an inventory duplicate anomaly and should not be treated as an independent missing content page until the canonical inventory is corrected.
- These 143 are not all “missing pages”: they comprise depth, evidence, contrastive coverage, diagnostics, editorial review, draft ownership and one inventory anomaly. No blanket promotion or publication claim is justified.


### Numeral Partial implementation — 10 units (2026-12-03)

- Added nine dedicated draft pages for units 163, 164, 165, 166, 167, 171, 172, 173, 174 and 178 in `src/content/pages/numerals.ts`; registered all nine in `src/content/catalog.ts`.
- Coverage includes multiplicative/fractional/collective numerals, decimal numbers and percentages, durations, money amounts, measurements, ranges/intervals and numerals functioning as noun phrases.
- Reconciled the ten crosswalk rows to `mapped — dedicated (draft)` and removed them from the unresolved Partial index. Current unresolved Partial-family count is 133.
- These are draft teaching materials, not publication-ready resolutions. Source/claim verification, editorial QA, build and CI checks remain open. No base branch modified.


### Pragmatic speech-act implementation — four units (2026-12-03)

- Added dedicated draft pages and catalog entries for units 654 (offers), 658 (agreement/disagreement), 661 (refusals) and 673 (conversational implicature).
- Updated all repeated Partial rows for these IDs in the crosswalk to `mapped — dedicated (draft)`, preventing stale Partial-vs-mapped conflicts.
- Remaining Partial-family count is 129. The new drafts require source/claim verification, editorial QA and successful CI before publication readiness.


### Semantic implementation — 11 units (2026-12-03)

- Added dedicated drafts for lexical vs grammatical meaning; lexical aspect classes (states, activities, accomplishments, achievements); event structure; continuation/termination; and semantic/structural ambiguity.
- Registered all five page IDs in the catalog and reconciled all repeated crosswalk rows for units 616, 619–624, 628–629, 645–646.
- Remaining Partial-family count is 118. Drafts require source/claim review, specialist QA and CI before publication readiness.


### Discourse implementation — nine units (2026-12-03)

- Added five catalogued drafts for paragraph cohesion; narrative/description/exposition/argumentation; academic/formal and journalistic prose; spoken discourse; and paraphrase/reformulation.
- Reconciled all repeated Partial rows for units 686, 688–694 and 701.
- Current unresolved Partial-family count is 109. Drafts remain subject to source verification, editorial QA and CI.


### Phonetics implementation — 17 units (2026-12-03)

- Added six draft owners: phonological system; vowel/glide sequences; syllable structure; prosody/intonation/rhythm; connected-speech processes; IPA/pronunciation lookup.
- Reconciled all repeated crosswalk rows for units 551, 557–560, 568–569 and 572–581.
- Remaining Partial-family count is 92. These highly variety-sensitive drafts require phonetics specialist review, reliable PT-PT/PT-BR audio and source verification, editorial QA and passing CI.


### Pronoun and relative-construction implementation — three units (2026-12-03)

- Added catalogued draft pages for null subject omission, o que constructions and free relatives.
- Reconciled all crosswalk rows for units 120, 134 and 135; remaining Partial-family count is 89.
- Corrected the example metadata in pronouns.ts before proceeding; source review, editorial QA and CI remain open.


### Sentence-type and directive implementation — six units (2026-12-03)

- Added drafts for hortative/exhortative constructions, direct/indirect directives and affirmative polarity/marked declaratives; expanded the existing regional sentence-type comparison page for PT-BR/PT-PT and linked the existing imperative-softening draft to unit 847.
- Reconciled all repeated crosswalk rows for units 836, 837, 838, 840, 847 and 851.
- Remaining Partial-family count is 83. Drafts need specialist source/variety review, editorial QA and CI.


### Punctuation and cataphora implementation — nine units (2026-12-03)

- Expanded the punctuation page with dash/dialogue, quotation/nesting, parentheses/brackets, question/exclamation marks, ellipsis points, information structure, direct speech and end-of-line word division.
- Expanded anaphora/cataphora with forward-reference diagnostics and coreferential vs associative distinctions.
- Reconciled units 601–605, 609–610, 612 and 642. Remaining Partial-family count: 74.
- Source/claim review and editorial QA remain open.


### Lexical coverage implementation — five units (2026-12-03)

- Added and catalogued five pages for multiword expressions, formulaic sequences, lexical calques, lexical register variation and regional lexical variation.
- Reconciled all repeated crosswalk rows for units 712, 713, 715, 717 and 718.
- Remaining Partial-family count is 69. These drafts need dictionary/corpus evidence, lexical specialist review and editorial QA.


### Sociolinguistic variation implementation — six units (2026-12-03)

- Added and catalogued a unified variation framework for social, channel, pronunciation, lexical, agreement and discourse/pragmatic variation.
- Reconciled all repeated crosswalk rows for units 729, 731, 737, 738, 740 and 742.
- Remaining Partial-family count is 63. Treat this as a draft taxonomy; empirical claims require variety-scoped dictionary/corpus/audio evidence and editorial review.


### Specialized conjunction implementation — five units (2026-12-03)

- Added and catalogued one page for conformative, proportional, modal/hypothetical and locative linking, with a careful distinction between conjunctions and relative/interrogative adverbs.
- Added contrastive diagnostics for Ukrainian-Portuguese conjunction equivalents.
- Reconciled units 798–801 and 812. Remaining Partial-family count: 58. Grammar/source review and editorial QA remain open.


### Phrase-internal structure implementation — units 854–859 (2026-12-04)

- Added the dedicated learner-facing draft `phrase-internal-structure` in `src/content/pages/syntax.ts` and registered it in `src/content/catalog.ts`.
- Covers adjective phrases (AdjP), adverb phrases (AdvP), complements of nouns, noun modifiers, apposition, and complements of adjectives. Distinguishes head-selected complements from degree modifiers, restrictive from appositive modification, and syntactic apposition from selected nominal complements.
- Added Portuguese examples, Ukrainian functional contrasts, and framework/variety caveats. Grounding: Eckhard Bick's *Portuguese Syntax* (AdjP/AdvP and group-level functions), Ciberdúvidas on noun/adjective complements and modifiers, and the Tycho Brahe Portuguese parsing manual.
- **TDD evidence:** regression test added first in commit `519a055`. Static-site run [47297238128](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47297238128) showed the expected RED failure at the missing page assertion (265/266 tests passed). After implementation, Reference QA [47297567424](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47297567424) passed typecheck, lint, content audit and build; exact-head Reference QA [47297610237](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47297610237) also passed on `0547867`. Static-site validation for that exact source head was still running when this plan note was prepared; the subsequent documentation-only commits require a fresh exact-HEAD check.
- Reconciled all six crosswalk rows for units 854–859 to `mapped — dedicated (draft); claim-level review open`. Refreshed the Partial register and current summary.
- Current structural inventory: **1,320 rows / 889 unique IDs / 97 IDs with differing repeated statuses / 0 mapped-vs-Partial conflicts / 52 Partial-family IDs**. These are structural dispositions, not publication readiness.
- PR #14 remains draft and unmerged; `main` is untouched.


**Static-test correction and review (2026-12-04):** Validate static site on intermediate HEAD `a06d2b7` failed 265/266 tests because the regression test required the explicit Portuguese label `modificador restritivo`, while the guide then only used the Ukrainian equivalent. Added the Portuguese labels `modificador restritivo` and `modificador apositivo` in source commit `449fb53`. On that source HEAD, Reference QA [run 47297945162](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47297945162) passed typecheck, lint, content audit and production build; static-site validation [run 47297945279](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47297945279) was still running at dependency installation. The documentation update below requires a fresh exact-HEAD CI check.

**Self-review:** reviewed the five-file diff against the phrase-structure scope. No critical or important implementation defect identified in the inspected diff. Minor follow-up remains intentionally open: claim-level source checking, more region-labelled examples and editorial/learner review. This is a self-review; no separate reviewer agent was available. The page remains draft, not publication-approved.


### Compounding and lexical-creation implementation — units 541, 543–545 and 547 (2026-12-04)

- Added `compounding-and-lexical-creation` in `src/content/pages/word-formation.ts` and registered the canonical catalog row. The draft covers morphological/morphosyntactic composition, noun/adjective/verb compounds, adjective agreement, lexicalisation, productivity, semantic opacity and neologism mechanisms.
- Distinguished lexical compound verbs (`bem-fazer`, `maldizer`) from syntactic verbal periphrases (`vai estudar`, `tem feito`); no productive verb-compounding rule is inferred from the small attested example set.
- Source basis: DGE `Dicionário Terminológico` (2008), Ciberdúvidas on lexical creation and lexicalisation, Dores & Cordeiro (eds.), `Estudos do léxico` (2022), and the Instituto Politécnico de Macau's `Vocabulário do Português` (2.ª ed.) for compound-verb examples. Regional/time scope is explicit for the illustrative Brazilian blend `coronga`.
- **TDD RED:** the test-only commit `99b60dc` triggered Validate static site run [47312709346](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47312709346), which failed exactly at the new assertion that the dedicated page was absent (266/267 tests passed). Content was added only after that expected failure.
- Reconciled all ten repeated crosswalk rows for units 541, 543, 544, 545 and 547 to `mapped — dedicated (draft); claim-level review open`. Refreshed the current Partial register and both conflict tables from the canonical crosswalk. Partial-family inventory decreases from 52 to **47**; 1,320 rows and 889 inventory IDs remain unchanged.
- No merge, publication, or base-branch change. Final exact-HEAD Reference QA and static-site validation are required after documentation updates.


**Self-review — compounding batch (2026-12-04):** Reviewed the complete six-file change set against the Task 2 scope and the current crosswalk. No Critical or Important defect identified. The page keeps the lexical/syntactic verb distinction explicit, qualifies the traditional adjective example with a current respectful-language note, separates historical truncations from genuinely new items, and scopes the Brazilian blend regionally. Minor deferred: specialist review of the lexical status and current frequency/register of individual compounds, plus corpus/dictionary verification of further PT-PT/PT-BR/PALOP examples. No separate reviewer agent was available; this is author self-review and is weaker than an independent review. The page remains `draft`, not publication-approved or merge-approved.


**Exact-HEAD verification — compounding batch (2026-12-04):** On implementation/documentation HEAD `78200429337a8763e8a3333e5413864b43fafea7`, Reference QA [run 47313377998](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47313377998) passed dependency installation, typecheck, lint, `audit:content` and production build. Validate static site [run 47313378404](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47313378404) passed typecheck, lint, **267/267 tests**, static build, sitemap generation and artifact verification. This is exact-HEAD technical evidence only; it does not close linguistic claim review or publication approval.


### Irregular and suppletive verb paradigms — units 243, 252 and 253 (2026-12-04)

- Expanded the existing canonical `irregular-verbs` article in `src/content/pages/verbs.ts`; no duplicate catalog identity or new route was added. The page now distinguishes local stem/ending irregularity from suppletion, explains the historical stem series of `ser` and `ir` (including shared `fui`), and provides structured key-form coverage for `fazer` and `dizer`.
- Explicitly distinguishes morphological irregularity from orthographic accommodation (`ficar → fiquei`, `chegar → cheguei`, `começar → comecei`). The `fazer` and `dizer` paradigms include present, strong preterite, subjunctive, future subjunctive, future and participle forms.
- Source basis: Ciberdúvidas on ser/ir roots and regular vs irregular verbs; Linguagem.pt's irregular-verb paradigm overview; Priberam conjugation tables for `fazer` and `dizer`.
- **TDD RED:** test-only HEAD `33b59ee` failed exactly because the expanded canonical guide was absent (267/268 passed; Validate static site [run 47313864027](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47313864027)). The page was expanded after that expected failure. A follow-up test-boundary correction in `45f81ba` scopes assertions to the canonical page rather than subsequent module entries.
- Crosswalk units 243, 252 and 253 now point to the expanded `irregular-verbs` draft owner. The current Partial inventory decreases from 47 to **44**; aggregate crosswalk remains 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. Catalog remains at 376 unique IDs.
- Exact source/test HEAD `45f81bae02aec2b16d4a4ee5442471de68bb7272`: Reference QA [run 47314295382](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47314295382) passed typecheck, lint, `audit:content` and production build. Static validation [run 47314295451](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47314295451) passed **268/268 tests**, static build, sitemap and artifact verification.
- **Self-review:** no Critical or Important defect identified. Minor deferred: specialist review of the exact historical/morphological analysis of the ser/ir root series and a broader PT-PT/PT-BR/PALOP usage review of the paradigm examples. This is author self-review, not an independent review; the canonical page remains `draft` and is not publication-approved.



### Aspectual and phase periphrases — units 341, 343, 344, 349 and 350 (2026-12-04)

- Expanded the existing canonical `aspect-overview` and `continuation-termination` pages in `src/content/pages/semantics.ts`; no duplicate page, catalog ID or route was created.
- The overview now distinguishes lexical aspect, grammatical viewpoint and phase operators, and maps inceptive, progressive, continuative, iterative, cessative/terminative and resultative constructions. The detailed page explains `continuar a`, `andar a`, `ficar a`, `deixar de`, `parar de`, `terminar de` and the context-sensitive readings of `acabar de`.
- Examples distinguish PT-PT infinitival patterns from frequent PT-BR gerundial patterns without presenting a categorical ban. Source trail: Ciberdúvidas on lexical vs grammatical aspect and verbal periphrases; Roberlei Bertucci's USP thesis on aspectual verbs in Brazilian Portuguese; Lúcia Moreira Pereira's UCPEL dissertation (sections on Brazilian and European Portuguese); Revista GELNE on aspectual periphrases.
- **TDD RED:** test-only HEAD `65ee3bb` failed exactly at the absent integrated phase map (268/269 passed; Validate static site [run 47325412748](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47325412748)). Reference QA [run 47325412725](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47325412725) passed typecheck, lint, content audit and build on the test-only HEAD. Content expansion followed the expected RED failure. A follow-up assertion was aligned to the grouped formula label; full post-change test suite is still required.
- Reconciled all repeated crosswalk rows for units 341, 343, 344, 349 and 350 to `mapped — dedicated (draft); claim-level review open`. Unit 357 (`ter de / ter que`) remains Partial for separate modal-construction and regional/register review.
- Partial-family inventory decreases from 44 to **39**: 26 exact Partial and 13 qualified Partial IDs. Aggregate crosswalk: 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. Partial register was regenerated and checked against all 889 crosswalk IDs; its 39 IDs match exactly.
- **Self-review:** no Critical or Important defect identified. Minor deferred: specialist review of the phase taxonomy (which varies among grammatical frameworks), corpus-based frequency comparisons by region/register, and review of individual example naturalness. This is author self-review, not an independent review; pages remain draft and are not publication-approved.


**Verification correction (2026-12-04):** First post-content Reference QA on `c99e55e` exposed two missing commas between page objects in `semantics.ts` (TypeScript TS1005 at lines 54 and 225). Added the separators in `538b374`; this was a source syntax defect, not a test assertion issue. Both required workflows must be green on the resulting exact HEAD before this batch is called technically verified.

**Exact source/test HEAD verification — aspectual periphrases (2026-12-04):** On `fe48a259272c7656a98b9dbec51c600c4a533f65`, Reference QA [run 47326076957](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47326076957) passed typecheck, lint, `audit:content` and production build. Validate static site [run 47326076880](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47326076880) passed **269/269 tests**, static build, sitemap generation and artifact verification. The typecheck caught and led to correction of unsupported `variety` values (`PT-PT`/`PT-BR` → schema values `PT`/`BR`) before this green run. This is technical evidence only; the articles remain draft pending linguistic and editorial review.


### Modal necessity and ter de / ter que — unit 357 (2026-12-04)

- Expanded the existing canonical `ter-de` page in `src/content/pages/periphrases.ts`; no duplicate page, catalog identity or route was created.
- The guide now distinguishes modal `ter de + infinitivo` and `ter que + infinitivo` as contemporary necessity/obligation variants; the separate relative-`que` reading in `Tenho muito que fazer` / `Não tenho nada que comer`; person/tense inflection on `ter`; and PT-PT/PT-BR frequency/register tendencies.
- The 70% / 30% figure is scoped strictly to one reported PT-PT journalistic sample (2012–2019). The source's own methodology notes no spoken/written or register filtering and omissions in the paradigm sample; the figure is not generalized to the whole language or to PT-BR. The Brazilian preference is described qualitatively and with a caveat, not presented as a quantified result from that corpus.
- Source trail: Ciberdúvidas (2016) on historical normative distinction and attested modal use; Ciberdúvidas (2025) on contemporary usage and limited corpus sample; Direção-Geral da Educação learning resource; Dicio lexical entry for the contemporary Brazilian description.
- **TDD RED:** test-only HEAD `3df27e9` failed exactly because the canonical page lacked the paired modal example `Tenho que trabalhar` (269/270 passed; Validate static site [run 47331212080](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47331212080)). An earlier run exposed and corrected a selector mismatch before the intended RED failure was observed. The production expansion followed the expected missing-content failure.
- Crosswalk repeated rows for unit 357 now map to the expanded canonical draft owner. The Partial register's current table was reconciled against the crosswalk: **38 Partial-family IDs** remain (25 exact `partial`, 13 qualified variants), down from 39. Aggregate crosswalk remains 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. The current Partial ID list matches the crosswalk exactly.
- **Exact source/test HEAD** `1736ed5ef3871d150997c2c7b02663805fb0a588`: Reference QA [run 47331941584](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47331941584) passed typecheck, lint, `audit:content` and production build. Validate static site [run 47331941412](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47331941412) passed **270/270 tests**, static build, sitemap generation and artifact verification.
- **Self-review:** no Critical or Important issue identified. Minor deferred: independent corpus work across spoken/written PT-PT and PT-BR, additional PALOP evidence, and specialist review of the historical/grammatical analysis of relative que vs the auxiliary linker analysis. This is author self-review, not an independent reviewer; the page remains `draft` and is not publication-approved.


### Spatial, nominal-government and comparative prepositions — units 200, 208, 213 and 215 (2026-12-04)

- Added and registered four dedicated draft owners: `spatial-prepositions` (unit 200), `comparative-markers` (208), `nominal-government` (213) and `preposition-meaning-contrasts` (215).
- Unit 200: mapped static location, source, goal, path, boundary and orientation; distinguished simple prepositions from multiword locutions; qualified the a/para distinction and PT-BR movement patterns rather than making absolute claims.
- Unit 208: covered comparative equality, inequality, relative superlative and `em comparação com`; explicitly distinguished comparative connectors `que/do que/como/quanto` from prepositional phrases and separated grammatical degree comparison from rhetorical analogy.
- Unit 213: added nominal government for nouns, adjectives and adverbs; distinguished selected nominal complements from possession and free modification; included lexical variation such as `necessário a/para` according to complement type.
- Unit 215: added contrasts where preposition choice changes participant role or lexical interpretation (`falar com/de/sobre`, `assistir a` vs direct-object use, `respeitar` vs `dizer respeito a`); distinguished selected government from free adjuncts; recorded sourced PT-PT/PT-BR dative-frame variation for `roubar`.
- Source trail: UNESP research on spatial image schemas; a semantic inventory of Portuguese prepositions; Tycho Brahe/UNICAMP comparative-clause annotation; Pereira, Pinto & Pratas (2014); Ciberdúvidas on comparative markers and nominal government; Linguagem.pt on government; and the 2024 *Languages* article on the prepositional accusative.
- **TDD RED:** test-only HEAD `fdabef1` failed on the absent `spatial-prepositions` owner (270/271 passed; Validate static site [run 47333202306](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47333202306)). A later failing assertion was a test fixture mismatch (`falar de` vs the actual `Falei da Ana.` example) and was corrected to assert the concrete example.
- The first source typecheck exposed missing array terminators after appending page objects, and a missing comma before the new valency object. These were traced to the append boundary, corrected, and verified on the final source/test HEAD.
- Crosswalk and Partial register now reconcile all four units. Partial-family count decreases from **38 to 34** (22 exact Partial, 12 qualified); aggregate remains 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. Four new learner-facing pages added, bringing the total from 44 to **48**. This is structural draft coverage, not publication approval.
- **Exact source/test HEAD** `b7942b89ace8ed3e7c31b9cf93599a05f4546f17`: Reference QA [47334185904](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47334185904) passed typecheck, lint, content audit and build. Validate static site [47334185916](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47334185916) passed **271/271 tests**, static build, sitemap and artifact verification.
- **Self-review:** no Critical or Important issue identified. Deferred specialist review of spatial a/para and regional movement patterns, comparative ellipsis analysis, and nomenclature for nominal complements. Author self-review only; no independent reviewer was available. Pages remain draft.


### Unit 451 — coordinated adjectives (2026-12-04)

- Re-opened the existing canonical `adjective-coordination` draft in `src/content/pages/adjectives-production-2.ts`; did not create a duplicate page or catalog ID.
- Expanded it from a short overview into a structured guide to shared attributive modification, coordination with `e` and `ou`, plural nouns with distributive singular adjectives (`os domingos anterior e posterior ao Natal`; `as blusas verde e amarela)), plural adjective agreement when both qualities apply to every referent, and the boundary with predicative adjective coordination.
- Added agreement diagnostics and scope/ambiguity treatment, including the distinct construction in which one adjective modifies two coordinated nouns. Explained that pre-/postnominal position affects possible agreement and readings; no single surface form should be treated as an automatic ambiguity resolver.
- Added Ukrainian contrast without inventing an L1 error: the broad coordination pattern is familiar in Ukrainian; the learning task is to track Portuguese agreement and the semantic distribution of modifiers.
- Added a cautious PT-BR/PT-PT note: the cited material does not establish a systematic variety split for adjective coordination. No unsupported regional generalisation was added.
- Sources embedded in the page: Fundação Calouste Gulbenkian, *Gramática do Português*, Vols. I–II; Ciberdúvidas responses on adjective/noun coordination (2010, 2011, 2020, 2023) and singular/plural agreement with collective readings (2026).
- Added a regression test contract before the content edit, then corrected its source boundary and Ukrainian terminology selectors. The contract assertions were checked against the fetched current source and all 9 checks passed in-memory. This is not a local `node --test` run; no current-HEAD CI run was returned by the available workflow lookup, so do not claim full CI verification or a captured TDD RED run.
- Updated both repeated unit-451 crosswalk rows to `mapped — dedicated (draft); claim-level review open`, recorded the adjudication, and removed 451 from the active Partial register. Structural coverage moves from **119/143 to 120/143 (83.9%)**; **23 Partial-family IDs** remain (11 exact `partial`, 12 qualified).
- The page remains `draft`; independent specialist review, claim-level approval, full corpus verification and publication readiness remain open. PR #14 remains Draft and unmerged; `main` is untouched.


### Units 458 and 460 — subject and predicative clauses (2026-12-04)

- Added canonical draft page `subject-predicative-clauses` to `src/content/pages/syntax-production-3.ts` and registered it in the catalog. It reuses the existing complement-clause architecture rather than creating another generic complement overview.
- Unit 458: distinguishes completive clauses functioning as grammatical subjects from direct-object completives; covers postverbal extraposition, preposed finite subjects, infinitival subjects, and why postverbal position alone does not diagnose object function.
- Unit 460: adds predicative completives after copular verbs and contrasts them with subject clauses and direct-object clauses; flags inverse copular/equative structures where surface order is not a safe diagnostic.
- Added examples including `É importante que todos participem`, `Que todos participem é importante`, `A verdade é que não temos tempo`, and `Quero que venhas`; included Ukrainian functional contrast and a cautious PT-PT/PT-BR note without unsupported frequency claims.
- Sources linked in-page: four Ciberdúvidas responses (subject function, subject vs predicative distinction, completive clause functions, and preposing) plus Fundação Calouste Gulbenkian, *Gramática do Português*, Vol. III.
- Added one regression test checking the page/catalog identity, structural contrasts, examples and source trail. No separate TDD RED run was captured before implementation; do not claim strict TDD.
- Reconciled both repeated crosswalk rows for 458 and 460 and removed both from the active Partial register. Partial-family count moves from **23 to 21**. Both new mappings remain draft and do not imply claim-level approval or publication readiness.
- Fresh exact-HEAD Reference QA and static-site validation are required before treating the batch as CI-verified.


### Units 497 and 505 — passive agents and meteorological predicates (2026-12-04)

- Expanded the existing `agent-expression` and `impersonal-constructions` owners in `src/content/pages/passive.ts`; no duplicate page or catalog identity.
- Unit 497: distinguishes `por` passive agents (normally corresponding to the active subject) from restricted/context-sensitive `de` agent phrases, cause, instrument and adjective complements. Adds active/passive pairs and source links to Ciberdúvidas and Dúvidário.
- Unit 505: inventories literal impersonal meteorological predicates `chover, nevar, trovejar, ventar, relampejar`; explains third-person singular, `fazer` weather expressions, `estar` + adjective, PT-PT `estar a + infinitive`, PT-BR `estar + gerund`, existential `haver`, and figurative personal uses with agreement (`Choveram críticas`). Sources include Ciberdúvidas and Instituto Federal Sul-rio-grandense.
- Added two regression tests before the content edit. No completed test-only RED run was captured.
- Reconciled all repeated crosswalk rows and removed 497 and 505 from the Partial register. Partial-family count decreases from **21 to 19** (7 exact, 12 qualified). Zero mapped-vs-Partial conflicts.
- Both owners remain draft. Exact-HEAD CI and specialist/claim-level review remain necessary.


### Units 771 and 781 — NP-scope adverbs and adverbial register variation (2026-12-04)

- Expanded existing `adverbs-degree` in `src/content/pages/adverbs.ts`: NP-scope `quase`, focalisers `até/mesmo`, and distinction between `muito` as nominal quantifier, adjective-degree modifier and VP modifier. Added Ciberdúvidas and Gulbenkian source metadata.
- Expanded existing `adverbial-locutions` in `src/content/pages/adverbs-production-3.ts`: informal PT-BR intensifiers (`à beça`, `pra burro`), frequentative `vira e mexe`, and corpus-grounded temporal variation (`há cem anos` vs `cem anos atrás`; informal `tem cem anos`). Móia & Alves (2004) and Porcel Bueno/Hummel et al. (2019) support the variety/register distinctions; corpus limitations are stated.
- Added two regression tests; source assertions were aligned with canonical page boundaries and helper-managed citations.
- Reconciled all repeated crosswalk rows; Partial-family inventory decreases from **19 to 17** (5 exact, 12 qualified), with zero mapped-vs-Partial conflicts.
- Pages remain draft; independent specialist/claim-level review remains open.


### Units 862 and 863 — free indirect discourse and denotative particles (2026-12-04)

- Added and catalogued `free-indirect-discourse` in `src/content/pages/discourse.ts`. It contrasts direct/indirect/free indirect reporting, explains voice fusion, narrator vs character deixis, third person and narrative tense cues, and expressive questions/markers. Sources: Dicionário Terminológico, Ciberdúvidas and Cabo Verde 9.º year manual.
- Expanded `modal-particles` in `src/content/pages/pragmatics.ts` with the traditional `palavras denotativas` taxonomy, scoped to the Brazilian NGB tradition rather than presented as a universal word class. Added examples for inclusion, exclusion, designation, emphasis, rectification, situation and explanation, and distinctions from adverbs/discourse markers.
- Added two regression tests. Reconciled crosswalk and Partial register; unresolved Partial-family count decreases from **17 to 15** (3 exact, 12 qualified), with zero mapped-vs-Partial conflicts.
- Draft status remains; independent specialist review and claim-level verification remain open.


### Units 842 and 882 — answer fragments and minimal answers (2026-12-04)

- Expanded canonical `minimal-answers` in `src/content/pages/syntax-closure-2.ts` from yes/no responses to short answer fragments across wh-questions (NP, PP, locative and temporal responses), contrastive corrections, and context-recoverable ellipsis. Kept polarity-sensitive `sim/não` and verb-repeat coverage.
- Added a diagnostic distinction between fragment answers, independent particles/discourse markers and syntactic ellipsis; cautions that analyses can differ and must be context-grounded.
- Sources: André Eliseu, *Sintaxe do Português*; Ciberdúvidas on elliptical clauses; Ana Lúcia Santos, *Minimal Answers*; Cambridge *The Syntax of Portuguese*; Gulbenkian *Gramática do Português*; DGE terminology.
- Added a regression test. Reconciled both crosswalk units to the canonical page; `minimal-yes-no-answers` remains a compatibility alias, not a duplicate grammar page.
- Partial-family inventory decreases from **15 to 13** (2 exact, 11 qualified), with zero mapped-vs-Partial conflicts. Canonical page remains in review; alias remains draft.
