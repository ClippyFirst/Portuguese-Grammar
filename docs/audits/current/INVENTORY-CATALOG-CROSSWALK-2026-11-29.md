# Canonical inventory → catalog/page crosswalk — 2026-11-29

**Baseline:** main SHA a0ddc6db8580aa93e8d14bcf1154d23d3788013b  
**Audit branch:** audit/coverage-benchmark-2026-11-29  
**Scope source:** docs/CANONICAL-GRAMMAR-INVENTORY.md (889 numbered units)  
**Implementation source:** src/content/catalog.ts (352 unique IDs after the catalog repair)

## 1. Method and interpretation

The 889 inventory units and 352 catalog IDs are not equal-grain counts. The inventory distinguishes independent articles, modules and cross-links. A single catalog topic may close several inventory units only when its article contains the relevant explanations, constraints, examples, Ukrainian contrasts and evidence metadata. A mention or related-link alone does not count.

This document is an incremental crosswalk. It records only units inspected in detail so far; it must not be read as a completed 889-row coverage statement. Statuses:
- **mapped — embedded:** a concrete existing article section visibly addresses the unit.
- **mapped — dedicated:** a dedicated canonical catalog topic/page exists.
- **partial:** a plausible owner exists, but the required distinctions or content depth are not yet demonstrated.
- **unmapped candidate:** no exact catalog owner was found in the initial catalog/title/module search; verify the full content tree before declaring a gap.
- **cross-link:** the topic is needed for navigation but its main explanation belongs elsewhere.

## 2. Inventory section A — Foundations and grammatical architecture (units 1–25)

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 1 | parts of speech | parts-of-speech — src/content/pages/fundamentals.ts | mapped — dedicated | The article names the ten traditional classes and explains function-in-context. Verify whether newer descriptive distinctions (determiner, particle, interjection) are treated consistently. |
| 2 | lexical word, grammatical word and word-form | parts-of-speech; word-formation-affixes | partial | Parts-of-speech article explains classes and forms, but no explicit lexical-word vs grammatical-word vs word-form distinction was found in inspected sections. |
| 3 | lemma, stem and ending | verb-system, stem-changing, word-formation-affixes | partial | These pages cover conjugation/stem changes and derivation, but a unified lemma–stem–ending explanation is not established. |
| 4 | morpheme | word-formation-affixes | partial | Affixation is a likely home; verify whether inflectional and derivational morphemes are distinguished and illustrated. |
| 5 | inflection vs derivation | word-formation-affixes, noun-number, verb morphology | partial | Word formation and inflection pages exist, but an explicit contrast with diagnostic examples is still needed. |
| 6 | grammatical categories | gender-number-person, verb system, noun/adjective agreement | partial | Gender/number/person are explained; verify tense, aspect, mood, case-like relations, definiteness and agreement as a coherent category map. |
| 7 | gender, number and person | gender-number-person — src/content/pages/fundamentals.ts | mapped — dedicated | Inspected page explains nominal gender/number agreement and verbal person/number, including você as grammatical third person. |
| 8 | phrase / constituent | sentence-basics; phrase-level topics across determiners/adjectives/valency | partial | The sentence article names clause members, but a constituent test/phrase hierarchy is not yet demonstrated. |
| 9 | noun phrase | determiner, noun, adjective, possessive and article topics | partial | Several component articles exist; no explicit NP architecture/constituent owner identified in the inspected module. |
| 10 | verb phrase | verb-system, complex-predicates, valency-overview | partial | Verb system and valency cover predicates and complements; verify a phrase-level VP model including auxiliaries, clitics and non-finite complements. |
| 11 | prepositional phrase | prepositions-overview, government-overview, argument-vs-adjunct | partial | Preposition and government pages exist; verify internal PP structure and complement vs adjunct. |
| 12 | clause | sentence-basics, subordination-and-coordination, subordinate clause family | partial | Clause types and sentence structure are present; a clear clause-vs-sentence distinction is not yet established. |
| 13 | sentence | sentence-basics, sentence-type topics | mapped — embedded | Sentence basics gives SVO, clause members, polarity and questions; advanced sentence types are distributed. |
| 14 | subject | sentence-basics, null-subject, subject-placement, null-and-expletive-subjects | mapped — embedded | Subject is described in the basic sentence model; verify subject diagnostics and non-canonical subjects. |
| 15 | predicate | sentence-basics, complex-predicates, verb-valency-frames | partial | Predicate is named and related to the verb; verify distinction between predicate, verb phrase and predicative complement. |
| 16 | direct object | direct-object, object-pronouns, null-direct-objects | mapped — dedicated/embedded | Dedicated object topic and later null-object topic exist. Check argument diagnostics, clitic realization and regional variation. |
| 17 | indirect object | indirect-object, lhe-vs-o, verb-ditransitive-frames | mapped — dedicated/embedded | Dedicated topic and ditransitive/clitic material exist. Verify distinctions between indirect object and oblique complement. |
| 18 | oblique complement | verb-complement-types, null-oblique-objects, government-overview | partial | The complement types and government topics are candidate homes; verify a stable definition and contrast with adjuncts. |
| 19 | predicative complement | predicative-adjectives, complex-predicates, sentence-basics | partial | Predicative adjectives and sentence structure exist; verify subject vs object predicative complement distinctions. |
| 20 | adjunct/modifier | argument-vs-adjunct, adverb and phrase modifier topics | mapped — dedicated/embedded | A dedicated argument-vs-adjunct topic exists; verify nominal/adjectival/adverbial modifiers and clause adjuncts. |
| 21 | argument vs adjunct | argument-vs-adjunct — catalog category valency | mapped — dedicated | Dedicated topic exists; inspect the page for selection/valency tests and examples across verb classes. |
| 22 | vocative | forms-of-address, interjections, punctuation | partial | Address forms and interjections exist; verify vocative syntax, position, comma punctuation and PT-BR/PT-PT forms. |
| 23 | null subject | null-subject, null-and-expletive-subjects, definite/indefinite null-subject subtopics | mapped — dedicated/embedded | Several dedicated identities exist; verify the distinction among referential, arbitrary, definite, indefinite and expletive null subjects. |
| 24 | expletive/impersonal subject | null-and-expletive-subjects, expletive-null-subjects, impersonal-constructions | mapped — dedicated/embedded | Dedicated IDs exist; verify PT-BR/PT-PT contrasts and avoid treating all impersonal clauses as the same structure. |
| 25 | sentence types overview | sentence-basics, question-tags, polar-questions, exclamatives, imperative and speech-act topics | partial | Multiple sentence-type identities exist, but a taxonomy distinguishing grammatical sentence type, intonation and illocutionary force needs explicit verification. |

### Section A interim result

- 25 units inspected at inventory/title/module level.
- 10 are mapped with a visible dedicated or embedded owner.
- 15 are partial and have candidate homes requiring deeper section-level checks.
- Within those 15 partial units, units 2, 3 and 8 are the clearest cases where no sufficiently explicit owner has yet been demonstrated.
- **No unit is declared finally missing in this first pass.** The catalog title search is not a substitute for reading every relevant page body.

The fundamentals module contains five catalog topics, but only three directly cover parts of the foundations inventory. The long tail of phrase/clause architecture is distributed among syntax, valency, determiners and morphology. This is not necessarily wrong; it means the 889-unit crosswalk must cite exact sections, not just catalog IDs.

## 3. Confirmed catalog repair dependency

This crosswalk is based on the corrected audit-branch catalog:
- 352 rows;
- 352 unique IDs;
- duplicate IDs: 0;
- null-direct-objects belongs to pronouns;
- null-oblique-objects and null-possessors belong to syntax;
- vp-ellipsis belongs to discourse.

The duplicate repair does not change the number of unique coverage units; it prevents silent metadata loss during Map construction.

## 4. Next mapping batches

1. B — Nouns and nominal morphology (units 26–48).
2. C — Articles, determiners and reference (49–88).
3. D — Adjectives and degree (89–109).
4. Then continue in inventory order, maintaining explicit dispositions for every unit.
5. After all units have been mapped, run a separate claim-level content review on high-risk contrastive topics; structural mapping is not content closure.

## 5. Source of truth and rule

The authoritative inventory remains docs/CANONICAL-GRAMMAR-INVENTORY.md. Do not change its 889-unit scope to make the mapping look complete. If a topic is split, merged or moved, preserve the inventory identity and update the crosswalk with evidence. A unit is closed only under the repository's own closure rule: explicit explanation, relevant forms/meaning/constraints, Ukrainian contrast where pedagogically relevant, examples, variation/register scope, links, evidence metadata for high-risk claims and reviewed status.


## 3. Inventory section B — Nouns and nominal morphology (units 26–48)

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 26 | noun gender | noun-gender | mapped — dedicated | Dedicated topic exists. Verify gender assignment patterns, exceptions, lexical gender and PT-BR/PT-PT variation. |
| 27 | grammatical gender vs natural sex | common-epicene, professions-gender, noun-gender | partial | The catalog has common/epicene and professions topics; verify explicit distinction between grammatical gender, natural sex and referent gender. |
| 28 | gender of professions and personal nouns | professions-gender, common-epicene | mapped — dedicated/embedded | Dedicated professions topic exists; verify current inclusive/feminine forms and sociolinguistic/register variation. |
| 29 | gender of borrowed nouns | noun-gender, gender-vs-ukrainian | partial | Plausible owner is noun-gender; no separate catalog identity. Check loanword adaptation and gender assignment rules/examples. |
| 30 | gender of proper names | noun-gender, articles-proper-names | partial | Article with proper names is not equivalent to grammatical gender of proper names. Verify personal/place-name gender and agreement. |
| 31 | Portuguese gender vs Ukrainian gender | gender-vs-ukrainian | mapped — dedicated | Dedicated contrastive topic exists; verify high-frequency false equivalences and lexical examples. |
| 32 | noun number | noun-number | mapped — dedicated | Dedicated page in nouns.ts; inspected intro distinguishes noun form, NP agreement and verb agreement. |
| 33 | regular plural formation | plural-formation | mapped — dedicated | Dedicated topic exists; verify rule coverage by final segment and orthographic pattern. |
| 34 | plural in -s | plural-formation | mapped — embedded candidate | Likely a core subsection of regular plural formation; exact section still to be checked. |
| 35 | plural after consonants | plural-formation, irregular-plurals | mapped — embedded candidate | Noun-number article explicitly names forms such as papel → papéis and animal → animais; verify consonant-final subclasses. |
| 36 | plural in -ão | ao-plurals | mapped — dedicated | Dedicated catalog identity exists; verify -ão plural subclasses and lexical exceptions. |
| 37 | irregular plural formation | irregular-plurals | mapped — dedicated | Dedicated page exists; its intro distinguishes irregular patterns, invariant forms and lexicalized cases. |
| 38 | stem alternations in plural | irregular-plurals, ao-plurals | partial | Plausible owners exist; verify whether stem alternations are explicitly separated from suffix changes and spelling. |
| 39 | invariant nouns | noun-number, irregular-plurals | partial | Noun-number intro explicitly mentions invariant forms; verify examples and the distinction between invariant spelling and invariant pronunciation. |
| 40 | singularia tantum | noun-number, articles-mass-nouns | partial | No dedicated catalog identity found. Check whether the noun-number article distinguishes lexical singular-only nouns from mass nouns. |
| 41 | pluralia tantum | noun-number, irregular-plurals | partial | No dedicated catalog identity found. Verify whether plural-only nouns and pluralia tantum are explained with agreement. |
| 42 | count/mass nouns | articles-mass-nouns, articles-abstract-nouns, noun-number | mapped — dedicated/embedded | Dedicated mass-noun article exists; verify count/mass alternations and their interaction with articles and quantifiers. |
| 43 | collective nouns | noun-classes, noun-number | partial | No exact catalog title found in the first pass. Verify collective noun meaning and singular/plural agreement. |
| 44 | abstract nouns | articles-abstract-nouns, noun-classes | mapped — dedicated/embedded | Dedicated article with abstract nouns exists; verify nominal semantics vs grammatical abstract-noun classification. |
| 45 | proper vs common nouns | noun-classes, articles-proper-names | partial | Article usage with proper names exists; verify that the noun-class distinction itself is explicit. |
| 46 | compound nouns | compound-nouns | mapped — dedicated | Dedicated page exists; inspected intro distinguishes compound structures and plural formation by component type. |
| 47 | nominal inflection and agreement | gender-number-person, noun-number, adjective-agreement, determiner agreement | mapped — embedded candidate | Multiple dedicated topics cover gender/number and agreement; verify full NP agreement across article, determiner, noun, adjective and pronoun. |
| 48 | noun phrases with multiple nouns | compound-nouns, articles, possessives, noun complements | partial | Compound nouns are not the same as multi-head or multi-noun phrases. Verify coordination, apposition, noun complements and stacked nominal groups. |

### Section B interim result

- 23 units inspected against catalog titles and the available noun module source.
- 11 have dedicated or plausible embedded owners.
- 12 remain partial pending exact section-level review.
- The most visible potential depth gaps are loanword/proper-name gender, singularia/pluralia tantum, collective nouns, and multi-noun phrase structure. These are **not yet declared missing** because the relevant article bodies and generated/special page providers still need full inspection.

