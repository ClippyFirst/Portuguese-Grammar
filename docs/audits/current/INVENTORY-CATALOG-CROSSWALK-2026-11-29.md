# Canonical inventory → catalog/page crosswalk — 2026-11-29

**Baseline:** main SHA a0ddc6db8580aa93e8d14bcf1154d23d3788013b  
**Audit branch:** audit/coverage-benchmark-2026-11-29  
**Scope source:** docs/CANONICAL-GRAMMAR-INVENTORY.md (889 numbered units)  
**Implementation source:** src/content/catalog.ts (424 unique IDs at the current audit HEAD)

## 1. Method and interpretation

The 889 inventory units and 376 catalog IDs are not equal-grain counts. The inventory distinguishes independent articles, modules and cross-links. A single catalog topic may close several inventory units only when its article contains the relevant explanations, constraints, examples, Ukrainian contrasts and evidence metadata. A mention or related-link alone does not count.

This crosswalk contains **1,320 data rows for 889 distinct inventory IDs**. Repeated rows record successive audit passes. The current adjudicated baseline has **97 mapped-subtype/disposition conflicts, 0 mapped-vs-Partial conflicts and 3 unique Partial-family IDs**. Treat all mapped statuses as structural dispositions only: they do not certify claim-level accuracy, source sufficiency, or publication readiness. Statuses:
- **mapped — embedded:** a concrete existing article section visibly addresses the unit.
- **mapped — dedicated:** a dedicated canonical catalog topic/page exists.
- **partial:** a plausible owner exists, but the required distinctions or content depth are not yet demonstrated.
- **unmapped candidate:** no exact catalog owner was found in the initial catalog/title/module search; verify the full content tree before declaring a gap.
- **cross-link:** the topic is needed for navigation but its main explanation belongs elsewhere.

## 2. Inventory section A — Foundations and grammatical architecture (units 1–25)

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 1 | parts of speech | parts-of-speech — src/content/pages/fundamentals.ts | mapped — dedicated | The article names the ten traditional classes and explains function-in-context. Verify whether newer descriptive distinctions (determiner, particle, interjection) are treated consistently. |
| 2 | lexical word, grammatical word and word-form | `lexeme-word-and-word-form` — `fundamentals.ts`; supporting: `parts-of-speech`, `word-formation-affixes` | mapped — dedicated (draft) | Added explicit lexeme vs word-form distinction, lexical vs grammatical/function word contrast, one lexeme with multiple forms, derivation vs inflection, and a terminology caveat because *grammatical word* has broader theoretical uses. Oxford Handbook morphology and Bick's word-form analysis cited. |
| 3 | lemma, stem and ending | `lemma-stem-ending` — `fundamentals.ts`; supporting: `word-formation-affixes`, `verb-system` | mapped — dedicated (draft) | Added dictionary lemma, stem, theme vowel and ending with worked `fal-a-mos`, `com-e-mos`, `part-i-mos` paradigms; contrasts inflection with derivation and warns about irregular stems and competing segmentation models. Oxford Handbook, Mateus & d'Andrade and Portuguese Morphophonology sources cited. |
| 4 | morpheme | word-formation-affixes | embedded — explicit coverage added | The canonical page now defines a morpheme as the smallest meaningful/grammatical unit and distinguishes root, derivational affix and inflectional marker. Examples: `casa → casas`, `feliz → infeliz`, `formar → formação`. Allomorphy and opaque boundaries are flagged to prevent mechanical segmentation. |
| 5 | inflection vs derivation | word-formation-affixes, noun-number, verb morphology | embedded — explicit contrast added | The canonical page now states the distinction: inflection creates another grammatical form of the same lexeme (`casa/casas`, `falo/falamos`); derivation creates a new lexeme (`feliz/infeliz`, `formar/formação`). The examples demonstrate both category-preserving and category-changing derivation. |
| 6 | grammatical categories | `grammatical-categories` — `fundamentals.ts`; supporting: `gender-number-person`, `verb-system`, `aspect-overview`, `agreement` | mapped — dedicated (draft) | Added a category map across nominal and verbal domains: gender, number, person, tense, aspect, mood, definiteness and agreement; distinguishes lexical vs word-form categories and synthetic vs analytic expression. Explicitly excludes productive nominal case inflection and qualifies framework-sensitive categories. VISL, PortiLexicon-UD and Bick cited. |
| 7 | gender, number and person | gender-number-person — src/content/pages/fundamentals.ts | mapped — dedicated | Inspected page explains nominal gender/number agreement and verbal person/number, including você as grammatical third person. |
| 8 | phrase / constituent | `phrase-constituents` — `src/content/pages/fundamentals.ts`; supporting owners: `sentence-basics`, `parts-of-speech`, `valency-overview`, `argument-vs-adjunct` | mapped — dedicated (draft); claim-level review open | Added a dedicated guide defining constituents, heads and dependents; distinguishing phrase category from clause function and valency; and showing nested NP, PP, AdjP, AdvP and a carefully qualified VP model. It includes bracketed structures, Ukrainian contrast, PT-PT/PT-BR progressive examples and a theoretical caveat about VP/PP analyses. Specialist grounding: Eckhard Bick, `Portuguese Syntax`, sections on constituents and group forms (VISL syntax manuals). This resolves the missing structural owner, not all diagnostics or the separate NP/VP/PP inventory units 9–11. |
| 9 | noun phrase | `noun-phrase` — `src/content/pages/syntax.ts`; supporting owners: `determiners-overview`, `noun-number`, `adjective-agreement`, `relative-que` | mapped — dedicated (draft); claim-level review open | Added a dedicated NP guide covering the nominal head, determinatives/quantifiers, numerals, adjective position and meaning, nested AdjP, PP and relative-clause dependents, deverbal-noun arguments, agreement and external NP functions. Includes Ukrainian contrast and PT-PT/PT-BR qualification. Grounded in Bick's section 6.1. This maps the NP architecture; it does not close all noun/determiner/agreement units. |
| 10 | verb phrase | `verb-phrase` — `src/content/pages/syntax.ts`; supporting owners: `verb-system`, `complex-predicates`, `valency-overview`, `object-pronouns` | mapped — dedicated (draft); claim-level review open | Added a dedicated VP/complex-predicator guide distinguishing AUX and lexical MV; covering infinitive, gerund and participle chains, PT-PT/PT-BR progressives, clitic placement and main-verb valency. It explicitly qualifies VP constituency and the status of phase/modal verbs. Grounded in Bick's chapter 5 and specialist clitic-placement references. |
| 11 | prepositional phrase | `prepositional-phrase` — `src/content/pages/syntax.ts`; supporting owners: `prepositions-overview`, `government-overview`, `argument-vs-adjunct` | mapped — dedicated (draft); claim-level review open | Added a dedicated PP guide covering P + complement, NP/pronominal/infinitival/finite-clause complements, PP as verb/noun/adjective argument, free adjunct and NP/AP dependent. It notes framework disagreement about PP headedness and distinguishes PP category from function. Grounded in Bick's section 6.3 and the Tycho Brahe Portuguese Syntactic Annotation manual. |
| 12 | clause | `clause-structure` — `fundamentals.ts`; supporting: `sentence-basics`, subordination family | mapped — dedicated (draft) | Added a clause guide distinguishing `oração` from `frase`, finite/non-finite clauses, main/subordinate clauses and predication. VISL syntax manual cited; theoretical caveat retained for one-word predications. |
| 13 | sentence | sentence-basics, sentence-type topics | mapped — embedded | Sentence basics gives SVO, clause members, polarity and questions; advanced sentence types are distributed. |
| 14 | subject | sentence-basics, null-subject, subject-placement, null-and-expletive-subjects | mapped — embedded | Subject is described in the basic sentence model; verify subject diagnostics and non-canonical subjects. |
| 15 | predicate | `predicate-structure` — `fundamentals.ts`; supporting: `verb-phrase`, `predicative-complements` | mapped — dedicated (draft) | Added an explicit `predicado` vs `predicador` distinction, copular and intransitive predication, and object-related predication. VISL function-of-verbal-constituents source cited; VP boundary remains theory-qualified. |
| 16 | direct object | direct-object, object-pronouns, null-direct-objects | mapped — dedicated/embedded | Dedicated object topic and later null-object topic exist. Check argument diagnostics, clitic realization and regional variation. |
| 17 | indirect object | indirect-object, lhe-vs-o, verb-ditransitive-frames | mapped — dedicated/embedded | Dedicated topic and ditransitive/clitic material exist. Verify distinctions between indirect object and oblique complement. |
| 18 | oblique complement | `oblique-complements` — `valency.ts`; supporting: `verb-complement-types`, `government-overview`, `argument-vs-adjunct` | mapped — dedicated (draft) | Added a dedicated account of selected PP arguments, governed prepositions, argument/adjunct diagnostics and PP dependents of nouns/adjectives. Explicitly warns that optionality alone is not decisive. |
| 19 | predicative complement | `predicative-complements` — `valency.ts`; supporting: `predicate-structure`, `predicative-adjectives`, `complex-predicates` | mapped — dedicated (draft) | Added subject and object predicative complements, copular and complex-transitive frames, and contrast with manner adjuncts/secondary predication. VISL source cited; borderline cases remain framework-sensitive. |
| 20 | adjunct/modifier | argument-vs-adjunct, adverb and phrase modifier topics | mapped — dedicated/embedded | A dedicated argument-vs-adjunct topic exists; verify nominal/adjectival/adverbial modifiers and clause adjuncts. |
| 21 | argument vs adjunct | argument-vs-adjunct — catalog category valency | mapped — dedicated | Dedicated topic exists; inspect the page for selection/valency tests and examples across verb classes. |
| 22 | vocative | `vocative-structure` — `fundamentals.ts`; supporting: `forms-of-address`, `interjections` | mapped — dedicated (draft) | Added vocative vs subject contrast, initial/medial/final and standalone positions, comma placement, `ó` scoped to PT-PT, and forms-of-address vs vocative distinction. Carvalho and ISCTE sources cited. |
| 23 | null subject | null-subject, null-and-expletive-subjects, definite/indefinite null-subject subtopics | mapped — dedicated/embedded | Several dedicated identities exist; verify the distinction among referential, arbitrary, definite, indefinite and expletive null subjects. |
| 24 | expletive/impersonal subject | null-and-expletive-subjects, expletive-null-subjects, impersonal-constructions | mapped — dedicated/embedded | Dedicated IDs exist; verify PT-BR/PT-PT contrasts and avoid treating all impersonal clauses as the same structure. |
| 25 | sentence types overview | `sentence-types-overview` — `fundamentals.ts`; supporting: question, exclamative, imperative and speech-act topics | mapped — dedicated (draft) | Added a taxonomy of declarative, interrogative, exclamative, imperative and optative forms; separates grammatical type, polarity, intonation, punctuation and illocutionary force. |

### Section A interim result

- 25 units inspected at inventory/title/module level.
- 25 are mapped with a visible dedicated or embedded owner.
- 0 are partial; all 25 units have a visible dedicated or embedded structural owner.
- The remaining content work in this section is claim-level review of draft pages; structural mapping is complete for units 1–25.
- **No unit is declared finally missing in this first pass.** The catalog title search is not a substitute for reading every relevant page body.

The fundamentals module now has a dedicated phrase/constituent owner in addition to its existing foundation topics. The long tail of phrase/clause architecture is distributed among syntax, valency, determiners and morphology. This is not necessarily wrong; it means the 889-unit crosswalk must cite exact sections, not just catalog IDs.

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
| 27 | grammatical gender vs natural sex | `noun-gender-classes` — `nouns.ts`; supporting: `common-epicene`, `professions-gender`, `noun-gender` | mapped — dedicated (draft) | Added explicit grammatical gender vs referent sex distinction and contrasts among common-gender (`o/a estudante`), overcommon (`a vítima`, `a criança`) and epicene (`a cobra macho/fêmea`) nouns. Sourced in Linguagem.pt and peer-reviewed Portuguese gender research. |
| 28 | gender of professions and personal nouns | professions-gender, common-epicene | mapped — dedicated/embedded | Dedicated professions topic exists; verify current inclusive/feminine forms and sociolinguistic/register variation. |
| 29 | gender of borrowed nouns | `noun-gender-classes` — `nouns.ts`; supporting: `noun-gender`, `gender-vs-ukrainian` | mapped — dedicated (draft) | Added examples of established borrowings (`o software`, `a internet`, `o hambúrguer`) and cautions against transferring donor-language gender; gender is shown by Portuguese agreement and dictionary convention. Includes corpus-based PT-BR research on nominal anglicisms. |
| 30 | gender of proper names | `noun-gender-classes` — `nouns.ts`; supporting: `articles-proper-names` | mapped — dedicated (draft) | Added person-name agreement (`o João ... cansado`, `a Maria ... cansada`) and place-name examples (`o Porto`, `a Madeira`), while qualifying article use before personal names as regional/style-sensitive. |
| 31 | Portuguese gender vs Ukrainian gender | gender-vs-ukrainian | mapped — dedicated | Dedicated contrastive topic exists; verify high-frequency false equivalences and lexical examples. |
| 32 | noun number | noun-number | mapped — dedicated | Dedicated page in nouns.ts; inspected intro distinguishes noun form, NP agreement and verb agreement. |
| 33 | regular plural formation | plural-formation | mapped — dedicated | Dedicated topic exists; verify rule coverage by final segment and orthographic pattern. |
| 34 | plural in -s | plural-formation | mapped — embedded candidate | Likely a core subsection of regular plural formation; exact section still to be checked. |
| 35 | plural after consonants | plural-formation, irregular-plurals | mapped — embedded candidate | Noun-number article explicitly names forms such as papel → papéis and animal → animais; verify consonant-final subclasses. |
| 36 | plural in -ão | ao-plurals | mapped — dedicated | Dedicated catalog identity exists; verify -ão plural subclasses and lexical exceptions. |
| 37 | irregular plural formation | irregular-plurals | mapped — dedicated | Dedicated page exists; its intro distinguishes irregular patterns, invariant forms and lexicalized cases. |
| 38 | stem alternations in plural | `noun-number-classes` — `nouns.ts`; supporting: `irregular-plurals`, `ao-plurals` | mapped — dedicated (draft) | Added a classification distinguishing stem alternation, plural allomorphy, stress/orthographic change and lexicalized forms: `cão → cães`, `mão → mãos`, `anel → anéis`, `caráter → caracteres`. Explicitly cautions against treating all irregular plurals as one process. |
| 39 | invariant nouns | `noun-number-classes` — `nouns.ts`; supporting: `noun-number`, `irregular-plurals` | mapped — dedicated (draft) | Explicitly distinguishes invariant spelling from invariant number and uses agreement to show number (`o lápis novo / os lápis novos`). |
| 40 | singularia tantum | `noun-number-classes` — `nouns.ts`; supporting: `noun-number`, `articles-mass-nouns` | mapped — dedicated (draft) | Defines singularia tantum as lexically restricted singular use, with examples such as `a fé`, `a sede`, `o ouro`; notes that special semantic uses can permit plural forms and that the class is not identical to mass nouns. |
| 41 | pluralia tantum | `noun-number-classes` — `nouns.ts`; supporting: `noun-number`, `irregular-plurals` | mapped — dedicated (draft) | Defines pluralia tantum and contrasts them with ordinary plurals and invariant spellings. Examples include `as férias`, `as núpcias`, `os arredores`; notes documented colloquial agreement variation with `óculos` and `férias`. |
| 42 | count/mass nouns | articles-mass-nouns, articles-abstract-nouns, noun-number | mapped — dedicated/embedded | Dedicated mass-noun article exists; verify count/mass alternations and their interaction with articles and quantifiers. |
| 43 | collective nouns | `noun-classes-and-collectives` — `nouns.ts`; supporting: `agreement-special` | mapped — dedicated (draft) | Defines lexical collectives (`a família`, `a multidão`, `a equipa`) and distinguishes them from quantificational heads (`a maioria de`, `um grupo de`). Covers singular syntactic agreement and possible notional plural agreement with `maioria`, with Ciberdúvidas/Linguagem.pt evidence. |
| 44 | abstract nouns | abstract-nouns — `src/content/pages/nouns.ts`; articles-abstract-nouns — `src/content/pages/core-production-2.ts` | mapped — dedicated + cross-link | Added a dedicated semantic owner distinguishing abstract from concrete reference and covering qualities, states/feelings, processes/events, concepts/relations, countability and nominalization. The existing `articles-abstract-nouns` page remains the separate owner for determiner choice; abstractness does not itself predict article use or countability. Both pages remain draft pending claim/source review. |
| 45 | proper vs common nouns | `noun-classes-and-collectives` — `nouns.ts`; supporting: `parts-of-speech`, `articles-proper-names` | mapped — dedicated (draft) | Explicitly distinguishes class-denoting common nouns from individualising proper names, with personal and place-name examples and their agreement. |
| 46 | compound nouns | compound-nouns | mapped — dedicated | Dedicated page exists; inspected intro distinguishes compound structures and plural formation by component type. |
| 47 | nominal inflection and agreement | `noun-number`; `gender-number-person`; `determiners-agreement`; `adjective-agreement`; expanded `agreement-na` | mapped — embedded | Expanded `agreement-na` into an integrated map of nominal features and agreement across determiners, noun and adjective, with mixed-noun agreement, referential pronoun agreement kept outside the NP, and an explicit boundary from subject–verb agreement. `noun-number` supplies noun-number morphology; specialist pages retain their detailed paradigms. Exact full-corpus reverse mapping remains separate. |
| 48 | noun phrases with multiple nouns | `noun-classes-and-collectives` — `nouns.ts`; supporting: `noun-phrase`, `compound-nouns` | mapped — dedicated (draft) | Distinguishes coordination, apposition, noun complement and nested nominal dependents; examples show `o livro de história da Ana`, `Portugal e Espanha` and a proper-name apposition. Explicitly warns that adjacent nouns are not automatically co-heads. |

### Section B interim result

- 23 units inspected against catalog titles and the available noun module source.
- 13 have dedicated or plausible embedded owners.
- 10 remain partial pending exact section-level review.
- The most visible potential depth gaps are loanword/proper-name gender, singularia/pluralia tantum, collective nouns, and multi-noun phrase structure. These are **not yet declared missing** because the relevant article bodies and generated/special page providers still need full inspection.



## 4. Inventory section C — Articles, determiners and reference (units 49–88)

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 49 | definite articles | articles-definite | mapped — dedicated | Dedicated article topic exists; verify forms, contraction and reference uses. |
| 50 | indefinite articles | articles-indefinite | mapped — dedicated | Dedicated article topic exists; verify countability, specificity and discourse introduction. |
| 51 | zero article | zero-article | mapped — dedicated | Dedicated topic exists; verify environments and contrast with omission. |
| 52 | article omission | article-omission | mapped — dedicated | Dedicated topic exists; ensure it is not treated as a synonym for zero article in every context. |
| 53 | definiteness | specificity, scope-and-reference, articles-definite | mapped — embedded candidate | Verify definiteness as a semantic/discourse category, not only a form of article. |
| 54 | specificity | specificity, scope-and-reference | mapped — dedicated/embedded | Dedicated specificity identity exists; check specific vs non-specific readings and interaction with article choice. |
| 55 | generic reference | generic-reference-articles, articles-definite, articles-indefinite | mapped — dedicated/embedded | Dedicated generic-reference article exists; verify kind-level vs characterizing genericity. |
| 56 | anaphoric reference | `anaphora-cataphora` — `discourse.ts`; supporting: `articles-definite`, `reference-overview`, `cohesion-reference` | mapped — dedicated (draft) | Systematises article/pronoun/demonstrative anaphora, antecedent accessibility, competing antecedents and associative bridging; distinguishes coreference from part-whole association. Ciberdúvidas and DGE sources cited. |
| 57 | cataphoric reference | `anaphora-cataphora` — `discourse.ts`; supporting: `cohesion-reference`, `discourse-overview` | mapped — dedicated (draft) | Defines forward reference and provides pronoun, neuter demonstrative and explanation/citation patterns; contrasts with backward reference and ordinary relative-clause antecedents. |
| 58 | article with proper names | articles-proper-names | mapped — dedicated | Dedicated topic exists; check personal/place-name differences and regional article use. |
| 59 | article with personal names | articles-proper-names, articles-regional | mapped — dedicated | The dedicated proper-names page has a full personal-name section with PT-PT neutral article use, neutral PT-BR bare names, marked/regional article use, vocatives, modifiers and prepositional contractions. Regional page cross-checks the same distribution. |
| 60 | article with place names | articles-geography | mapped — dedicated | Dedicated geography topic exists; verify lexicalized and regional patterns. |
| 61 | article with countries and regions | articles-geography, articles-regional | mapped — dedicated | The geography page explicitly inventories country/state and regional names with/without articles, contractions, exceptions and variation; regional page cross-checks variable toponyms. Coverage is substantive, though individual lexical items should remain source-checked rather than inferred from broad rules. |
| 62 | article with professions and roles | articles-professions-roles | mapped — dedicated | Dedicated page distinguishes bare classificatory profession after `ser` from definite identification and indefinite class membership, with contrastive examples. The page remains draft; do not treat mapping as editorial approval. |
| 63 | article with abstract nouns | articles-abstract-nouns | mapped — dedicated | Dedicated page explicitly rejects abstractness as a deterministic article rule and contrasts zero-article predicates, definite conceptual reference and an indefinite manifestation. Countability is treated separately in the noun-class page; both pages remain draft. |
| 64 | article with mass nouns | articles-mass-nouns | mapped — dedicated | Dedicated page distinguishes substance/class, contextually identified mass and portion/unit readings (`café`, `o café`, `um café`). Quantifier interaction is only signposted through related determiner material, not developed as a full mass-quantification paradigm; page remains draft. |
| 65 | article after prepositions | `article-prepositions-fixed-expressions` — `articles.ts`; supporting: `de-article`, `em-article`, `a-article`, `por-article`, `prep-demonstrative` | mapped — dedicated (draft) | Consolidates the four obligatory definite-article contraction series; distinguishes article from demonstrative contractions and explains non-contraction where the article is subject of an infinitive clause. Linguagem.pt source cited. |
| 66 | article in fixed expressions | `article-prepositions-fixed-expressions` — `articles.ts`; supporting: `article-omission`, `zero-article` | mapped — dedicated (draft) | Provides a contrastive inventory of fixed frames with zero article (`em casa`, `a pé`, `de manhã`, `ter fome`) and article-bearing frames (`à noite`, `ao mesmo tempo`); contrasts `em casa` with `na casa da Ana`. |
| 67 | demonstratives | demonstratives | mapped — dedicated | Dedicated demonstrative topic exists; verify determinative vs pronominal use. |
| 68 | demonstrative reference in space | `demonstrative-discourse-reference` — `determiners.ts`; supporting: `demonstratives` | mapped — dedicated (draft) | Explains the speaker/addressee/distant three-way model and explicitly qualifies the wider use of esse in spoken PT-BR. |
| 69 | demonstrative reference in discourse | `demonstrative-discourse-reference` — `determiners.ts`; supporting: `anaphora-cataphora`, `discourse-overview` | mapped — dedicated (draft) | Covers demonstrative anaphora, reference to shared knowledge, textual cataphora, proposition-level reference and the formal este/aquele contrast for earlier/later mentions. |
| 70 | possessives | possessives | mapped — dedicated | Dedicated possessive topic exists; verify forms, ambiguity and agreement. |
| 71 | possessive + article | articles-possessives | mapped — dedicated | Dedicated article-plus-possessive topic exists; verify regional optionality and contrasts with determiner systems. |
| 72 | indefinite determiners | determiners-overview, indefinites | mapped — embedded candidate | Verify determiners vs pronouns and forms such as algum, certo, qualquer, outro. |
| 73 | negative determiners | `determiner-contrasts-negative-distributive` — `determiners.ts`; supporting: `quantifiers-overview`, `negation-ninguem` | mapped — dedicated (draft) | Defines nenhum as determiner and independent pronoun; covers pre-nominal, partitive and negative-concord contexts, with scope and agreement. |
| 74 | universal determiners | quantifiers-overview | mapped — embedded candidate | Verify todo/todos, cada and distributive/generic readings. |
| 75 | distributive determiners | `determiner-contrasts-negative-distributive` — `determiners.ts`; supporting: `quantifiers-overview` | mapped — dedicated (draft) | Distinguishes cada's singular distributive structure from ambos's plural paired reading and collective scope. |
| 76 | quantifiers | quantifiers-overview, scope-and-reference | mapped — dedicated | Dedicated quantification overview exists; check quantifier classes and scope. |
| 77 | todo | quantifiers-overview | mapped — embedded candidate | Verify agreement, article presence/absence and universal vs distributive readings. |
| 78 | cada | quantifiers-overview | mapped — embedded candidate | Verify singular agreement and distributive interpretation. |
| 79 | algum | quantifiers-overview, indefinites | mapped — embedded candidate | Verify polarity-sensitive and postnominal readings where relevant. |
| 80 | nenhum | quantifiers-overview, indefinites, negative determiners | mapped — embedded candidate | Verify determiner/pronoun status and interaction with clause negation. |
| 81 | qualquer | quantifiers-overview, indefinites | mapped — embedded candidate | Verify free-choice vs non-specific readings and singular/plural restrictions. |
| 82 | ambos | `determiner-contrasts-negative-distributive` — `determiners.ts`; supporting: `quantifiers-overview` | mapped — dedicated (draft) | Covers both forms, gender/number agreement, obligatory definite article before a modified noun, pronominal use and register alternatives os dois/as duas. |
| 83 | outro | indefinites, quantifiers-overview | mapped — embedded candidate | Verify determiner/pronoun uses and agreement. |
| 84 | mesmo | `determiner-contrasts-negative-distributive` — `determiners.ts`; supporting: `demonstratives`, `possessives` | mapped — dedicated (draft) | Separates identity ('the same') from emphatic use with personal pronouns and distinguishes the conjunction mesmo que. |
| 85 | próprio | `determiner-contrasts-negative-distributive` — `determiners.ts`; supporting: `possessives` | mapped — dedicated (draft) | Explains own/very/self-emphatic uses, agreement and contrast with mesmo; does not collapse it with reflexive pronouns. |
| 86 | determiner scope | scope-and-reference | mapped — dedicated | Dedicated scope/reference topic exists; inspect scope interactions with negation, quantification and specificity. |
| 87 | determiner agreement | determiners-agreement | mapped — dedicated | Dedicated agreement topic exists; verify agreement across articles, demonstratives, possessives and quantifiers. |
| 88 | determiner stacking and incompatibility | determiner-stacking | mapped — dedicated | Dedicated stacking topic exists; verify order, incompatibility and examples across PT-BR/PT-PT. |

### Section C interim result

- 40 units inspected against the catalog and category structure.
- 30 have dedicated or plausible embedded owners.
- 10 remain partial pending article-body checks.
- Most important open distinctions: anaphoric vs cataphoric reference, article use after prepositions, fixed expressions, demonstrative discourse reference, negative/distributive determiner scope, and the distinct functions of mesmo vs próprio.
- No final missing declaration is made from catalog titles alone.


## 5. Inventory section D — Adjectives and degree (units 89–109)

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 89 | adjective gender | adjective-agreement | mapped — dedicated/embedded | Dedicated agreement topic exists; verify adjective gender morphology and invariant forms. |
| 90 | adjective number | adjective-agreement | mapped — embedded candidate | Verify plural formation and agreement across attributive and predicative positions. |
| 91 | adjective agreement | adjective-agreement | mapped — dedicated | Dedicated agreement topic exists; check multiple modifiers, coordination and complex NP heads. |
| 92 | attributive adjectives | attributive-adjectives | mapped — dedicated | Dedicated topic exists; verify position, agreement and restrictive/non-restrictive readings. |
| 93 | predicative adjectives | predicative-adjectives | mapped — dedicated | Dedicated topic exists; verify subject/object predicative complements and copular vs resultative patterns. |
| 94 | adjective position | adjective-position | mapped — dedicated | Dedicated topic exists; verify pre-/postnominal patterns and neutral vs marked order. |
| 95 | semantic effects of adjective position | adjective-meaning | mapped — dedicated | Dedicated meaning-by-position topic exists; verify lexical pairs and context-sensitive interpretation. |
| 96 | adjective coordination | adjective-coordination | mapped — dedicated | Dedicated topic exists; verify agreement, ordering and coordination with unlike adjective classes. |
| 97 | adjective government | adjective-government | mapped — dedicated | Dedicated lexical-grammar topic exists; verify adjective-selected complements and preposition choice. |
| 98 | adjective + preposition | adjective-government | mapped — embedded candidate | Verify the article distinguishes complement selection from free PP modification and lists key patterns. |
| 99 | comparative equality | comparatives | mapped — embedded candidate | Verify tão…como/tanto…quanto and agreement/ellipsis patterns. |
| 100 | comparative superiority | comparatives | mapped — embedded candidate | Verify mais…do que/que and irregular forms. |
| 101 | comparative inferiority | comparatives | mapped — embedded candidate | Verify menos…do que/que and scope/ellipsis patterns. |
| 102 | irregular comparatives | irregular-adjectives, comparatives | mapped — dedicated | Expanded the live irregular-adjectives guide to distinguish melhor/pior/maior/menor from analytic alternatives, including the broader use of mais pequeno and the restricted contrastive use of mais grande; neutral substitution is explicitly rejected for mais bom/mais mau. |
| 103 | relative superlative | superlatives | mapped — dedicated | Dedicated relative superlative topic exists; verify article + mais/menos + adjective + de structure. |
| 104 | absolute superlative | absolute-superlative | mapped — dedicated | Dedicated absolute superlative topic exists; verify synthetic and analytic forms. |
| 105 | -íssimo | absolute-superlative | mapped — embedded candidate | Verify suffix formation, spelling/stem changes, register and restrictions. |
| 106 | analytic degree | analytic-adjective-degree | mapped — dedicated (draft) | Added a dedicated guide for comparative superiority/inferiority/equality, intensity, excess, sufficiency and semantic gradability; distinguishes tão + adjective from tanto + quantitative phrase and includes PT-BR/PT-PT scope. |
| 107 | adjective intensification | adjective-intensification | mapped — dedicated | Dedicated intensification topic exists; verify intensifier classes and register. |
| 108 | compound adjectives | compound-adjectives | mapped — dedicated (draft) | Expanded the existing module-backed page in coverage-closure-production-3.ts to distinguish compounds from adjective coordination; covers adjectival compounds, colour compounds, agreement variation and spelling, with an explicit dictionary/orthography caveat. |
| 109 | adjective substantivisation | adjective-substantivisation | mapped — dedicated | Dedicated topic exists; verify article/determiner, number and lexicalized vs productive uses. |

### Section D interim result

- All **21/21 units** in Section D now have a dedicated or explicit embedded structural owner.
- Units 102 and 106 moved from partial after the live page bodies were expanded; unit 108's existing catalog scaffold now has a substantive module-backed page.
- All three new/expanded owners remain draft; this is structural mapping, not claim-level closure or publication sign-off.
- This is a structural map, not proof that all examples, PT-BR/PT-PT differences and Ukrainian contrasts satisfy the inventory closure rule.


## 6. Inventory section E — Pronouns and pronominal reference (units 110–140)

This pass inspected the handwritten pronoun page, the clitic overview, the relative-pronoun material, and the relevant catalog identities. The rows below distinguish a topic's candidate owner from evidence that the topic is fully closed. In particular, a catalog row or a related-link target is not itself proof of coverage.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 110 | personal subject pronouns | personal-pronouns, subject-pronouns | mapped — dedicated/embedded | The personal-pronoun page establishes person/number and subject/object distinction; subject-pronouns explicitly covers the paradigm and omission. Verify complete paradigm tables and region/register notes. |
| 111 | object pronouns overview | object-pronouns, clitic-pronouns | mapped — dedicated | The object-pronouns page distinguishes direct and indirect functions and points to clitic grammar; clitic overview explains clitic vs tonic forms. |
| 112 | direct-object pronouns | direct-object, clitic-pronouns | mapped — dedicated | Dedicated direct-object page plus detailed clitic overview. Verify all forms and allomorphy, including lo/la and no/na forms, across relevant registers. |
| 113 | indirect-object pronouns | indirect-object, clitic-pronouns | mapped — dedicated | Dedicated indirect-object page explains verbal government and lhe; verify the range of verbs and variation in spoken PT-BR. |
| 114 | o/a/os/as | direct-object, clitic-pronouns | mapped — embedded candidate | Clitic overview explicitly identifies o/a/os/as as direct-object forms; verify paradigm, phonological allomorphy and placement examples in the dedicated page. |
| 115 | lhe/lhes | indirect-object, clitic-pronouns | mapped — embedded candidate | Clitic overview identifies lhe/lhes as indirect-object forms; verify number, formal/colloquial distribution and verb-government restrictions. |
| 116 | lhe vs o/a | indirect-object, direct-object, clitic-pronouns | mapped — dedicated | The dedicated `lhe-vs-o` page explicitly contrasts standard `lhe` as indirect object with `o/a/os/as` as direct-object clitics, gives paired examples (`Vi-o` / `Lhe telefonei`) and links the object-function pages. Lheísmo and other non-standard PT-BR object strategies remain regional/register depth checks. |
| 117 | prepositional pronouns | prepositional-pronouns, prep-pronoun-contr | mapped — dedicated | Dedicated page explicitly covers mim, ti, ele/ela, nós and comigo/contigo forms; verify exceptions and infinitival complements. |
| 118 | reflexive pronouns | reflexive-pronouns, se-reflexive | mapped — dedicated/embedded | The reflexive page distinguishes reflexive se from reciprocal, impersonal, passive and lexicalized uses; verify full person paradigm and clitic placement. |
| 119 | reciprocal pronouns | se-reciprocal, reflexive-pronouns | mapped — dedicated | The canonical `se-reciprocal` page distinguishes symmetric A↔B action from reflexive self-action; covers plural/coordinate subjects, BR `a gente se`, disambiguators (`um ao outro`, `uns aos outros`, `mutuamente`, `entre si`), and ambiguous `mataram-se`. Structural coverage confirmed; specialist source/claim review remains open. |
| 120 | pronoun omission | `pronoun-omission` | mapped — dedicated (draft) | Added a dedicated subject-pronoun omission page distinguishing null subjects from null objects, with discourse and contrast conditions. Draft requires source/claim review and editorial QA before publication. |
| 121 | emphatic pronouns | prepositional-pronouns, personal-pronouns | mapped — embedded | `subject-pronouns` explicitly teaches contrastive/emphatic subject use (`Eu é que fiz`), while `prepositional-pronouns` teaches tonic forms after prepositions (`para mim`, `de ti`, `com ele`). A unified inventory of all emphatic/contrastive environments remains a depth check. |
| 122 | demonstrative pronouns | demonstratives | mapped — dedicated | Dedicated demonstratives page covers este/esse/aquele and deixis/discourse reference; verify the determiner vs independent-pronoun distinction and inflected forms. |
| 123 | possessive pronouns | possessives | mapped — embedded candidate | Possessives page covers forms and agreement, but its emphasis is possessive determiners. Verify independent/pronominal uses and article behaviour before closing this unit. |
| 124 | indefinite pronouns | indefinites | mapped — dedicated | Dedicated page covers forms such as alguém, ninguém, tudo and nada; verify agreement, polarity and pronoun/determiner distinctions. |
| 125 | negative pronouns | indefinites, negation-ninguem | mapped — dedicated | The canonical `negation-ninguem` page now distinguishes independent pronouns (`ninguém`, `nada`, `nenhum deles`) from determiner use (`nenhuma resposta`), explains preverbal vs postverbal negative concord, and includes Ciberdúvidas evidence. Structural coverage confirmed; claim-level review remains open. |
| 126 | interrogative pronouns | interrogative-pronouns | mapped — dedicated | Dedicated page covers quem, o que, qual and quanto; verify preposition placement, inflection and distinction from interrogative determiners/adverbs. |
| 127 | relative pronouns | relative-pronouns, relative-que, relative-quem, relative-o-qual, relative-cujo, relative-onde | mapped — dedicated | Overview plus separate pages for key forms; inspect each target for antecedent constraints, syntactic role, preposition stranding/retention and register. |
| 128 | que | relative-que | mapped — dedicated | Dedicated page distinguishes relative que from other que functions; verify restrictive/non-restrictive and prepositional environments. |
| 129 | quem | relative-quem | mapped — dedicated | Dedicated page explicitly describes human antecedents, prepositional use and free-relative use; verify distributional edge cases. |
| 130 | qual | relative-o-qual | mapped — embedded candidate | Dedicated o qual page covers the inflected series; verify when bare qual is possible and how it differs from que. |
| 131 | o qual / a qual | relative-o-qual | mapped — dedicated | Dedicated page exists for the inflected forms; verify agreement with antecedent and formal/register distribution. |
| 132 | cujo | relative-cujo | mapped — dedicated | Dedicated page exists; verify agreement with possessed noun, prohibition of article after cujo and prepositional forms. |
| 133 | onde | relative-onde | mapped — dedicated | Dedicated page exists; verify locative antecedent restrictions and alternatives with em que/no qual. |
| 134 | o que | `o-que-constructions` | mapped — dedicated (draft) | Added a dedicated o que page distinguishing direct questions, cleft-like o que é que, embedded questions and relative uses. Draft requires source/claim review and editorial QA before publication. |
| 135 | free relative constructions | `free-relative-constructions` | mapped — dedicated (draft) | Added free relatives with quem, o que and onde, explicitly contrasting them with headed relative clauses. Draft requires source/claim review and editorial QA before publication. |
| 136 | a gente | nos-a-gente | mapped — dedicated | Dedicated page explains a gente as a third-person singular agreement construction with plural reference, especially in PT-BR. Verify register and subject/object behaviour. |
| 137 | nós vs a gente | nos-a-gente | mapped — embedded candidate | The same page explicitly contrasts nós and a gente; verify pragmatic, regional and agreement differences rather than treating them as freely interchangeable. |
| 138 | tu, você, vocês, vós | tu-voce, voces-vos, forms-of-address, tu-voce-regional | mapped — dedicated/embedded | Dedicated pages cover tu/você and vocês/vós, address forms and regional variation. Verify full agreement paradigms and clitic combinations by variety. |
| 139 | pronoun reference and ambiguity | reference-overview, cohesion-reference, scope-and-reference | mapped — dedicated | The canonical `anaphora-cataphora` page explicitly treats competing antecedents, agreement/semantic/discourse accessibility, and ambiguity (`A Ana viu a Beatriz quando ela saiu`); it distinguishes coreference from associative reference and cites Ciberdúvidas/DGE. Structural coverage confirmed; claim-level review remains open. |
| 140 | pronouns in discourse | cohesion-reference, discourse-overview, discourse-markers | mapped — embedded | The `cohesion-reference` page explicitly teaches referential anaphora, pronoun reference chains and the choice of anaphoric expressions across connected text, with examples such as `Vi a Maria. Ela estava cansada`. Deixis and broader topic-continuity diagnostics remain depth checks. |

### Section E interim result

- 31 inventory units reviewed against the handwritten pronoun material and relevant catalog entries.
- 20 have dedicated or plausible embedded owners.
- 11 remain partial pending targeted body-level verification.
- The most important open issues are the lhe vs o/a contrast, reciprocal vs reflexive interpretation, the distinct mechanisms of subject/object omission, emphatic tonic forms, independent possessive-pronoun uses, negative pronouns, o que/free relatives, and discourse-level antecedent resolution.
- The audit does not treat a related link, a matching slug, or a short mention as evidence of closure.


## 7. Inventory section F — Clitics (units 141–160)

This pass inspected the clitic overview and the catalog's dedicated clitic modules. The overview contains a substantial paradigm table, direct/indirect/reflexive functions, tonic-vs-clitic contrast, allomorphy, and explicit PT-BR/PT-PT discussion. The dedicated placement and construction pages provide separate owners for the major placement environments.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 141 | clitic inventory | clitic-pronouns | mapped — dedicated | Overview explicitly lists me, te, se, o/a/os/as, lhe/lhes, nos and vos and provides a person/function paradigm. Verify regional and archaic forms are clearly scoped. |
| 142 | clitic vs tonic pronoun | clitic-pronouns, prepositional-pronouns | mapped — dedicated/embedded | Overview explicitly contrasts me with mim, gives prepositional forms and examples, and explains emphatic doubling. Verify special cases with infinitives and governed prepositions. |
| 143 | clitic position overview | clitic-placement | mapped — dedicated | Dedicated placement page introduces próclise, ênclise and mesóclise; verify the complete decision hierarchy and exceptions. |
| 144 | proclisis | proclisis, clitic-placement | mapped — dedicated | Dedicated catalog identity exists; verify all triggers, clause boundaries and variation in spoken vs written standards. |
| 145 | enclisis | enclisis, clitic-placement | mapped — dedicated | Dedicated identity exists; overview gives PT-PT affirmative main-clause pattern. Verify finite, infinitival and imperative environments separately. |
| 146 | mesoclisis | mesoclisis, clitic-placement | mapped — dedicated | Dedicated identity exists; verify future/conditional formation, trigger blocking and current register restrictions. |
| 147 | proclisis triggers | proclisis, clitic-placement | mapped — embedded candidate | Dedicated proclisis topic is the likely owner; verify negative, interrogative, relative, subordinating and focus/quantifier triggers with counterexamples. |
| 148 | negation and clitic placement | proclisis, clitic-placement | mapped — embedded candidate | The placement system and proclisis topic are plausible owners; verify negative words and scope, including clause-initial and non-initial negation. |
| 149 | interrogatives and clitic placement | proclisis, clitic-placement | mapped — embedded candidate | Likely covered by proclisis triggers; verify direct/indirect questions and interrogative phrases rather than assuming all question forms behave identically. |
| 150 | subordinators and clitic placement | proclisis, clitic-placement | mapped — embedded candidate | Likely covered by trigger hierarchy; verify complementizers, adverbial subordinators and clause-initial conjunctions individually. |
| 151 | relative clauses and clitic placement | proclisis, clitic-placement, relative-que | mapped — embedded | The `proclisis` page explicitly lists relative operators (`que`, `quem`) among clitic-attracting elements and gives relative-clause examples; `advanced-relatives` covers restrictive/non-restrictive clauses and preposition + relative forms. Detailed interaction across all clause types remains a depth check. |
| 152 | imperative and clitics | clitics-imperative | mapped — dedicated | Dedicated imperative page exists; verify affirmative vs negative imperative, person paradigms and PT-BR/PT-PT differences. |
| 153 | infinitive and clitics | clitics-infinitive | mapped — dedicated | Dedicated infinitive page exists; verify personal/impersonal infinitive, preposition + infinitive and variation in clitic attachment. |
| 154 | gerund and clitics | clitics-gerund | mapped — dedicated | Dedicated gerund page exists; verify enclisis/proclisis patterns, compound progressives and regional/register constraints. |
| 155 | clitic combinations | clitic-combinations | mapped — dedicated | Dedicated combinations page exists; verify allowed and blocked combinations with examples for each person/number. |
| 156 | clitic ordering | clitic-combinations | mapped — embedded candidate | Combination page is the likely owner; verify ordering rules and whether the page distinguishes formal normative ordering from colloquial alternatives. |
| 157 | fused clitic forms | clitic-combinations | mapped — embedded candidate | Combination page is the likely owner; verify contractions/allomorphs such as lho/lha/lhos/lhas and spelling/phonological conditioning. |
| 158 | clitic placement in PT-BR | clitics-br-pt | mapped — dedicated | Dedicated regional comparison exists; overview explicitly notes broad colloquial proclisis and reduced third-person clitic use in PT-BR. Verify formal written BR norm separately. |
| 159 | clitic placement in PT-PT | clitics-br-pt, clitic-placement, enclisis | mapped — embedded candidate | Overview explicitly states enclisis as the default in affirmative main clauses without triggers in written PT-PT; verify the full standard placement rules and colloquial variation. |
| 160 | clitic placement and register | clitics-br-pt, clitic-placement | mapped — embedded | `clitic-placement` and `clitics-br-pt` explicitly contrast PT-PT written enclisis with PT-BR colloquial proclisis, position after triggers, and formal vs colloquial distributions; the page gives parallel examples and a regional comparison table. Register distinctions within each variety and the full written/spoken continuum remain depth checks. |

### Section F interim result

- 20 inventory units reviewed against the clitic overview and catalog identities.
- 17 have dedicated or plausible embedded owners.
- 3 remain partial pending targeted body-level verification.
- The most important remaining checks are relative-clause triggers, exact trigger subtypes, the full fused-clitic paradigm, and register variation within PT-BR and PT-PT.
- The presence of separate catalog IDs for proclisis, enclisis and mesoclisis is useful structural coverage, but does not by itself certify all their environments or exceptions.



## Inventory section G — Numerals and quantitative expressions (units 161–182)

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 161 | cardinal numbers | `cardinals` | mapped — dedicated | The article gives cardinal forms, gender agreement for `um/uma` and `dois/duas`, hundreds, compounds, examples and Ukrainian contrast. Check complete spelling/reading conventions and less common variants. |
| 162 | ordinal numbers | `ordinals` | mapped — dedicated | Dedicated article explains ordinal forms, gender/number agreement, compounds, abbreviations and date usage. Check higher ordinals and formal document conventions. |
| 163 | multiplicative numerals | `multiplicative-numerals` | mapped — dedicated (draft) | Added a dedicated Ukrainian-facing draft covering the identified numeral pattern, core syntax, examples, contrast and common transfer risks. Draft still requires source/claim review and editorial QA before publication. |
| 164 | fractional numerals | `fractional-numerals` | mapped — dedicated (draft) | Added a dedicated Ukrainian-facing draft covering the identified numeral pattern, core syntax, examples, contrast and common transfer risks. Draft still requires source/claim review and editorial QA before publication. |
| 165 | collective numerals | `collective-numerals` | mapped — dedicated (draft) | Added a dedicated Ukrainian-facing draft covering the identified numeral pattern, core syntax, examples, contrast and common transfer risks. Draft still requires source/claim review and editorial QA before publication. |
| 166 | decimal numbers | `decimals-and-percentages` | mapped — dedicated (draft) | Added a dedicated Ukrainian-facing draft covering the identified numeral pattern, core syntax, examples, contrast and common transfer risks. Draft still requires source/claim review and editorial QA before publication. |
| 167 | percentages | `decimals-and-percentages` | mapped — dedicated (draft) | Added a dedicated Ukrainian-facing draft covering the identified numeral pattern, core syntax, examples, contrast and common transfer risks. Draft still requires source/claim review and editorial QA before publication. |
| 168 | dates | `dates-time`, `ordinals` | mapped — dedicated/embedded | Dates article explains `no dia 3`, month/year prepositions and first-of-month ordinal usage; ordinal article gives the corresponding contrast. Check date ranges, numeric formats and regional conventions. |
| 169 | years | `dates-time`, `cardinals` | mapped — embedded candidate | `dates-time` explicitly models `em 2024` and says years usually occur without an article; verify how years are read aloud and how decades/centuries are expressed. |
| 170 | clock time | `dates-time` | mapped — dedicated | Article explains `é uma hora / são duas horas`, `que horas são?`, minutes, `às`, meio-dia/meia-noite and PT-PT/PT-BR variants. |
| 171 | durations | `durations` | mapped — dedicated (draft) | Added a dedicated Ukrainian-facing draft covering the identified numeral pattern, core syntax, examples, contrast and common transfer risks. Draft still requires source/claim review and editorial QA before publication. |
| 172 | money amounts | `money-amounts` | mapped — dedicated (draft) | Added a dedicated Ukrainian-facing draft covering the identified numeral pattern, core syntax, examples, contrast and common transfer risks. Draft still requires source/claim review and editorial QA before publication. |
| 173 | measurements and units | `measurements-units` | mapped — dedicated (draft) | Added a dedicated Ukrainian-facing draft covering the identified numeral pattern, core syntax, examples, contrast and common transfer risks. Draft still requires source/claim review and editorial QA before publication. |
| 174 | ranges and intervals | `ranges-intervals` | mapped — dedicated (draft) | Added a dedicated Ukrainian-facing draft covering the identified numeral pattern, core syntax, examples, contrast and common transfer risks. Draft still requires source/claim review and editorial QA before publication. |
| 175 | numbers in noun phrases | `cardinals`, `ordinals`, `dates-time` | mapped — embedded candidate | Examples include `os dois irmãos`, bare numeral + noun, ordinal + noun and date noun phrases. Verify determiner ordering and complex NP structures. |
| 176 | numeral agreement | `cardinals`, `ordinals` | mapped — embedded candidate | Gender/number agreement is explicit for `um/uma`, `dois/duas`, hundreds and ordinals. Check agreement across collective, fractional, decimal and percentage expressions. |
| 177 | numerals as determiners | `cardinals`, `quantifiers-overview` | mapped — embedded | The `cardinals` page explicitly contrasts bare quantity (`dois irmãos`) with the determiner phrase `os dois irmãos`, showing cardinal use inside an articulated noun phrase. The complete determiner/pronoun distribution remains a depth check. |
| 178 | numerals as noun phrases | `numerals-as-noun-phrases` | mapped — dedicated (draft) | Added a dedicated Ukrainian-facing draft covering the identified numeral pattern, core syntax, examples, contrast and common transfer risks. Draft still requires source/claim review and editorial QA before publication. |
| 179 | `mil` | `cardinals` | mapped — embedded | Dedicated explanation: `mil` is invariable, normally used without `um`, contrasted with `milhão`; includes PT-BR/PT-PT and legal/financial caveats. |
| 180 | `milhão / milhões` | `cardinals` | mapped — embedded | Explicit noun-like behavior, `de` complement, examples and contrast with the long/short scales. Check agreement and article/quantifier combinations beyond the examples. |
| 181 | large-number syntax | `cardinals` | mapped — embedded | The `cardinals` page explains `milhão/milhões + de + noun`, the long-scale PT-PT forms `mil milhões`/`bilião`, and the PT-BR `bilhão` convention. Reading and syntax of arbitrarily large compound numerals remain depth checks. |
| 182 | approximate quantity | `cardinals`, `quantifiers-overview` | mapped — embedded candidate | Explicit `uns/umas vinte pessoas`, `cerca de` and `mais ou menos`; verify other approximation operators, scope and register. |

### Section G interim result

- 22 inventory units reviewed against the numeral module, cardinal/ordinal/date-time article bodies and relevant catalog entries.
- 10 have a dedicated or plausible embedded candidate owner.
- 12 remain partial pending targeted content verification or a more exact owner.
- The clearest unresolved areas are multiplicative, fractional and collective numerals; decimal/percentage syntax; duration, currency and measurement expressions; ranges; and numeral phrases used independently.
- The cardinal page is substantially richer than its title suggests: it covers gender agreement, hundreds, `mil`, `milhão/milhões`, large-number scale, approximate quantities and selected regional conventions. This does not close the distinct inventory units whose full paradigms remain unverified.
- These are structural dispositions, not claim-level closure. No article body was changed in this pass.


## Inventory section H — Prepositions and prepositional government (units 183–215)

This pass reads the canonical inventory and the live preposition and valency page modules on the audit branch. It is a structural/body-level spot check of the candidate owners, not a complete claim-level review of every preposition or government frame.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 183 | preposition system overview | `prepositions-overview` — `src/content/pages/prepositions.ts` | mapped — dedicated | The overview distinguishes argument, adjunct and fixed-construction functions and warns against mapping Portuguese prepositions mechanically to Ukrainian cases. Expand the taxonomy and phrase-level structure if the article body does not do so elsewhere. |
| 184 | `a` | `prep-a` | mapped — dedicated | Dedicated article covers direction, addressee, time and selected verb-governed uses, with `ao/à/aos/às` contractions. Check spatial vs temporal vs argument uses systematically. |
| 185 | `de` | `prep-de` | mapped — dedicated | Dedicated article covers origin, possession, material and selected governed/infinitival uses, with `do/da/dos/das`. Check source, cause, content and complement uses separately. |
| 186 | `em` | `prep-em` | mapped — dedicated | Dedicated article covers place, time and state, including `no/na/nos/nas`. Verify static location vs goal, medium and abstract uses. |
| 187 | `por` | `prep-por`, `por-para` | mapped — dedicated/embedded | Dedicated article and contrast page cover path, cause, means, duration and passive agent. Verify exchange, distribution, substitution and discourse-sensitive readings. |
| 188 | `para` | `prep-para`, `por-para` | mapped — dedicated/embedded | Dedicated article covers goal, destination, addressee and purpose, including colloquial `pra`. Verify temporal deadline, beneficiary and regional/register scope. |
| 189 | `com` | `prep-com` (combined `com/sem`) | mapped — embedded | The combined page distinguishes accompaniment, instrument, manner, material and special tonic forms `comigo/contigo/consigo`. Check less central complement and idiomatic uses. |
| 190 | `sem` | `prep-com` (combined `com/sem`) | mapped — embedded | The page covers absence and `sem + infinitive`, including learner errors. Verify contrast with negative coordination and other privative frames. |
| 191 | `sobre` | `prep-other` | mapped — dedicated (draft) | The canonical `prep-other` guide now demonstrates both spatial `sobre a mesa` and topical/abstract `sobre política` / `taxa sobre a transação`; direct Infopédia dictionary entry added. Page remains draft; claim-level review open. |
| 192 | `entre` | `prep-other` | mapped — dedicated (draft) | The canonical `prep-other` guide now covers spatial relation, temporal interval and choice-set uses, with the normative paired frame `entre X e Y` and Ciberdúvidas support. Page remains draft; claim-level review open. |
| 193 | `até` | `prep-other` | mapped — dedicated (draft) | The canonical `prep-other` guide distinguishes spatial/temporal/quantitative boundaries from adverbial inclusion `até` («even»), with Ciberdúvidas support. Page remains draft; claim-level review open. |
| 194 | `desde` | `prep-other` | mapped — dedicated (draft) | The canonical `prep-other` guide covers temporal and spatial starting points and the `desde ... até ...` frame, contrasted with the broader uses of `de`. Page remains draft; claim-level review open. |
| 195 | `contra` | `prep-other` | mapped — dedicated (draft) | The canonical `prep-other` guide demonstrates opposition and physical contact uses of `contra`; direct Infopédia dictionary entry added. Page remains draft; claim-level review open. |
| 196 | `perante` | `prep-other` | mapped — dedicated (draft) | The canonical `prep-other` guide covers presence before people/institutions and formal contexts for `perante`; direct Infopédia dictionary entry added. Page remains draft; claim-level review open. |
| 197 | `sob` | `prep-other` | mapped — dedicated (draft) | The canonical `prep-other` guide distinguishes literal lower position and figurative conditions/influence with `sob`, contrasting it with `sobre`; direct Infopédia dictionary entry added. Page remains draft; claim-level review open. |
| 198 | `sobre` (duplicate inventory entry; see unit 191) | `prep-other` → unit 191 | cross-link — duplicate inventory alias | The canonical source inventory on `main` and the audit baseline both repeat `sobre` verbatim at units 191 and 198. No evidence identifies a different intended preposition or an independent second concept. Preserve the source numbering and wording; treat 198 as an audit-traceable alias to 191, not a separate grammar topic or a request for another page. |
| 199 | `trás` | `prep-other` | mapped — embedded (draft) | The `prep-other` guide records that traditional inventories (DGE/Infopédia) include `trás`, while distinguishing the prepositional locution `por trás de` from adverbial-directional `para trás`. Terminological and usage-frequency review remains open. |
| 200 | spatial prepositions | `spatial-prepositions`; `prep-a`, `prep-em`, `prep-de`, `prep-other` | mapped — dedicated (draft); claim-level review open | New spatial guide maps static location, source, goal, path, boundary and orientation; it distinguishes simple prepositions from multiword locutions and qualifies a/para and PT-BR movement patterns. |
| 201 | direction and destination | `prep-a`, `prep-para`, `prep-em` | mapped — embedded | `prep-a` explicitly teaches destination (`Vou ao Porto`), `prep-para` teaches direction/goal (`Vou para casa`), and `por-para` contrasts path with goal/direction. Fine-grained selection among a/em/para across motion predicates remains a depth check. |
| 202 | temporal prepositions | `prep-a`, `prep-em`, `prep-other` | mapped — embedded | `prep-a` covers clock-time points, `prep-em` temporal location, and `prep-other` explicitly teaches `até` as endpoint and `desde` as starting point, including paired ranges. Duration/deadline contrasts remain a depth check. |
| 203 | cause | `prep-por`, `compound-prepositions`, causal clauses | mapped — embedded | `compound-prepositions` has a dedicated cause section for `por causa de` with examples and contraction (`por causa da chuva`); `prep-por` also identifies cause among its functions. Contrast with causal conjunctions remains a depth check. |
| 204 | purpose | `prep-para`, `compound-prepositions`, purpose clauses | mapped — embedded | `prep-para` explicitly covers purpose/goal and `compound-prepositions` has a dedicated `a fim de` purpose section with infinitival examples. Contrast with finite `para que` clauses remains a depth check. |
| 205 | means and instrument | `prep-com`, `prep-por` | mapped — embedded | The `prep-com` page has a dedicated instrument/means section (`Cortei o pão com uma faca`) and distinguishes accompaniment, instrument, means and manner. Contrasts with `por meio de` and the wider instrumental-adjunct system remain depth checks. |
| 206 | origin/source | `prep-de`, `prep-desde`, `prep-por` | mapped — embedded | The `prep-de` page explicitly identifies origin (`Sou de Kyiv`) and distinguishes origin from possession/material/other uses. More detailed informational-source and source-type contrasts remain depth checks. |
| 207 | manner | `prep-com`, adverbial/locution pages | mapped — embedded | The `prep-com` page explicitly treats manner and gives `Escreveu com cuidado`; it distinguishes this use from accompaniment and instrument. The wider inventory of manner PPs and adverbial phrases remains a depth check. |
| 208 | comparison | `comparative-markers`; comparison constructions and `prep-com` / `prep-de` | mapped — dedicated (draft); claim-level review open | New comparison guide covers equality, inequality, superlative and em comparação com, and distinguishes comparative connectors (que/do que/como/quanto) from true prepositional phrases. |
| 209 | fixed prepositional phrases | `compound-prepositions` | mapped — dedicated candidate | The article explicitly defines multiword prepositional frames and gives cause, conformity, concession, substitution, purpose and location examples. Verify the inventory, argument type, contractions and register. |
| 210 | preposition + infinitive | `infinitive-prepositions`, `compound-prepositions`, `prep-de`, `prep-para` | mapped — dedicated | The dedicated `infinitive-prepositions` page explicitly teaches `PREP + INF`, gives `depois de chegar`, `sem dizer`, `para viver`, `ao chegar`, and identifies the main prepositions and their functions. Subject interpretation and all finite-clause alternatives remain depth checks. |
| 211 | verb government | `government-overview`, `verb-preposition`, verb-valency pages | mapped — dedicated candidate | The valency module has a dedicated `government-overview` page and a `verb-preposition` article. Verify lexical frame coverage, alternations, regional/normative labels and source evidence. |
| 212 | adjective government | `adjective-government` | mapped — dedicated candidate | The catalog contains a dedicated high-depth adjective-government topic. Its full page body still needs verification for selected prepositions, complement vs adjunct and meaning alternations. |
| 213 | noun government | `nominal-government`; noun complements / nominal syntax | mapped — dedicated (draft); claim-level review open | New guide establishes nominal government for nouns, adjectives and adverbs, distinguishes selected complements from possessive/modifying groups, and records lexical variation. |
| 214 | prepositional complements | `verb-complement-types`, `verb-valency-frames`, `argument-vs-adjunct`, phrase-structure units | mapped — embedded | `verb-complement-types` explicitly distinguishes PP complements from NP, finite-clause and infinitival complements; `argument-vs-adjunct` provides diagnostics for selected PP arguments versus free modifiers. Full predicate-by-predicate valency remains a depth check. |
| 215 | preposition choice as a meaning contrast | `preposition-meaning-contrasts`; `por-para`, `prep-a`, `prep-de`, `prep-em`, government alternations | mapped — dedicated (draft); claim-level review open | New contrast guide shows how the same verb/preposition frame changes participant role or lexical reading, distinguishes selected government from free adjuncts, and notes sourced PT-PT/PT-BR variation. |

### Section H interim result

- 33 numbered units inspected (183–215).
- 10 have a dedicated or plausible embedded candidate owner; 23 remain partial.
- No unit is certified closed by this structural pass. The dedicated preposition articles are uneven in depth: `a/de/em/por/para` have individual explanations, while several other prepositions are only named in a generic overview.
- **Inventory integrity issue:** unit 191 and unit 198 both read `sobre`. This is a source-inventory duplication, not a catalog duplication. Preserve both numbered records until the inventory owner resolves whether the repeated item is intentional; do not silently renumber the 889-unit scope.
- **Terminology issue:** unit 199 lists `trás` under prepositions, but the live page evidence does not establish it as an independent preposition. Verify the intended category (adverb vs `por trás de` locution) before declaring coverage.
- The clearest depth gaps for the next pass are prepositional senses of `sobre/contra/perante/sob`, a coherent spatial and temporal system, comparison frames, noun government, preposition + infinitive selection and a general meaning-alternation map.

**Next sequence:** section I, contractions and crase (units 216 onward). Keep the repeated inventory item and terminology questions visible as audit findings; do not resolve them by silently editing the canonical inventory.


## Inventory section I — Contractions and crase (units 216–233)

This pass compared the canonical inventory with the live contractions and crase page modules. Unlike the preceding preposition cluster, this section has a strong and explicit canonical structure: the core contraction paradigms, demonstrative/pronoun combinations and the orthographic crase system each have dedicated owners.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 216 | de + article | de-article — src/content/pages/contractions.ts | mapped — dedicated | Explains de + o/a/os/as → do/da/dos/das, possession/source/material/topic, governed complements, zero article and PT-PT/PT-BR differences in article use. |
| 217 | em + article | em-article | mapped — dedicated | Explains em + o/a/os/as → no/na/nos/nas across spatial, temporal and abstract/state uses; contrasts with bare em and place-name article patterns. |
| 218 | a + article | a-article | mapped — dedicated | Explains a + o/a/os/as → ao/à/aos/às, including direction, time, addressee and government; explicitly connects feminine à to crase. |
| 219 | por + article | por-article | mapped — dedicated | Explains por + o/a/os/as → pelo/pela/pelos/pelas, with passive agent, route, cause, payment and duration examples; contrasts with para. |
| 220 | em + demonstrative | prep-demonstrative | mapped — embedded | Explicitly gives em + este/esse/aquele → neste/nesse/naquele and neutral forms; includes deixis and PT-BR/PT-PT usage notes. |
| 221 | de + demonstrative | prep-demonstrative | mapped — embedded | Explicitly gives de + demonstrative forms such as deste, desse, daquele, disto/disso/daquilo; distinguishes them from article contractions. |
| 222 | a + demonstrative | prep-demonstrative | mapped — embedded | Explains a + aquele/aquela/aquilo → àquele/àquela/àquilo and why the grave accent is obligatory; distinguishes a este/a essa, written separately. |
| 223 | contractions with pronouns | prep-pronoun-contr | mapped — dedicated | Covers dele/dela, nele/nela, comigo/contigo/consigo and connosco/conosco, including the infinitive-subject exception and contrast with possessive seu. |
| 224 | à and crase | crase; a-article | mapped — dedicated/embedded | The crase overview defines the two-a fusion and grave accent; the a-article page keeps à within the ao/à/aos/às contraction paradigm. |
| 225 | crase diagnostics | a-vs-crase; crase-rules | mapped — dedicated | A dedicated minimal-substitution test uses the masculine ao counterpart; the article warns not to change government, article presence or preposition during substitution. |
| 226 | crase with feminine noun phrases | crase-rules | mapped — dedicated/embedded | Explains obligatory a + definite feminine article, with the masculine ao test and contrast against bare article a. |
| 227 | crase with place names | crase-rules | mapped — embedded | Explicitly conditions crase on whether the place name takes an article (e.g. França vs Portugal), not on its gender in Ukrainian. |
| 228 | crase with time expressions | crase-rules | mapped — embedded | Covers às + clock time, à meia-noite, à tarde and related expressions; distinguishes à uma hora from a uma amiga. |
| 229 | crase with fixed expressions | crase-rules | mapped — embedded | Lists adverbial/prepositional locutions such as à procura de, à espera de, à direita, à noite, às vezes and à medida que. |
| 230 | prohibited crase | crase-optional | mapped — embedded | Explicitly excludes masculine nouns, infinitives, indefinite um/uma, most pronouns and place names without an article; separates clitic a from prepositional a. |
| 231 | optional/variable crase | crase-optional | mapped — dedicated | Explains optionality where the article itself varies, especially personal names and possessives, with PT-PT/PT-BR patterns rather than a context-free rule. |
| 232 | crase after até | crase-optional; crase | mapped — embedded | Explicitly treats até às vs até as as variety-/analysis-sensitive and warns against presenting one form as universal. |
| 233 | orthography vs underlying contraction | crase; contractions-overview | mapped — embedded | Explains that the grave accent marks a morphosyntactic fusion, not lexical stress; relates à to the larger contraction paradigm and to àquele. |

### Section I interim result

- 18 numbered units inspected (216–233).
- All 18 have a dedicated or plausible embedded candidate owner; none is marked partial in this structural pass.
- This is unusually strong structural alignment: the contraction module covers the four article paradigms, demonstratives and pronouns; the crase module separates the overview, obligatory environments, optional/prohibited cases and the diagnostic test.
- The article bodies include substantial Ukrainian contrast and explicit PT-PT/PT-BR distinctions. Particularly important: the difference in crase after até is treated as variety-/analysis-sensitive, and article presence in personal/place names is not reduced to a mechanical gender rule.
- **Not yet claim-level closure:** verify every listed environment and regional claim against the cited Portuguese grammars and current orthographic sources; confirm the article metadata/evidence locators and examples. A mapped owner is not an independent source-verification result.

**Cumulative structural crosswalk progress:** sections A–I now cover units 1–233. The running totals are **147 dedicated/plausible embedded candidate owners and 86 partial units**. These counts sum to the 233 inspected units and must not be described as 147 certified closures.

**Next sequence:** section J, verbs and verbal morphology (units 234–265). Maintain separate dispositions for conjugation, lexical verb classes, valency, argument structure, control/raising and verbal derivation.


## Inventory section J — Verbs and verbal morphology (units 234–265)

This pass compared the inventory with the live verbs, fundamentals, valency, infinitive, advanced-syntax, tense/aspect and word-formation modules. The current structure is deep: regular conjugation classes, several high-frequency verbs, valency/government, causative constructions and raising/control have explicit owners. The remaining partial units concern specific lexemes, suppletion, lexical aspect and the scope of productive verbal morphology.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 234 | verb system overview | verb-system | mapped — dedicated | Introduces person, number, tense, mood and analytic constructions; links the system to syntax rather than presenting isolated tables. |
| 235 | person and number | gender-number-person | mapped — dedicated/embedded | Explicitly distinguishes person/number of the verb from gender/number in the NP and covers você/vocês as third-person agreement. |
| 236 | conjugation classes | regular-ar, regular-er, regular-ir | mapped — embedded family | Three separate paradigms represent the -ar/-er/-ir classes; verify all relevant tenses and moods against the class pattern, not only the present examples. |
| 237 | regular -ar verbs | regular-ar | mapped — dedicated | Falar model and stem/ending distinction; examples and present forms. |
| 238 | regular -er verbs | regular-er | mapped — dedicated | Comer model with distinct -er endings. |
| 239 | regular -ir verbs | regular-ir | mapped — dedicated | Abrir model and -ir-specific forms. |
| 240 | stem-changing verbs | stem-changing | mapped — dedicated | Covers vowel alternations and distinguishes lexical stem change from orthographic adjustment. |
| 241 | spelling-changing verbs | spelling-changing | mapped — dedicated | Explains c/qu, g/gu and related orthographic adjustments, including ficar/pagar/começar examples; separates spelling from morphological irregularity. |
| 242 | irregular verbs | irregular-verbs | mapped — dedicated | Provides a high-level irregular-verb framework and links to high-frequency paradigms; individual lexical frames still need separate verification. |
| 243 | suppletive/irregular paradigms | `irregular-verbs` — expanded canonical draft | mapped — dedicated (draft); claim-level review open | The canonical irregular-verbs guide distinguishes local stem/inflection irregularity from suppletion and explains the different historical stem series in ser/ir, including the shared fui forms. |
| 244 | ser | ser; ser-estar | mapped — dedicated | Dedicated page covers identification/classification and predication; contrast page warns against a simplistic permanent/temporary rule. |
| 245 | estar | estar; ser-estar | mapped — dedicated | Dedicated page covers state, location and progressive constructions; contrast page provides minimal contexts. |
| 246 | ficar | ficar; ser-estar-ficar | mapped — dedicated | Dedicated lexical page and three-verb contrast cover location, persistence, change of state and resultative readings. |
| 247 | ter | ter; ter-haver | mapped — dedicated | Covers possession, auxiliary uses and the contrast with haver. |
| 248 | haver | haver; ter-haver | mapped — dedicated | Covers existential há and auxiliary uses; explicitly warns against extending existential invariability to every haver construction. |
| 249 | ir | ir-vir; ir-infinitive | mapped — embedded | The ir/vir contrast gives deictic movement; ir + infinitive has a separate future/periphrastic owner. |
| 250 | vir | ir-vir; levar-trazer | mapped — embedded | The ir/vir and levar/trazer pages distinguish direction relative to a deictic centre. |
| 251 | pôr | por-verb | mapped — dedicated | Dedicated full paradigm includes present, perfeito simples and future forms, derivatives and the pôr/por orthographic contrast. |
| 252 | fazer | `irregular-verbs` — expanded canonical draft | mapped — dedicated (draft); claim-level review open | The expanded guide covers faço, fiz/fez, faça, fizesse, fizer, farei and feito, with dictionary-backed paradigmatic examples and a learner-oriented principal-forms strategy. |
| 253 | dizer | `irregular-verbs` — expanded canonical draft | mapped — dedicated (draft); claim-level review open | The expanded guide covers digo, disse, diga, dissesse, disser, direi and dito, distinguishing its stem series from fazer and linking the relevant conjugation table. |
| 254 | modal verbs | poder-dever-querer | mapped — dedicated | Covers possibility, obligation, desire and context-sensitive modal interpretation. |
| 255 | pronominal verbs | pronominal-verbs | mapped — dedicated | Explains lexical pronominal frames and distinguishes them from simple reflexivity; links to clitic placement. |
| 256 | transitivity | valency-overview; verb-complement-types | mapped — dedicated/embedded | Valency examples distinguish intransitive, transitive and ditransitive frames; complement types include NP, PP, finite clause and infinitive. |
| 257 | valency | valency-overview; verb-valency-frames | mapped — dedicated | Defines argument slots and illustrates one-, two- and three-place predicates; separate frame article maps lexical frames. |
| 258 | verb government | government-overview; verb-preposition | mapped — dedicated | Dedicated government overview treats selected prepositions as lexical requirements and links to individual preposition/verb frames. |
| 259 | argument structure | verb-valency-arguments; verb-valency-frames; argument-vs-adjunct | mapped — dedicated | Distinguishes semantic roles, syntactic realization, lexical argument slots and optional modifiers. |
| 260 | causative verbs | causative-constructions | mapped — dedicated | Dedicated construction article covers causative predicates and their infinitival/complement structure. |
| 261 | raising predicates | raising-and-control | mapped — embedded | Combined article distinguishes raising predicates such as parecer from control predicates; check range of raising verbs and diagnostics. |
| 262 | control predicates | raising-and-control | mapped — embedded | Covers semantic control of an unexpressed infinitival subject with tentar/querer/decidir examples; check control types and subject interpretation. |
| 263 | lexical aspect | `lexical-aspect-classes`; `aspect-overview`; `event-structure` | mapped — dedicated (draft); claim-level review open | The canonical lexical-aspect page now teaches states, activities, accomplishments and achievements, with predicate-sensitive diagnostics for telicity, bounded objects, `durante` vs `em`, and context-driven class shifts. This is structural coverage; examples and theoretical distinctions still need specialist claim review. |
| 264 | verb alternations | verb-meaning-alternations | mapped — dedicated | Dedicated article explains alternations of valency frame and meaning, including asistir examples and variety-sensitive frames. |
| 265 | productive verbal morphology | word-formation-affixes; spelling-changing | mapped — embedded | The `word-formation-affixes` page explicitly teaches productive verbal suffixes `-izar`, `-ecer` and `-ificar` with examples (`organizar`, `anoitecer`, `simplificar`) and frames category-changing derivation. Inflection/derivation boundaries and productivity restrictions across the wider verb system remain depth checks. |

### Section J interim result

- 32 numbered units inspected (234–265).
- 27 have dedicated or plausible embedded candidate owners; 5 remain partial.
- Strongest coverage families: the three regular conjugation classes, high-frequency copular/existential verbs, modal and pronominal verbs, verb government, valency/argument structure, causatives, raising/control and valency alternations.
- Main depth gaps: explicit treatment of suppletion; standalone paradigms for fazer and dizer; lexical-aspect classes and diagnostics; and a more systematic account of productive verbal derivation.
- **No unit is certified closed by this structural pass.** Several catalog pages are deliberately concise and need their complete paradigms, variety/register labels and evidence checked before a release claim.

**Cumulative structural crosswalk progress:** sections A–J now cover units 1–265. Running totals: **174 dedicated/plausible embedded candidate owners and 91 partial units**. The two totals sum to the 265 inspected units; they are not a quality score.

**Next sequence:** section K, tense and temporal interpretation (units 266–288). Keep grammatical tense, aspect, temporal reference, discourse sequencing and Ukrainian aspect contrast as separate dimensions.


## Inventory section K — Tense and temporal interpretation (units 266–288)

This pass compares the inventory with the tense, discourse, semantic-aspect and adverb modules. The repository has a clear set of canonical tense pages, including dedicated present, past, future, conditional and compound-tense owners. The remaining questions concern whether the individual present-tense readings and temporal relations are explained with enough examples and whether tense/discourse reference is integrated beyond a general overview.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 266 | present indicative | presente | mapped — dedicated | Dedicated present-indicative owner; explicitly lists current, habitual, generic and future-in-context readings. |
| 267 | present with future meaning | presente; ir-infinitive | mapped — embedded | The present article names future-in-context use and gives a future-oriented present example; distinguish it from the separate ir + infinitive periphrasis. |
| 268 | present with habitual meaning | presente | mapped — embedded | The canonical `presente` page explicitly identifies habitual meaning alongside current, general and future readings. A fuller habitual/progressive contrast and frequency/aspect diagnostics remain depth checks. |
| 269 | present with generic meaning | presente | mapped — embedded | The canonical `presente` page explicitly identifies general-fact/generic use alongside current, habitual and future readings. Representative generic propositions and a systematic generic-vs-habitual diagnostic remain depth checks. |
| 270 | pretérito perfeito simples | preterito-perfeito | mapped — dedicated | Dedicated page defines completed past event and warns against equating Portuguese tense with Ukrainian perfective aspect. |
| 271 | pretérito imperfeito | preterito-imperfeito | mapped — dedicated | Dedicated page covers background, state, habit and ongoing past perspective. |
| 272 | perfeito vs imperfeito | perfeito-vs-imperfeito | mapped — dedicated | Dedicated contrast page provides minimal contexts and warns against a mechanical perfective/imperfective translation. |
| 273 | pretérito perfeito composto | perfeito-composto | mapped — dedicated | Dedicated page explains ter + participle with repeated/continuing situations up to the present and contrasts it with English present perfect. |
| 274 | mais-que-perfeito simples | mais-que-perfeito | mapped — embedded | The combined page distinguishes synthetic tivera as bookish/formal from the analytic construction; verify the complete simple paradigm and register labels. |
| 275 | mais-que-perfeito composto | mais-que-perfeito; compound-tenses | mapped — embedded | The page gives tinha + participle as the common analytic form and locates the event before another past reference point. |
| 276 | future indicative | futuro | mapped — dedicated | Dedicated page covers future reference and modal/inferential readings, with contrast against ir + infinitive. |
| 277 | future perfect | futuro-composto | mapped — dedicated | Dedicated page gives ter in future + participle and explains completion before a future reference point plus inferential use. |
| 278 | conditional / futuro do pretérito | condicional | mapped — dedicated | Dedicated conditional page is the candidate owner; verify temporal, hypothetical, reported-future and epistemic readings separately. |
| 279 | compound tenses | compound-tenses | mapped — dedicated | Dedicated page explains auxiliary + participle and warns that meaning depends on the construction, not just participle presence. |
| 280 | tense and aspect | tense-aspect; aspect-overview | mapped — dedicated | Separate pages distinguish temporal location from event presentation (completed, ongoing, repeated); lexical-aspect classification remains a separate partial unit. |
| 281 | tense and discourse reference | sequence-of-tenses; reported-speech; discourse-overview | mapped — embedded | The `sequence-of-tenses` page explicitly frames subordinate tense in relation to the main clause and names simultaneity, anteriority and posteriority as the key relations; reported-speech examples demonstrate temporal anchoring. A full speech-time/reference-time/event-time model remains a depth check. |
| 282 | sequence of tenses | sequence-of-tenses | mapped — dedicated | Dedicated page explicitly rejects mechanical backshift and directs the reader to temporal perspective, mood and semantics. |
| 283 | anteriority | sequence-of-tenses; mais-que-perfeito; compound tenses | mapped — embedded | The `sequence-of-tenses` page explicitly names anteriority as a relation, and `mais-que-perfeito`/compound-tense pages give forms for an event preceding a past reference point. A cross-construction paradigm remains a depth check. |
| 284 | simultaneity | sequence-of-tenses; imperfeito; reported-speech | mapped — embedded | The `sequence-of-tenses` page explicitly names simultaneity and gives `Disse que estava cansado`; the imperfect page adds background/overlap readings. Full mapping across clause and reporting types remains a depth check. |
| 285 | posteriority | sequence-of-tenses; condicional; futuro-composto | mapped — embedded | The `sequence-of-tenses` page explicitly names posteriority and gives `Disse que viria`; the conditional page independently teaches future-in-the-past. The full relation among conditional, future and subordinate mood selection remains a depth check. |
| 286 | tense in reported speech | reported-speech; sequence-of-tenses | mapped — dedicated | Dedicated reported-speech page covers reference-point shift and tense choice; keep it linked to sequence-of-tenses rather than duplicating the entire system. |
| 287 | Portuguese tense vs Ukrainian aspect | tense-vs-ukrainian; perfeito-vs-imperfeito | mapped — dedicated | Dedicated contrast page explicitly rejects a one-to-one mapping between Ukrainian perfective/imperfective aspect and Portuguese tenses. |
| 288 | tense interpretation with temporal adverbials | `time-adverbs`; `ja-ainda`; `adverb-position`; `adverb-scope` | mapped — dedicated (draft); claim-level review open | The expanded time-adverbs page distinguishes deictic and anaphoric anchoring, frequency, duration, boundaries, and speech/reference/event time; `já/ainda` adds expectation and polarity contrasts. `por/durante` is explicitly treated as variable rather than a categorical PT-PT/PT-BR split. |

### Section K interim result

- 23 numbered units inspected (266–288).
- 16 have dedicated or plausible embedded candidate owners; 7 remain partial.
- The core tense paradigm is well represented. The main unresolved depth issues are the present habitual/generic readings, discourse anchoring, the three temporal relations across constructions and the interaction between tense and temporal adverbials.
- The dedicated tense pages must not be treated as a complete temporal-interpretation system without checking the cross-page relations and examples.

**Cumulative structural crosswalk progress:** sections A–K now cover units 1–288. Running totals: **190 dedicated/plausible embedded candidate owners and 98 partial units**. These totals are structural dispositions, not certified closures.

**Next sequence:** section L, mood and modality (units 289–312). Keep grammatical mood selection separate from semantic modality and speech-act function.


## Inventory section L — Mood and modality (units 289–312)

This pass separates grammatical mood selection from semantic modality and from the speech-act function of imperatives. The repository has a substantial mood cluster in `moods.ts`, plus clause-specific pages in `subordinate.ts`, a clitic/imperative page in `clitics.ts`, and the conditional and modal-verb pages in `tenses.ts` and `verbs.ts`. The main limitation is not absence of the core subjunctive paradigms; it is the lack of a complete, explicit map for indicative overview, mood selection in relative clauses, independent subjunctive uses and the semantic subtypes of modality.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 289 | indicative overview | `indicative-overview`; `indicative-vs-subjunctive`; tense pages | mapped — dedicated (draft); claim-level review open | Added a canonical indicative overview mapping assertion/presentation, simple and compound tense forms, future/epistemic readings, and PT-PT/PT-BR terminology; individual tense paradigms remain linked rather than duplicated. |
| 290 | conjuntivo/subjuntivo overview | subjunctive-overview | mapped — dedicated | Dedicated overview defines PT-PT conjuntivo / PT-BR subjuntivo as the same grammatical mood, maps the three simple and three compound tenses, and describes its typical subordinate and occasional independent uses. |
| 291 | present subjunctive | presente-subjuntivo | mapped — dedicated | Dedicated formation and use page covers regular endings, stem changes, spelling adjustments, irregular bases and major semantic environments. |
| 292 | imperfect subjunctive | imperfeito-subjuntivo | mapped — dedicated | Dedicated page covers formation from the third-person plural preterite, irregular bases, past-oriented non-assertion and hypothetical/counterfactual clauses. |
| 293 | future subjunctive | futuro-subjuntivo | mapped — dedicated | Dedicated page explains open future conditions and temporal clauses, the distinction from personal infinitive, regular and irregular formation, and contrast with Spanish/Ukrainian. |
| 294 | compound subjunctives | compound-subjunctive | mapped — dedicated | Dedicated page covers tenha feito, tivesse feito and tiver feito, with anteriority and tense-reference distinctions. Verify that all person paradigms and register-sensitive examples are complete. |
| 295 | subjunctive formation | subjunctive-overview; presente-subjuntivo; imperfeito-subjuntivo; futuro-subjuntivo | mapped — embedded | The overview explains the formation source for all three simple tenses and the ter + participle pattern; individual pages expand paradigms and irregular stems. Check paradigm completeness in claim-level review. |
| 296 | indicative vs subjunctive | indicative-vs-subjunctive; subjunctive-logic | mapped — dedicated | Dedicated contrast page and semantic-logic page distinguish assertion from non-assertion; they explicitly reject the simplistic certainty/uncertainty rule and compare affirmative/negative predicates. |
| 297 | subjunctive triggers | subjunctive-triggers; subjunctive-not; subjunctive-logic | mapped — dedicated | Dedicated trigger and non-trigger pages organise volition, evaluation, doubt, purpose, condition, factive/assertive contexts and counterexamples. Verify coverage of less frequent predicates and variation. |
| 298 | negation and subjunctive | subjunctive-not; indicative-vs-subjunctive | mapped — dedicated/embedded | The non-trigger page explicitly treats contexts where negation does not automatically select the subjunctive; the contrast page explains how negated opinion predicates can change assertion status. A full polarity-by-predicate matrix remains a depth check. |
| 299 | relative clauses and mood | futuro-subjuntivo; subjunctive-triggers; advanced-relatives | mapped — embedded | `futuro-subjuntivo` explicitly teaches future-reference free relatives with `quem`, `o que`, `onde` and related forms; `subjunctive-triggers` explains non-specific/search contexts. The full mood contrast across restrictive/non-restrictive and specific/non-specific relatives remains a depth check. |
| 300 | complement clauses and mood | complement-clauses; indicative-vs-subjunctive; infinitive-vs-subjunctive | mapped — embedded | The complement-clause page explicitly states that the choice among indicative, subjunctive and infinitive depends on predicate meaning/construction and gives fact vs volition minimal examples. Needs a fuller predicate-class matrix and negative/ interrogative contexts. |
| 301 | concessives and mood | concessive-clauses; subjunctive-triggers | mapped — embedded | The concessive page contrasts embora + conjuntivo with apesar de + NP/infinitive and links to trigger logic. Verify connector-by-connector alternatives and register. |
| 302 | conditionals and mood | conditional-clauses; futuro-subjuntivo; imperfeito-subjuntivo; condicional | mapped — dedicated/embedded | The conditional-clause page contrasts open future, hypothetical and past counterfactual patterns; dedicated tense/mood pages supply the forms. Check less canonical mixed and remote conditions. |
| 303 | independent subjunctive | subjunctive-overview; subjunctive-logic | mapped — embedded | `subjunctive-overview` explicitly identifies independent uses as rare and gives `Talvez venha`, `Oxalá corra bem` and wishes; the overview distinguishes these from the typical subordinate use. Optative/exhortative/concessive discourse distribution remains a depth check. |
| 304 | imperative | imperative-affirmative; imperative-negative; imperative-regional | mapped — embedded | The imperative is represented by affirmative, negative and regional pages. They explain the relation to indicative/subjunctive forms and address tu/você/nós/vocês. A unified overview of imperative syntax, force and alternatives remains to be checked. |
| 305 | affirmative imperative | imperative-affirmative | mapped — dedicated | Dedicated page distinguishes tu forms from present-subjunctive forms for você/nós/vocês, with irregular forms, examples and PT-PT/PT-BR usage. |
| 306 | negative imperative | imperative-negative | mapped — dedicated | Dedicated page derives all persons from the present subjunctive and explains proclisis under negation, with regional/register warnings. |
| 307 | imperative + clitics | clitics-imperative | mapped — dedicated | Dedicated clitic page covers enclisis in affirmative commands and proclisis in negative commands; verify combinations and variety-specific spoken patterns. |
| 308 | conditional mood | condicional | mapped — dedicated | Dedicated conditional page covers hypothesis, consequence, politeness/mitigation and future-in-the-past; links to conditional clauses and modality. Epistemic vs deontic readings should remain separate. |
| 309 | epistemic modality | futuro; futuro-composto; poder-dever-querer; modality-overview | mapped — embedded | `modality-overview` explicitly defines possibility, necessity, permission, supposition and desire, and gives epistemic `poder + infinitivo` (`Ele pode estar em casa`). A graded epistemic/evidential scale and source contrasts remain depth checks. |
| 310 | deontic modality | poder-dever-querer; imperative-affirmative; imperative-negative | mapped — embedded candidate | Dever as obligation/advice, poder as permission and imperative constructions provide plausible owners. Verify obligation, permission, prohibition, authority, social distance and the difference between modal meaning and speech act. |
| 311 | volitional modality | poder-dever-querer; subjunctive-triggers; presente-subjuntivo | mapped — embedded | `subjunctive-triggers` explicitly groups `querer`, `desejar`, `preferir` and `esperar` under volition, with examples; `modality-overview` includes querer among modal resources. Fine distinctions among desire, intention, willingness and directive force remain depth checks. |
| 312 | possibility, necessity and permission | poder-dever-querer | mapped — dedicated/embedded | The modal-verb page explicitly contrasts poder as possibility/permission, dever as obligation/inference and querer as desire; examples are present. The page is a concise owner, not proof that every modal reading and scope interaction is closed. |

### Section L interim result

- 24 numbered units inspected (289–312).
- **19** have dedicated or plausible embedded candidate owners; **5** remain partial.
- The core simple and compound subjunctive paradigms, trigger logic, imperative forms and modal verbs have clear owners.
- Main depth questions: a standalone indicative overview; mood selection in relative clauses; independent subjunctive functions; systematic epistemic modality; and a more precise volitional-modality map.
- Unit 310 is counted as a candidate owner, not a closed competency: modal verbs and imperative pages provide relevant content, but deontic force, social authority and speech-act function need separate verification.
- **No unit is certified closed by this structural pass.**

**Cumulative structural crosswalk progress:** sections A–L now cover units 1–312. Running totals: **209 dedicated/plausible embedded candidate owners and 103 partial units**. These totals sum to 312 inspected units and remain structural dispositions, not a quality score or claim-level closure.

**Next sequence:** section M, infinitive, gerund and participle (units 313–340). Keep the personal infinitive distinct from the subjunctive, and keep participial morphology distinct from compound tense, passive and resultative constructions.


## Inventory section M — Infinitive, gerund and participle (units 313–340)

This pass separates the three non-finite forms and their syntactic uses. The repository has distinct modules for infinitive, gerund and participle, clitic placement, passive constructions, agreement and subordinate reduced clauses. Most units have plausible owners; the main partial areas are a unified infinitive overview, perception-verb infinitives as a construction family, and regular participle formation.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 313 | infinitive overview | personal-vs-impersonal; impersonal-infinitive; personal-infinitive; finite-vs-nonfinite-subordination | mapped — embedded | `personal-vs-impersonal` explicitly integrates the choice according to subject identity, control and recoverability, with minimal pairs; `personal-infinitive`, `impersonal-infinitive` and `finite-vs-nonfinite-subordination` supply the paradigms and clause contrast. Clitic placement, full complement/adjunct range and regional distribution remain depth checks. |
| 314 | personal infinitive | personal-infinitive | mapped — dedicated | Dedicated page explains personal endings, subject expression, overlap with future subjunctive in regular forms and contrasts for irregular verbs. |
| 315 | impersonal infinitive | impersonal-infinitive | mapped — dedicated | Dedicated page explains the invariant infinitive, shared/implicit subject contexts and ordinary modal/periphrastic patterns. |
| 316 | personal vs impersonal infinitive | personal-vs-impersonal; personal-infinitive | mapped — dedicated | Dedicated contrast page explains subject identity, explicit subject, ambiguity avoidance and the structural choice between forms. |
| 317 | infinitive subjects | personal-infinitive; personal-vs-impersonal | mapped — embedded | Personal infinitive provides explicit person/number marking and subject diagnostics. Verify control, arbitrary subjects and subject interpretation in all clause types. |
| 318 | infinitive control | raising-and-control | mapped — dedicated | Dedicated syntax page contrasts control (semantic controller) with raising (no added agent), using tentar/querer vs parecer. |
| 319 | infinitive after prepositions | infinitive-prepositions; personal-infinitive | mapped — dedicated | Dedicated page covers preposition + infinitive, including personal infinitive when the dependent predication has its own subject. |
| 320 | infinitival clauses | infinitival-reduced-clauses; finite-vs-nonfinite-subordination | mapped — dedicated (draft) | The canonical infinitival reduced-clauses guide now covers argument functions (subject, object, noun/adjective/preposition complements), adverbial functions (purpose, time, cause, concession, condition, manner), personal-infinitive subject relations, finite counterparts and the complement vs purpose uses of `para`. Sources: Bick §7.2.1 and Silvano & Cunha (2020). Draft claim-level review remains open. |
| 321 | infinitive after modal verbs | poder-dever-querer; modal-clauses; impersonal-infinitive | mapped — embedded | Modal verbs and the impersonal-infinitive page explicitly show modal + uninflected infinitive. The draft modal-clauses page may add a clause-level account; verify the catalog-selected version and status. |
| 322 | infinitive with perception verbs | personal-infinitive; infinitive-vs-subjunctive | mapped — embedded | The canonical `impersonal-infinitive` page explicitly treats `ver`, `ouvir` and `sentir` with a separate perceived participant (`Vi-os chegar`, `Ouvi a porta fechar-se`); it distinguishes the object-encoded participant from the infinitive subject. Finite-complement contrasts and regional preferences remain claim-level checks. |
| 323 | infinitive with causative verbs | causative-constructions | mapped — dedicated | Dedicated page distinguishes fazer, mandar and deixar; separates causing, ordering and permitting, with argument roles and examples. |
| 324 | `ao + infinitivo` | infinitival-reduced-clauses; infinitive-prepositions; personal-infinitive | mapped — embedded | The reduced-infinitive page explicitly includes `ao` as a temporal marker and gives `Ao chegar...`; the personal-infinitive page also lists `ao + INF-flex`. Verify contrast with finite `quando`-clauses and aspectual readings. |
| 325 | infinitive + clitic | clitics-infinitive | mapped — dedicated | Dedicated page covers enclisis after infinitive, clitic before infinitive after prepositions, spelling changes and PT-PT/PT-BR differences. |
| 326 | gerund formation | gerund-form | mapped — dedicated | Dedicated page covers -ando/-endo/-indo, common irregular forms and orthographic changes. |
| 327 | gerund functions | gerund-usage | mapped — dedicated | Dedicated page separates gerund form from its uses; examples include manner, accompaniment and non-progressive uses. |
| 328 | progressive constructions | estar-gerundio; estar-a-infinitive; progressive-br-pt | mapped — dedicated | Dedicated pages cover both progressive structures and their distribution across PT-BR/PT-PT. |
| 329 | gerundial clauses | gerundial-reduced-clauses | mapped — dedicated | Dedicated page distinguishes independent gerundial reduced clauses from `estar + gerúndio`, with simultaneity, manner and context-dependent causal/conditional readings. It is currently marked `status: draft`; see editorial-status note below. |
| 330 | PT-BR gerund progressive | estar-gerundio; progressive-br-pt | mapped — dedicated | Dedicated page identifies `estar + gerúndio` as especially frequent in PT-BR without treating it as exclusive to Brazil. |
| 331 | PT-PT `a + infinitivo` progressive | estar-a-infinitive; progressive-br-pt | mapped — dedicated | Dedicated page covers `estar a + infinitivo` and contrasts regional frequency with the Brazilian gerund construction. |
| 332 | participle formation | participle; irregular-participles; double-participles | mapped — embedded candidate | The participle overview introduces the form and its roles in compound/passive constructions; irregular and double forms have dedicated pages. A full regular formation paradigm is still a depth check. |
| 333 | regular participles | `participle` — `gerund.ts` | mapped — dedicated (draft) | Expanded canonical guide now teaches -ar → -ado and -er/-ir → -ido with a paradigm, orthographic note, examples, and the contrast between invariable ter/haver forms and agreeing passive/resultative forms. Claim-level and specialist review remain open. |
| 334 | irregular participles | irregular-participles | mapped — dedicated | Dedicated page gives high-frequency irregular forms and warns against deriving them mechanically from the infinitive. |
| 335 | double participles | double-participles | mapped — dedicated | Dedicated page explains long/short forms, auxiliary distribution, lexical exceptions and PT-PT/PT-BR variation. |
| 336 | participle with `ter/haver` | ter-haver-participle; double-participles | mapped — dedicated | Dedicated page covers compound constructions with ter/haver; double-participle page adds form selection and distribution. |
| 337 | participle with `ser` | ser-passive; double-participles | mapped — dedicated | The passive page explicitly covers ser + participle and agreement with the patient; double participles add the short-form distribution. |
| 338 | participle with `estar` | estar-participle; double-participles | mapped — dedicated | Dedicated page distinguishes estar + participle as a result-state predicate from ser passive. |
| 339 | resultative participles | estar-participle | mapped — dedicated | Dedicated page explicitly describes the result-state reading and contrasts it with eventive passive. |
| 340 | participle agreement | ser-passive; agreement-na; estar-participle | mapped — embedded candidate | Passive participle agreement with the patient is explicit; nominal agreement and result-state examples provide adjacent evidence. A complete account across passive, adjectival/resultative and double-participle constructions remains a claim-level check. |

### Section M interim result

- 28 numbered units inspected (313–340).
- **25** have dedicated or plausible embedded candidate owners; **3** remain partial.
- Strongest coverage: personal/impersonal infinitive, control vs raising, causatives, infinitival reduced clauses, clitic placement, gerund formation/functions, progressive constructions, gerundial reduced clauses and double/irregular participles.
- Main partial areas: an integrated infinitive overview, perception-verb infinitives as a construction family and regular participle formation.
- Unit 340 is counted as a plausible embedded owner, not a certified closure: agreement is explicit in the ser passive, but the full interaction with resultative predicates and double participles needs claim-level verification.

### Editorial-status caveat — draft subordinate modules

The canonical catalog contains rows for `infinitival-reduced-clauses`, `gerundial-reduced-clauses` and `modal-clauses`, while their source module `subordinate-production-4.ts` marks them `status: draft`. The current `src/content/load.ts` loads all page modules and selects pages by catalog ID; the inspected loader does not filter candidates by editorial status. These are structurally present catalog owners, but their draft metadata should be reconciled with the intended publication/review policy. No routing or status code was changed in this audit.

**Cumulative structural crosswalk progress:** sections A–M now cover units 1–340. Running totals: **234 dedicated/plausible embedded candidate owners and 106 partial units**. These totals sum to 340 inspected units and remain structural dispositions, not a quality score or claim-level closure.

**Next sequence:** section N, verbal periphrases and aspectual constructions (units 341–360). Keep phase, aspect, tense and modality separate; distinguish a grammatical periphrasis from lexicalized verb + infinitive sequences.


## Inventory section N — Verbal periphrases and aspectual constructions (units 341–360)

This pass separates phase (beginning, continuation, cessation, repetition), aspectual perspective, tense and modality. The strongest coverage is the aspect overview, core periphrastic patterns, progressive constructions, recent past, repetition, future orientation and modal verbs. The principal gap is a clear account of terminative/cessative constructions, especially `deixar de`.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 341 | aspectual periphrases overview | aspect-overview; complex-predicates; other-periphrases | mapped — dedicated (draft); claim-level review open | The expanded `aspect-overview` now gives an integrated map of lexical vs grammatical aspect and inceptive, continuative, progressive, iterative, cessative/terminative and resultative periphrases, with PT-PT/PT-BR labels and links to the detailed continuation page. |
| 342 | inchoative constructions | comecar-a | mapped — dedicated | The page explains começar a + infinitivo as a phase periphrasis marking the beginning of a situation. |
| 343 | continuative constructions | aspect-overview; other-periphrases | mapped — dedicated (draft); claim-level review open | The expanded `aspect-overview` and `continuation-termination` pages classify continuative constructions and contrast `continuar`, `andar` and `ficar`; examples distinguish PT-PT infinitival patterns from frequent PT-BR gerundial patterns. |
| 344 | terminative constructions | acabar-de; comecar-a | mapped — dedicated (draft); claim-level review open | The expanded phase guide distinguishes cessation (`deixar/parar de`) from completion (`terminar de`) and treats `acabar de` carefully as recent past with a context-sensitive terminative analysis. |
| 345 | repetitive constructions | voltar-a; other-periphrases | mapped — dedicated/embedded | Dedicated voltar a + infinitivo page explains repetition/renewal; other-periphrases adds iterative or durative readings for andar a. |
| 346 | recent-past `acabar de` | acabar-de | mapped — dedicated | Dedicated page describes an event immediately preceding the reference point and warns against equating it with any completed past tense. |
| 347 | `voltar a` | voltar-a | mapped — dedicated | Dedicated page covers repeated action, renewed event/state, formation and examples. |
| 348 | `começar a` | comecar-a | mapped — dedicated | Dedicated page explicitly identifies the inchoative phase meaning and gives a basic example. |
| 349 | `continuar a` | aspect-overview; other-periphrases | mapped — dedicated (draft); claim-level review open | The expanded canonical phase guide gives `continuar a + infinitivo` (PT-PT) and `continuar + gerúndio` (frequent PT-BR), syntax, semantics, contextual examples and the contrast with progressive `estar`. |
| 350 | `deixar de` | comecar-a (catalog title only) | mapped — dedicated (draft); claim-level review open | The expanded canonical phase guide explains `deixar de + infinitivo` as cessation, contrasts it with `parar de` and `terminar de`, and supplies examples and Ukrainian translation guidance. |
| 351 | `ir + infinitivo` | ir-infinitive | mapped — dedicated | Dedicated page covers prospective/planned future and distinguishes it from literal movement. |
| 352 | `estar + gerund/infinitive` | estar-gerundio; estar-a-infinitive; progressive-br-pt | mapped — dedicated | Dedicated pages cover the two progressive structures and their distribution by variety. |
| 353 | `andar a` | other-periphrases | mapped — embedded | The other-periphrases page explains andar a + infinitivo as durative or iterative and gives a PT example. |
| 354 | `ficar a` | other-periphrases | mapped — embedded | The other-periphrases page explains ficar a + infinitivo as a continued state/action after another event. |
| 355 | `vir a` | other-periphrases | mapped — embedded | The other-periphrases page explains vir a + infinitivo as development toward a result and gives an example. |
| 356 | `estar para` | other-periphrases | mapped — embedded | The other-periphrases page explains estar para + infinitivo as proximity/readiness for an event, context permitting. |
| 357 | `ter de / ter que` | ter-de; modality-overview | mapped — dedicated (draft); claim-level review open | Expanded canonical `ter-de` page covers modal `ter de` and `ter que`, distinguishes relative `que` in `tenho muito que fazer`, and qualifies PT-PT/PT-BR frequency and register claims with source limitations. |
| 358 | `haver de` | haver-de; modality-overview | mapped — dedicated | Dedicated page covers intention, promise, expected future, obligation and inevitability, with the modal/time distinction. |
| 359 | `poder / dever / querer` | poder-dever-querer; modality-overview | mapped — dedicated | Dedicated modal-verb and modality pages cover ability/possibility, permission, obligation/inference and desire, including querer + infinitive vs querer que + conjuntivo. |
| 360 | phase vs tense vs aspect | aspect-overview; tense-aspect; complex-predicates | mapped — dedicated/embedded | Aspect overview contrasts temporal location with event perspective; tense-aspect distinguishes time and aspect; complex-predicates distinguishes lexical, modal and phase components. Check consistency across examples. |

### Section N interim result

- 20 numbered units inspected (341–360).
- **18** have dedicated or plausible embedded candidate owners; **2** remain partial.
- Strongest coverage: aspect overview, inchoative and repetitive constructions, recent-past `acabar de`, `ir + infinitivo`, progressive structures, `andar a`, `ficar a`, `vir a`, `estar para`, obligation/intentional periphrases and modal verbs.
- Main partial areas: terminative/cessative constructions, especially `deixar de`, and the gap between catalog title and substantive page content for that item.
- Units 343/349 are counted as embedded candidates because the aspect overview names continuation and the other-periphrases page gives related durative/continuative models; neither is certified closed.

### Catalog/page-title discrepancy — `comecar-a`

The catalog row for `comecar-a` is titled “começar a / continuar a / deixar de” and describes beginning, continuation and cessation. The selected page body in `periphrases.ts`, however, explains only `começar a + infinitivo` and gives a single inchoative example. The broader catalog label therefore overstates the current article body. This audit records the discrepancy only; no catalog or page content was changed. The next content pass should either expand the article with accurate sections on `continuar a` and `deixar de`, or narrow the title/summary and give the other constructions their own owners if the taxonomy supports that split.

**Cumulative structural crosswalk progress:** sections A–N now cover units 1–360. Running totals: **252 dedicated/plausible embedded candidate owners and 108 partial units**. These totals sum to 360 inspected units and remain structural dispositions, not a quality score or claim-level closure.

**Next sequence:** section O, `se` and related constructions (units 361–373). Keep reflexive, reciprocal, pronominal, passive, impersonal, middle and anticausative uses distinct; do not assume every `se` is a reflexive pronoun.


## Inventory section O — `se` and related constructions (units 361–373)

This pass distinguishes reflexive, reciprocal, pronominal, passive, impersonal, middle and anticausative uses of `se`. The repository has a coherent `se.ts` cluster with dedicated pages for the main functions, plus a focused passive-vs-impersonal comparison. The overview explicitly warns against treating every instance of `se` as a reflexive pronoun and provides structural diagnostics.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 361 | `se` overview | se-overview | mapped — dedicated | Dedicated overview separates pronominal/morphological `se` from conditional conjunction `se`, lists the principal functions and gives a diagnostic based on argument structure, agreement and paraphrase. |
| 362 | reflexive `se` | se-reflexive | mapped — dedicated | Dedicated page covers agent=patient, clitic paradigm, PT-PT/PT-BR placement, intensification with `a si mesmo`, and contrasts with other functions. |
| 363 | reciprocal `se` | se-reciprocal | mapped — dedicated | Dedicated page explains symmetric participant relations, plural subjects, `um ao outro`, ambiguity with reflexive readings and PT-BR `a gente se`. |
| 364 | pronominal `se` | se-pronominal; pronominal-verbs | mapped — dedicated | Dedicated page treats lexical valency, verbs such as queixar-se/lembrar-se, preposition government, PT-BR variation and the boundary with reflexive meaning. |
| 365 | passive `se` | se-passive | mapped — dedicated | Dedicated page identifies patient-subject, transitivity requirement, agreement, paraphrase with ser + participle, agent expression and genre/register. |
| 366 | impersonal `se` | se-impersonal | mapped — dedicated | Dedicated page covers an unspecified agent, third-person singular, intransitive and prepositional-complement frames, instructions and the contrast with passive. |
| 367 | middle `se` | se-middle | mapped — dedicated | Dedicated page describes spontaneous/state-change events without an agent, distinguishes reflexive/passive readings and compares event with result state. |
| 368 | anticausative `se` | se-middle | mapped — embedded | The middle page explicitly labels the construction medial/anticausative, gives causative pairs (abrir a porta vs a porta abre-se) and explains the absence of an agent. |
| 369 | `se` in lexicalised constructions | se-pronominal; pronominal-verbs | mapped — embedded | The pronominal page includes lexicalised and aspectual/discourse uses such as ir-se embora and pôr-se a + infinitive, alongside lexically selected se-verbs. Keep lexical valency distinct from productive middle/reflexive syntax. |
| 370 | passive vs impersonal `se` | passive-vs-impersonal; se-passive; se-impersonal | mapped — dedicated | A focused comparison page gives the core subject/agreement distinction and links to both dedicated constructions. |
| 371 | agreement with `se` | se-agreement | mapped — dedicated | Dedicated page explains the prescriptive passive agreement rule, impersonal singular, and attested singular variation with plural postverbal NPs, especially in PT-BR. |
| 372 | diagnostics for `se` | se-overview; se-agreement | mapped — embedded | The overview explicitly prioritises argument structure, agreement and paraphrase; the agreement page provides a stepwise passive/impersonal diagnostic. |
| 373 | Ukrainian false equivalents of `se` | se-overview; se-reflexive; se-pronominal; se-middle | mapped — embedded | Multiple pages explicitly contrast Portuguese functions with Ukrainian `-ся`, reflexive verbs and lexicalised pronominal verbs. The overview warns that the Ukrainian reflexive form is not a universal translation key. |

### Section O interim result

- 13 numbered units inspected (361–373).
- **13** have dedicated or plausible embedded candidate owners; **0** remain structurally unmapped in this pass.
- Strongest coverage: the seven major `se` functions, the passive/impersonal contrast, agreement diagnostics, lexicalised pronominal verbs and Ukrainian contrast.
- Unit 368 is embedded in the middle-`se` article rather than split into a separate page; this is appropriate if the middle/anticausative distinction remains explicit in examples and diagnostics.
- Unit 369 is embedded in the pronominal-`se` page. Verify lexicalised/aspectual cases separately from lexically selected pronominal verbs during claim-level review.
- **No unit is certified closed by this structural pass.**

**Cumulative structural crosswalk progress:** sections A–O now cover units 1–373. Running totals: **265 dedicated/plausible embedded candidate owners and 108 partial units**. These totals sum to 373 inspected units and remain structural dispositions, not a quality score or claim-level closure.

**Next sequence:** section P, negation (units 374–390). Keep sentence negation, constituent negation, negative concord, negative indefinites, negative polarity, postverbal negation and pragmatic uses distinct.


## Inventory section P — Negation (units 374–390)

This pass distinguishes sentence negation, constituent negation, negative concord, negative indefinites, position-sensitive negative elements, clitic placement, mood selection and pragmatic uses. The repository has four canonical negation pages, supported by clitic, subjunctive and pragmatics pages. Core negative concord and the major negative pronouns/adverbs have clear owners; constituent/contrastive scope and broader pragmatic functions remain partial.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 374 | sentence negation with `não` | negation-nao | mapped — dedicated | Dedicated page explains preverbal `não`, placement before the verbal group, interaction with clitics and basic examples. |
| 375 | constituent negation | negation-nao; sim-nao-emphasis | mapped — embedded | `negation-nao` explicitly distinguishes sentence negation from constituent negation and gives `Quero café, não chá`. Scope, focus, prosody and ambiguity diagnostics remain depth checks. |
| 376 | negative concord | double-negation | mapped — dedicated | Dedicated page explains that multiple negative elements form one negative interpretation, with preverbal/postverbal patterns and Ukrainian contrast. |
| 377 | negative indefinites | negation-ninguem; double-negation | mapped — embedded | The negative-pronoun page groups ninguém/nada/nenhum and explains position-sensitive negative concord. |
| 378 | `ninguém` | negation-ninguem | mapped — dedicated | Dedicated section covers preverbal `Ninguém veio` and postverbal `Não vi ninguém`, with common errors. |
| 379 | `nada` | negation-ninguem; double-negation | mapped — embedded | The pages cover `nada` before/after the verb and combinations such as `não disse nada` and `ninguém disse nada`. |
| 380 | `nenhum` | negation-ninguem; double-negation | mapped — embedded | Examples cover `nenhuma resposta` and `não conheço nenhum médico`; adjective/pronoun distribution and scope remain a depth check. |
| 381 | `nunca` | nunca-jamais | mapped — dedicated | Dedicated page explains preverbal `nunca` as independently negative and postverbal `não ... nunca` as a separate positional pattern. |
| 382 | `jamais` | nunca-jamais | mapped — dedicated | Dedicated page covers the stronger/more formal value and examples; verify register and variety details in claim-level review. |
| 383 | `nem` | nunca-jamais | mapped — dedicated | Dedicated page covers both correlative `nem...nem` and additive negative uses. |
| 384 | preverbal negative | negation-ninguem; nunca-jamais; double-negation | mapped — embedded | Preverbal negative indefinites/adverbs independently license negation; the pages contrast them with postverbal forms requiring `não`. |
| 385 | postverbal negative | negation-ninguem; nunca-jamais; double-negation | mapped — embedded | Postverbal ninguém/nada and postverbal nunca are explicitly contrasted with preverbal negative forms. |
| 386 | double negation | double-negation | mapped — dedicated | Dedicated page explains negative concord and multiple negative elements without the “two negatives make a positive” misconception. |
| 387 | contrastive negation | negation-nao; pragmatics-overview; sim-nao-emphasis | mapped — embedded | `negation-nao` gives explicit contrastive constituent negation (`Quero café, não chá`) and corrective `Não, não foi ontem; foi hoje`; `information-structure` supplies the topic/focus distinction. A full scope/contrastive-focus system remains a depth check. |
| 388 | negation and clitic placement | negation-nao; clitic-placement; proclisis | mapped — embedded | The `não` page explicitly states that negation triggers proclisis; the clitic page provides the wider placement system. |
| 389 | negation and mood | subjunctive-not; indicative-vs-subjunctive; subjunctive-logic | mapped — embedded | Subjunctive pages explicitly show that negated opinion predicates such as `não acho que` can change assertion status and mood selection. |
| 390 | pragmatic uses of negation | pragmatics-overview; refusals; agreement-disagreement; conversational-implicature; negation-nao | mapped — dedicated (draft) | The canonical pragmatics overview now distinguishes propositional correction, metalinguistic rejection, interactional rejection of a speech act, direct/indirect refusal, mitigation and PT-BR multimodal/variant-negation findings. Existing refusal/disagreement/implicature and syntactic-negation guides remain linked as focused owners. PT-BR findings are not generalised to PT-PT/PALOP. |

### Section P interim result

- 17 numbered units inspected (374–390).
- **14** have dedicated or plausible embedded candidate owners; **3** remain partial.
- Strongest coverage: sentence negation, negative concord, negative pronouns/adverbs, preverbal/postverbal position, and negation-triggered proclisis/mood selection.
- Main partial areas: constituent negation, contrastive focus/scope, and the pragmatic range of negation.
- No claim-level closure is implied by the existence of the four negation pages.

**Cumulative structural crosswalk progress:** sections A–P now cover units 1–390. Running totals: **280 dedicated/plausible embedded candidate owners and 110 partial units**. These totals sum to 390 inspected units and remain structural dispositions, not a quality score or claim-level closure.

**Next sequence:** section Q, questions and interrogatives (units 391–412). Separate interrogative forms, question types, word order, inversion, `é que`, echo/alternative/rhetorical questions, intonation and PT-BR/PT-PT variation.


## Inventory section Q — Questions and interrogatives (units 391–412)

This pass separates question type, interrogative word class, constituent choice, word order, inversion, `é que`, echo/alternative/negative/rhetorical questions, intonation and regional patterns. The repository has dedicated yes/no, wh-question, question-word-order, BR/PT and `porque` pages, supported by interrogative-pronoun, inversion, cleft and sentence-type pages.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 391 | yes/no questions | questions-yesno | mapped — dedicated | Dedicated page covers declarative order plus question intonation, punctuation, no obligatory equivalent of Ukrainian `чи`, and selected PT-PT inversion. |
| 392 | wh-questions | wh-questions | mapped — dedicated | Dedicated page covers initial interrogative words, order variation, examples and the distinction between `o que` and `que`. |
| 393 | interrogative pronouns | interrogative-pronouns; wh-questions | mapped — dedicated/embedded | Dedicated pronoun page covers quem, o que, qual and quanto; the wh page adds interrogative adverbs and question constructions. |
| 394 | `o que` | wh-questions; interrogative-pronouns | mapped — embedded | The wh page explicitly distinguishes independent `o que` from `que` as a determiner before a noun. |
| 395 | `que` | wh-questions; interrogative-pronouns | mapped — embedded | The wh page explains `que horas`, `que queres` and contrasts with `o que`; check all determiner/pronoun and register cases. |
| 396 | `quem` | wh-questions; interrogative-pronouns | mapped — embedded | Dedicated interrogative-pronoun page gives `Quem chegou?`; wh page includes preposition + quem. |
| 397 | `qual` | interrogative-pronouns; wh-questions | mapped — embedded | Interrogative-pronoun page gives `Qual preferes?`; verify determiner vs pronoun and number forms in claim-level review. |
| 398 | `quanto` | interrogative-pronouns; wh-questions | mapped — embedded | Interrogative-pronoun page gives `Quanto custa?`; wh page includes quantity questions. |
| 399 | `onde` | wh-questions; question-word-order | mapped — embedded | Dedicated wh page gives `Onde moras?`; word-order page covers subject placement and `onde é que`. |
| 400 | `quando` | wh-questions | mapped — embedded | Dedicated wh page gives `Quando chegas?`; temporal meaning is clear, though the full interrogative-adverb paradigm is not separate. |
| 401 | `como` | wh-questions | mapped — embedded | Dedicated wh page gives `Como está?`; the full range of manner/state/degree readings remains a depth check. |
| 402 | `por que / porque / porquê / por quê` | porque-forms | mapped — dedicated | Dedicated page explicitly contrasts four spellings and PT-BR/PT-PT interrogative and causal patterns. |
| 403 | preposition + interrogative | wh-questions; interrogative-pronouns | mapped — embedded | Examples include `Com quem falas?` and `De que se trata?`; preposition retention and government are explicit. |
| 404 | interrogative word order | question-word-order | mapped — dedicated | Dedicated page covers subject position, information focus, long subjects and rejects obligatory English-style do/inversion. |
| 405 | inversion | inversion; questions-yesno; questions-br-pt | mapped — dedicated/embedded | Dedicated syntax page distinguishes stylistic/lexically restricted inversion from question patterns and compares PT-PT/PT-BR. |
| 406 | `é que` | questions-yesno; question-word-order; clefts | mapped — embedded | Question pages use `onde é que`; clefts explains focus and the related cleft/explanatory uses. Verify that interrogative `é que` is not conflated with all cleft uses. |
| 407 | echo questions | sentence-type-vs-intonation; wh-questions | mapped — dedicated | The dedicated `echo-questions` page covers reactive repetition, unheard material, surprise, clarification and contextual wh-in-situ; `sentence-type-vs-intonation` adds prosodic framing. Both remain drafts. |
| 408 | alternative questions | `alternative-questions` — `questions.ts` | mapped — dedicated (draft) | Dedicated page defines alternative interrogatives and covers explicit choice, `A ou não?`, indirect `se` questions, optional `ou...ou`, and contrasts with declarative disjunction, polar questions, wh-questions and tags. Source-linked to Macário Lopes, APL and Ciberdúvidas. |
| 409 | negative questions | questions-yesno; pragmatics-overview | mapped — embedded | The `questions-yesno` page has a dedicated “polar question with expected answer” section, including PT-BR `Você não vem amanhã?`, PT-PT `Ainda não acabaste?`, neutral `Já acabaste?`, and explicit cautions about context, prosody and discourse. Response-polarity patterns remain a depth check. |
| 410 | rhetorical questions | rhetorical-questions; sentence-type-vs-speech-act | mapped — dedicated | Dedicated `rhetorical-questions` page distinguishes information-seeking from obvious-answer, evaluative and reproachful functions. It remains draft. |
| 411 | question intonation | questions-yesno; sentence-type-vs-intonation | mapped — embedded | `sentence-type-vs-intonation` explains prosodic contribution, yes/no question intonation, echo/surprise and the difference between prosody and punctuation. A detailed contour inventory remains open. |
| 412 | PT-BR vs PT-PT interrogative patterns | questions-br-pt; questions-yesno; question-word-order | mapped — dedicated | Dedicated page contrasts conversational BR declarative order and PT-PT bare/subject-postposed patterns, and explains that `é que` occurs in both varieties. |

### Section Q interim result

- 22 numbered units inspected (391–412).
- **20** have dedicated or plausible embedded candidate owners; **2** remain partial.
- Strongest coverage: yes/no and wh-question formation, interrogative pronouns, `porque` orthography, question word order, inversion and PT-BR/PT-PT patterns.
- Main partial areas: alternative questions and the pragmatic system of negative questions.
- Echo, rhetorical and intonation material is present in catalog-linked pages, but some pages are marked `status: draft`; their editorial status should be reconciled before treating them as reviewed/closed.

### Editorial-status caveat — draft question/pragmatics pages

`sentence-type-vs-intonation` and `rhetorical-questions` both have catalog rows and source pages marked `status: draft`. As noted in section M, the inspected `src/content/load.ts` loads page modules and selects by catalog ID without filtering editorial status. They are structurally present candidate owners, but their draft status is not equivalent to a reviewed/approved content state. No status or routing code was changed.

**Cumulative structural crosswalk progress:** sections A–Q now cover units 1–412. Running totals: **299 dedicated/plausible embedded candidate owners and 113 partial units**. These totals sum to 412 inspected units and remain structural dispositions, not a quality score or claim-level closure.

**Next sequence:** section R, sentence structure and syntax (units 413 onward). Keep constituent order, subject placement, object/clitic order, focus, topicalisation, ellipsis, subordination and discourse structure distinct.


## Inventory section R — Sentence structure and syntax (units 413–443)

This pass maps core clause structure, argument/complement roles, word order, information structure, syntactic constructions and clause linking. The strongest owners are `sentence-basics`, `word-order`, `subject-placement`, `topicalization`, `clefts`, valency pages, `causative-constructions`, `raising-and-control`, `complex-predicates`, `nominalization`, `ellipsis` and `coordination`.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 413 | canonical SVO order | sentence-basics; word-order | mapped — dedicated | Both pages state neutral SVO; word-order explains it as a baseline, not an absolute rule, and connects it to topic, clitics and regional patterns. |
| 414 | subject placement | subject-placement; word-order | mapped — dedicated | Dedicated page covers preverbal subject, postverbal subjects with unaccusatives/motion, quotations and information-structural inversion. |
| 415 | object placement | sentence-basics; word-order; direct-object; indirect-object; clitic-placement | mapped — embedded | The basic structure page gives OD/OI order; word-order distinguishes full NPs from clitics; dedicated object pages and clitic-placement cover their own position systems. |
| 416 | null-subject syntax | null-subject; sentence-basics | mapped — dedicated | Dedicated pro-drop page explains null subject licensing, person marking, contrast/emphasis, referent shift, PT-BR/PT-PT distribution and the distinction from impersonal clauses. |
| 417 | predicate structure | sentence-basics; complex-predicates; verb-complement-types | mapped — embedded | Sentence-basics explicitly defines subject/predicate and clause skeleton; complex-predicates and complement-type pages add multi-verb and selected-complement structures. Verify predicate-internal distinctions at claim level. |
| 418 | direct object | direct-object; verb-complement-types | mapped — dedicated | Dedicated direct-object page explains object role, NP realization and contrast with indirect/oblique complements. |
| 419 | indirect object | indirect-object; verb-complement-types | mapped — dedicated | Dedicated indirect-object page covers dative role, a/lhe patterns and distinction from direct objects and other PPs. |
| 420 | oblique complement | verb-complement-types; verb-valency-frames; government-overview; null-oblique-objects | mapped — embedded | Valency and government pages explain selected PP complements, preposition choice and argument frames. The catalog-only null-oblique entry is not counted as substantive coverage. |
| 421 | predicative complement | `predicative-complements` — `valency.ts` | mapped — dedicated (draft) | Expanded guide distinguishes predicativo do sujeito from predicativo do complemento direto, explains copular vs transitive-predicative frames, clitic-substitution diagnostics, constituent forms and manner-adjunct contrasts. Source-linked to DGE, Dicionário Terminológico and Ciberdúvidas. |
| 422 | adjuncts | argument-vs-adjunct | mapped — dedicated | Dedicated page contrasts selected complements with freely added time/place/manner modifiers and gives removal/meaning diagnostics. |
| 423 | argument vs adjunct | argument-vs-adjunct; verb-valency-arguments | mapped — dedicated | Dedicated page explicitly distinguishes argument selection from adjunct modification and links the distinction to valency. |
| 424 | word-order variation | word-order; subject-placement; inversion; topicalization; information-structure | mapped — dedicated/embedded | Pages explain neutral SVO, V–S inversion, topicalization, contrastive focus and information packaging; PT-BR/PT-PT differences are explicit. |
| 425 | inversion | inversion; subject-placement | mapped — dedicated | Dedicated inversion page distinguishes stylistic/genre/lexically licensed V–S from a general English-style question rule. |
| 426 | topicalisation | topicalization | mapped — dedicated | Dedicated page covers leftward topic placement, clitic resumption and topic vs focus. |
| 427 | left dislocation | topicalization; information-structure | mapped — embedded | Topicalization page gives left-dislocated constituents with clitic resumption (e.g. `A Maria, ninguém a viu`) and distinguishes topic from focus. |
| 428 | right dislocation | right-dislocation; topicalization; information-structure | mapped — dedicated (draft) | New dedicated draft distinguishes right-peripheral antitopics from left dislocation, inverted subjects and heavy-NP shift; covers PT-PT subject correlates, PT-BR illustrative object-correlate patterns, prosodic boundary and evidence limits. |
| 429 | cleft constructions | clefts | mapped — dedicated | Dedicated page covers `é X que`, `é X quem`, focus interpretation and contrasts with neutral clauses. |
| 430 | pseudo-clefts | clefts | mapped — dedicated | The same page explicitly labels and exemplifies `o que ... é X` pseudo-clefts. |
| 431 | focus | emphasis-focus; information-structure; clefts | mapped — dedicated/embedded | Dedicated pages distinguish topic, new focus and contrastive focus and show cleft and lexical emphasis strategies. |
| 432 | emphasis | emphasis-focus; sim-nao-emphasis | mapped — dedicated/embedded | Dedicated page covers explicit subject pronouns, emphatic `sim/não`, contrast and correction. |
| 433 | information structure | information-structure; discourse-overview | mapped — dedicated | Dedicated topic/rheme/focus page relates order, intonation, clefts and pronouns to given/new information. |
| 434 | causative constructions | causative-constructions | mapped — dedicated | Dedicated page distinguishes causing, ordering and permitting, with argument roles and infinitival patterns. |
| 435 | raising | raising-and-control | mapped — dedicated | Dedicated page contrasts raising with control and explains why the raised subject is not a semantic argument of the higher predicate. |
| 436 | control | raising-and-control | mapped — dedicated | Dedicated page explains controller/controlled subject relations and contrasts them with raising. |
| 437 | complex predicates | complex-predicates | mapped — dedicated | Dedicated page covers multi-verb predicate combinations and distinguishes lexical, modal, phase and causative components. |
| 438 | nominalisation | nominalization | mapped — dedicated | Dedicated page covers conversion of verbal/adjectival material into nouns and related syntactic consequences. |
| 439 | ellipsis | ellipsis | mapped — dedicated | Dedicated discourse page covers recoverable omission, subject omission vs ellipsis, coordination, short answers and comparative ellipsis. |
| 440 | coordination | coordination | mapped — dedicated | Dedicated page contrasts equal-rank coordination (`e/mas/ou/nem`) with embedding/subordination and gives clause examples. |
| 441 | subordination | coordination; complement-clauses; subordinate clause pages | mapped — embedded | The coordination page provides the overview contrast; subordinate pages cover complement and major clause types. A single comprehensive clause hierarchy is a depth check. |
| 442 | constituent tests | `phrase-constituents` — `src/content/pages/fundamentals.ts` | mapped — dedicated (draft) | Expanded canonical constituent guide now teaches substitution, movement, coordination, clefting and question-answer diagnostics with examples and explicit limits; these are converging heuristics, not infallible tests. |
| 443 | ambiguity and attachment | `ambiguity-diagnostics` — `src/content/pages/semantics.ts`; supporting: `phrase-constituents` | mapped — dedicated (draft) | Expanded structural-ambiguity section shows two distinct PP attachment parses (`Vi o homem com o telescópio`), verbal vs nominal attachment, coordination ambiguity, relative-clause repair and context/prosody caveats. Reuses the existing canonical owner; no duplicate page. |

### Section R interim result

- 31 numbered units inspected (413–443).
- **27** have dedicated or plausible embedded module-backed owners; **4** remain partial.
- Strongest coverage: SVO and subject placement, null subjects, direct/indirect objects, valency and argument/adjunct distinction, inversion/topicalization/clefts, information structure, causative/raising/control/complex predicates, nominalisation, ellipsis and clause linking.
- Main partial areas: predicative complements, right dislocation, constituent tests and structural attachment ambiguity.
- The catalog contains additional rows such as `subject-object-order`, `null-and-expletive-subjects`, `brazilian-topic-subject`, `vp-ellipsis` and `semantic-ambiguity` that do not have a corresponding reviewed page module in the inspected source set. Under the loader, these fall back to `generatedPageFor`; the generic category scaffold is explicitly documented in `generated-pages.ts` as **not equivalent to a dedicated article**. They are not counted as substantive owners here.

### Methodology refinement — module-backed vs generated catalog entries

The loader first selects a page module by catalog ID; if none exists, it creates a generated catalog page. `generated-pages.ts` states that the generic scaffold is for navigation continuity and is deliberately not treated as equivalent to a dedicated article. Accordingly:
- a catalog row alone is not evidence of content coverage;
- a module-backed page can still be draft or too shallow and must be inspected;
- a generated generic scaffold is a structural placeholder, not a grammar explanation;
- future cumulative totals should be treated as provisional until earlier sections are checked for catalog-only fallback entries.

This is a refinement to the audit method, not a change to the content loader. No code was changed.

**Cumulative structural crosswalk progress:** sections A–R now cover units 1–443. Running totals before a full module-backed recheck of sections A–Q: **326 dedicated/plausible candidate owners and 117 partial units**. Because this section makes the module-backed/generated distinction explicit, the cumulative total is provisional and may be reduced when earlier catalog-only fallbacks are audited. It remains a structural disposition, not a quality score or claim-level closure.

**Next sequence:** section S, coordination (units 444–455). Inspect the actual coordination module and do not count catalog-only clause/coordination rows as substantive content unless a reviewed module or curated learner layer supports them.


## Inventory section S — Coordination (units 444–455)

This pass distinguishes the general coordination relation from the five traditional classes of coordinating conjunctions, coordination of phrases vs clauses, agreement effects, punctuation and broader discourse connectives. The repository has a substantial `coordinating` conjunction page, a `coordination` syntax overview, subject/nominal agreement pages and a discourse-markers page.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 444 | coordination overview | coordination; coordinating | mapped — dedicated | The syntax overview contrasts equal-rank coordination with embedding/subordination; the conjunction page defines the coordinating relation and its forms. |
| 445 | additive coordination | coordinating | mapped — dedicated | Dedicated page covers `e`, `nem`, and repeated `nem…nem`, with NP and clause examples. |
| 446 | adversative coordination | coordinating | mapped — dedicated | Dedicated page covers `mas`, `porém`, `contudo`, `todavia`, register and punctuation position. |
| 447 | alternative coordination | coordinating | mapped — dedicated | Dedicated page covers `ou`, `ou…ou`, `quer…quer` and `seja…seja`. |
| 448 | explanatory coordination | coordinating | mapped — embedded | The coordinating page explicitly classifies `pois`, `que` and coordinating `porque` as explanatory; verify connector-specific distribution and punctuation in claim-level review. |
| 449 | conclusive coordination | coordinating | mapped — embedded | The coordinating page explicitly classifies `logo`, `portanto` and post-comma `pois` as conclusive and gives examples. |
| 450 | coordinated noun phrases | coordinating; coordination; agreement-na; agreement-sv | mapped — embedded | The coordinating page states that coordination joins words and groups as well as clauses; agreement pages show plural agreement with coordinated subjects/nouns. Verify determiner sharing and agreement edge cases. |
| 451 | coordinated adjectives | `adjective-coordination` — `src/content/pages/adjectives-production-2.ts`; supporting: `adjective-agreement`, `agreement-na`, `coordinating` | mapped — dedicated (draft); claim-level review open | Expanded the existing canonical `adjective-coordination` guide: shared attributive modification; each adjective's agreement; plural nouns with distributive singular adjectives (`os domingos anterior e posterior`, `as blusas verde e amarela`); plural agreement when both qualities apply to each referent; `e`/`ou`; predicative-vs-attributive boundary; scope ambiguity and disambiguation. Grounded in Gulbenkian's *Gramática do Português* and five Ciberdúvidas responses (2010–2026). Page remains draft; no claim-level approval. |
| 452 | coordinated clauses | coordination; coordinating | mapped — dedicated/embedded | Both pages explicitly give clause-level coordination and examples with e/mas/ou/nem. |
| 453 | coordination and agreement | agreement-sv; agreement-na | mapped — embedded | Subject-verb agreement gives coordinated subjects in the plural; nominal agreement gives coordinated nouns and variation in adjective agreement. |
| 454 | coordination and punctuation | coordinating; coordination | mapped — embedded | The canonical `punctuation` page has a coordination section contrasting comma with `mas` and no comma with `e` (`A Maria chegou, mas saiu logo` / `Ele estudou e passou`); the `coordinating` page adds punctuation-sensitive connector placement. Multi-member lists and edge cases remain a depth check. |
| 455 | discourse connectives | discourse-markers; discourse-overview; coordinating | mapped — dedicated | Discourse-markers covers então, afinal, aliás, enfim and their discourse functions; coordinating adds logical relations and the boundary between conjunction and discourse marker. |

### Section S interim result

- 12 numbered units inspected (444–455).
- **10** have dedicated or plausible embedded module-backed owners; **2** remain partial.
- Strongest coverage: coordination overview, additive/adversative/alternative conjunctions, explanatory/conclusive connector classes, coordinated clauses, subject/nominal agreement and discourse markers.
- Main partial areas: coordinated adjective structures and systematic punctuation of coordination.
- The coordinating page explicitly warns that a conjunction does not mechanically determine subjunctive mood; this distinction should be preserved when integrating coordination with the mood inventory.

**Cumulative structural crosswalk progress:** sections A–S now cover units 1–455. Running totals before a full module-backed recheck of sections A–Q: **336 dedicated/plausible candidate owners and 119 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see the methodology refinement in section R.

**Next sequence:** section T, subordination and clause types (units 456 onward). Inspect each clause family by syntactic function and semantic relation; keep finite/non-finite complements, adjunct clauses and relative clauses distinct.


## Inventory section T — Subordination and clause types (units 456–482)

This pass maps dependent clauses by syntactic function and semantic relation. It distinguishes complement clauses from adjunct clauses, finite from reduced clauses, and relative clauses from other subordinate types. Several advanced clause pages exist as module-backed drafts; their presence is a candidate mapping, not evidence of editorial approval.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 456 | subordinate clauses overview | coordination; complement-clauses; finite-vs-nonfinite-subordination | mapped — embedded | The syntax overview contrasts coordination with subordination; complement and finite/non-finite pages give the core dependent-clause model. A single comprehensive hierarchy remains a depth check. |
| 457 | complement clauses | complement-clauses | mapped — dedicated | Dedicated page defines complements as arguments of verbs, adjectives or nouns and contrasts indicative, subjunctive and infinitive selection. |
| 458 | subject clauses | `subject-predicative-clauses` — `syntax-production-3.ts`; supporting: `complement-clauses`, `sentence-basics` | mapped — dedicated (draft); claim-level review open | Added a dedicated subject/predicative clause guide: postverbal and preposed subject completives, infinitival subjects, copular predicatives, `isso` substitution with structural caution, and contrasts with direct-object completives. Sources: four Ciberdúvidas responses and Gulbenkian *Gramática do Português*. Draft only. |
| 459 | object clauses | complement-clauses; indicative-vs-subjunctive; infinitive-vs-subjunctive | mapped — embedded | Examples such as Sei que ele vem and Quero que ele venha show finite object complements and mood selection. A fuller distinction from subject/predicative clauses is needed. |
| 460 | predicative clauses | `subject-predicative-clauses` — `syntax-production-3.ts`; supporting: `complement-clauses`, `ser-estar` | mapped — dedicated (draft); claim-level review open | Added explicit predicative completives after copular predicates, contrasting them with subject completives and direct-object clauses; includes warning about inverse copular order and structural diagnostics. Sources linked in the shared guide. Draft only. |
| 461 | relative clauses overview | advanced-relatives; relative-que; relative-restrictive | mapped — embedded | Advanced-relatives gives an overview of restrictive/explanatory relatives, preposition + relative, cujo and o que; focused pages expand the main forms. |
| 462 | restrictive relatives | relative-restrictive | mapped — dedicated | Dedicated page explains identification of a subset and the absence of commas in the restrictive reading. |
| 463 | non-restrictive relatives | relative-restrictive | mapped — dedicated | The same page explicitly contrasts explanatory/appositive relatives, already identified antecedents and comma punctuation. |
| 464 | free relatives | relative-que; advanced-relatives | mapped — embedded | The canonical `relative-quem` page has a specific section on free relatives without an overt nominal antecedent (`Quem quiser pode participar`) and explicitly contrasts that structure with relatives whose antecedent is a noun phrase. The broader `o que` / `quanto` paradigm and diagnostics remain depth checks. |
| 465 | causal clauses | causal-clauses | mapped — dedicated | Dedicated page covers porque/como/visto que and distinguishes cause from consequence; verify mood/register alternatives. |
| 466 | concessive clauses | concessive-clauses | mapped — dedicated | Dedicated page covers embora/apesar de and finite vs infinitival patterns, with mood selection. |
| 467 | conditional clauses | conditional-clauses | mapped — dedicated | Dedicated page distinguishes open, hypothetical and counterfactual conditions and links to future/imperfect subjunctive. |
| 468 | temporal clauses | temporal-clauses | mapped — dedicated | Dedicated page covers temporal conjunctions and tense/mood interaction; compare with the separate temporal-conjunction and aspect inventories. |
| 469 | final/purpose clauses | purpose-clauses | mapped — dedicated | Dedicated page distinguishes para + infinitive from para que + subjunctive when subject/control conditions differ. |
| 470 | consecutive clauses | consecutive-clauses | mapped — dedicated | Dedicated page covers consequence/result patterns and their connective forms; verify degree-triggered que constructions. |
| 471 | comparative clauses | comparative-clauses | mapped — dedicated | Dedicated page covers equality, inequality and comparative subordination; check ellipsis and standard/non-standard variants. |
| 472 | conformative clauses | conformative-clauses | mapped — dedicated candidate | A module-backed page exists and distinguishes conforme/consoante/como patterns. It is marked status: draft; do not treat as editorially approved. |
| 473 | proportional clauses | proportional-clauses | mapped — dedicated candidate | A module-backed page exists for quanto mais…mais and related proportional patterns. It is marked status: draft. |
| 474 | modal clauses | modal-clauses | mapped — dedicated candidate | A module-backed page exists for manner/modal clauses and como/conforme patterns. It is marked status: draft. |
| 475 | locative clauses | locative-clauses | mapped — dedicated candidate | A module-backed page exists for onde/por onde/para onde clause relations. It is marked status: draft. |
| 476 | reduced clauses overview | reduced-clauses | mapped — dedicated candidate | A module-backed overview distinguishes infinitival, gerundial and participial reduced clauses, subject interpretation and temporal/causal/purpose relations. It is marked status: draft. |
| 477 | infinitival reduced clauses | infinitival-reduced-clauses | mapped — dedicated candidate | A module-backed page covers para, antes de, depois de, ao, separate subjects and personal infinitive. It is marked status: draft. |
| 478 | gerundial reduced clauses | gerundial-reduced-clauses | mapped — dedicated candidate | A module-backed page distinguishes gerundial adjunct clauses from estar + gerúndio and covers simultaneity, manner and context-driven causal/conditional readings. It is marked status: draft. |
| 479 | participial reduced clauses | participial-reduced-clauses | mapped — dedicated candidate | A module-backed page covers participial reduced clauses, anteriority/result state and agreement. It is marked status: draft. |
| 480 | finite vs non-finite subordination | finite-vs-nonfinite-subordination | mapped — dedicated candidate | A module-backed page contrasts finite personal forms with infinitive/gerund/participle and explains subject/time interpretation. It is marked status: draft. |
| 481 | clause mood selection | subjunctive-triggers; subjunctive-logic; indicative-vs-subjunctive; complement-clauses | mapped — embedded | Mood pages cover assertion/non-assertion and major predicate triggers; complement/causal/concessive/conditional pages show clause-specific environments. A unified connector × predicate × polarity matrix remains a depth check. |
| 482 | subordinate-clause punctuation | subordinate-clause-punctuation; relative-restrictive | mapped — dedicated candidate | A module-backed page covers initial/medial/final subordinate placement and relative punctuation. It is marked status: draft. |

### Section T interim result

- 27 numbered units inspected (456–482).
- **24** have dedicated or plausible embedded module-backed owners; **3** remain partial.
- Strongest coverage: complement, causal, concessive, conditional, temporal, purpose, consecutive and comparative clauses; restrictive/explanatory relatives; and reduced infinitival/gerundial/participial clauses.
- Main partial areas: subject clauses, predicative clauses and free relatives.
- Six advanced subordinate pages in production modules (conformative, proportional, modal, locative, reduced overview, subordinate punctuation) and the finite/non-finite page are marked status: draft. Their module-backed content is real, but review/approval state must remain visible.

### Editorial-status caveat — subordinate production pages

The current catalog contains rows for the draft subordinate pages, and the loader selects module-backed pages by catalog ID without filtering status. They are not generic generated placeholders; they contain substantive handwritten draft content. However, their status remains draft and should not be upgraded without editorial/source review. No status or routing code was changed.

**Cumulative structural crosswalk progress:** sections A–T now cover units 1–482. Running totals before the full module-backed recheck of sections A–Q: **360 dedicated/plausible candidate owners and 122 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see the methodology refinement in section R.

**Next sequence:** section U, relative constructions (units 483–494). Check each relative form by its syntactic function, preposition government, antecedent selection, restriction, punctuation and mood.


## Inventory section U — Relative constructions (units 483–494)

This pass maps the main relative forms by syntactic function, preposition government, antecedent relation, interpretation and mood. The repository has focused module-backed pages for que, quem, o qual, cujo, onde and restrictive/explanatory relatives, plus an advanced-relatives synthesis.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 483 | relative que | relative-que | mapped — dedicated | Dedicated page explains que as a relative element with a syntactic role inside the relative clause; it is not merely a translation equivalent of Ukrainian який. |
| 484 | relative quem | relative-quem | mapped — dedicated | Dedicated page covers human antecedents, preposition + quem and the restrictions on bare quem. |
| 485 | relative o qual | relative-o-qual; advanced-relatives | mapped — dedicated | Dedicated page covers gender/number agreement, prepositional forms and formal/register distribution. |
| 486 | relative cujo | relative-cujo; advanced-relatives | mapped — dedicated | Dedicated page explains possessive relation, agreement with the following noun and the prohibition on an article immediately after cujo. |
| 487 | relative onde | relative-onde | mapped — dedicated | Dedicated page distinguishes locative antecedents from temporal/abstract extensions and contrasts with em que/no qual. |
| 488 | relative o que | advanced-relatives; relative-que | mapped — embedded | Advanced-relatives explicitly covers o que as a relative construction and distinguishes it from interrogative o que. |
| 489 | preposition + relative | advanced-relatives; relative-quem; relative-o-qual | mapped — embedded | Examples include com quem and de que; the preposition is selected by the role of the relative element inside its clause. |
| 490 | pied-piping and preposition-stranding alternatives | advanced-relatives; relative-que | mapped — embedded | The advanced page contrasts formal preposition-fronted forms (de que/sobre o qual) with colloquial PT-BR stranding (a pessoa que falei com), while requiring register/variety-sensitive evaluation. |
| 491 | restrictive vs explanatory interpretation | relative-restrictive; advanced-relatives | mapped — dedicated | Dedicated page explains subset identification vs additional comment, antecedent identifiability and the role of commas/information structure. |
| 492 | relative-clause punctuation | relative-restrictive; subordinate-clause-punctuation | mapped — embedded candidate | Restrictive/explanatory page gives the core comma distinction; the broader subordinate-punctuation page adds initial/medial/final placement but remains status: draft. |
| 493 | antecedent selection | relative-que; relative-quem; relative-o-qual; relative-cujo; relative-onde; advanced-relatives | mapped — embedded | The form-specific pages repeatedly tie the relative element to an antecedent and its syntactic role. The catalog-only relative-antecedent row is a generated scaffold, not an independent substantive owner. |
| 494 | relative-clause mood | subjunctive-triggers; subjunctive-logic; futuro-subjuntivo | mapped — embedded | `futuro-subjuntivo` explicitly includes free relatives with future reference (`quem`, `o que`, `onde`); `subjunctive-triggers` covers non-specific/search antecedents. A full selection matrix across restrictive/explanatory, specific/non-specific, affirmative/negative and temporal contexts remains a depth check. |

### Section U interim result

- 12 numbered units inspected (483–494).
- **11** have dedicated or plausible embedded module-backed owners; **1** remains partial.
- Strongest coverage: the main relative forms, possessive relative cujo, locative onde, preposition + relative, formal pied-piping vs colloquial stranding, and restrictive/explanatory interpretation.
- Main partial area: relative-clause mood selection as a complete system.
- The catalog-only relative-antecedent entry is not counted as a substantive owner; the module-backed form pages provide embedded antecedent guidance.

**Cumulative structural crosswalk progress:** sections A–U now cover units 1–494. Running totals before the full module-backed recheck of sections A–Q: **371 dedicated/plausible candidate owners and 123 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section V, passive, impersonal and existential constructions (units 495–510). Keep passive voice, impersonal se, existential haver/ter/existir and resultative estar + participle distinct.


## Inventory section V — Passive, impersonal and existential constructions (units 495–510)

This pass separates passive voice, passive/impersonal se, impersonal predicates, existential haver/ter/existir and resultative estar + participle. The repository has a focused passive module with ser-passive, agent-expression, passive-vs-impersonal, existential and impersonal-constructions pages, plus the se and verb modules.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 495 | passive with ser + participle | ser-passive | mapped — dedicated | Dedicated page covers patient promotion, ser + participle, participle agreement and contrast with estar result state. |
| 496 | passive agent | agent-expression; ser-passive | mapped — dedicated | Dedicated agent-expression page covers por + agent, omission of an unknown/irrelevant agent and examples; ser-passive provides the constructional context. |
| 497 | por vs other agent expressions | `agent-expression` — `passive.ts`; supporting: `ser-passive`, `prep-por`, `prep-de` | mapped — expanded existing owner (draft); claim-level review open | Expanded the canonical agent guide: agent corresponds to active subject in the passive, `por` is the usual marker and `de` is restricted/context-sensitive; contrasts semantic agent with cause, instrument and adjective complement. Linked Ciberdúvidas and Dúvidário sources. Draft only. |
| 498 | passive se | se-passive; passive-vs-impersonal | mapped — dedicated | Dedicated page explains patient-subject, transitivity, number agreement and contrast with impersonal se. |
| 499 | impersonal se | se-impersonal; passive-vs-impersonal | mapped — dedicated | Dedicated page explains unspecified agent, third-person singular and intransitive/prepositional frames; the comparison page provides minimal pairs. |
| 500 | passive vs impersonal diagnostics | passive-vs-impersonal; se-agreement | mapped — dedicated | Dedicated page contrasts agreement with the patient in passive se against invariant singular in impersonal se. |
| 501 | impersonal haver | haver; impersonal-constructions; existential | mapped — embedded | The haver page states that existential há is invariant; the impersonal-constructions page gives há + NP and distinguishes it from other impersonal models. |
| 502 | existential há | existential; haver | mapped — dedicated | Dedicated existential page gives há + NP and explains invariant number; haver page adds the lexical/auxiliary distinction. |
| 503 | existential ter in Brazilian usage | existential; ter; ter-haver | mapped — dedicated | Dedicated existential page gives colloquial PT-BR tem muita gente and explicitly warns against transferring it to all formal registers. |
| 504 | existir | existential | mapped — embedded | The existential page explicitly includes há/existe/existem in its scope; verify agreement and the distinction from invariant haver in full paradigms. |
| 505 | meteorological predicates | `impersonal-constructions` — `passive.ts`; supporting: `complex-predicates`, `haver` | mapped — expanded existing owner (draft); claim-level review open | Expanded the impersonal guide with weather verbs (`chover`, `nevar`, `trovejar`, `ventar`, `relampejar`), third-person singular, `fazer` and `estar` weather frames, PT-PT/PT-BR progressives, existential `haver`, and figurative personal uses. Linked Ciberdúvidas and IFSul. Draft only. |
| 506 | temporal fazer | impersonal-constructions | mapped — dedicated/embedded | Dedicated impersonal page explicitly gives Faz dois anos and identifies temporal fazer as impersonal. |
| 507 | impersonal predicates | impersonal-constructions; se-impersonal; existential | mapped — embedded | The impersonal page gives the structural principle (no expressed agent/experiencer) and links haver, fazer and se; focused pages expand the constructions. |
| 508 | é preciso and related constructions | subjunctive-triggers; subjunctive-logic; impersonal-constructions | mapped — embedded | The present-subjunctive page explicitly lists é bom que, é importante que, é preciso que, é possível que and faz falta que, and contrasts these with infinitival é preciso esperar. A full inventory of complement types and register remains a depth check. |
| 509 | resultative estar + participle | estar-participle; ser-estar; ser-estar-ficar | mapped — dedicated | Dedicated page explains estar + participle as a result state and distinguishes it from eventive ser passive. |
| 510 | passive vs resultative | ser-passive; estar-participle | mapped — dedicated | Both pages explicitly contrast eventive passive (ser) with resultant state (estar), using minimal examples such as foi fechada vs está fechada. |

### Section V interim result

- 16 numbered units inspected (495–510).
- **14** have dedicated or plausible embedded module-backed owners; **2** remain partial.
- Strongest coverage: ser passive, passive agent, passive/impersonal se contrast and agreement, existential haver/ter, temporal fazer, general impersonal constructions and resultative estar + participle.
- Main partial areas: por vs alternative agent expressions, a systematic inventory of meteorological predicates and é preciso/related necessity predicates.
- The existential page's summary includes existe/existem, but the current examples focus on há and colloquial PT-BR ter; full agreement paradigms remain a claim-level check.

**Cumulative structural crosswalk progress:** sections A–V now cover units 1–510. Running totals before the full module-backed recheck of sections A–Q: **385 dedicated/plausible candidate owners and 125 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section W, agreement and concordance (units 511–525). Separate nominal agreement, subject–verb agreement, predicative agreement, participle agreement and semantic vs grammatical agreement.


## Inventory section W — Agreement and concordance (units 511–525)

This pass distinguishes nominal agreement, subject–verb agreement, predicative agreement, semantic agreement and construction-specific agreement. The repository has a coherent agreement cluster, with focused pages for noun/adjective agreement, determiners, subject–verb agreement and special cases, plus dedicated se and passive-participle agreement.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 511 | nominal agreement overview | agreement-na; determiners-agreement; adjective-agreement | mapped — embedded | The agreement cluster separates noun/adjective and determiner agreement and links gender/number features to the head noun. |
| 512 | noun–adjective agreement | agreement-na; adjective-agreement | mapped — dedicated | Dedicated pages cover gender/number concord, attributive vs predicative adjectives, postnominal adjectives and coordinated noun heads. |
| 513 | determiner agreement | determiners-agreement; articles; demonstratives | mapped — dedicated | Dedicated determiner page covers gender/number matching and contrasts articles, demonstratives, possessives and quantifiers. |
| 514 | subject–verb agreement | agreement-sv | mapped — dedicated | Dedicated page covers person/number agreement, postverbal subjects, coordinated subjects and non-canonical agreement environments. |
| 515 | predicative agreement | agreement-na; agreement-sv; agreement-edge-cases | mapped — embedded | Agreement-na distinguishes attributive and predicative adjective functions; subject–verb and edge-case pages add predicate agreement contexts. The edge-case module is marked status: draft. |
| 516 | mixed-gender agreement | agreement-na; agreement-edge-cases | mapped — embedded | Pages explain masculine plural as the default for mixed-gender coordinated noun phrases and give examples; the expanded edge-case page remains draft. |
| 517 | coordinated subjects | agreement-sv; agreement-edge-cases | mapped — dedicated/embedded | Subject–verb agreement page explicitly gives coordinated subjects and plural agreement, with edge cases for proximity/semantic agreement. |
| 518 | collective nouns | agreement-special; agreement-edge-cases | mapped — embedded | Special agreement page and edge-case draft distinguish grammatical singular with collective heads from semantically plural agreement in selected contexts. |
| 519 | a gente agreement | agreement-sv | mapped — dedicated | Dedicated page explains a gente + third-person singular verb despite plural reference and contrasts with nós. |
| 520 | haver agreement | agreement-sv; haver | mapped — dedicated | Dedicated subject–verb page states existential haver is invariant third-person singular, unlike lexical haver/ter uses. |
| 521 | se agreement | se-agreement; passive-vs-impersonal | mapped — dedicated | Dedicated page distinguishes agreement with the patient in passive se from invariant singular impersonal se. |
| 522 | numeral agreement | cardinal-numbers; ordinal-numbers; agreement-na | mapped — embedded | Cardinal/ordinal pages cover gender/number forms (um/uma, dois/duas, ordinal agreement); the full interaction with complex quantified NPs is a depth check. |
| 523 | participle agreement | ser-passive; estar-participle; double-participles; agreement-na | mapped — embedded | Passive ser explicitly requires agreement with the patient; resultative estar and double-participle pages provide adjacent adjectival and auxiliary contrasts. |
| 524 | semantic vs grammatical agreement | agreement-special; agreement-edge-cases; agreement-sv | mapped — embedded | The special/edge-case pages distinguish agreement with grammatical head from agreement by semantic plurality; the expanded edge-case page is draft. |
| 525 | agreement in complex noun phrases | agreement-na; agreement-edge-cases; agreement-sv | mapped — embedded | The agreement cluster covers coordinated heads, intervening PPs, collective nouns and postposed subjects; full edge-case article remains draft. |

### Section W interim result

- 15 numbered units inspected (511–525).
- **15** have dedicated or plausible embedded module-backed owners; **0** remain structurally unmapped in this pass.
- Strongest coverage: noun/adjective and determiner agreement, subject–verb agreement, a gente, impersonal haver, passive se, participle agreement and semantic-vs-grammatical agreement.
- The expanded `agreement-edge-cases` module is substantive but marked status: draft; its content should not be treated as editorially approved until reviewed.
- Unit 522 is counted as embedded because cardinal/ordinal pages teach form agreement; complex quantified NP edge cases still need claim-level review.

**Cumulative structural crosswalk progress:** sections A–W now cover units 1–525. Running totals before the full module-backed recheck of sections A–Q: **400 dedicated/plausible candidate owners and 125 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section X, word formation and derivational morphology (units 526–545). Keep derivation separate from inflection, and distinguish productive patterns from lexicalized items.


## Inventory section X — Word formation and derivational morphology (units 526–545)

This pass separates derivation from inflection, prefixation from suffixation, productive models from lexicalized forms, and general compounding from specific compound word classes. The repository has a substantial affix overview, focused diminutive/augmentative and compound-noun pages, a nominalisation owner and a dedicated -mente adverb-formation page. Several word-class-specific derivation families remain thin or unrepresented.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 526 | derivation vs inflection | word-formation-affixes; nominalization | mapped — dedicated/embedded | Affix page explicitly distinguishes derivational category/polarity change from inflection and notes that word formation is not just a list of endings. |
| 527 | prefixation | word-formation-affixes | mapped — dedicated | Dedicated page explains prefix attachment, typical category preservation and examples such as feliz → infeliz and fazer → desfazer. |
| 528 | suffixation | word-formation-affixes | mapped — dedicated | Dedicated page covers nominal, adjectival and verbal suffix families and notes that suffix choice is lexically constrained. |
| 529 | productive prefixes | word-formation-affixes | mapped — dedicated | Page lists productive negative/reversive prefixes in-, im-, i-, ir- and des-, with assimilation patterns and examples. |
| 530 | productive suffixes | word-formation-affixes; mente-formation | mapped — dedicated/embedded | Page covers -ção, -mento, -idade, -ência, -agem, -ável/-ível, -oso, -al, -izar, -ecer and -ificar; mente-formation covers -mente. Productivity limits and lexical gaps need claim-level review. |
| 531 | negative prefixes | word-formation-affixes | mapped — dedicated | Dedicated section explains in- and its phonological variants, des- reversal, examples and non-compositional lookalikes. |
| 532 | evaluative suffixes | diminutives; augmentatives; word-formation-affixes | mapped — dedicated/embedded | Separate diminutive and augmentative pages explain evaluative meaning, gender/number effects and pragmatic nuance. |
| 533 | diminutives | diminutives | mapped — dedicated | Dedicated page covers -inho/-zinho, phonological/orthographic adjustments, gender and pragmatic uses beyond physical size. |
| 534 | augmentatives | augmentatives | mapped — dedicated | Dedicated page covers -ão/-ona and other augmentative patterns, lexicalisation, gender and expressive meanings. |
| 535 | pejorative/affective derivation | diminutives; augmentatives | mapped — embedded | Evaluative pages include affective, ironic and pejorative uses; verify that pejorative readings are not presented as automatic suffix meanings. |
| 536 | nominalisation | word-formation-affixes; nominalization | mapped — dedicated/embedded | Affix page covers V→N models (-ção, -mento, -ência, -agem) and lexical restrictions; syntax page adds nominalisation consequences. |
| 537 | adjectivisation | word-formation-affixes | mapped — embedded | The module-backed `word-formation-affixes` page explicitly identifies adjectival suffix families `-ável/-ível`, `-oso` and `-al`, gives examples (`lavável`, `perigoso`, `nacional`) and frames derivation as category-changing word formation. Base-class diagnostics and productivity restrictions remain depth checks. |
| 538 | verbal derivation | word-formation-affixes | mapped — embedded | The module-backed `word-formation-affixes` page explicitly identifies verbal suffixes `-izar`, `-ecer` and `-ificar` and gives `organizar`, `anoitecer` and `simplificar` as examples. Base restrictions, semantic subclasses and productivity limits remain depth checks. |
| 539 | adverb formation | mente-formation | mapped — dedicated | Dedicated page explains the productive -mente pattern from feminine adjective forms, spelling and lexical restrictions. Other adverbial formation strategies remain a depth check. |
| 540 | conversion / zero derivation | word-formation-affixes | mapped — embedded candidate | The affix page explicitly identifies falar → fala as conversion and contrasts it with suffixation. A fuller category-shift inventory and diagnostics are still needed. |
| 541 | compounding | `compounding-and-lexical-creation`; supporting: `compound-nouns`, `compound-adjectives` | mapped — dedicated (draft); claim-level review open | The new guide defines composition, distinguishes morphological from morphosyntactic compounding, covers noun/adjective/verb classes, and contrasts compounds with free phrases and complex predicates. Structural owner established; examples and claims still need specialist review. |
| 542 | compound nouns | compound-nouns | mapped — dedicated | Dedicated page covers compound noun structures, spelling and gender/number behaviour. |
| 543 | compound adjectives | `compounding-and-lexical-creation`; supporting: adjective agreement | mapped — dedicated (draft); claim-level review open | The guide gives coordinated and subordinative adjective compounds (`luso-brasileiro`, `político-social`, `socioeconómico`) and contrasts their agreement patterns; individual lexical forms still require dictionary verification. |
| 544 | compound verbs | `compounding-and-lexical-creation`; supporting: `complex-predicates` | mapped — dedicated (draft); claim-level review open | The guide gives lexical compound verbs (`bem-fazer`, `maldizer`), supported by the Instituto Politécnico de Macau's *Vocabulário do Português*, and explicitly distinguishes them from syntactic verbal periphrases (`vai estudar`, `tem feito`); examples are not presented as a productive template. |
| 545 | lexicalisation | `compounding-and-lexical-creation`; supporting: `word-formation-affixes`, evaluative morphology | mapped — dedicated (draft); claim-level review open | The guide explains lexicalisation as conventionalisation, semantic transparency/opacity and productivity loss, with transparent and opaque examples; historical analyses are explicitly distinguished from synchronic segmentation. |

### Section X interim result

- 20 numbered units inspected (526–545).
- **15** have dedicated or plausible embedded module-backed owners; **5** remain partial.
- Strongest coverage: prefixation/suffixation overview, negative prefixes, nominalisation, evaluative suffixes, diminutives, augmentatives, -mente adverbs and compound nouns.
- Main partial areas: adjectivisation, systematic verbal derivation, compound adjectives, lexical compound verbs and lexicalisation as a process.
- Keep syntactic complex predicates distinct from lexical compound verbs; keep inflection distinct from derivation.

**Cumulative structural crosswalk progress:** sections A–X now cover units 1–545. Running totals before the full module-backed recheck of sections A–Q: **415 dedicated/plausible candidate owners and 130 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section Y, spelling and orthography (units 546 onward). Distinguish phonological rules, grapheme-to-phoneme correspondences, accentuation, hyphenation, capitalization and punctuation.


## Inventory section X continued — Derivation refinement (units 546–549)

The canonical Section X continues after unit 545. These four units were checked against the module-backed affix overview and the focused evaluative/compound-noun pages.

| Unit | Inventory unit | Candidate page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 546 | productive vs lexicalised derivation | word-formation-affixes; diminutives; augmentatives | mapped — embedded | The affix page explicitly distinguishes productive models from lexically fixed nominalisations and suffix choices; evaluative pages show forms whose meanings have lexicalised. |
| 547 | neologism formation | `compounding-and-lexical-creation` — `word-formation.ts` | mapped — dedicated (draft); claim-level review open | The guide defines neologism and surveys derivation, composition, conversion, truncation, blending, acronyms, borrowing/adaptation and semantic extension; neological status is evidence- and time-dependent. |
| 548 | derivational semantic shifts | word-formation-affixes; diminutives; augmentatives; compound-nouns | mapped — embedded | Pages give examples of polarity reversal, category change, evaluative shifts and lexicalised meanings; a systematic semantic taxonomy remains a depth check. |
| 549 | orthographic effects of derivation | word-formation-affixes; spelling; reading-rules | mapped — embedded | The affix page explicitly covers in-/im-/i-/ir- assimilation and orthographic forms; spelling/reading pages provide adjacent grapheme rules. Check suffix-driven stress and spelling changes systematically. |

**Section X cumulative result:** units 526–549: **18** dedicated/plausible module-backed owners and **6** partial units. The partial set includes adjectivisation, systematic verbal derivation, compound adjectives, compound verbs, lexicalisation and neologism formation.

## Inventory section Y — Phonetics, phonology and pronunciation (units 550–583)

The repository's core pronunciation coverage is concentrated in five pages in `phonetics.ts`: phonetics overview, vowels, nasal vowels, consonants and stress/prosody. The spelling module adds grapheme-to-sound reading rules and orthographic stress. This is a useful core, but it is not a full phonological or pronunciation curriculum.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 550 | phonetics vs phonology | phonetics-overview | mapped — dedicated | The overview explicitly distinguishes orthography, phonology (contrast system) and phonetics (realisation), with grapheme → phoneme → phonetic realisation. |
| 551 | phoneme vs allophone | `phonological-system` | mapped — dedicated (draft) | Added phoneme/allophone distinction, minimal-pair and distribution diagnostics. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 552 | vowel system | vowels-phonetics | mapped — dedicated | Dedicated page introduces the vowel system, stressed/unstressed positions and open/closed e/o contrasts. It is a learner overview, not a complete dialectal IPA chart. |
| 553 | open vs closed e/o | vowels-phonetics | mapped — dedicated | Dedicated page gives /e/–/ɛ/ and /o/–/ɔ/ contrasts, acute/circumflex spelling cues and minimal lexical examples. |
| 554 | unstressed-vowel reduction | vowels-phonetics; phonetics-overview | mapped — embedded | Vowel page explicitly contrasts stronger PT-PT reduction with PT-BR position/region-sensitive realisation. Detailed vowel charts and reduction environments remain a depth check. |
| 555 | nasal vowels | nasal-vowels | mapped — dedicated | Dedicated page explains nasal resonance as part of vowel/syllable structure and contrasts it with a full following nasal consonant. |
| 556 | nasal diphthongs | nasal-vowels | mapped — dedicated | Dedicated page names -am/-em/-ão and gives mãe, não, nação and bem; a full inventory of nasal diphthongs is still a depth check. |
| 557 | oral diphthongs | `vowel-glide-sequences` | mapped — dedicated (draft) | Added oral diphthong analysis and distinction between syllabic vowels and glides. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 558 | triphthongs | `vowel-glide-sequences` | mapped — dedicated (draft) | Added triphthong/glide-sequence analysis and distinction from hiatus. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 559 | semivowels/glides | `vowel-glide-sequences` | mapped — dedicated (draft) | Added explicit glide/semivowel category and syllabic distribution. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 560 | consonant system | `phonological-system` | mapped — dedicated (draft) | Added a systematic consonant classification framework by place, manner and voicing, with variety cautions. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 561 | r/rr | consonants-phonetics; reading-rules | mapped — dedicated | Dedicated consonant page distinguishes strong r and intervocalic rr from single r and explains major positional/variety differences. |
| 562 | s and positional variants | consonants-phonetics; reading-rules | mapped — dedicated | Dedicated page notes s before consonants and word-final s, with sibilant/sh-like variants and regional differences. |
| 563 | x | consonants-phonetics; reading-rules | mapped — dedicated | Dedicated page warns that x has multiple realisations and requires lexical/positional analysis rather than a single sound rule. |
| 564 | lh/nh/ch | consonants-phonetics; reading-rules | mapped — dedicated | Dedicated page provides the core digraph contrasts and examples vinho, filho and chave. |
| 565 | c/ç | reading-rules | mapped — embedded | Reading rules cover c/ç/qu grapheme-to-sound patterns. This is useful orthographic decoding, not a complete phoneme/allophone account. |
| 566 | g/j | reading-rules | mapped — embedded | Reading rules explain g before e/i, gu before e/i and j; check regional/lexical exceptions separately. |
| 567 | b/v | reading-rules | mapped — embedded | Reading rules explain the shared phonemic value of b/v in standard Portuguese and contrast it with Ukrainian spelling expectations. |
| 568 | syllable structure | `syllable-structure` | mapped — dedicated (draft) | Added onset, nucleus, coda, phonotactic patterns and syllable diagnostics. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 569 | syllabification | `syllable-structure` | mapped — dedicated (draft) | Added a syllabification workflow and separated phonological syllables from orthographic line division. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 570 | stress | stress-phonology; stress | mapped — dedicated | Dedicated phonology page distinguishes lexical stress from written accent and names the main stress classes. |
| 571 | word stress patterns | stress-phonology; stress | mapped — embedded | Oxytone/paroxytone/proparoxytone classes are explicit; irregular stress and suffix/ending interactions need deeper coverage. |
| 572 | prosody | `prosody-intonation-rhythm` | mapped — dedicated (draft) | Added prosodic phrasing, prominence, boundary and discourse-function framework. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 573 | intonation | `prosody-intonation-rhythm` | mapped — dedicated (draft) | Added intonation analysis linked to syntax, focus and interactional context. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 574 | rhythm | `prosody-intonation-rhythm` | mapped — dedicated (draft) | Added rhythm as timing/phrasing system and cautions against universal PT-BR/PT-PT generalisations. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 575 | connected speech | `connected-speech-processes` | mapped — dedicated (draft) | Added running-speech process framework and separated phonetic linking from clitic syntax. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 576 | reduction and deletion in connected speech | `connected-speech-processes` | mapped — dedicated (draft) | Added reduction/deletion processes and conditioning by context, rate and variety. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 577 | elision | `connected-speech-processes` | mapped — dedicated (draft) | Added phonetic elision as distinct from orthographic/morphosyntactic contractions. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 578 | linking phenomena where relevant | `connected-speech-processes` | mapped — dedicated (draft) | Added linking and resyllabification across word boundaries. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 579 | IPA transcription | `ipa-pronunciation-workflow` | mapped — dedicated (draft) | Added broad/narrow IPA transcription distinction and learner transcription procedure. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 580 | pronunciation lookup methodology | `ipa-pronunciation-workflow` | mapped — dedicated (draft) | Added a dictionary/audio lookup workflow with variety selection and IPA interpretation. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 581 | pronunciation of unfamiliar words | `ipa-pronunciation-workflow` | mapped — dedicated (draft) | Added a repeatable unfamiliar-word decoding workflow with morphology, stress, variety and audio checks. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 582 | PT-BR vs PT-PT pronunciation | phonetics-overview; vowels-phonetics; consonants-phonetics; pt-br-pt-pt | mapped — embedded | The phonetics pages explicitly contrast vowel reduction and selected consonant realisations; regional overview contextualises the standards without treating one as defective. |
| 583 | regional pronunciation variation | pronunciation-variation (draft); phonetics-overview; regional; consonants-phonetics | partial | The canonical draft links AD-CLUP, CORAA NURC-SP (21 aligned audio files), the 90-hour Braga corpus, PORTULAN and PALMA. The 2012 IJA poster lists 20 exact stimuli; public primary transcripts confirm 13 exact phrase-level matches: #1/#14/#20 in AD-CLUP sample 63 (Leça da Palmeira, Porto), #2/#11 in sample 20 (Marinha Grande, Leiria), #3 in sample 139 (Santa Maria da Feira, Aveiro), #5 in sample 65 (Ribeira Brava), #7 in sample 38 (S. José, Viseu), #8/#19 in sample 23 (Sé, Porto), #12 in sample 92 (Castelo, Lisboa), #13 in sample 37 (Cinfães, Viseu), #15 in sample 76 (Vitória, Porto), and #18 in sample 93 (Mangualde, Viseu). Candidate #4 in sample 121 was rejected after checking the full transcript: it contains repetitions (`é … é muito … é diferente`), not the exact stimulus phrase. One-word stimulus #17 (`livros`) occurs in sample 119 (Santa Maria Maior, Vila Real), while #16 (`porque`) occurs in multiple records; these two occurrences are ambiguous and do not establish unique IDs. Five stimuli (#4, #6, #7, #9, #10) remain without exact phrase-level mappings, and all timecodes are unresolved. The current public index has 69 entries/17 localities (Porto 18, Braga 10, Viseu/Aveiro 6 each; mainland 63, islands 6); the archive warns that some samples are read testimonies and locality precision varies. The primary CLUP informants page states 141 total archive samples and 69 publicly available; its Table 4 nevertheless labels the geographic subtotal N=71 while Table 3 and the page introduction say 69. Treat 71 as an unresolved internal inconsistency in the source, not as a verified alternative snapshot. Retain Partial: remaining sample joins, speaker/context metadata, geographic coverage and specialist review remain open. |

### Section Y interim result

- 34 numbered units inspected (550–583).
- **17** have dedicated or plausible embedded module-backed owners; **17** remain partial.
- Strongest coverage: phonetics vs phonology, vowel/open-closed e/o contrasts, nasal vowels/diphthongs, selected consonant contrasts, stress and basic PT-BR/PT-PT pronunciation differences.
- Main partial areas: phoneme/allophone diagnostics, oral diphthongs/triphthongs/glides, full consonant inventory, syllable structure/syllabification, prosodic phrasing, intonation contours, rhythm, connected speech, elision/linking, IPA and pronunciation lookup.
- The spelling module's reading rules are counted only as embedded grapheme-to-sound support; they do not substitute for a phonological explanation.

**Cumulative structural crosswalk progress:** sections A–Y now cover units 1–583. Running totals before the full module-backed recheck of sections A–Q: **435 dedicated/plausible candidate owners and 148 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section Z, orthography and punctuation (units 584–609). Separate orthographic accentuation from phonological stress, and punctuation from syntax and prosody.


## Inventory section Z — Orthography and punctuation (units 584–609)

This pass separates alphabet/letter names, grapheme-to-sound rules, accentuation, individual diacritics, capitalization and punctuation. The spelling module has a strong orthographic core, while punctuation is concentrated in one broad system page and one draft advanced-accentuation page.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 584 | Portuguese alphabet | alphabet | mapped — dedicated | Dedicated page presents the modern Portuguese alphabet and its use in reading/spelling. |
| 585 | letter names | alphabet | mapped — embedded | Alphabet page includes letter names and examples; verify regional naming variants and names of K/W/Y where relevant. |
| 586 | grapheme-sound correspondences | reading-rules; alphabet | mapped — dedicated | Dedicated reading-rules page explains major letter/digraph correspondences and position-sensitive readings. |
| 587 | reading rules | reading-rules | mapped — dedicated | Dedicated page provides a practical decoding system for c/qu, g/gu, r/rr, s, x, b/v and other common patterns. |
| 588 | accentuation | stress; diacritics; accentuation-advanced | mapped — dedicated/embedded | Stress and diacritics pages cover the core system; the high-depth accentuation-advanced page adds hiatus and complex cases but is marked status: draft. |
| 589 | oxytone/paroxytone/proparoxytone patterns | stress; stress-phonology; accentuation-advanced | mapped — dedicated | Dedicated stress page names the three classes and basic accentuation patterns; advanced draft adds exceptions and hiatus cases. |
| 590 | acute accent | diacritics; stress; accentuation-advanced | mapped — dedicated | Diacritics page explains acute accent, stressed vowel marking and open e/o contrasts. |
| 591 | circumflex | diacritics; vowels-phonetics; accentuation-advanced | mapped — dedicated | Diacritics and vowel pages distinguish circumflex from acute and connect it with closed stressed e/o in relevant words. |
| 592 | grave accent | diacritics; crase; crase-rules | mapped — embedded | The grave mark is covered through à/crase and the diacritics overview; its function must remain distinct from acute/circumflex stress marking. |
| 593 | tilde | diacritics; nasal-vowels | mapped — dedicated | Dedicated diacritics and nasal-vowel pages explain ã/õ and nasalisation; tilde is not simply a stress mark. |
| 594 | cedilla | diacritics; reading-rules | mapped — embedded | The spelling pages cover ç and its soft-s value before a/o/u; confirm the exact environments and lexical exceptions. |
| 595 | distinctive accents | homograph-accents | mapped — dedicated | Dedicated page covers pôr/por and pôde/pode as orthographic distinctions; it warns against generalising the rule to every homograph. |
| 596 | capitalisation | capitalization | mapped — dedicated | Dedicated page covers sentence starts, proper names, geographical/institutional names, titles and language/nationality conventions. |
| 597 | punctuation overview | punctuation | mapped — dedicated | Dedicated page treats punctuation as a system for signalling syntax, text boundaries, insertions, quotation and some prosodic organisation. |
| 598 | comma | punctuation | mapped — embedded | The punctuation page gives coordination, subordination and restrictive/explanatory relative-clause comma examples, and warns against using pause alone as a rule. |
| 599 | semicolon | punctuation | mapped — embedded | The `punctuation` page gives semicolon a stronger internal-boundary function and explicitly says to check whether the coordinated parts already contain commas. A fuller taxonomy and worked multi-clause examples remain a depth check. |
| 600 | colon | punctuation | mapped — embedded | The page gives colon examples for explanation and specification (Só quero uma coisa: descanso; Ele tinha uma certeza: voltaria). |
| 601 | dash | `punctuation` | mapped — dedicated (expanded existing page) | Expanded punctuation owner with dialogue dash, parenthetical/emphatic dash and hyphen distinction. Source/claim and editorial review remain required before publication closure. |
| 602 | quotation marks | `punctuation` | mapped — dedicated (expanded existing page) | Added quote functions, nested quotations, dialogue examples and quote typography guidance. Source/claim and editorial review remain required before publication closure. |
| 603 | parentheses and brackets | `punctuation` | mapped — dedicated (expanded existing page) | Added parentheses vs square brackets, insertion/editorial uses and examples. Source/claim and editorial review remain required before publication closure. |
| 604 | question and exclamation marks | `punctuation` | mapped — dedicated (expanded existing page) | Added question/exclamation mark scope, direct vs indirect question distinction and examples. Source/claim and editorial review remain required before publication closure. |
| 605 | ellipsis points / reticências | `punctuation` | mapped — dedicated (expanded existing page) | Added reticências for hesitation, interruption, trailing-off and omission in quotation. Source/claim and editorial review remain required before publication closure. |
| 606 | punctuation with coordination | punctuation; coordination; coordinating | mapped — embedded | Punctuation page explicitly explains comma use with coordination and gives contrastive examples; conjunction page provides the syntactic relation. |
| 607 | punctuation with subordination | punctuation; subordinate-clause-punctuation | mapped — embedded candidate | Punctuation page explains initial/final subordinate placement; a dedicated subordinate-punctuation page adds more rules but is marked status: draft. |
| 608 | punctuation with relative clauses | punctuation; relative-restrictive | mapped — dedicated/embedded | The punctuation page and relative-restrictive page explicitly distinguish restrictive no-comma from explanatory comma readings. |
| 609 | punctuation and information structure | `punctuation` | mapped — dedicated (expanded existing page) | Added explicit links between punctuation, topicalization, focus, dislocation and prosodic grouping. Source/claim and editorial review remain required before publication closure. |

### Section Z interim result

- 26 numbered units inspected (584–609).
- **19** have dedicated or plausible embedded module-backed owners; **7** remain partial.
- Strongest coverage: alphabet/letter names, grapheme-to-sound reading rules, core accentuation/diacritics, distinctive accents, capitalization, punctuation overview, comma/colon and punctuation with coordination/subordination/relative clauses.
- Main partial areas: semicolon, dash, quotation typography, parentheses/brackets, question/exclamation punctuation, ellipsis points and punctuation-information-structure interaction.
- The accentuation-advanced and subordinate-clause-punctuation modules are substantive drafts, not reviewed/approved pages.

**Cumulative structural crosswalk progress:** sections A–Z now cover units 1–609. Running totals before the full module-backed recheck of sections A–Q: **454 dedicated/plausible candidate owners and 155 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section AA, discourse and pragmatics (units 610 onward). Separate discourse markers, information structure, speech acts, politeness, modality, deixis, reported speech and genre-level conventions.


## Inventory section Z continued — Orthographic conventions (units 610–615)

The canonical orthography section continues with direct-speech punctuation, hyphenation, word division, compound spelling, AO90 and PT-BR/PT-PT spelling variants.

| Unit | Inventory unit | Candidate page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 610 | punctuation and direct speech | `punctuation` | mapped — dedicated (expanded existing page) | Added dialogue punctuation frames, quote/dash conventions and speaker-attribution examples. Source/claim and editorial review remain required before publication closure. |
| 611 | hyphenation | hyphenation; acordo-ortografico | mapped — dedicated candidate | The handwritten hyphenation page covers compound words, prefix rules, clitic hyphens and AO90 changes. It is substantive but marked status: draft. |
| 612 | word division | `punctuation` | mapped — dedicated (expanded existing page) | Added line-end word division and distinguished orthographic hyphenation from phonological syllabification. Source/claim and editorial review remain required before publication closure. |
| 613 | compound spelling | compound-nouns; hyphenation | mapped — embedded | Compound-noun page and hyphenation draft cover closed, open and hyphenated compounds and warn against assuming “two words = hyphen”. |
| 614 | Acordo Ortográfico | acordo-ortografico; hyphenation; accentuation-advanced | mapped — dedicated | Dedicated AO90 page explains spelling changes, silent consonants, accentuation, hyphenation and the fact that the agreement did not eliminate all regional spelling variants. |
| 615 | PT-BR vs PT-PT spelling variants | spelling-br-pt; acordo-ortografico | mapped — dedicated | Dedicated page covers pronunciation-conditioned spelling variants and the distinction between shared norm and retained lexical variants. |

**Section Z cumulative result:** units 584–615: **23** dedicated/plausible module-backed owners and **9** partial units. Direct-speech punctuation and word division remain partial; hyphenation is substantive but draft.

**Cumulative structural crosswalk progress:** sections A–Z now cover units 1–615. Running totals before the full module-backed recheck of sections A–Q: **458 dedicated/plausible candidate owners and 157 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section AA, semantics and interpretation (units 616–648). Separate lexical aspect from grammatical aspect, event structure from tense, and semantic scope from structural ambiguity.


## Inventory section AA — Semantics and interpretation (units 616–648)

This pass separates grammatical tense/aspect and modality from lexical event structure, and referential meaning from quantification and scope. The repository has strong module-backed pages for aspect, modality, reference, genericity, quantifier scope and epistemic adverbs. Lexical aspect classes and ambiguity taxonomy remain the largest semantic gaps.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 616 | lexical vs grammatical meaning | `lexical-vs-grammatical-meaning` | mapped — dedicated (draft) | Added a dedicated contrast between lexeme-level content and grammatical meanings expressed by inflection/construction. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 617 | tense meaning | tenses; tense-aspect; tense-vs-ukrainian | mapped — dedicated/embedded | Tense pages explain temporal location, reference time, sequence and Ukrainian non-equivalence; tense-aspect contrasts temporal location with event perspective. |
| 618 | aspect | aspect-overview; tense-aspect; perfeito-vs-imperfeito | mapped — dedicated | Dedicated overview distinguishes event perspective from tense and covers perfective, imperfective and progressive readings. |
| 619 | lexical aspect | `lexical-aspect-classes` | mapped — dedicated (draft) | Added a dedicated aspect-class model with state/activity/accomplishment/achievement contrasts and diagnostics. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 620 | event structure | `event-structure` | mapped — dedicated (draft) | Added a unified event-structure draft covering process, culmination, transition and result state. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 621 | states | `lexical-aspect-classes` | mapped — dedicated (draft) | Added explicit state predicates and diagnostics against dynamic event classes. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 622 | activities | `lexical-aspect-classes` | mapped — dedicated (draft) | Added activity predicates with dynamicity, duration and atelicity diagnostics. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 623 | accomplishments | `lexical-aspect-classes` | mapped — dedicated (draft) | Added accomplishments as durative processes with natural endpoints and examples. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 624 | achievements | `lexical-aspect-classes` | mapped — dedicated (draft) | Added achievements as near-punctual transitions with endpoint/result contrasts. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 625 | habituality | presente; preterito-imperfeito; tense-aspect; generic-reference | mapped — embedded | Present and imperfect pages cover habitual/generic readings; tense-aspect explains imperfective habit/background. A unified habituality diagnostic is a depth check. |
| 626 | iteration | voltar-a; other-periphrases; perfeito-composto | mapped — embedded | Dedicated voltar a and other-periphrases pages cover repetition/iteration; perfeito composto adds repeated or continuing situations up to the present. |
| 627 | inception | comecar-a; aspect-overview | mapped — dedicated | Dedicated começar a page and aspect formula identify the onset of a situation. |
| 628 | continuation | `continuation-termination` | mapped — dedicated (draft) | Added a focused contrast of continuar a, seguir a and continuation vs progressive readings. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 629 | termination | `continuation-termination` | mapped — dedicated (draft) | Added a focused contrast of deixar de, parar de, terminar de and recent-past acabar de. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 630 | resultative meaning | estar-participle; ser-passive | mapped — dedicated | Dedicated estar + participle page distinguishes resultant state from eventive ser passive. |
| 631 | modality | modality-overview | mapped — dedicated | Dedicated overview maps possibility, obligation, permission, inference and volition and warns against one-to-one translation of modal verbs. |
| 632 | possibility | modality-overview; poder-dever-querer | mapped — dedicated | Dedicated modal pages distinguish ability, epistemic possibility and permission uses of poder. |
| 633 | necessity | modality-overview; ter-de; haver-de; poder-dever-querer | mapped — dedicated | Dedicated pages cover ter de/que, haver de and dever, with differing obligation/inference strengths. é preciso remains a gap in the impersonal-predicate inventory. |
| 634 | permission | modality-overview; poder-dever-querer | mapped — embedded | Poder + infinitive and questions such as Posso entrar? cover permission; contrast with ability and epistemic possibility is explicit. |
| 635 | volition | modality-overview; poder-dever-querer; querer | mapped — embedded | Dedicated page covers querer + infinitive vs querer que + subjunctive and the distinction between own action and desired action by another. |
| 636 | evidential/epistemic interpretation | modality-overview; epistemic-adverbs; futuro | mapped — embedded | Epistemic adverbs and modal/future forms cover probability, inference and speaker commitment; a full evidential source taxonomy is not established. |
| 637 | definiteness | reference-overview; articles-definite; articles-indefinite; zero-article | mapped — dedicated | Reference overview distinguishes identifiable reference from mere previous mention; article pages cover grammatical marking and situational/associative definiteness. |
| 638 | specificity | reference-overview; generic-reference; articles-indefinite | mapped — embedded | Reference overview explicitly defines specificity and contrasts a specific vs non-specific indefinite referent. The catalog-only specificity row is a generated scaffold, not a separate article. |
| 639 | genericity | generic-reference; generic-reference-articles | mapped — dedicated | Dedicated pages compare definite plural, definite singular, bare plural and indefinite singular generic readings. |
| 640 | deixis | reference-overview; demonstratives; personal-pronouns; adverbs | mapped — embedded | Reference overview explicitly defines deixis and points to este/esse/aquele; demonstrative and locative pages supply forms and distance contrasts. |
| 641 | anaphora | reference-overview; personal-pronouns; object-pronouns; articles-definite | mapped — embedded | Reference overview gives anaphoric re-identification after first mention; pronouns and articles provide referential continuity. No full discourse-anaphora taxonomy is implied. |
| 642 | cataphora | `anaphora-cataphora` | mapped — dedicated (expanded existing page) | Expanded the existing anaphora/cataphora page with forward-reference diagnostics, corerefential vs associative distinctions and examples. Source/claim and editorial review remain required before publication closure. |
| 643 | quantification | quantifiers-overview; indefinites; cardinals | mapped — dedicated | Dedicated quantifier overview covers each/every, some, none, any, all and scope; indefinite pronouns and numerals provide focused forms. |
| 644 | scope | scope-and-reference; adverb-scope; negation-nao | mapped — dedicated | Dedicated pages cover quantifier scope, adverb scope and negative scope, including examples where interpretation changes with scope. |
| 645 | semantic ambiguity | `ambiguity-diagnostics` | mapped — dedicated (draft) | Added semantic ambiguity categories and a paraphrase/context procedure for interpretation. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 646 | structural ambiguity | `ambiguity-diagnostics` | mapped — dedicated (draft) | Added structural ambiguity/attachment diagnostics with competing readings and parse-oriented tests. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 647 | lexical ambiguity | semantics; vocabulary pages | mapped — embedded | `false-friends` explicitly teaches context-dependent lexical ambiguity/polysemy with examples such as `pasta` (multiple senses) and `eventualmente` (context-sensitive interpretation), and warns against automatic one-to-one translation. A general homonymy-vs-polysemy taxonomy and systematic disambiguation procedure remain depth checks. |
| 648 | semantic contrasts that affect grammar choice | tense-vs-ukrainian; ser-estar; por-para; aspect-overview; modality-overview | mapped — embedded | Multiple contrast pages show semantic distinctions that determine tense, aspect, copula, preposition and mood choices. This is distributed coverage, not a single semantic decision framework. |

### Section AA interim result

- 33 numbered units inspected (616–648).
- **21** have dedicated or plausible embedded module-backed owners; **12** remain partial.
- Strongest coverage: tense/aspect, habituality and iteration, phase/resultative constructions, modality, definiteness/specificity/genericity, deixis, quantification and scope.
- Main partial areas: lexical aspect classes, event structure, states/activities/accomplishments/achievements, termination, cataphora and ambiguity taxonomy.
- Catalog-only rows such as specificity, discourse-reference and semantic-ambiguity are not counted as substantive owners unless a module-backed page supplies the explanation.

**Cumulative structural crosswalk progress:** sections A–AA now cover units 1–648. Running totals before the full module-backed recheck of sections A–Q: **479 dedicated/plausible candidate owners and 169 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section AB, pragmatics (units 649–674). Map speech acts, politeness, indirectness, hedging, address forms, pragmatic particles and context-sensitive interpretation.


## Inventory section AB — Pragmatics (units 649–674)

This pass checks whether the repository teaches not only grammatical forms but also what speakers do with them in context. The pragmatics module has five substantial pages: overview, speech acts, politeness, pragmatic particles and register/directness. Related owners include forms of address, imperative/subjunctive, negation and diminutives.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 649 | pragmatics overview | pragmatics-overview | mapped — dedicated | Dedicated page distinguishes grammatical sentence meaning from speaker action in context and gives indirect-request and corrective-negation examples. |
| 650 | speech acts | speech-acts; pragmatics-overview | mapped — dedicated | Dedicated page explains that one form can realise different actions and gives requests, advice and invitations; overview adds context-dependent force. |
| 651 | requests | speech-acts; politeness | mapped — dedicated | Dedicated pages contrast imperative, poder-question and conditional request forms by degree of directness. |
| 652 | commands | speech-acts; imperative-affirmative; imperative-negative | mapped — dedicated/embedded | Imperative pages provide the grammatical forms; speech-acts distinguishes commands from instructions, invitations and other contextual uses. |
| 653 | advice | speech-acts; poder-dever-querer | mapped — embedded | Speech-acts page explicitly treats dever + infinitive as advice rather than legal obligation. |
| 654 | offers | `offers` | mapped — dedicated (draft) | Added a dedicated draft for offers: speaker-offered action, offer to the addressee, offered item, and distinction from requests/invitations. Draft requires source/claim review, variety/register verification and editorial QA before publication. |
| 655 | invitations | speech-acts; imperative-affirmative | mapped — embedded | Speech-acts page explicitly gives vamos + infinitive as an invitation to joint action. |
| 656 | permission | politeness; modality-overview; poder-dever-querer | mapped — embedded | Poder-question forms and politeness examples cover permission as a modal and a speech act. |
| 657 | prohibition | imperative-negative; subjunctive-triggers; speech-acts | mapped — embedded | Negative imperative forms and proibir que + subjunctive cover prohibition grammatically and pragmatically. |
| 658 | agreement and disagreement | `agreement-disagreement` | mapped — dedicated (draft) | Added a dedicated draft for agreement/disagreement strategies, degrees of commitment, mitigation and response formulas. Draft requires source/claim review, variety/register verification and editorial QA before publication. |
| 659 | correction | pragmatics-overview; sim-nao-emphasis; negation-nao | mapped — embedded | Pragmatics overview explicitly treats não as correction/repair and gives a corrective contrastive response. |
| 660 | confirmation | sim-nao-emphasis; questions-yesno; pragmatics-overview | mapped — embedded | Yes/no responses and question-as-request patterns provide a basic confirmation layer; confirmation-seeking and confirmation checks need a fuller dialogue-level treatment. |
| 661 | refusal | `refusals` | mapped — dedicated (draft) | Added a dedicated draft for refusal strategies, mitigation, explanations, alternatives and direct/formal formulas. Draft requires source/claim review, variety/register verification and editorial QA before publication. |
| 662 | politeness | politeness | mapped — dedicated | Dedicated page covers direct vs indirect requests, conditional softening, forms of address and social distance, with PT-PT/PT-BR contrasts. |
| 663 | directness and indirectness | register-and-directness; politeness; speech-acts | mapped — dedicated | Dedicated page compares neutral, colloquial and formal ways to realise the same function; politeness adds social and regional factors. |
| 664 | hedging | politeness; register-and-directness; conditional | mapped — embedded | Conditional forms and indirect questions soften requests; examples show degree of directness, though a full hedge inventory is a depth check. |
| 665 | social distance | politeness; forms-of-address; tu-voce | mapped — dedicated/embedded | Politeness page explicitly names social distance and shows how tu/você/o senhor/a senhora vary by region and relationship. |
| 666 | forms of address | forms-of-address; tu-voce; voces-vos | mapped — dedicated | Dedicated page covers tu, você, o senhor/a senhora and regional/social distribution; focused pages expand number and agreement. |
| 667 | pragmatic particles | modal-particles; discourse-markers; sim-nao-emphasis | mapped — dedicated/embedded | Dedicated page treats já, ainda and só as context-sensitive particles; discourse markers add então, afinal and related connectors. This is a selected inventory, not a complete particle dictionary. |
| 668 | pragmatic uses of tense/mood | speech-acts; politeness; imperative; conditional; subjunctive | mapped — embedded | Imperative, conditional and subjunctive pages show requests, advice, invitations, softened directives and non-asserted content. |
| 669 | pragmatic uses of negation | pragmatics-overview; negation-nao; sim-nao-emphasis | mapped — embedded | Overview explicitly treats negation as correction; sim/não and sentence negation supply response and contrastive functions. |
| 670 | pragmatic uses of diminutives | diminutives; augmentatives | mapped — dedicated | Diminutive page explicitly covers affection, closeness, irony and context-dependent evaluation beyond physical size. |
| 671 | register | register-and-directness; politeness | mapped — dedicated | Dedicated page distinguishes neutral, colloquial, formal and written formulations and warns against equating register with grammaticality. |
| 672 | formality | register-and-directness; politeness; forms-of-address | mapped — embedded | Formal requests, titles, conditional forms and register labels are explicit; PALOP conventions need more corpus examples. |
| 673 | conversational implicature | `conversational-implicature` | mapped — dedicated (draft) | Added a dedicated draft explaining contextual inference, cancellability, scalar implicature and indirect answers. Draft requires source/claim review, variety/register verification and editorial QA before publication. |
| 674 | discourse-sensitive interpretation | pragmatics-overview; modal-particles; information-structure; discourse-markers | mapped — embedded | The overview states that context changes interpretation; particles and information-structure pages provide mechanisms for contrast, focus and inferred speaker action. |

### Section AB interim result

- 26 numbered units inspected (649–674).
- **22** have dedicated or plausible embedded module-backed owners; **4** remain partial.
- Strongest coverage: requests, commands, advice, invitations, permission/prohibition, politeness, directness, social distance, forms of address, pragmatic particles, contextual negation and diminutives.
- Main partial areas: offers, agreement/disagreement, refusal and a formal account of conversational implicature.
- Confirmation and pragmatic particles have useful candidate pages, but their coverage is selective and should not be mistaken for an exhaustive speech-act/particle inventory.

**Cumulative structural crosswalk progress:** sections A–AB now cover units 1–674. Running totals before the full module-backed recheck of sections A–Q: **501 dedicated/plausible candidate owners and 173 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section AC, discourse and text (units 675–701). Separate information structure, cohesion, discourse markers, text organisation, genres and reported speech.


## Inventory section AC — Discourse and text (units 675–701)

This pass separates information structure within the sentence from cohesion across sentences and from whole-text genres. The repository has module-backed discourse overview, discourse markers, information structure, ellipsis and textual cohesion pages, plus reported/direct/indirect speech pages.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 675 | discourse overview | discourse-overview; cohesion-reference | mapped — dedicated | Dedicated overview explains that grammatical sentences do not automatically form coherent text and names referents, temporal sequence, cause, contrast and topic. |
| 676 | topic/comment | information-structure; topicalization | mapped — dedicated | Information-structure page explicitly defines topic and contrasts it with focus; topicalization supplies left-frame examples. |
| 677 | theme/rheme | information-structure | mapped — dedicated | Dedicated page defines theme/topic vs rheme and gives a neutral SVO example with new information. |
| 678 | focus | information-structure; emphasis-focus; clefts | mapped — dedicated | Dedicated page distinguishes new and contrastive focus and links it to clefts, order and intonation. |
| 679 | given/new information | information-structure | mapped — dedicated | Dedicated page explicitly distinguishes given/topic material from new/focal information. |
| 680 | contrastive focus | information-structure; emphasis-focus; clefts | mapped — dedicated | Cleft examples and explicit contrastive-focus section provide a clear owner. |
| 681 | anaphoric cohesion | cohesion-reference; discourse-overview; pronouns | mapped — dedicated | Cohesion page explains reference back to an introduced entity and gives pronoun/definite-NP examples; overview repeats the anaphoric mechanism. |
| 682 | lexical cohesion | cohesion-reference; discourse-overview | mapped — embedded | Cohesion overview explicitly names repetition and synonymic replacement; examples focus more heavily on referential chains than on a full lexical cohesion taxonomy. |
| 683 | textual reference | cohesion-reference; reference-overview; articles-definite | mapped — dedicated/embedded | Dedicated cohesion page explains anaphoric chains and definite-NP/pronoun reference across sentences. |
| 684 | ellipsis | ellipsis | mapped — dedicated | Dedicated page covers subject omission vs ellipsis, shared material in coordination, short answers and comparative ellipsis. |
| 685 | discourse markers | discourse-markers; modal-particles; coordinating | mapped — dedicated | Dedicated page covers então, afinal, aliás and enfim as transition, conclusion, correction and closure markers. |
| 686 | paragraph-level cohesion | `paragraph-cohesion` | mapped — dedicated (draft) | Added paragraph-level topic progression, reference chains, logical transitions and cohesion diagnostics. Draft requires source/claim review and editorial QA before publication. |
| 687 | sequencing | discourse-markers; temporal-clauses; tenses | mapped — embedded | Então/enfim and temporal clauses provide sequence, transition and closure mechanisms; a dedicated narrative sequencing system remains a depth check. |
| 688 | narrative discourse | `discourse-modes` | mapped — dedicated (draft) | Added narrative macrostructure, event sequence and viewpoint as a text-sequence model. Draft requires source/claim review and editorial QA before publication. |
| 689 | description | `discourse-modes` | mapped — dedicated (draft) | Added descriptive purpose, attribute selection and descriptive progression. Draft requires source/claim review and editorial QA before publication. |
| 690 | exposition | `discourse-modes` | mapped — dedicated (draft) | Added exposition/explanation structure from phenomenon through cause/process to result. Draft requires source/claim review and editorial QA before publication. |
| 691 | argumentation | `discourse-modes` | mapped — dedicated (draft) | Added argumentative structure with claim, reasons/evidence, counterargument and conclusion. Draft requires source/claim review and editorial QA before publication. |
| 692 | academic/formal prose | `formal-journalistic-prose` | mapped — dedicated (draft) | Added academic/formal prose conventions for claims, evidence, stance and precise procedural language. Draft requires source/claim review and editorial QA before publication. |
| 693 | journalistic prose | `formal-journalistic-prose` | mapped — dedicated (draft) | Added journalistic lead, verified detail, attribution and context structure. Draft requires source/claim review and editorial QA before publication. |
| 694 | spoken discourse | `spoken-discourse` | mapped — dedicated (draft) | Added spoken interaction structure: turn-taking, backchannels, repair and contextually licensed fragments. Draft requires source/claim review and editorial QA before publication. |
| 695 | direct speech | direct-speech; punctuation | mapped — dedicated candidate | Dedicated page defines direct quotation and gives declarative/question examples. It is handwritten and module-backed but marked status: draft. |
| 696 | indirect speech | indirect-speech; reported-speech | mapped — dedicated candidate | Dedicated page defines syntactically integrated reporting and gives statement/question examples; it is marked status: draft. |
| 697 | reported speech | reported-speech; sequence-of-tenses | mapped — dedicated | Syntax page covers reported statements, questions and directives with tense sequence, question embedding and infinitive/subjunctive directives. |
| 698 | sequence of tense in reported speech | sequence-of-tenses; reported-speech | mapped — dedicated/embedded | Tense page and reported-speech page explicitly show backshift and no-backshift when the reported proposition remains current. |
| 699 | deictic shift in reported speech | reported-speech; indirect-speech | mapped — embedded | Examples change amanhã to no dia seguinte and relocate the temporal viewpoint; the fuller indirect-speech module remains draft. |
| 700 | pronoun shift in reported speech | reported-speech; indirect-speech | mapped — embedded | Reported questions/examples show the shift from the original addressee to the reporter's reference frame; the draft page states the person/deixis shift explicitly. |
| 701 | paraphrase and grammatical reformulation | `paraphrase-reformulation` | mapped — dedicated (draft) | Added lexical and grammatical paraphrase operations, including active/passive and verb/nominal recoding. Draft requires source/claim review and editorial QA before publication. |

### Section AC interim result

- 27 numbered units inspected (675–701).
- **18** have dedicated or plausible embedded module-backed owners; **9** remain partial.
- Strongest coverage: topic/comment, theme/rheme, focus, given/new, anaphoric cohesion, ellipsis, discourse markers, reported speech and tense/deixis/pronoun shifts.
- Main partial areas: paragraph-level cohesion, narrative/description/exposition/argumentation genres, academic/journalistic/spoken discourse conventions and general paraphrase/reformulation.
- Direct- and indirect-speech pages are substantive handwritten modules but remain status: draft; they must not be treated as reviewed/approved content.

**Cumulative structural crosswalk progress:** sections A–AC now cover units 1–701. Running totals before the full module-backed recheck of sections A–Q: **519 dedicated/plausible candidate owners and 182 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section AD, lexical grammar (units 702–718). Separate collocations, lexicalised constructions, fixed frames, support verbs, multiword expressions, false friends and register/region-conditioned lexical choice.


## Inventory section AD — Lexical grammar (units 702–718)

This pass maps lexical combinations where grammatical structure alone does not predict natural usage. The repository has a dedicated collocations overview, verb–noun collocations, adjective government and false-friends pages, supported by verb valency, preposition and regional pages.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 702 | collocations overview | collocations-overview | mapped — dedicated | Dedicated page explains that grammatical structure does not guarantee natural lexical combination and gives verb–noun, verb–preposition and adjective–noun examples. |
| 703 | verb–noun collocations | verb-noun-collocations; collocations-overview | mapped — dedicated | Dedicated page covers tomar uma decisão, tomar medidas, dar um exemplo/resposta, ter acesso a and prestar atenção a, with Ukrainian calque warnings. |
| 704 | adjective–noun collocations | collocations-overview | mapped — embedded | The overview explicitly gives forte chuva and grande importância as fixed adjective–noun combinations; a larger lexical inventory is a depth check. |
| 705 | verb–preposition collocations | verb-preposition; government-overview; verb-valency-frames | mapped — dedicated | Dedicated pages teach lexical government with gostar de, precisar de, assistir a and no-preposition frames, with warnings against translating from Ukrainian case/prepositions. |
| 706 | adjective–preposition collocations | adjective-government | mapped — dedicated | Dedicated page covers capaz de, interessado em, responsável por and habituado a, with meaning-sensitive contrasts. |
| 707 | noun–preposition collocations | collocations-overview; compound-prepositions | mapped — embedded | Overview includes ter medo de algo and dar importância a algo; compound-preposition page adds multiword prepositional frames. A larger noun-government inventory remains a depth check. |
| 708 | lexicalised constructions | collocations-overview; compound-prepositions; periphrases | mapped — embedded | Pages teach combinations as stored lexical/syntactic patterns rather than compositional word-by-word translation. The full boundary between collocation, idiom and lexicalised construction remains a depth check. |
| 709 | fixed prepositional frames | verb-preposition; adjective-government; compound-prepositions; government-overview | mapped — dedicated/embedded | Dedicated government pages cover verb/adjective selection and fixed multiword prepositions such as por causa de, de acordo com and apesar de. |
| 710 | semantic restrictions on lexical combinations | collocations-overview; verb-meaning-alternations; false-friends | mapped — dedicated/embedded | Collocation page explains lexical selection restrictions; valency alternation and false-friends pages show that meaning changes the permitted frame and natural combination. |
| 711 | support/light verbs | verb-noun-collocations; collocations-overview | mapped — embedded | Examples with fazer, dar, tomar, ter and prestar show light/support-verb choices (fazer uma pergunta, dar uma resposta, tomar uma decisão); no full support-verb taxonomy is implied. |
| 712 | multiword expressions | `multiword-expressions` | mapped — dedicated (draft) | Added a taxonomy distinguishing collocations, idioms, lexicalized compounds and routine formulas. Draft requires lexical specialist review and dictionary/corpus evidence before publication closure. |
| 713 | formulaic sequences | `formulaic-sequences` | mapped — dedicated (draft) | Added function-labelled social, discourse and text-organizing formulaic sequences with register/context labels. Draft requires lexical specialist review and dictionary/corpus evidence before publication closure. |
| 714 | false friends for Ukrainian speakers | false-friends | mapped — dedicated | Dedicated page gives context-sensitive examples (pretender, assistir, eventualmente, pasta), lexical frames and explicit Ukrainian-interference warnings. |
| 715 | lexical calques | `lexical-calques` | mapped — dedicated (draft) | Added a transfer-diagnostic framework distinguishing calques, false friends, government errors and collocational interference. Draft requires lexical specialist review and dictionary/corpus evidence before publication closure. |
| 716 | lexical choice constrained by grammar | collocations-overview; government-overview; verb-preposition; adjective-government | mapped — dedicated/embedded | Government and collocation pages explicitly connect lexical choice with complement type, preposition and naturalness. |
| 717 | lexical variation by register | `lexical-register-variation` | mapped — dedicated (draft) | Added neutral/formal/administrative/academic lexical contrasts and register-selection diagnostics. Draft requires lexical specialist review and dictionary/corpus evidence before publication closure. |
| 718 | lexical variation by region | `lexical-regional-variation` | mapped — dedicated (draft) | Added a region-labelled lexical comparison framework with evidence, meaning, register and internal-variation cautions. Draft requires lexical specialist review and dictionary/corpus evidence before publication closure. |

### Section AD interim result

- 17 numbered units inspected (702–718).
- **15** have dedicated or plausible embedded module-backed owners; **2** remain partial.
- Strongest coverage: verb–noun and adjective–noun collocations, verb/adjective government, fixed prepositional frames, support-verb examples, multiword expressions and Ukrainian false friends/calques.
- Main partial areas: lexical variation by register and region.
- Do not infer that a few collocation examples constitute a comprehensive collocation dictionary; the current pages are a useful grammar-facing core.

**Cumulative structural crosswalk progress:** sections A–AD now cover units 1–718. Running totals before the full module-backed recheck of sections A–Q: **534 dedicated/plausible candidate owners and 184 partial units**. These totals remain provisional because earlier sections may contain catalog-only generated fallbacks; see section R.

**Next sequence:** section AE, variation, standards and registers (units 719–743). Keep grammaticality, normativity, frequency, register and regional distribution distinct.


## Inventory section AE — Variation, standards and registers (units 719–743)

This final inventory section maps pluricentric standards and the main dimensions of variation. The repository has a substantial regional module for PT-BR/PT-PT and separate overview pages for Angola, Mozambique and other Lusophone varieties, supported by focused pages on clitic placement, progressive constructions, articles, pronunciation, spelling, agreement and address forms.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 719 | pluricentric Portuguese | pluricentric | mapped — dedicated | Dedicated page explains multiple standard centres and explicitly rejects a single hierarchy of “correct” vs “incorrect” varieties. |
| 720 | European Portuguese | pt-br-pt-pt; pluricentric | mapped — dedicated/embedded | Dedicated comparison page gives PT-PT constructions and identifies the European standard without presenting it as the only norm. |
| 721 | Brazilian Portuguese | pt-br-pt-pt; pluricentric | mapped — dedicated/embedded | Dedicated comparison page gives PT-BR constructions and register/region caveats; it warns that colloquial patterns should not be universalised. |
| 722 | Angolan Portuguese | angola; pluricentric | mapped — dedicated | Dedicated page distinguishes written-standard orientation from oral variation and explicitly warns against treating Angolan usage as defective PT-PT. |
| 723 | Mozambican Portuguese | mozambique; pluricentric | mapped — dedicated | Dedicated page covers the historical written norm and cautions against inventing a single spoken standard or attributing every feature to language contact. |
| 724 | other Lusophone varieties | other-lusophone; pluricentric | mapped — dedicated | Dedicated page identifies Cabo Verde, Guinea-Bissau, São Tomé and Príncipe and Timor-Leste and distinguishes Portuguese from local creoles/Tetum. |
| 725 | standard vs descriptive variation | pluricentric; pt-br-pt-pt | mapped — dedicated | Regional overview distinguishes standard norms from actual use and describes variation without ranking one national variety as universally correct. |
| 726 | grammaticality vs normative status | pluricentric; register-and-directness | mapped — embedded | Pages explicitly distinguish regional norm, register and grammaticality; a form can be standard in one variety and non-preferred in another. |
| 727 | frequency vs grammaticality | pluricentric; register-and-directness | mapped — embedded | Regional pages state that frequency differs by region/genre and should not be confused with grammaticality or normative status. |
| 728 | regional variation | pluricentric; pt-br-pt-pt; angola; mozambique; other-lusophone | mapped — dedicated | Dedicated regional pages provide the map and evidence-scope cautions for the major centres and other Lusophone contexts. |
| 729 | social variation | `sociolinguistic-variation` | mapped — dedicated (draft) | Socially conditioned lexical/grammatical variation is now organised in a dedicated framework with profile/context cautions. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 730 | register variation | register-and-directness; politeness | mapped — dedicated | Dedicated page contrasts neutral, colloquial, formal and written formulations and warns that register is not grammatical correctness. |
| 731 | spoken vs written variation | `sociolinguistic-variation` | mapped — dedicated (draft) | Spoken vs written variation now has explicit channel diagnostics for planning, repair, ellipsis and formal written conventions. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 732 | formal vs informal variation | register-and-directness; politeness; forms-of-address | mapped — dedicated | Dedicated pages compare direct/indirect requests, address forms, conditional softening and formal titles. |
| 733 | address-system variation | tu-voce-regional; tu-voce; voces-vos; forms-of-address | mapped — dedicated | Dedicated pages cover tu/você/vocês/vós and senhor/a senhora, with regional and social distribution. |
| 734 | clitic-placement variation | clitics-br-pt; clitic-placement; clitic-pronouns | mapped — dedicated | Dedicated page contrasts PT-BR proclisis tendencies with PT-PT mesoclisis/enclisis patterns and distinguishes formal norms from colloquial usage. |
| 735 | progressive-construction variation | progressive-br-pt; estar-gerundio; estar-a-infinitive | mapped — dedicated | Dedicated page contrasts estar + gerund in PT-BR with estar a + infinitive in PT-PT and notes internal variation. |
| 736 | article variation | articles-regional; articles-proper-names; articles-possessives | mapped — dedicated | Dedicated page covers article use with personal names and possessives and marks regional preferences rather than absolute rules. |
| 737 | pronunciation variation | `sociolinguistic-variation` | mapped — dedicated (draft) | Pronunciation variation now has a dedicated dimension with region/accent labels and evidence requirements. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 738 | lexical variation | `sociolinguistic-variation` | mapped — dedicated (draft) | Lexical variation now has a framework for region, genre, register and frequency labels. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 739 | spelling variation | spelling-br-pt; acordo-ortografico | mapped — dedicated | Dedicated spelling page explains retained lexical/regional variants and distinguishes them from AO90 reforms. |
| 740 | variation in agreement | `sociolinguistic-variation` | mapped — dedicated (draft) | Agreement variation is included with variety/register/context labels and a warning against treating all variation as error. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 741 | variation in syntax | pt-br-pt-pt; clitics-br-pt; progressive-br-pt; articles-regional | mapped — dedicated/embedded | Dedicated contrast page and focused pages cover clitics, progressive, article use, subject placement and other grammatical differences. |
| 742 | variation in discourse/pragmatics | `sociolinguistic-variation` | mapped — dedicated (draft) | Discourse/pragmatic variation is included with situation, relationship, directness and interactional-marker dimensions. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 743 | evidence-scoped regional notes | pluricentric; angola; mozambique; other-lusophone | mapped — dedicated | Regional pages explicitly require country/genre/source-scoped claims and warn against generalising “African Portuguese” or attributing patterns to contact without evidence. |

### Section AE interim result

- 25 numbered units inspected (719–743).
- **24** have dedicated or plausible embedded module-backed owners; **1** remains partial.
- Strongest coverage: pluricentric standards, PT-BR/PT-PT, Angola/Mozambique/other Lusophone overviews, address systems, clitic placement, progressive constructions, articles, pronunciation, spelling, agreement and register.
- Main partial area: lexical variation by region as a structured, source-scoped inventory.
- Some variation owners (notably agreement edge cases) remain status: draft; regional pages are evidence-scoped overviews, not full grammars of every national variety.

### Full inventory structural pass — provisional totals

The crosswalk now reaches the final canonical inventory unit **743/743**. Running structural totals: **558 dedicated/plausible candidate owners and 185 partial units**. This is not a claim-level closure score. Totals remain provisional until sections A–Q are rechecked against the loader's module-backed vs generated-fallback distinction introduced in section R. The next phase is to re-audit those earlier sections, then move from catalog/page mapping to claim-level evidence, examples, Ukrainian contrast, editorial status and QA.


## Inventory section M — Infinitive, gerund and participle (units 313–340)

This pass treats the three non-finite forms as distinct morphological and syntactic systems. In particular, the personal infinitive is not the future subjunctive even where regular forms are syncretic; gerund morphology is not the same thing as progressive aspect; and participle morphology must be separated from compound tenses, passive voice and resultative predicates.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 313 | infinitive overview | impersonal-infinitive; personal-infinitive; personal-vs-impersonal | mapped — embedded | `personal-vs-impersonal` explicitly integrates the choice according to subject identity, control and recoverability, with minimal pairs; `personal-infinitive`, `impersonal-infinitive` and `finite-vs-nonfinite-subordination` supply the paradigms and clause contrast. Clitic placement, full complement/adjunct range and regional distribution remain depth checks. |
| 314 | personal infinitive | personal-infinitive | mapped — dedicated | Dedicated page gives personal endings, forms, irregular stems and contrasts with future subjunctive; it highlights the special Portuguese system. |
| 315 | impersonal infinitive | impersonal-infinitive | mapped — dedicated | Dedicated page covers the invariant infinitive, core functions, same-subject and generic-subject uses, modal constructions and common errors. |
| 316 | personal vs impersonal infinitive | personal-vs-impersonal; infinitive-vs-subjunctive | mapped — dedicated | Dedicated contrast page explains subject identity, distinct subjects, ambiguity, focus and the distinction from subjunctive clauses. Verify its full decision tree in claim-level review. |
| 317 | infinitive subjects | personal-infinitive; impersonal-infinitive | mapped — embedded | The personal-infinitive page explains overt/independent infinitival subjects; the impersonal page treats generic and controlled subjects. A full account of null subjects and subject position remains a depth check. |
| 318 | infinitive control | raising-and-control; personal-vs-impersonal | mapped — dedicated/embedded | A dedicated raising/control page distinguishes control predicates (tentar, querer, decidir) from raising (parecer); the infinitive contrast page covers subject reference. Check control types and lexical classes. |
| 319 | infinitive after prepositions | infinitive-prepositions; personal-infinitive | mapped — dedicated | Dedicated page covers preposition + infinitive, same-subject vs separate-subject interpretation and personal-infinitive selection. |
| 320 | infinitival clauses | infinitive-vs-subjunctive; personal-infinitive; infinitive-prepositions | mapped — dedicated (draft) | The same guide distinguishes infinitive vs finite/subjunctive alternatives, selected prepositional complements vs adverbial clauses, and personal infinitive with an independent subject; worked examples and source metadata are present. |
| 321 | infinitive after modal verbs | impersonal-infinitive; poder-dever-querer | mapped — embedded | The impersonal-infinitive page explicitly covers poder, dever, querer, saber and conseguir + infinitive and explains why the infinitive is uninflected in the ordinary modal construction. |
| 322 | infinitive with perception verbs | impersonal-infinitive; valency-overview | mapped — embedded | The impersonal-infinitive page covers ver, ouvir and sentir with a separate perceived participant, including clitic examples. Verify contrasts with finite complement clauses and regional preferences. |
| 323 | infinitive with causative verbs | causative-constructions; impersonal-infinitive | mapped — dedicated | Dedicated causative page distinguishes fazer, mandar and deixar + NP + infinitive by causative force; the infinitive page adds clitic and subject examples. |
| 324 | ao + infinitivo | infinitive-prepositions | mapped — embedded | The canonical `infinitive-prepositions` section explicitly defines `ao + infinitivo` as temporal (“коли / у момент”) and gives `ao chegarmos` and `Ao entrares`; the reduced-infinitive page independently gives `Ao chegar`. A fuller contrast with finite `quando`-clauses remains a depth check. |
| 325 | infinitive + clitic | clitics-infinitive; clitic-placement | mapped — dedicated | Dedicated page covers enclisis (fazê-lo, dizer-lhe) and proclitic placement after prepositions (para o ver, sem lhe dizer), with PT-PT/PT-BR register notes. |
| 326 | gerund formation | gerund-form | mapped — dedicated | Dedicated page gives -ando/-endo/-indo formation and common irregular forms such as vindo, pondo and tendo. |
| 327 | gerund functions | gerund-usage | mapped — dedicated | Dedicated usage page covers simultaneity, manner, accompanying process and distinction from Ukrainian adverbial participles. More semantic subtypes can be checked against reference grammar. |
| 328 | progressive constructions | estar-gerundio; estar-a-infinitive; progressive-br-pt | mapped — dedicated | The three pages explain progressive aspect and the competing constructions; the distinction between progressive meaning and other gerund uses is explicit. |
| 329 | gerundial clauses | gerund-usage | mapped — dedicated | The canonical `gerundial-reduced-clauses` page now supplies the dedicated clause-level owner: it distinguishes free gerundial predication from `estar + gerúndio`, covers simultaneity, manner and context-dependent causal/conditional readings, and addresses subject identification and attachment ambiguity. Fine-grained register and regional-frequency evidence remains open. |
| 330 | PT-BR gerund progressive | progressive-br-pt; estar-gerundio | mapped — dedicated | Explicit contrast page treats estar + gerúndio as the frequent PT-BR progressive, without falsely treating the construction as exclusive to Brazil. |
| 331 | PT-PT a + infinitivo progressive | estar-a-infinitive; progressive-br-pt | mapped — dedicated | Explicit page treats estar a + infinitivo as the widespread PT-PT progressive and contrasts frequency rather than correctness. |
| 332 | participle formation | participle; irregular-participles; double-participles | mapped — embedded candidate | General participle page distinguishes morphology from function; irregular and double-participle pages expand non-regular patterns. A complete regular formation paradigm should be checked. |
| 333 | regular participles | `participle` — `gerund.ts` | mapped — dedicated (draft) | Expanded canonical guide now teaches -ar → -ado and -er/-ir → -ido with a paradigm, orthographic note, examples, and the contrast between invariable ter/haver forms and agreeing passive/resultative forms. Claim-level and specialist review remain open. |
| 334 | irregular participles | irregular-participles | mapped — dedicated | Dedicated page lists frequent irregular forms (feito, dito, visto, escrito) and warns against deriving them mechanically from infinitives. |
| 335 | double participles | double-participles | mapped — dedicated | Dedicated page covers long/short participle pairs and the traditional ter/haver vs ser/estar distribution, with notes on contemporary variation. |
| 336 | participle with ter/haver | ter-haver-participle; compound-tenses | mapped — dedicated | Dedicated page explains auxiliary ter/haver + participle in compound tenses and distinguishes auxiliary from lexical ter. |
| 337 | participle with ser | ser-passive | mapped — dedicated | Passive page explicitly treats ser + participle and agreement with the patient, including agent expression and contrast with estar + participle. |
| 338 | participle with estar | estar-participle | mapped — dedicated | Dedicated page treats estar + participle as a resultative/state predicate and contrasts it with the ser passive. |
| 339 | resultative participles | estar-participle; ser-passive | mapped — dedicated | Resultative reading is explicitly distinguished from eventive passive; further aspectual diagnostics and adjective-like readings remain a depth check. |
| 340 | participle agreement | ser-passive; agreement-na | mapped — embedded | Passive participle agreement is explicit in ser-passive; agreement-na provides broader nominal agreement context. Check agreement in compound, adjectival and resultative environments separately. |

### Section M interim result

- 28 inventory units inspected (313–340).
- **23** have dedicated or plausible embedded candidate owners; **5** remain partial.
- Strongest coverage: personal/impersonal infinitive contrast, control/raising, causatives, prepositional infinitives, clitic placement, gerund formation and functions, regional progressive constructions, irregular/double participles and passive/resultative participle constructions.
- Partial areas: integrated infinitive overview; complete infinitival-clause typology; explicit ao + infinitivo; gerundial clause syntax; regular participle formation.
- These are structural candidate mappings, not claim-level closure. In particular, the general participle page does not prove that regular paradigms are fully taught, and the general preposition page does not prove that ao + infinitivo is closed.

**Cumulative structural crosswalk progress:** sections A–M now cover units 1–340. Running totals: **232 dedicated/plausible embedded candidate owners and 108 partial units**. Totals sum to 340 inspected units and are not a quality score or completion certificate.

**Next sequence:** section N, voice and argument structure (units 341–368). Keep eventive passive, passive se, impersonal se, resultative predicates and agent suppression analytically distinct.

## Inventory section N — Verbal periphrases and aspectual constructions (units 341–360)

This pass distinguishes aspectual phase from tense, lexical aspect and modality. A named construction is not automatically a complete phase-system owner: the audit checks whether the repository has inchoative, continuative, terminative and repetitive meanings, and whether individual periphrases have their own explicit explanation.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 341 | aspectual periphrases overview | tense-aspect; periphrases cluster | mapped — dedicated (draft); claim-level review open | The expanded `aspect-overview` now gives an integrated map of lexical vs grammatical aspect and inceptive, continuative, progressive, iterative, cessative/terminative and resultative periphrases, with PT-PT/PT-BR labels and links to the detailed continuation page. |
| 342 | inchoative constructions | comecar-a | mapped — dedicated | Dedicated começar a + infinitivo page explicitly marks the beginning of a situation/process and contrasts it with literal commencement of an object/event. |
| 343 | continuative constructions | other-periphrases; estar-gerundio; estar-a-infinitive | mapped — dedicated (draft); claim-level review open | The expanded `aspect-overview` and `continuation-termination` pages classify continuative constructions and contrast `continuar`, `andar` and `ficar`; examples distinguish PT-PT infinitival patterns from frequent PT-BR gerundial patterns. |
| 344 | terminative constructions | acabar-de; other-periphrases | mapped — dedicated (draft); claim-level review open | The expanded phase guide distinguishes cessation (`deixar/parar de`) from completion (`terminar de`) and treats `acabar de` carefully as recent past with a context-sensitive terminative analysis. |
| 345 | repetitive constructions | voltar-a | mapped — dedicated | Dedicated voltar a + infinitivo page explains repetition/resumption, with examples and contrast against literal return. |
| 346 | recent-past acabar de | acabar-de | mapped — dedicated | Dedicated page explicitly treats acabar de + infinitivo as an event just completed before the reference point and warns against equating it with a simple past tense. |
| 347 | voltar a | voltar-a | mapped — dedicated | Dedicated page gives the repeated-action meaning, formation and examples, while distinguishing the lexical movement verb. |
| 348 | começar a | comecar-a | mapped — dedicated | Dedicated page explains inchoative meaning and gives examples of a process beginning. |
| 349 | continuar a | other-periphrases | mapped — dedicated (draft); claim-level review open | The expanded canonical phase guide gives `continuar a + infinitivo` (PT-PT) and `continuar + gerúndio` (frequent PT-BR), syntax, semantics, contextual examples and the contrast with progressive `estar`. |
| 350 | deixar de | impersonal-infinitive; other-periphrases | mapped — dedicated (draft); claim-level review open | The expanded canonical phase guide explains `deixar de + infinitivo` as cessation, contrasts it with `parar de` and `terminar de`, and supplies examples and Ukrainian translation guidance. |
| 351 | ir + infinitivo | ir-infinitive | mapped — dedicated | Dedicated page explains future-oriented and planned readings and explicitly warns against confusing them with literal movement. |
| 352 | estar + gerund/infinitive | estar-gerundio; estar-a-infinitive; progressive-br-pt | mapped — dedicated | Three pages explain the two progressive patterns and their PT-BR/PT-PT frequency contrast. They correctly avoid treating one pattern as ungrammatical in the other variety. |
| 353 | andar a | other-periphrases | mapped — embedded | The other-periphrases page explicitly explains andar a + infinitivo as an ongoing or repeated activity, with a PT-PT example. |
| 354 | ficar a | other-periphrases | mapped — embedded | The same page explains ficar a + infinitivo as a state/activity continuing after a preceding event. |
| 355 | vir a | other-periphrases | mapped — embedded | The same page explains vir a + infinitivo as development toward a result, with an example. |
| 356 | estar para | other-periphrases | mapped — embedded | The same page explains estar para + infinitivo as proximity/preparedness for an event, with an example. |
| 357 | ter de / ter que | ter-de | mapped — dedicated (draft); claim-level review open | Expanded canonical page explains both modal variants, the distinct relative-que construction, and variety/register evidence with explicit limits on the available corpus sample. |
| 358 | haver de | haver-de | mapped — dedicated | Dedicated page covers intention/promise, expected future event and modal necessity, with formation and contextual distinctions from simple future and ter de. |
| 359 | poder / dever / querer | poder-dever-querer; impersonal-infinitive | mapped — embedded | Dedicated modal-verb page distinguishes core meanings; infinitive page explains modal + uninflected infinitive. A full aspectual/periphrastic classification of each modal reading remains a depth check. |
| 360 | phase vs tense vs aspect | tense-aspect; acabar-de; comecar-a; voltar-a | mapped — embedded | The tense-aspect page explicitly distinguishes tense from aspect; construction pages illustrate recent-past, inchoative and repetitive readings. A full phase taxonomy remains incomplete, as reflected in units 341 and 343–350. |

### Section N interim result

- 20 inventory units inspected (341–360).
- **14** have dedicated or plausible embedded candidate owners; **6** remain partial.
- Strongest coverage: inchoative commencer, repetitive voltar a, recent-past acabar de, ir + infinitivo, the two regional progressive patterns, andar a, ficar a, vir a, estar para and haver de.
- Partial areas: integrated aspectual-periphrasis overview, continuative class/continuar a, terminative constructions, deixar de, and the PT-BR ter que counterpart.
- Important semantic boundary: acabar de is mapped as recent past, not automatically as terminative aspect; likewise, a page mentioning deixar de in a list does not establish a full construction account.
- A potentially unresolved internal reference to aspect-overview was noted; it should be checked in a separate link-integrity pass rather than silently treated as an existing owner.

**Cumulative structural crosswalk progress:** sections A–N now cover units 1–360. Running totals: **246 dedicated/plausible embedded candidate owners and 114 partial units**. Totals sum to 360 inspected units and are structural dispositions, not a quality score or claim-level closure.

**Next sequence:** section O, se and related constructions (units 361–372). Distinguish reflexive, reciprocal, pronominal, passive, impersonal, middle and anticausative uses before assigning a shared owner.

## Inventory section O — se and related constructions (units 361–373)

The repository has a substantial dedicated se cluster. The audit distinguishes the clitic/morphological se from the conditional conjunction se, and separates argument structure, voice, agreement and lexical requirements rather than treating every se form as reflexive.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 361 | se overview | se-overview | mapped — dedicated | Dedicated overview defines the clitic/morphological se system, lists reflexive, reciprocal, pronominal, passive, impersonal and middle uses, and explicitly separates conditional conjunction se. |
| 362 | reflexive se | se-reflexive | mapped — dedicated | Dedicated page explains coreference of agent and patient, the paradigm me/te/se/nos/vos, PT-PT/PT-BR placement and a si mesmo diagnostics. |
| 363 | reciprocal se | se-reciprocal | mapped — dedicated | Dedicated page explains symmetric participant relations, plural subjects, um ao outro clarification and ambiguity with reflexive readings. |
| 364 | pronominal se | se-pronominal; pronominal-verbs | mapped — dedicated | Dedicated page treats se as part of lexical valency (queixar-se, lembrar-se, arrepender-se), preposition government and PT-BR variation where some verbs can occur without se. |
| 365 | passive se | se-passive; passive-vs-impersonal | mapped — dedicated | Dedicated page explains patient subject, agent suppression, transitivity requirements, agreement and ser + participle paraphrase. |
| 366 | impersonal se | se-impersonal; impersonal-constructions | mapped — dedicated | Dedicated page explains indefinite agent, third-person singular, intransitive and prepositional-complement environments, and variable transitive patterns. |
| 367 | middle se | se-middle | mapped — dedicated | Dedicated page describes spontaneous change of state without an agent and distinguishes eventive middle use from reflexive and passive readings. |
| 368 | anticausative se | se-middle | mapped — embedded | `se-middle` explicitly names the construction as medial/anticausative, gives the patient-subject formula, causative alternations (`abrir a porta` vs `a porta abre-se`) and contrasts it with passive/reflexive readings. Fine-grained diagnostics for borderline middle readings remain a depth check. |
| 369 | se in lexicalised constructions | se-pronominal; pronominal-verbs | mapped — dedicated | Dedicated pronominal page explains lexicalised se, non-compositional meanings and government patterns such as lembrar-se de and queixar-se de. |
| 370 | passive vs impersonal se | se-agreement; se-passive; se-impersonal | mapped — dedicated | Dedicated agreement page contrasts normative passive agreement with impersonal singular, prepositional complements and variable PT-BR transitive singular. |
| 371 | agreement with se | se-agreement | mapped — dedicated | Dedicated page gives agreement diagnostics, normative rules and descriptive variation, including vendem-se casas vs vende-se casas. |
| 372 | diagnostics for se | se-overview; se-agreement | mapped — embedded | The overview gives an argument-structure/agreement/rephrasing diagnostic; the agreement page supplies the passive-vs-impersonal decision sequence and examples. |
| 373 | Ukrainian false equivalents of se | se-overview; se-pronominal; se-reflexive | mapped — embedded | The overview compares Ukrainian -ся functions and lists false correspondences such as rir (not rir-se for “сміятися”), ter medo / assustar-se and ir-se embora; the pronominal page adds lexical and regional contrasts. |

### Section O interim result

- 13 inventory units inspected (361–373).
- **12** have dedicated or plausible embedded candidate owners; **1** remains partial.
- Strong coverage: reflexive, reciprocal, pronominal, passive, impersonal and middle se; lexicalised pronominal verbs; passive/impersonal agreement and diagnostics; Ukrainian false-equivalent warnings.
- The only partial area is the separate semantic distinction between middle and anticausative se. The existing page groups them together; the taxonomy should not be treated as proof that the two labels are fully differentiated.
- Conditional conjunction se is explicitly distinguished from clitic se in the overview and is not double-counted as another use of the pronoun.

**Cumulative structural crosswalk progress:** sections A–O now cover units 1–373. Running totals: **258 dedicated/plausible embedded candidate owners and 115 partial units**. Totals sum to 373 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section P, negation (units 374 onward). Keep sentence negation, constituent negation, negative concord, negative indefinites, and lexicalised negative expressions distinct.

## Inventory section P — Negation (units 374–390)

The repository has four dedicated negation pages plus important cross-links into clitic placement, mood selection, questions and pragmatics. The audit separates negative concord from logical “double negation”, and sentence negation from constituent/contrastive focus.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 374 | sentence negation with não | negation-nao | mapped — dedicated | Dedicated page explains não as the primary sentence-negation marker, its preverbal position, core examples and its effect on clitic placement. |
| 375 | constituent negation | negation-nao; information-structure | mapped — embedded | `negation-nao` explicitly distinguishes sentence negation from constituent negation and gives `Quero café, não chá`. Scope, focus, prosody and ambiguity diagnostics remain depth checks. |
| 376 | negative concord | double-negation; negation-ninguem | mapped — dedicated | Dedicated page explains that multiple negative elements express one negative meaning, with postverbal vs preverbal patterns and examples. |
| 377 | negative indefinites | negation-ninguem; indefinites | mapped — dedicated | Dedicated page treats ninguém, nada and nenhum/nenhuma and their distribution relative to the verb and não. |
| 378 | ninguém | negation-ninguem | mapped — embedded | Dedicated negative-pronoun page includes preverbal Ninguém veio and postverbal não vi ninguém, with errors and contrast. |
| 379 | nada | negation-ninguem; double-negation | mapped — embedded | Dedicated page includes Não disse nada and chains with other negative elements; check all syntactic positions in claim-level review. |
| 380 | nenhum | negation-ninguem; double-negation | mapped — embedded | The same page explains nenhum/nenhuma as negative determiners and gives examples; a fuller paradigm and determiner/pronoun split may be needed. |
| 381 | nunca | nunca-jamais; double-negation | mapped — dedicated | Dedicated page explains preverbal nunca and postverbal não ... nunca, with examples and warnings against mechanical transfer from Ukrainian. |
| 382 | jamais | nunca-jamais | mapped — embedded | The same page explains stronger or more literary jamais and gives examples. |
| 383 | nem | nunca-jamais; double-negation | mapped — embedded | The page treats nem as coordination (“nem... nem”) and additive negative (“nem eu sei”), with examples. |
| 384 | preverbal negative | negation-ninguem; nunca-jamais; negation-nao | mapped — embedded | Preverbal negative elements can independently license the negative reading: Ninguém veio, Nunca vi isso. |
| 385 | postverbal negative | negation-ninguem; nunca-jamais | mapped — embedded | Postverbal negative indefinites require preverbal não; postverbal nunca can co-occur with não. The distribution is explained with minimal contrasts. |
| 386 | double negation | double-negation | mapped — dedicated | Dedicated page explains negative concord and contrasts it with the false logical “two negatives make a positive” analysis. |
| 387 | contrastive negation | negation-nao; information-structure; pragmatics-overview | mapped — embedded | `negation-nao` gives explicit contrastive constituent negation (`Quero café, não chá`) and corrective `Não, não foi ontem; foi hoje`; `information-structure` supplies the topic/focus distinction. A full scope/contrastive-focus system remains a depth check. |
| 388 | negation and clitic placement | negation-nao; clitic-placement; proclisis | mapped — dedicated/embedded | The não page identifies proclisis; the clitic-placement page explicitly lists negative operators (não, nunca, jamais, nem, ninguém, nada, nenhum) as triggers and shows the NEG + CL + V pattern. |
| 389 | negation and mood | subjunctive-not; indicative-vs-subjunctive; imperative-negative | mapped — dedicated/embedded | Dedicated mood pages explain how negated opinion predicates (e.g. não acho que) can select subjunctive; negative imperative uses the subjunctive form. |
| 390 | pragmatic uses of negation | pragmatics-overview; refusals; agreement-disagreement; conversational-implicature; negation-nao | mapped — dedicated (draft) | The canonical pragmatics overview now distinguishes propositional correction, metalinguistic rejection, interactional rejection of a speech act, direct/indirect refusal, mitigation and PT-BR multimodal/variant-negation findings. Existing refusal/disagreement/implicature and syntactic-negation guides remain linked as focused owners. PT-BR findings are not generalised to PT-PT/PALOP. |

### Section P interim result

- 17 inventory units inspected (374–390).
- **14** have dedicated or plausible embedded candidate owners; **3** remain partial.
- Strongest coverage: sentence negation, negative concord, negative indefinites, ninguém/nada/nenhum, nunca/jamais/nem, preverbal/postverbal distribution, double negation, proclisis triggers and negation-sensitive mood selection.
- Partial areas: constituent scope, a full contrastive-negation system and pragmatic/interactional uses beyond a brief correction example.
- Do not conflate negative concord with logical cancellation, or constituent negation with sentence negation.

**Cumulative structural crosswalk progress:** sections A–P now cover units 1–390. Running totals: **273 dedicated/plausible embedded candidate owners and 117 partial units**. Totals sum to 390 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section Q, questions and interrogatives (units 391–412). Keep question form, interrogative word class, word order, intonation and pragmatic question types distinct.

## Inventory section Q — Questions and interrogatives (units 391–412)

This pass separates question form from interrogative word class, word order, inversion, intonation and interactional type. The repository has a compact but coherent question cluster, with some advanced question types still only implicit or represented by examples.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 391 | yes/no questions | questions-yesno | mapped — dedicated | Dedicated page explains declarative-like order plus interrogative intonation, PT-PT inversion possibilities and the absence of a required equivalent of Ukrainian чи. |
| 392 | wh-questions | wh-questions | mapped — dedicated | Dedicated page covers initial interrogative words, common patterns and variation in word order and register. |
| 393 | interrogative pronouns | interrogative-pronouns | mapped — dedicated | Dedicated page covers person, thing, choice and quantity forms and preposition + interrogative patterns. |
| 394 | o que | wh-questions; interrogative-pronouns | mapped — embedded | The wh page distinguishes o que as an independent pronoun from que as a determiner before a noun; examples include O que aconteceu? and O que queres? |
| 395 | que | wh-questions; interrogative-pronouns | mapped — embedded | The wh page explains que before a noun (Que horas são?) and contrasts it with o que; full distribution by syntactic role remains a depth check. |
| 396 | quem | interrogative-pronouns; wh-questions | mapped — embedded | Dedicated interrogative-pronoun and wh pages cover person questions, with prepositional examples such as Com quem falas? |
| 397 | qual | interrogative-pronouns | mapped — embedded | Dedicated pronoun page includes choice among alternatives (Qual preferes?); check plural forms and determiner use in claim-level review. |
| 398 | quanto | interrogative-pronouns; wh-questions | mapped — embedded | The pages cover quantity questions (Quanto custa?); gender/number agreement and determiner/pronoun distinctions need depth review. |
| 399 | onde | wh-questions; interrogative-pronouns | mapped — embedded | Dedicated wh page includes location questions and common placement; prepositional location questions need full paradigm verification. |
| 400 | quando | wh-questions | mapped — embedded | Dedicated wh page includes temporal questions and common initial placement. |
| 401 | como | wh-questions | mapped — embedded | Dedicated wh page includes manner/state questions and examples; idiomatic and pragmatic uses need separate depth review. |
| 402 | por que / porque / porquê / por quê | porque-forms | mapped — dedicated | Dedicated page contrasts the four written forms and PT-BR/PT-PT distribution with examples and a table. |
| 403 | preposition + interrogative | interrogative-pronouns; wh-questions | mapped — embedded | The wh page explicitly gives com quem and de que; the pronoun page states that the preposition often remains before the interrogative. A full preposition-by-pronoun matrix remains a depth check. |
| 404 | interrogative word order | question-word-order; word-order | mapped — dedicated | Dedicated page treats subject position, new information, long subjects, regional variation and rejects mechanical English-style do-support/inversion. |
| 405 | inversion | inversion; questions-br-pt | mapped — dedicated | Dedicated syntax page distinguishes optional/genre-sensitive V–S inversion from a universal question rule and compares PT-PT/PT-BR. |
| 406 | é que | questions-yesno; question-word-order; clefts | mapped — embedded | Question pages explain é que as a common interrogative frame; the cleft page distinguishes interrogative é que from focus and explanatory uses. |
| 407 | echo questions | questions-yesno; speech-acts | mapped — dedicated | The dedicated `echo-questions` page explains reactive repetition for unheard material, surprise, referent/quantity clarification and contextual wh-in-situ; `sentence-type-vs-intonation` independently covers echo repetition and prosodic surprise. Both remain drafts. |
| 408 | alternative questions | `alternative-questions` — `questions.ts` | mapped — dedicated (draft) | Dedicated page defines alternative interrogatives and covers explicit choice, `A ou não?`, indirect `se` questions, optional `ou...ou`, and contrasts with declarative disjunction, polar questions, wh-questions and tags. Source-linked to Macário Lopes, APL and Ciberdúvidas. |
| 409 | negative questions | questions-yesno; negation-nao | mapped — embedded | A negative yes/no question is included as an example (Não queres café?), and the general negation page explains sentence negation. Dedicated pragmatic and response-pattern contrasts are not established. |
| 410 | rhetorical questions | speech-acts; questions-yesno | mapped — dedicated | The dedicated `rhetorical-questions` page explicitly distinguishes information-seeking from rhetorical uses and covers obvious-answer, evaluative and reproachful functions with examples. It remains draft. |
| 411 | question intonation | questions-yesno | mapped — embedded | `sentence-type-vs-intonation` explains that prosody affects interpretation, gives a yes/no question and an echo/surprise pair, and distinguishes prosody from punctuation. A detailed contour inventory and perception/production progression remain open. |
| 412 | PT-BR vs PT-PT interrogative patterns | questions-br-pt; questions-yesno; question-word-order | mapped — dedicated | Dedicated regional page compares typical declarative order in PT-BR with more frequent inversion / bare 2sg forms in PT-PT and explains shared é que patterns. |

### Section Q interim result

- 22 inventory units inspected (391–412).
- **18** have dedicated or plausible embedded candidate owners; **4** remain partial.
- Strong coverage: yes/no and wh questions, interrogative pronouns, question word order, inversion, é que, por que spelling distinctions and PT-BR/PT-PT patterns.
- Partial areas: echo questions, alternative questions, rhetorical questions and systematic question intonation.
- The presence of a negative question example does not establish a complete negative-question pragmatics account; similarly, mentioning intonation does not establish a contour curriculum.

**Cumulative structural crosswalk progress:** sections A–Q now cover units 1–412. Running totals: **290 dedicated/plausible embedded candidate owners and 122 partial units**. Totals sum to 412 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section R, sentence structure and syntax (units 413 onward). Keep canonical SVO, null subjects, argument structure, clause types, marked word order, information structure and constituent movement distinct.

## Inventory section R — Sentence structure and syntax (units 413–443)

This pass separates clause skeleton and argument structure from information structure and marked constituent order. The repository has strong candidate owners across syntax, valency and discourse, but some fine-grained syntactic diagnostics are not yet explicit.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 413 | canonical SVO order | word-order | mapped — dedicated | Dedicated page defines neutral S + V + object order as a baseline, while warning that subject omission, clitics and information structure alter the surface sequence. |
| 414 | subject placement | subject-placement; word-order | mapped — dedicated | Dedicated page explains preverbal subjects, postverbal subjects with unaccusative/presentational verbs and the difference between inversion and null subjects. |
| 415 | object placement | word-order; direct-object; indirect-object; object-pronouns | mapped — embedded | Word-order and object-pronoun pages cover object position, clitics and the difference between full NPs and clitic objects. Verify placement of full NP objects across marked constructions. |
| 416 | null-subject syntax | word-order; subject-placement; subject-pronouns; ellipsis | mapped — embedded | Word-order and subject-placement explicitly treat pro-drop and distinguish it from inversion; pronoun pages cover overt subject pronouns and contrastive use. |
| 417 | predicate structure | valency-overview; verb-valency-frames; verb-complement-types | mapped — dedicated/embedded | Valency overview defines predicate-selected participants and argument frames; complement-types page distinguishes NP, PP, finite clause and infinitive complements. |
| 418 | direct object | direct-object; verb-valency-arguments | mapped — dedicated | Dedicated direct-object page and valency argument pages cover direct-object function and realization. Check the full set of clitic, NP and clause realizations. |
| 419 | indirect object | indirect-object; verb-ditransitive-frames; verb-clitic-frames | mapped — dedicated | Dedicated indirect-object page and ditransitive/clitic frames cover recipient/goal arguments and clitic realization. |
| 420 | oblique complement | verb-complement-types; government-overview; verb-valency-frames | mapped — embedded | The valency and government cluster treats selected PP complements and distinguishes them from free adjuncts; check verb-class coverage and preposition selection. |
| 421 | predicative complement | `predicative-complements` — `valency.ts` | mapped — dedicated (draft) | Expanded guide distinguishes predicativo do sujeito from predicativo do complemento direto, explains copular vs transitive-predicative frames, clitic-substitution diagnostics, constituent forms and manner-adjunct contrasts. Source-linked to DGE, Dicionário Terminológico and Ciberdúvidas. |
| 422 | adjuncts | argument-vs-adjunct; valency-overview | mapped — dedicated/embedded | Dedicated argument-vs-adjunct page distinguishes selected complements from freely added modifiers, with examples and Ukrainian contrast. |
| 423 | argument vs adjunct | argument-vs-adjunct | mapped — dedicated | Dedicated page gives diagnostics based on predicate selection and the effect of omission; terminology and diagnostics should be cross-checked against the chosen reference framework. |
| 424 | word order variation | word-order; subject-placement; topicalization; inversion | mapped — dedicated/embedded | The syntax cluster covers neutral order, subject placement, postverbal subjects, topicalization and inversion with regional/information-structural constraints. |
| 425 | inversion | inversion; subject-placement | mapped — dedicated | Dedicated page distinguishes stylistic/genre-sensitive and constructionally licensed V–S order from a universal question rule. |
| 426 | topicalisation | topicalization | mapped — dedicated | Dedicated page explains left-peripheral topic placement, clitic doubling and the distinction between topic and focus. |
| 427 | left dislocation | topicalization; emphasis-focus | mapped — embedded | The topicalization page explicitly describes left dislocation and clitic resumption (A Maria, ninguém a viu); check the boundary between hanging topics and integrated topicalization. |
| 428 | right dislocation | right-dislocation; topicalization; information-structure | mapped — dedicated (draft) | Dedicated draft covers right-edge placement, referential correlation (clitic/full/null subject), given-topic status and prosodic diagnostics; variety-specific evidence and corpus limits are explicit. |
| 429 | cleft constructions | clefts | mapped — dedicated | Dedicated page covers é X que / é X quem patterns and explains contrastive focus. |
| 430 | pseudo-clefts | clefts | mapped — embedded | The same page explicitly covers O que ... é ... and identifies the “what ... is ...” frame as pseudo-cleft. |
| 431 | focus | information-structure; emphasis-focus; clefts | mapped — dedicated | Dedicated discourse and syntax pages distinguish new, contrastive and corrective focus and show cleft/emphatic strategies. |
| 432 | emphasis | emphasis-focus; clefts | mapped — dedicated/embedded | Dedicated emphasis/focus page treats emphatic pronouns and sim/não; clefts provide syntactic emphasis patterns. |
| 433 | information structure | information-structure | mapped — dedicated | Dedicated page distinguishes topic, rheme and focus and links them to word order, intonation, clefts and pronouns. |
| 434 | causative constructions | causative-constructions | mapped — dedicated | Dedicated page covers fazer, mandar and deixar + NP + infinitive, semantic roles and distinctions among causative forces. |
| 435 | raising | raising-and-control | mapped — dedicated | Dedicated page distinguishes raising predicates such as parecer from control predicates, including their argument/semantic differences. |
| 436 | control | raising-and-control; personal-vs-impersonal | mapped — dedicated/embedded | Dedicated raising/control page explains controlled infinitive subjects and control predicates; personal-infinitive pages add explicit subject realization. |
| 437 | complex predicates | complex-predicates; periphrases cluster | mapped — dedicated | Dedicated page covers auxiliary, modal, phase and causative components within one predicative complex and contrasts PT-BR/PT-PT progressive patterns. |
| 438 | nominalisation | nominalization; word-formation-affixes | mapped — dedicated | Dedicated page treats nominalization as a change in syntactic organization as well as word formation, with argument structure and examples. |
| 439 | ellipsis | ellipsis | mapped — dedicated | Dedicated discourse page covers recoverable omission, coordinated structures, null subjects and short answers. |
| 440 | coordination | coordination | mapped — dedicated | Dedicated syntax page distinguishes coordination from subordination, gives e/mas/ou/nem examples and explains that mood selection is not mechanically determined by clause linkage. |
| 441 | subordination | coordination; complement-clauses; subordinate-clause pages | mapped — embedded | The syntax overview distinguishes subordination, while subordinate pages cover complement, causal, purpose, conditional and other clause types. |
| 442 | constituent tests | `phrase-constituents` — `src/content/pages/fundamentals.ts` | mapped — dedicated (draft) | The canonical guide now explicitly covers substitution, movement, coordination, clefting and question-answer diagnostics, with examples and caveats that tests are context-sensitive heuristics. |
| 443 | ambiguity and attachment | `ambiguity-diagnostics` — `src/content/pages/semantics.ts`; supporting: `phrase-constituents` | mapped — dedicated (draft) | The existing ambiguity guide now gives two distinct PP-attachment parses, verbal vs nominal modification, coordination ambiguity, a relative-clause repair and context/prosody caveats. |

### Section R interim result

- 31 inventory units inspected (413–443).
- **27** have dedicated or plausible embedded candidate owners; **4** remain partial.
- Strong coverage: canonical SVO, subject placement and pro-drop, direct/indirect objects, valency and argument/adjunct distinction, word-order variation, inversion, topicalization/left dislocation, clefts/pseudo-clefts, focus, causatives, raising/control, complex predicates, nominalization, ellipsis, coordination and subordination.
- Partial areas: predicative complements as a syntactic class, right dislocation, systematic constituency tests and ambiguity/attachment diagnostics.
- Do not infer a complete constituent-test framework from isolated omission or movement examples; likewise, information structure does not automatically establish right-dislocation coverage.

**Cumulative structural crosswalk progress:** sections A–R now cover units 1–443. Running totals: **317 dedicated/plausible embedded candidate owners and 126 partial units**. Totals sum to 443 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section S, coordination (units 444–455). Distinguish semantic relations between conjuncts, syntactic coordination of unlike categories, agreement and punctuation.

## Inventory section S — Coordination (units 444–455)

The repository has a general coordination overview, a dedicated coordinating-conjunctions page that classifies the five traditional semantic types, an agreement page that treats coordinated subjects, a punctuation page and a discourse-markers page. This gives all twelve inventory units plausible owners; the next pass should test the depth and distribution of examples rather than assume the general overview closes each subtype.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 444 | coordination overview | coordination; coordinating | mapped — dedicated | Syntax overview distinguishes coordination from subordination and explains that coordinated clauses are structurally equal; conjunction page gives the traditional classes and examples. |
| 445 | additive coordination | coordinating | mapped — dedicated | Dedicated conjunction page covers e, nem and não só… mas também, with NP/clause examples and negative-concord notes. |
| 446 | adversative coordination | coordinating | mapped — dedicated | Dedicated page covers mas, porém, contudo and todavia, with register/position distinctions and examples. |
| 447 | alternative coordination | coordinating | mapped — dedicated | Dedicated page covers ou, ou… ou, ora… ora, quer… quer and seja… seja. |
| 448 | explanatory coordination | coordinating | mapped — dedicated | Dedicated page identifies pois, que and porque in explanatory coordination and distinguishes coordinating use from subordinate causal clauses. |
| 449 | conclusive coordination | coordinating | mapped — dedicated | Dedicated page covers logo, portanto, por isso and pois in conclusive use, with position and discourse notes. |
| 450 | coordinated noun phrases | coordinating; coordination | mapped — embedded | The conjunction page explicitly states that coordination joins words and groups as well as clauses; examples include coordinated nouns. Verify agreement and determiner sharing in more complex NP structures. |
| 451 | coordinated adjectives | `adjective-coordination`; `adjective-agreement`; `agreement-na` | mapped — dedicated (draft); claim-level review open | The expanded `adjective-coordination` page now systematically teaches coordinated attributive adjectives, shared modification, distributive adjective pairs, agreement diagnostics and ambiguity/disambiguation. It distinguishes this from one adjective modifying coordinated nouns and from predicative adjective coordination. Source links are embedded; draft status and independent claim review remain open. |
| 452 | coordinated clauses | coordination; coordinating | mapped — dedicated/embedded | The syntax page gives coordinated clauses and distinguishes them from subordination; conjunction page provides clause-level examples. |
| 453 | coordination and agreement | agreement-sv; agreement-na; agreement-special | mapped — embedded | Subject–verb agreement page explicitly says coordinated subjects usually take plural agreement; nominal agreement page gives mixed-gender coordinated noun phrases. Verify proximity and notional agreement variants. |
| 454 | coordination and punctuation | punctuation; coordinating | mapped — embedded | Punctuation page has a dedicated coordination section and contrasts comma use with and-coordination; the conjunction page notes punctuation-sensitive placement of porém/contudo/todavia. |
| 455 | discourse connectives | discourse-markers; coordinating | mapped — dedicated/embedded | Dedicated discourse-markers page covers então, afinal, aliás and enfim, and distinguishes discourse function from conjunction/temporal use. The conjunction page covers logical connective classes. |

### Section S interim result

- 12 inventory units inspected (444–455).
- **12** have dedicated or plausible embedded candidate owners; **0** remain structurally unmapped.
- Strongest coverage: the five traditional coordination classes, their major conjunctions, clause coordination, agreement of coordinated subjects and discourse connectives.
- Depth checks remain for adjective-phrase coordination, complex NP coordination, proximity/notional agreement and punctuation across longer coordinated structures.
- Zero partial units in this section means that a plausible structural owner exists for each unit; it does not mean each subtype has passed claim-level review.

**Cumulative structural crosswalk progress:** sections A–S now cover units 1–455. Running totals: **329 dedicated/plausible embedded candidate owners and 126 partial units**. Totals sum to 455 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section T, subordination and clause types (units 456 onward). Map complement, relative, adverbial and non-finite clauses separately; distinguish clause function from connector form and mood selection.

## Inventory section T — Subordination and clause types (units 456–482)

This pass separates clause function (subject, object, predicative, relative, adverbial) from connector form and from mood selection. It also distinguishes published/review candidate owners from pages whose metadata is still status=draft. Draft pages are structurally relevant but are not editorially ready and must not be counted as coverage closure.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 456 | subordinate clauses overview | subordinating; coordination | mapped — dedicated/embedded | Dedicated subordinating-conjunctions page classifies major subordinate relations; syntax overview distinguishes coordination and subordination and explains mood selection is semantic/constructional, not connector-only. |
| 457 | complement clauses | complement-clauses | mapped — dedicated | Dedicated page explains clauses selected by verbs, adjectives or nouns and contrasts indicative, subjunctive and infinitive. |
| 458 | subject clauses | `subject-predicative-clauses` — `syntax-production-3.ts`; supporting: `complement-clauses`, `sentence-basics` | mapped — dedicated (draft); claim-level review open | Added a dedicated subject/predicative clause guide: postverbal and preposed subject completives, infinitival subjects, copular predicatives, `isso` substitution with structural caution, and contrasts with direct-object completives. Sources: four Ciberdúvidas responses and Gulbenkian *Gramática do Português*. Draft only. |
| 459 | object clauses | complement-clauses; verb-complement-types | mapped — embedded | Complement-clause and complement-type pages explicitly cover clauses filling verbal valency and give finite que-clauses and infinitives. |
| 460 | predicative clauses | `subject-predicative-clauses` — `syntax-production-3.ts`; supporting: `complement-clauses`, `ser-estar` | mapped — dedicated (draft); claim-level review open | Added explicit predicative completives after copular predicates, contrasting them with subject completives and direct-object clauses; includes warning about inverse copular order and structural diagnostics. Sources linked in the shared guide. Draft only. |
| 461 | relative clauses overview | relative-pronouns; relative-que; advanced-relatives | mapped — embedded | Relative-pronoun overview and focused pages cover antecedent, syntactic role and prepositional government; advanced-relatives provides wider construction coverage. |
| 462 | restrictive relatives | relative-restrictive | mapped — dedicated | Dedicated page explains restrictive relatives as referent-identifying and contrasts them with explanatory relatives. |
| 463 | non-restrictive relatives | relative-restrictive | mapped — embedded | The same dedicated page explicitly treats explanatory/appositive relatives and punctuation/information-structure contrasts. |
| 464 | free relatives | relative-quem; relative-que | mapped — embedded | The relative-quem page explicitly covers quem quiser-type free relatives and distinguishes them from relatives with an overt nominal antecedent. |
| 465 | causal clauses | causal-clauses | mapped — dedicated | Dedicated page covers causal connectors and the difference between cause and consequence, with mood and information-structure notes. |
| 466 | concessive clauses | concessive-clauses | mapped — dedicated | Dedicated page covers embora and concessive alternatives, with subjunctive selection and contrast against apesar de + NP/infinitive. |
| 467 | conditional clauses | conditional-clauses | mapped — dedicated | Dedicated page distinguishes open, hypothetical and counterfactual conditionals and links to future/imperfect subjunctive forms. |
| 468 | temporal clauses | temporal-clauses | mapped — dedicated | Dedicated page covers temporal connectors and tense/mood selection, including future reference with future subjunctive. |
| 469 | final/purpose clauses | purpose-clauses | mapped — dedicated | Dedicated page explains para + infinitive vs para que + subjunctive, with subject-control distinctions. |
| 470 | consecutive clauses | consecutive-clauses | mapped — dedicated | Dedicated page covers result clauses, including tão/tanto + que, and distinguishes consequence from cause. |
| 471 | comparative clauses | comparative-clauses | mapped — dedicated | Dedicated page explains comparison standards, equality/inequality, elliptical subordinate clauses and correlative quanto mais/menos patterns. |
| 472 | conformative clauses | conformative-clauses | mapped — draft candidate | A dedicated page exists in subordinate-production-4.ts, but metadata says status=draft. It covers conformity to a source, rule, agreement or manner; not publication-ready evidence. |
| 473 | proportional clauses | proportional-clauses | mapped — draft candidate | A dedicated page exists with status=draft; it covers correlated change (à medida que; quanto mais..., mais...). Keep distinct from simple comparison and temporal succession. |
| 474 | modal clauses | modal-clauses | mapped — draft candidate | A dedicated page exists with status=draft and defines modal clauses as manner/how constructions; it explicitly distinguishes this syntactic use from epistemic/deontic modality. |
| 475 | locative clauses | locative-clauses | mapped — draft candidate | A dedicated page exists with status=draft; it treats where/space-domain clauses and their relation to relative onde constructions. |
| 476 | reduced clauses overview | reduced-clauses | mapped — draft candidate | A dedicated page exists with status=draft and defines reduced clauses as dependent non-finite predications, not merely short clauses. |
| 477 | infinitival reduced clauses | infinitival-reduced-clauses | mapped — draft candidate | A dedicated page exists with status=draft; it covers infinitival dependent predication, personal infinitive and connectors such as para, de, sem, antes de, depois de and ao. |
| 478 | gerundial reduced clauses | gerundial-reduced-clauses | mapped — draft candidate | A dedicated page exists with status=draft; it distinguishes gerundial subordinate clauses from estar + gerund progressive constructions and describes simultaneity, manner and cause. |
| 479 | participial reduced clauses | participial-reduced-clauses | mapped — draft candidate | A dedicated page exists with status=draft; it covers participial dependent predication and temporal/resultative relations. |
| 480 | finite vs non-finite subordination | finite-vs-nonfinite-subordination; infinitive-vs-subjunctive | mapped — dedicated | Dedicated page compares finite and non-finite subordinate constructions, including subject realization and the personal infinitive. |
| 481 | clause mood selection | indicative-vs-subjunctive; subjunctive-triggers; subjunctive-logic; subjunctive-not | mapped — dedicated/embedded | The mood cluster explains assertion/non-assertion, trigger logic, negative predicates and the choice between indicative, subjunctive and infinitive. |
| 482 | subordinate-clause punctuation | subordinate-clause-punctuation; punctuation | mapped — dedicated | Dedicated page explains punctuation as a function of clause position, syntactic role and information structure; general punctuation page supplies the broader system. |

### Section T interim result

- 27 inventory units inspected (456–482).
- **25** have dedicated or plausible embedded candidate owners; **2** remain partial.
- The 25 candidates include **8 draft-status pages** (conformative, proportional, modal, locative and reduced-clause cluster). They are mapped structurally but are not publication-ready or editorial closure.
- Partial areas: subject clauses and predicative clauses.
- The comparative-clauses page exists as a dedicated owner; claim-level review should still verify its treatment of correlative and elliptical comparative clauses.
- Do not collapse finite/non-finite subordination into mood selection; the personal infinitive gives Portuguese a distinct non-finite strategy.

**Cumulative structural crosswalk progress:** sections A–T now cover units 1–482. Running totals: **354 dedicated/plausible embedded candidate owners and 128 partial units**. Totals sum to 482 inspected units and remain structural dispositions, not claim-level closure. Eight of the new candidate owners are draft-status pages.

**Next sequence:** section U, relative constructions (units 483–494). Verify antecedent selection, preposition placement, pied-piping vs any accepted stranded-preposition patterns, relative mood and punctuation separately.

## Inventory section U — Relative constructions (units 483–494)

The repository has dedicated pages for the principal relative forms and a broader advanced-relatives synthesis. The audit checks the form, antecedent, syntactic role and prepositional frame separately; it does not assume that a page about relative que automatically covers every relative construction.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 483 | relative que | relative-que; advanced-relatives | mapped — dedicated | Dedicated page explains que as subject, direct object and prepositional relative element, with role-based examples and contrast against Ukrainian relative forms. |
| 484 | relative quem | relative-quem; advanced-relatives | mapped — dedicated | Dedicated page covers human antecedents, preposition + quem and free-relative use without an overt antecedent. |
| 485 | relative o qual | relative-o-qual; advanced-relatives | mapped — dedicated | Dedicated page covers gender/number agreement, disambiguation, prepositional frames and explanatory relatives; it distinguishes o qual from a merely “more formal que”. |
| 486 | relative cujo | relative-cujo; advanced-relatives | mapped — dedicated | Dedicated page covers possessive relative forms and agreement with the following noun, including the absence of a definite article after cujo. |
| 487 | relative onde | relative-onde; locative-clauses | mapped — dedicated/embedded | Dedicated page explains locative antecedents and contrasts onde with em que / no qual; draft locative-clause page adds non-antecedent spatial clauses. |
| 488 | relative o que | advanced-relatives; relative-que; relative-quem | mapped — embedded | Advanced-relatives explicitly includes o que; relative-quem and future-subjunctive pages provide free-relative examples such as quem/o que/onde with future reference. Verify the full syntactic distribution of o que. |
| 489 | preposition + relative | relative-que; relative-quem; relative-o-qual; advanced-relatives | mapped — dedicated/embedded | Focused pages give prep. + que/quem/o qual patterns and examples; the advanced synthesis reinforces that the preposition is selected by the relative-clause predicate. |
| 490 | pied-piping and stranded-preposition alternatives | advanced-relatives; relative-que; relative-quem | mapped — embedded | Advanced-relatives explicitly contrasts formal PT preposition placement before the relative form (de que / sobre o qual) with colloquial PT-BR patterns where the preposition can occur after que. Register and variety must remain explicit; do not present all stranded patterns as neutral formal standard. |
| 491 | restrictive vs explanatory interpretation | relative-restrictive; advanced-relatives | mapped — dedicated | Dedicated page distinguishes referent-identifying relatives from appositive/explanatory relatives and links interpretation to information structure. |
| 492 | relative-clause punctuation | relative-restrictive; punctuation | mapped — dedicated/embedded | Relative-restrictive page treats commas as a structural signal; general punctuation page supplies the wider syntactic system. |
| 493 | antecedent selection | relative-que; relative-quem; relative-o-qual; relative-cujo; relative-onde | mapped — embedded | The focused pages differentiate human, locative, possessive and ambiguous antecedents; o qual is explicitly used to disambiguate multiple possible antecedents. |
| 494 | relative-clause mood | futuro-subjuntivo; subjunctive-triggers; advanced-relatives | mapped — embedded | `futuro-subjuntivo` explicitly includes free relatives with future reference (`quem`, `o que`, `onde`); `subjunctive-triggers` covers non-specific/search antecedents. A full selection matrix across restrictive/explanatory, specific/non-specific, affirmative/negative and temporal contexts remains a depth check. |

### Section U interim result

- 12 inventory units inspected (483–494).
- **11** have dedicated or plausible embedded candidate owners; **1** remains partial.
- Strong coverage: que, quem, o qual, cujo, onde, preposition + relative, formal pied-piping vs colloquial stranded-preposition alternatives, restrictive/explanatory interpretation, punctuation and antecedent diagnostics.
- Partial area: a systematic relative-clause mood-selection framework across antecedent types and relative constructions.
- PT-BR stranded-preposition patterns must be taught with register and variety labels; they are not interchangeable with formal PT-PT pied-piping.

**Cumulative structural crosswalk progress:** sections A–U now cover units 1–494. Running totals: **365 dedicated/plausible embedded candidate owners and 129 partial units**. Totals sum to 494 inspected units and remain structural dispositions, not claim-level closure. The eight draft-status candidate owners from section T remain explicitly draft.

**Next sequence:** section V, passive, impersonal and existential constructions (units 495 onward). Distinguish passive ser, passive se, impersonal se, impersonal haver, agent expression and existential predicates.

## Inventory section V — Passive, impersonal and existential constructions (units 495–510)

This pass keeps eventive passive, passive se, impersonal se, existential predicates and resultative states separate. The repository has several focused pages, but the passive-agent page is narrow and meteorological impersonal predicates remain a likely content gap.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 495 | passive with ser + particípio | ser-passive | mapped — dedicated | Dedicated page explains patient promotion, participle agreement, agent omission and ser + participle examples across number. |
| 496 | passive agent | agent-expression; ser-passive | mapped — dedicated | Dedicated agent-expression page explains por + agent and when the agent is omitted because it is unknown or irrelevant. |
| 497 | por vs other agent expressions | `agent-expression` — `passive.ts`; supporting: `ser-passive`, `prep-por`, `prep-de` | mapped — expanded existing owner (draft); claim-level review open | Expanded the canonical agent guide: agent corresponds to active subject in the passive, `por` is the usual marker and `de` is restricted/context-sensitive; contrasts semantic agent with cause, instrument and adjective complement. Linked Ciberdúvidas and Dúvidário sources. Draft only. |
| 498 | passive se | se-passive; passive-vs-impersonal | mapped — dedicated | Dedicated se-passive page explains patient subject, agreement, transitivity and ser + participle paraphrase. |
| 499 | impersonal se | se-impersonal; impersonal-constructions | mapped — dedicated | Dedicated impersonal-se page explains indefinite agent, third-person singular and intransitive/prepositional environments. |
| 500 | passive vs impersonal diagnostics | passive-vs-impersonal; se-agreement | mapped — dedicated | Dedicated contrast and agreement pages provide diagnostics using patient-subject status, transitivity, prepositional complements and verbal agreement. |
| 501 | impersonal haver | haver; impersonal-constructions | mapped — embedded | Haver page explicitly treats existential há as invariant; impersonal-constructions page includes há + NP and contrasts it with se constructions. |
| 502 | existential há | existential; haver | mapped — dedicated | Dedicated existential page covers há + NP and non-agreement; haver page provides forms and examples. |
| 503 | existential ter in Brazilian usage | existential; ter-haver | mapped — dedicated/embedded | Existential page explicitly gives colloquial PT-BR Tem muita gente aqui and warns not to transfer it automatically to all written contexts. |
| 504 | existir | existential | mapped — embedded | The existential page names há, existe and existem; verify agreement and contrast with impersonal haver in claim-level review. |
| 505 | meteorological predicates | `impersonal-constructions` — `passive.ts`; supporting: `complex-predicates`, `haver` | mapped — expanded existing owner (draft); claim-level review open | Expanded the impersonal guide with weather verbs (`chover`, `nevar`, `trovejar`, `ventar`, `relampejar`), third-person singular, `fazer` and `estar` weather frames, PT-PT/PT-BR progressives, existential `haver`, and figurative personal uses. Linked Ciberdúvidas and IFSul. Draft only. |
| 506 | temporal fazer | impersonal-constructions | mapped — embedded | The impersonal-constructions page explicitly gives Faz dois anos as elapsed-time fazer and identifies temporal uses. |
| 507 | impersonal predicates | impersonal-constructions; se-impersonal | mapped — dedicated/embedded | Dedicated impersonal-constructions page frames haver, temporal fazer and se; se-impersonal page gives additional agentless structures. |
| 508 | é preciso and related constructions | subjunctive-triggers; impersonal-constructions | mapped — embedded | Mood-trigger material includes impersonal/evaluative predicates and é preciso que-type contexts; verify the full family of expressions and agreement/infinitive alternatives. |
| 509 | resultative estar + particípio | estar-participle | mapped — dedicated | Dedicated page explains estar + participle as a resultative/state predicate and distinguishes it from eventive ser passive. |
| 510 | passive vs resultative | ser-passive; estar-participle | mapped — dedicated/embedded | The passive and resultative pages explicitly contrast eventive passive with the state resulting from a prior event, using minimal examples such as foi fechada vs está fechada. |

### Section V interim result

- 16 inventory units inspected (495–510).
- **14** have dedicated or plausible embedded candidate owners; **2** remain partial.
- Strong coverage: ser passive, por-agent expression, passive/impersonal se, diagnostics, impersonal/existential haver, colloquial PT-BR existential ter, existir, temporal fazer, general impersonal predicates and resultative estar + participle.
- Partial areas: a wider comparison of passive-agent expressions beyond por, and a systematic inventory of meteorological predicates.
- Keep the resultative state (estar + participle) distinct from the eventive passive (ser + participle); the surface participle alone does not determine the construction.

**Cumulative structural crosswalk progress:** sections A–V now cover units 1–510. Running totals: **379 dedicated/plausible embedded candidate owners and 131 partial units**. Totals sum to 510 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section W, agreement and concordance (units 511–525). Keep nominal agreement, verbal agreement, predicative agreement, participle agreement and semantic agreement distinct.

## Inventory section W — Agreement and concordance (units 511–525)

The agreement cluster has a general nominal-agreement page, subject–verb agreement, special agreement cases and a separate edge-case page. Supporting owners include se-agreement, nós/a gente, numerals and participle/passive pages. All fifteen units have plausible owners; several rely on embedded coverage and require depth checks.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 511 | nominal agreement overview | agreement-na | mapped — dedicated | The nominal-agreement page explicitly covers adjective, article, demonstrative and possessive agreement with noun gender/number. |
| 512 | noun-adjective agreement | agreement-na; adjective-agreement | mapped — dedicated | Dedicated page gives gender/number patterns, mixed-gender examples and contrast with Ukrainian noun gender. |
| 513 | determiner agreement | agreement-na; articles-definite; determiners | mapped — embedded | The nominal-agreement page explicitly includes articles, demonstratives and possessives; determiner/article pages supply paradigms. |
| 514 | subject-verb agreement | agreement-sv | mapped — dedicated | Dedicated page gives person/number agreement, coordinated subjects, postverbal subjects and common exceptions. |
| 515 | predicative agreement | agreement-na; agreement-edge-cases | mapped — embedded | Nominal agreement page lists predicative agreement in its scope; edge-case page treats agreement in predicate constructions. Check adjective vs participle predicative patterns. |
| 516 | mixed-gender agreement | agreement-na; agreement-edge-cases | mapped — dedicated/embedded | Nominal-agreement page explicitly contrasts masculine plural default with proximity agreement in mixed-gender groups; edge-case page expands the conditions. |
| 517 | coordinated subjects | agreement-sv; agreement-edge-cases | mapped — embedded | Subject–verb page says coordinated subjects usually take plural; edge-case page includes A Ana e o Pedro vivem aqui. |
| 518 | collective nouns | agreement-special; agreement-sv; agreement-edge-cases | mapped — dedicated/embedded | Special agreement page covers a maioria / um grupo and formal vs semantic agreement; edge-case page expands the head-vs-member distinction. |
| 519 | a gente agreement | agreement-sv; nos-a-gente | mapped — dedicated/embedded | Subject–verb and pronoun pages explicitly contrast a gente + 3sg with nós + 1pl, including PT-BR usage. |
| 520 | haver agreement | agreement-sv; haver; existential | mapped — dedicated/embedded | Subject–verb page explicitly warns against plural existential haver (havia problemas, not haviam); haver and existential pages explain the invariant form há. |
| 521 | se agreement | se-agreement; passive-vs-impersonal | mapped — dedicated | Dedicated se-agreement page gives passive agreement and the impersonal singular contrast, with normative and variation notes. |
| 522 | numeral agreement | cardinals; ordinals; agreement-special | mapped — dedicated/embedded | Cardinal page explicitly treats um/uma, dois/duas, hundreds and milhão; ordinal page treats gender/number agreement as adjectival; special-agreement page includes é/são with clock numerals. |
| 523 | participle agreement | agreement-na; ser-passive; participle | mapped — embedded | Nominal-agreement scope includes participles; passive page explicitly agrees the participle with the patient. Verify agreement across compound, passive, adjectival and resultative contexts separately. |
| 524 | semantic vs grammatical agreement | agreement-special; agreement-edge-cases | mapped — dedicated/embedded | Special agreement page contrasts formal and notional agreement with collective nouns; edge-case page explains grammatical head vs semantic members. |
| 525 | agreement in complex noun phrases | agreement-edge-cases; agreement-na | mapped — dedicated/embedded | Edge-case page explicitly identifies the head of groups such as a mãe dos gémeos and warns against agreement with the nearest noun; nominal-agreement page adds coordinated NP patterns. |

### Section W interim result

- 15 inventory units inspected (511–525).
- **15** have dedicated or plausible embedded candidate owners; **0** remain structurally unmapped.
- Strong coverage: nominal and subject–verb agreement, determiners, predicative agreement, mixed gender, coordinated subjects, collective nouns, a gente, existential haver, se, numerals, participles and complex NP heads.
- Depth checks remain for the distribution of predicative adjective/participle agreement, semantic vs formal variants by register/variety, and participle agreement across all construction types.
- Zero partial units means each unit has a plausible structural owner; it does not mean every agreement pattern has passed claim-level review.

**Cumulative structural crosswalk progress:** sections A–W now cover units 1–525. Running totals: **394 dedicated/plausible embedded candidate owners and 131 partial units**. Totals sum to 525 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section X, word formation and derivational morphology (units 526 onward). Distinguish derivation from inflection and productive affix patterns from lexicalised exceptions.

## Inventory section X — Word formation and derivational morphology (units 526–549)

The repository has one general affix/derivation page, dedicated diminutive and augmentative pages, a nominalization page and a dedicated -mente adverb-formation page. Coverage is strongest for prefixation/suffixation and common derivational outputs. Compounding and neologism formation are not represented as systematic topics in the inspected modules.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 526 | derivation vs inflection | word-formation-affixes | mapped — dedicated | The page distinguishes word-class/meaning change from inflection and explicitly warns that a derivational suffix is not freely selectable for every base. |
| 527 | prefixation | word-formation-affixes | mapped — dedicated | Dedicated page explains prefix + base structure and gives negative/reversative examples. |
| 528 | suffixation | word-formation-affixes | mapped — dedicated | Dedicated page explains suffixes that change category or evaluation, with nominal, adjectival and verbal examples. |
| 529 | productive prefixes | word-formation-affixes | mapped — dedicated | The page gives productive in-/im-/i-/ir- and des- patterns, including phonological assimilation and limits. |
| 530 | productive suffixes | word-formation-affixes; mente-formation | mapped — dedicated/embedded | The page covers -ção, -mento, -idade, -ência, -agem, -ável/-ível, -oso, -al, -izar, -ecer and -ificar; mente-formation adds -mente. |
| 531 | negative prefixes | word-formation-affixes | mapped — dedicated | Dedicated table explains in-, im-, i-, ir- and des- with examples and lexicalised exceptions. |
| 532 | evaluative suffixes | diminutives; augmentatives; word-formation-affixes | mapped — dedicated/embedded | Diminutive and augmentative pages treat size and evaluative/pragmatic readings; general affix page links them as separate grammar topics. |
| 533 | diminutives | diminutives | mapped — dedicated | Dedicated page covers -inho/-inha and -zinho/-zinha, diminutive size, affection and context-dependent pragmatic readings. |
| 534 | augmentatives | augmentatives | mapped — dedicated | Dedicated page covers -ão/-ona and -zão/-zona, size, intensity and positive/ironic/negative evaluation. |
| 535 | pejorative/affective derivation | diminutives; augmentatives; word-formation-affixes | mapped — embedded | Evaluative suffix pages include affectionate, ironic and negative readings. A wider inventory of pejorative suffixes beyond the main diminutive/augmentative patterns remains a depth check. |
| 536 | nominalisation | nominalization; word-formation-affixes | mapped — dedicated | Dedicated nominalization page treats the change from event/predicate to noun and explains that argument structure and syntactic organization change with it. |
| 537 | adjectivisation | word-formation-affixes | mapped — embedded | Dedicated affix page gives adjectival outputs -ável/-ível, -oso and -al, with examples and category changes. |
| 538 | verbal derivation | word-formation-affixes | mapped — embedded | Dedicated affix page gives verbal suffixes -izar, -ecer and -ificar and examples; verify productivity restrictions by base class. |
| 539 | adverb formation | mente-formation; adverbs-overview | mapped — dedicated | Dedicated -mente page explains feminine adjective base + -mente, examples and lexical restrictions. |
| 540 | conversion / zero derivation | word-formation-affixes | mapped — embedded | The affix page explicitly contrasts suffixation with conversion (falar → fala), but gives limited diagnostics and category-shift classes. |
| 541 | compounding | `compounding-and-lexical-creation` — `word-formation.ts` | mapped — dedicated (draft); claim-level review open | Dedicated overview now establishes composition types, base combinations, word-class range and productivity limits; it does not imply that every possible compound pattern is productive. |
| 542 | compound nouns | nouns; word-formation-affixes | mapped — dedicated | The canonical `compound-nouns` page defines compound nouns, distinguishes internal structures (including verb-base + noun, noun + noun and noun + adjective), and explains component-sensitive plural formation with examples such as `guarda-chuva`, `segunda-feira`, `obra-prima` and `amor-perfeito`. |
| 543 | compound adjectives | `compounding-and-lexical-creation` — `word-formation.ts` | mapped — dedicated (draft); claim-level review open | Explicit compound-adjective section distinguishes morphological coordination from morphosyntactic coordination and demonstrates gender/number marking with examples. |
| 544 | compound verbs | `compounding-and-lexical-creation` — `word-formation.ts` | mapped — dedicated (draft); claim-level review open | Dedicated section establishes the lexical/syntactic boundary and a cautious, attested example set; further lexical inventory remains outside this guide's scope. |
| 545 | lexicalisation | `compounding-and-lexical-creation` — `word-formation.ts` | mapped — dedicated (draft); claim-level review open | Explicit treatment of lexicalisation and the boundary between a productive pattern and a stored lexical unit; the phenomenon remains gradient, not binary. |
| 546 | productive vs lexicalised derivation | word-formation-affixes | mapped — dedicated | Dedicated page distinguishes productive patterns from fixed lexical outputs and provides explicit counterexamples to free derivation. |
| 547 | neologism formation | `compounding-and-lexical-creation` — `word-formation.ts` | mapped — dedicated (draft); claim-level review open | Includes a cautious neologism taxonomy and an evidence workflow based on dated attestations, dictionaries and corpora; does not label every unfamiliar item a neologism. |
| 548 | derivational semantic shifts | word-formation-affixes; diminutives; augmentatives | mapped — embedded | Examples show reversative vs negative des-, lexicalised in- forms and evaluative shifts in diminutives/augmentatives. A fuller semantic taxonomy remains a depth check. |
| 549 | orthographic effects of derivation | word-formation-affixes; spelling | mapped — embedded | The affix page explicitly explains in- assimilation to im-/i-/ir- and gives spelling patterns; spelling pages supply broader orthographic context. |

### Section X interim result

- 24 inventory units inspected (526–549).
- **19** have dedicated or plausible embedded candidate owners; **5** remain partial.
- Strongest coverage: derivation vs inflection, prefixation/suffixation, negative prefixes, productive affixes, evaluative suffixes, diminutives/augmentatives, nominalization, adjectival/verbal derivation, -mente adverbs, conversion, lexicalisation and orthographic assimilation.
- Partial areas: compounding as a process, compound nouns, compound adjectives, compound verbs and neologism formation.
- Do not treat a productive suffix list as evidence of compound formation; the morphological processes require separate coverage and diagnostics.

**Cumulative structural crosswalk progress:** sections A–X now cover units 1–549. Running totals: **413 dedicated/plausible embedded candidate owners and 136 partial units**. Totals sum to 549 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section Y, phonetics, phonology and pronunciation (units 550 onward). Separate phonetic implementation, phonological contrast, allophony, syllable/stress, prosody and regional variation.

## Inventory section Y — Phonetics, phonology and pronunciation (units 550–583)

The dedicated phonetics module contains five broad pages: overview, vowels, nasal vowels/diphthongs, consonants and stress. The reading-rules and regional modules add orthographic correspondences and selected regional pronunciation. This is a useful foundation, but it does not amount to a complete phonological inventory or a connected-speech/prosody curriculum.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 550 | phonetics vs phonology | phonetics-overview | mapped — dedicated | Overview explicitly distinguishes phonology as a system of contrasts from phonetics as sound realization and separates grapheme, phoneme and phonetic output. |
| 551 | phoneme vs allophone | `phonological-system` | mapped — dedicated (draft) | Added phoneme/allophone distinction, minimal-pair and distribution diagnostics. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 552 | vowel system | vowels-phonetics | mapped — dedicated | Dedicated page covers the five vowel letters and the contrastive quality of stressed vowels, with regional realization notes. A full phonemic chart and distribution still need claim-level validation. |
| 553 | open vs closed e/o | vowels-phonetics | mapped — dedicated | Dedicated page contrasts /e/–/ɛ/ and /o/–/ɔ/, links acute/circumflex spelling to vowel quality and gives lexical examples. |
| 554 | unstressed-vowel reduction | vowels-phonetics; phonetics-overview | mapped — dedicated/embedded | Vowels page explicitly contrasts stronger PT-PT reduction with more position- and region-dependent PT-BR realization. The reduction patterns need a fuller environment-by-environment inventory. |
| 555 | nasal vowels | nasal-vowels | mapped — dedicated | Dedicated page explains nasal resonance as part of syllable structure and gives ã/õ and V+m/n contexts, with PT-BR/PT-PT notes. |
| 556 | nasal diphthongs | nasal-vowels | mapped — dedicated | The dedicated nasal-vowel page explicitly includes nasal diphthongs and final patterns such as -am/-em/-ão. Verify the complete inventory and phonetic variation. |
| 557 | oral diphthongs | `vowel-glide-sequences` | mapped — dedicated (draft) | Added oral diphthong analysis and distinction between syllabic vowels and glides. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 558 | triphthongs | `vowel-glide-sequences` | mapped — dedicated (draft) | Added triphthong/glide-sequence analysis and distinction from hiatus. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 559 | semivowels/glides | `vowel-glide-sequences` | mapped — dedicated (draft) | Added explicit glide/semivowel category and syllabic distribution. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 560 | consonant system | `phonological-system` | mapped — dedicated (draft) | Added a systematic consonant classification framework by place, manner and voicing, with variety cautions. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 561 | r/rr | consonants-phonetics; reading-rules | mapped — dedicated/embedded | Dedicated consonant page explains positional r/rr patterns and warns against mapping strong r to Ukrainian rolled р; reading rules add orthographic contexts. |
| 562 | s and positional variants | consonants-phonetics | mapped — dedicated | Dedicated page identifies positional s patterns and the PT-BR/PT-PT variation in final s and s before consonants. |
| 563 | x | consonants-phonetics; reading-rules | mapped — dedicated/embedded | Dedicated consonant page explains that x has multiple realizations and requires lexical/positional analysis; reading rules provide grapheme contexts. |
| 564 | lh/nh/ch | consonants-phonetics; reading-rules | mapped — dedicated | Dedicated page explains the major digraphs with examples and Ukrainian contrast. |
| 565 | c/ç | reading-rules | mapped — embedded | Reading-rules page covers c/ç and related c/qu contexts; a phonological contrast inventory and conditioning environment remain a depth check. |
| 566 | g/j | reading-rules | mapped — embedded | Reading-rules page covers hard/soft g and j contexts; verify full allophonic/phonemic distribution. |
| 567 | b/v | reading-rules | mapped — embedded | Reading-rules page covers the b/v spelling contrast and warns against assuming Ukrainian letter-to-sound equivalence; production detail remains a depth check. |
| 568 | syllable structure | `syllable-structure` | mapped — dedicated (draft) | Added onset, nucleus, coda, phonotactic patterns and syllable diagnostics. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 569 | syllabification | `syllable-structure` | mapped — dedicated (draft) | Added a syllabification workflow and separated phonological syllables from orthographic line division. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 570 | stress | stress-phonology | mapped — dedicated | Dedicated page separates phonetic stress from written diacritics and gives the oxítona/paroxítona/proparoxítona classes. |
| 571 | word stress patterns | stress-phonology; stress; diacritics | mapped — dedicated/embedded | Stress page gives the major word-stress classes; spelling pages provide the accentuation rules and diacritic patterns. |
| 572 | prosody | `prosody-intonation-rhythm` | mapped — dedicated (draft) | Added prosodic phrasing, prominence, boundary and discourse-function framework. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 573 | intonation | `prosody-intonation-rhythm` | mapped — dedicated (draft) | Added intonation analysis linked to syntax, focus and interactional context. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 574 | rhythm | `prosody-intonation-rhythm` | mapped — dedicated (draft) | Added rhythm as timing/phrasing system and cautions against universal PT-BR/PT-PT generalisations. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 575 | connected speech | `connected-speech-processes` | mapped — dedicated (draft) | Added running-speech process framework and separated phonetic linking from clitic syntax. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 576 | reduction and deletion in connected speech | `connected-speech-processes` | mapped — dedicated (draft) | Added reduction/deletion processes and conditioning by context, rate and variety. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 577 | elision | `connected-speech-processes` | mapped — dedicated (draft) | Added phonetic elision as distinct from orthographic/morphosyntactic contractions. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 578 | linking phenomena where relevant | `connected-speech-processes` | mapped — dedicated (draft) | Added linking and resyllabification across word boundaries. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 579 | IPA transcription | `ipa-pronunciation-workflow` | mapped — dedicated (draft) | Added broad/narrow IPA transcription distinction and learner transcription procedure. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 580 | pronunciation lookup methodology | `ipa-pronunciation-workflow` | mapped — dedicated (draft) | Added a dictionary/audio lookup workflow with variety selection and IPA interpretation. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 581 | pronunciation of unfamiliar words | `ipa-pronunciation-workflow` | mapped — dedicated (draft) | Added a repeatable unfamiliar-word decoding workflow with morphology, stress, variety and audio checks. Draft requires phonetics specialist review, variety-labelled source/audio verification and editorial QA before publication. |
| 582 | PT-BR vs PT-PT pronunciation | phonetics-overview; vowels-phonetics; consonants-phonetics; regional | mapped — embedded | Phonetics pages explicitly compare vowel reduction, strong r and final s; regional pages add selected pronunciation variation. |
| 583 | regional pronunciation variation | pronunciation-variation (draft); regional; phonetics-overview; consonants-phonetics | partial | The canonical draft links the AD-CLUP numbered sample index, phenomenon atlas and per-sample WAV/transcription documentation, plus CORAA NURC-SP, the Braga sociolinguistic corpus, PORTULAN Spoken Portuguese and PALMA. Primary public transcripts confirm 14 exact phrase-level IJA stimuli: #1/#14/#20 in sample 63 (Leça da Palmeira, Porto), #2/#11 in sample 20 (Marinha Grande, Leiria), #3 in sample 139 (Santa Maria da Feira, Aveiro), #5 in sample 65 (Ribeira Brava), #8/#19 in sample 23 (Sé, Porto), #12 in sample 92 (Castelo, Lisboa), #13 in sample 37 (Cinfães, Viseu), #15 in sample 76 (Vitória, Porto), and #18 in sample 93 (Mangualde, Viseu). Candidate #4 in sample 121 remains rejected as a near-match only. One-word stimuli #17 (`livros`) and #16 (`porque`) remain ambiguous, not unique mappings. Five stimuli (#4, #6, #7, #9, #10) lack exact phrase-level mappings; all audio timecodes are unresolved. The live index has 69 public entries across 17 locality labels (Porto 18, Braga 10, Viseu/Aveiro 6 each; mainland 63, islands 6), while the primary CLUP informants page explicitly states 141 total and 69 public but its Table 4 inconsistently labels the geographic subtotal N=71 (Table 3 and introduction state 69). Do not treat 71 as a verified count. The archive warns that some samples are read testimonies and locality precision varies. Retain Partial until remaining stimulus IDs/timecodes and speaker/region/context metadata are mapped and specialist review is complete. |

### Section Y interim result

- 34 inventory units inspected (550–583).
- **17** have dedicated or plausible embedded candidate owners; **17** remain partial.
- Strongest coverage: vowel quality/open vs closed e/o, broad unstressed-vowel reduction, nasal vowels/diphthongs, selected consonant contrasts (r/rr, s, x, lh/nh/ch), orthographic correspondences c/ç, g/j, b/v, lexical stress classes and selected PT-BR/PT-PT/regional differences.
- Partial areas: phoneme/allophone diagnostics, oral diphthongs, triphthongs, glides, full consonant system, syllable structure/syllabification, phrase-level prosody, intonation, rhythm, connected speech, elision/linking, IPA transcription, lookup methodology and unfamiliar-word decoding.
- Do not conflate grapheme-to-sound reading rules with a full phonemic/allophonic system; likewise, morphosyntactic contraction is not the same as phonetic elision or connected-speech linking.

**Cumulative structural crosswalk progress:** sections A–Y now cover units 1–583. Running totals: **430 dedicated/plausible embedded candidate owners and 153 partial units**. Totals sum to 583 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section Z, orthography and punctuation (units 584–615). Separate grapheme conventions, accentuation, punctuation marks, syntactic functions and variety-specific spelling.

## Inventory section Z — Orthography and punctuation (units 584–615)

The orthography cluster has focused pages for alphabet, reading rules, stress, diacritics, homograph accents, capitalization, punctuation and PT-BR/PT-PT spelling. Two additional high-depth pages (advanced accentuation and hyphenation) exist with status=draft. The punctuation page is more selective than its broad title suggests: it covers syntactic punctuation, but not every punctuation mark in the inventory.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 584 | Portuguese alphabet | alphabet | mapped — dedicated | Dedicated alphabet page explains Latin letters, digraphs and the distinction between letter name and sound realization. |
| 585 | letter names | alphabet | mapped — embedded | Alphabet page explicitly treats letter names and graphemes; verify a complete name-by-name reference table. |
| 586 | grapheme-sound correspondences | reading-rules; alphabet | mapped — dedicated | Dedicated reading-rules page explains position-conditioned c/g and other grapheme-to-sound correspondences, while warning that spelling is not a universal phonetic transcription. |
| 587 | reading rules | reading-rules | mapped — dedicated | Dedicated page provides contextual rules for c/g, r/rr, x and other high-frequency graphemes. |
| 588 | accentuation | stress; diacritics; accentuation-advanced | mapped — dedicated/draft | Published stress and diacritics pages explain graphic accent vs lexical stress; accentuation-advanced provides a wider draft-status treatment. |
| 589 | oxytone/paroxytone/proparoxytone patterns | stress; stress-phonology; accentuation-advanced | mapped — dedicated/embedded | Stress pages explicitly name oxítona, paroxítona and proparoxítona; advanced accentuation expands the rules but remains draft. |
| 590 | acute accent | diacritics; stress | mapped — dedicated | Diacritics page explains acute accent use and contrasts it with circumflex and tilde. |
| 591 | circumflex | diacritics; vowels-phonetics | mapped — dedicated | Diacritics and vowel pages explain â/ê/ô and their relation to closed vowel quality and stress. |
| 592 | grave accent | crase; crase-rules; diacritics | mapped — embedded | Crase pages explain the grave accent in à and the morphosyntactic contraction behind it; it is not a lexical stress mark. |
| 593 | tilde | diacritics; nasal-vowels | mapped — dedicated/embedded | Diacritics and nasal-vowel pages explain ã/õ and nasalization, including the difference from an ordinary stress accent. |
| 594 | cedilla | reading-rules | mapped — embedded | Reading-rules page covers c/ç and the soft-s value before a/o/u; a separate typography/usage inventory is a depth check. |
| 595 | distinctive accents | homograph-accents; diacritics | mapped — dedicated | Dedicated page explains orthographic distinctions such as pôr vs por and warns that not every homograph pair receives a diacritic. |
| 596 | capitalisation | capitalization | mapped — dedicated | Dedicated page covers upper/lowercase choices in sentence beginnings, proper names, geographic and institutional names, and editorial conventions. |
| 597 | punctuation overview | punctuation | mapped — dedicated | Dedicated punctuation page frames punctuation as a syntactic, structural and partly prosodic system rather than a list of pause positions. |
| 598 | comma | punctuation | mapped — dedicated | Punctuation page gives coordination, subordination and restrictive/explanatory relative-clause comma examples and warns against pause-only comma placement. |
| 599 | semicolon | punctuation | mapped — embedded | The punctuation page groups semicolon with stronger internal boundaries and explains its relation to clauses that already contain commas; a full independent usage taxonomy remains a depth check. |
| 600 | colon | punctuation | mapped — embedded | The page explains colon for explanation/introduction and gives examples; check enumeration, quotation and discourse uses in claim-level review. |
| 601 | dash | `punctuation` | mapped — dedicated (expanded existing page) | Expanded punctuation owner with dialogue dash, parenthetical/emphatic dash and hyphen distinction. Source/claim and editorial review remain required before publication closure. |
| 602 | quotation marks | `punctuation` | mapped — dedicated (expanded existing page) | Added quote functions, nested quotations, dialogue examples and quote typography guidance. Source/claim and editorial review remain required before publication closure. |
| 603 | parentheses and brackets | `punctuation` | mapped — dedicated (expanded existing page) | Added parentheses vs square brackets, insertion/editorial uses and examples. Source/claim and editorial review remain required before publication closure. |
| 604 | question mark and exclamation mark | `punctuation` | mapped — dedicated (expanded existing page) | Added question/exclamation mark scope, direct vs indirect question distinction and examples. Source/claim and editorial review remain required before publication closure. |
| 605 | ellipsis points / reticências | `punctuation` | mapped — dedicated (expanded existing page) | Added reticências for hesitation, interruption, trailing-off and omission in quotation. Source/claim and editorial review remain required before publication closure. |
| 606 | punctuation with coordination | punctuation; coordination; coordinating | mapped — dedicated/embedded | Punctuation page has a coordination section with comma/no-comma examples; conjunction and syntax pages supply the structural distinction. |
| 607 | punctuation with subordination | subordinate-clause-punctuation; punctuation | mapped — dedicated | Dedicated subordinate-clause-punctuation page explains clause position, syntactic role and information structure in punctuation choices. |
| 608 | punctuation with relative clauses | relative-restrictive; punctuation | mapped — dedicated/embedded | Relative-restrictive page explains comma-based restrictive vs explanatory interpretation; punctuation page supplies the broader rule. |
| 609 | punctuation and information structure | `punctuation` | mapped — dedicated (expanded existing page) | Added explicit links between punctuation, topicalization, focus, dislocation and prosodic grouping. Source/claim and editorial review remain required before publication closure. |
| 610 | punctuation and direct speech | `punctuation` | mapped — dedicated (expanded existing page) | Added dialogue punctuation frames, quote/dash conventions and speaker-attribution examples. Source/claim and editorial review remain required before publication closure. |
| 611 | hyphenation | hyphenation | mapped — draft candidate | A dedicated high-depth hyphenation page exists but has status=draft; it covers hyphen use in compounds, prefixation and clitic placement after AO90. |
| 612 | word division | `punctuation` | mapped — dedicated (expanded existing page) | Added line-end word division and distinguished orthographic hyphenation from phonological syllabification. Source/claim and editorial review remain required before publication closure. |
| 613 | compound spelling | hyphenation; acordo-ortografico | mapped — draft candidate | Draft hyphenation page distinguishes compounds written with/without hyphen and links this to AO90; publication status remains draft. |
| 614 | Acordo Ortográfico | acordo-ortografico | mapped — dedicated | Dedicated page explains AO90, silent consonants, accentuation, hyphenation and the continued existence of PT-BR/PT-PT variants. |
| 615 | PT-BR vs PT-PT spelling variants | spelling-br-pt; acordo-ortografico | mapped — dedicated | Dedicated regional spelling page gives variant pairs such as facto/fato and receção/recepção and distinguishes them from universal rules. |

### Section Z interim result

- 32 inventory units inspected (584–615).
- **26** have dedicated or plausible embedded candidate owners; **6** remain partial.
- The 26 candidates include **2 draft-status pages** (advanced accentuation and hyphenation). They are structural candidates, not publication-ready closure.
- Strongest coverage: alphabet/letter names, grapheme-sound rules, stress and accentuation, acute/circumflex/grave/tilde/cedilla, distinctive accents, capitalization, core punctuation, coordination/subordination/relative punctuation, AO90 and regional spelling variants.
- Partial areas: quotation marks, parentheses/brackets, question/exclamation mark conventions, ellipsis points, direct-speech punctuation and word division.
- The punctuation page is a strong syntax-oriented overview, but its title must not be read as evidence that every punctuation mark has a dedicated explanation.

**Cumulative structural crosswalk progress:** sections A–Z now cover units 1–615. Running totals: **456 dedicated/plausible embedded candidate owners and 159 partial units**. Totals sum to 615 inspected units and remain structural dispositions, not claim-level closure. Two candidate owners in this section remain draft.

**Next sequence:** section AA, semantics and interpretation (units 616 onward). Keep lexical meaning, grammatical meaning, aspectual/event meaning, modality, scope, presupposition and pragmatic inference distinct.

## Inventory section AA — Semantics and interpretation (units 616–648)

The repository has focused pages for aspect, modality, reference, genericity, quantification and scope. These are useful conceptual anchors, but the inventory's event-structure classes and ambiguity taxonomy are more detailed than the current semantic cluster. This pass separates a broad owner from the specific semantic claim it can support.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 616 | lexical vs grammatical meaning | `lexical-vs-grammatical-meaning` | mapped — dedicated (draft) | Added a dedicated contrast between lexeme-level content and grammatical meanings expressed by inflection/construction. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 617 | tense meaning | tense-aspect; tenses cluster | mapped — dedicated/embedded | Tense-aspect page distinguishes temporal location from event-internal aspect; individual tense pages illustrate temporal reference and discourse interpretation. |
| 618 | aspect | aspect-overview; tense-aspect | mapped — dedicated | Dedicated aspect overview distinguishes completion, duration, repetition and phase from grammatical tense and contrasts Portuguese with Ukrainian aspect. |
| 619 | lexical aspect | `lexical-aspect-classes` | mapped — dedicated (draft) | Added a dedicated aspect-class model with state/activity/accomplishment/achievement contrasts and diagnostics. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 620 | event structure | `event-structure` | mapped — dedicated (draft) | Added a unified event-structure draft covering process, culmination, transition and result state. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 621 | states | `lexical-aspect-classes` | mapped — dedicated (draft) | Added explicit state predicates and diagnostics against dynamic event classes. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 622 | activities | `lexical-aspect-classes` | mapped — dedicated (draft) | Added activity predicates with dynamicity, duration and atelicity diagnostics. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 623 | accomplishments | `lexical-aspect-classes` | mapped — dedicated (draft) | Added accomplishments as durative processes with natural endpoints and examples. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 624 | achievements | `lexical-aspect-classes` | mapped — dedicated (draft) | Added achievements as near-punctual transitions with endpoint/result contrasts. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 625 | habituality | aspect-overview; preterito-imperfeito; adverbs | mapped — embedded | Aspect overview explicitly lists habit/state readings under the imperfect and gives a habitual past example; tense pages expand the imperfect's habitual and background uses. |
| 626 | iteration | aspect-overview; voltar-a; ja-ainda | mapped — embedded | Aspect overview lists repetition; voltar a + infinitive explicitly marks repetition/resumption, while adverbs can mark recurrence. |
| 627 | inception | aspect-overview; comecar-a | mapped — dedicated/embedded | Dedicated começar a page gives inchoative meaning; aspect overview places it in the phase system. |
| 628 | continuation | `continuation-termination` | mapped — dedicated (draft) | Added a focused contrast of continuar a, seguir a and continuation vs progressive readings. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 629 | termination | `continuation-termination` | mapped — dedicated (draft) | Added a focused contrast of deixar de, parar de, terminar de and recent-past acabar de. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 630 | resultative meaning | estar-participle; ser-passive; aspect-overview | mapped — dedicated/embedded | Dedicated estar + participle page explains resultative state and contrasts it with eventive passive; aspect overview gives result/result-state framing. |
| 631 | modality | modality-overview | mapped — dedicated | Dedicated overview defines modality and covers possibility, necessity, permission, inference and volition through modal verbs and subjunctive constructions. |
| 632 | possibility | modality-overview; poder-dever-querer | mapped — embedded | Modal overview and modal-verb page distinguish ability, permission and epistemic possibility readings of poder. |
| 633 | necessity | modality-overview; ter-de; poder-dever-querer | mapped — embedded | Dedicated modality page covers dever, ter de/que and necessity; phase/impersonal pages add é preciso-type constructions. |
| 634 | permission | modality-overview; poder-dever-querer | mapped — embedded | Modal overview explicitly includes permission and gives Posso entrar?; modal-verb page provides the core poder paradigm. |
| 635 | volition | modality-overview; subjunctive-triggers; poder-dever-querer | mapped — embedded | Modality page covers querer + infinitive/que + subjunctive and distinguishes control of one's own action from desire for another participant's action. |
| 636 | evidential/epistemic interpretation | modality-overview; futuro; condicional | mapped — embedded | `modality-overview` explicitly identifies epistemic possibility (`poder + infinitivo`) and gives `Ele pode estar em casa`; future/conditional readings provide additional inference resources. Evidential source types and inference-strength contrasts remain depth checks. |
| 637 | definiteness | reference-overview; articles-definite; articles-indefinite | mapped — dedicated/embedded | Reference overview defines identifiability and situational/previously introduced reference; article pages teach definite/indefinite forms. |
| 638 | specificity | reference-overview; scope-and-reference | mapped — dedicated | Reference overview explicitly distinguishes specificity from definiteness and gives specific/non-specific interpretations of um. |
| 639 | genericity | generic-reference; generic-reference-articles | mapped — dedicated | Dedicated generic-reference page explains class-level reference through plural definite, bare plural and generic singular patterns. |
| 640 | deixis | reference-overview; demonstratives | mapped — dedicated/embedded | Reference overview defines deixis and points to este/esse/aquele; demonstrative page gives the forms and spatial/discourse contrasts. |
| 641 | anaphora | reference-overview; cohesion-reference | mapped — dedicated/embedded | Reference overview explains anaphoric definiteness; cohesion-reference page treats pronouns, repetition and lexical chains that maintain a discourse referent. |
| 642 | cataphora | `anaphora-cataphora` | mapped — dedicated (expanded existing page) | Expanded the existing anaphora/cataphora page with forward-reference diagnostics, corerefential vs associative distinctions and examples. Source/claim and editorial review remain required before publication closure. |
| 643 | quantification | quantifiers-overview; indefinites; cardinals | mapped — dedicated | Dedicated quantifier overview covers todo, cada, algum, nenhum, qualquer, muito/pouco and distributive/collective readings. |
| 644 | scope | scope-and-reference; adverb-position; negation pages | mapped — dedicated/embedded | Scope-and-reference page treats quantifier scope; adverb-position gives só scope contrasts; negation pages supply negative operator interactions. A unified scope framework remains a depth check. |
| 645 | semantic ambiguity | `ambiguity-diagnostics` | mapped — dedicated (draft) | Added semantic ambiguity categories and a paraphrase/context procedure for interpretation. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 646 | structural ambiguity | `ambiguity-diagnostics` | mapped — dedicated (draft) | Added structural ambiguity/attachment diagnostics with competing readings and parse-oriented tests. Draft requires source/claim verification, specialist review and editorial QA before publication. |
| 647 | lexical ambiguity | verb-meaning-alternations; false-friends | mapped — embedded | `false-friends` explicitly teaches context-dependent lexical ambiguity/polysemy with examples such as `pasta` (multiple senses) and `eventualmente` (context-sensitive interpretation), and warns against automatic one-to-one translation. A general homonymy-vs-polysemy taxonomy and systematic disambiguation procedure remain depth checks. |
| 648 | semantic contrasts that affect grammar choice | ser-estar; perfeito-vs-imperfeito; indicative-vs-subjunctive; verb-meaning-alternations; reference-overview | mapped — embedded | Multiple focused pages explicitly connect meaning to grammar choice: aspect/tense, mood, valency frame, ser/estar and reference/determiner selection. A cross-topic semantic decision map remains a depth check. |

### Section AA interim result

- 33 inventory units inspected (616–648).
- **19** have dedicated or plausible embedded candidate owners; **14** remain partial.
- Strongest coverage: tense/aspect distinction, habituality, iteration, inception, resultative meaning, modality (possibility/necessity/permission/volition), definiteness, specificity, genericity, deixis, anaphora, quantification, scope and semantic contrasts that drive grammar selection.
- Partial areas: lexical vs grammatical meaning, lexical aspect classes/event structure, states/activities/accomplishments/achievements, continuation/termination, evidential interpretation, cataphora and semantic/structural/lexical ambiguity.
- Do not treat a broad aspect overview as evidence that the four lexical aspect classes are taught; likewise, local polysemy examples do not establish a general ambiguity taxonomy.

**Cumulative structural crosswalk progress:** sections A–AA now cover units 1–648. Running totals: **475 dedicated/plausible embedded candidate owners and 173 partial units**. Totals sum to 648 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section AB, pragmatics (units 649 onward). Separate illocutionary acts, interpersonal force, politeness strategies, register, conversational sequencing and discourse markers.

## Inventory section AB — Pragmatics (units 649–674)

The repository has a compact but useful pragmatics cluster: overview, speech acts, politeness, pragmatic particles and register/directness, supported by imperative, modal, negation, address-form and discourse pages. This is strongest for requests, indirectness, politeness, address and contextual interpretation. Specific interactional acts such as offers, refusal, confirmation and agreement/disagreement are less explicit.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 649 | pragmatics overview | pragmatics-overview | mapped — dedicated | Dedicated page distinguishes sentence form from communicative action and explains how context, relationship and situation alter interpretation. |
| 650 | speech acts | speech-acts; pragmatics-overview | mapped — dedicated | Dedicated page frames requests, advice and invitations as speech acts and explains that one grammatical form can realize different actions. |
| 651 | requests | speech-acts; politeness | mapped — dedicated | Speech-acts page gives imperative, poder-question and conditional request strategies with different directness levels; politeness page expands social context. |
| 652 | commands | speech-acts; imperative-affirmative; imperative-negative | mapped — dedicated/embedded | Speech-acts page treats imperatives as commands/instructions/invitations; imperative pages supply affirmative/negative forms and clitic placement. |
| 653 | advice | speech-acts; poder-dever-querer; condicional | mapped — embedded | Speech-acts page explicitly treats dever + infinitive as advice rather than obligation; modal pages provide form and meaning. |
| 654 | offers | `offers` | mapped — dedicated (draft) | Added a dedicated draft for offers: speaker-offered action, offer to the addressee, offered item, and distinction from requests/invitations. Draft requires source/claim review, variety/register verification and editorial QA before publication. |
| 655 | invitations | speech-acts; imperative-affirmative | mapped — embedded | Speech-acts page explicitly gives vamos + infinitive and imperative as invitation strategies. |
| 656 | permission | modality-overview; poder-dever-querer; politeness | mapped — embedded | Modal pages distinguish poder as permission; politeness page shows indirect questions and social context. Verify granting/refusing permission as interactional sequences. |
| 657 | prohibition | imperative-negative; negation-nao; poder-dever-querer | mapped — embedded | Negative imperative page gives direct prohibitions; modal and negation pages provide related forms. Distinguish prohibition from ordinary negative statements. |
| 658 | agreement and disagreement | `agreement-disagreement` | mapped — dedicated (draft) | Added a dedicated draft for agreement/disagreement strategies, degrees of commitment, mitigation and response formulas. Draft requires source/claim review, variety/register verification and editorial QA before publication. |
| 659 | correction | pragmatics-overview; discourse-markers | mapped — embedded | Pragmatics overview explicitly treats Não as correction (Não, não foi ontem; foi hoje), not merely truth-functional negation. |
| 660 | confirmation | questions-yesno; modal-particles; discourse-markers | mapped — embedded | The dedicated `question-tags` page teaches confirmation checks through `não é?`, PT-PT verb-repetition tags, `pois não?` and PT-BR `né?`, with context and variety notes; yes/no questions add expected-answer patterns. Broader dialogue sequencing remains a depth check. |
| 661 | refusal | `refusals` | mapped — dedicated (draft) | Added a dedicated draft for refusal strategies, mitigation, explanations, alternatives and direct/formal formulas. Draft requires source/claim review, variety/register verification and editorial QA before publication. |
| 662 | politeness | politeness | mapped — dedicated | Dedicated page treats direct/indirect requests, conditional forms, por favor, titles, address choice and variety-sensitive social conventions. |
| 663 | directness and indirectness | register-and-directness; politeness; speech-acts | mapped — dedicated | Dedicated register/directness page contrasts neutral, conversational and formal formulations; politeness page gives direct vs indirect request examples. |
| 664 | hedging | politeness; register-and-directness; condicional; subjunctive | mapped — embedded | `politeness` explicitly shows conditional forms as softened indirect requests (`Podia ajudar-me?`, `Você poderia me ajudar?`); `register-and-directness` contrasts neutral and formal formulations. Epistemic qualification, approximation and evidential-distance inventories remain depth checks. |
| 665 | social distance | politeness; forms-of-address; tu-voce | mapped — dedicated/embedded | Politeness page explicitly connects address forms and conditional requests to social distance; pronoun pages map tu/você/o senhor. |
| 666 | forms of address | forms-of-address; tu-voce; politeness | mapped — dedicated | Dedicated page treats tu, você, o senhor and a senhora and warns that status varies by region and social situation. |
| 667 | pragmatic particles | modal-particles; discourse-markers | mapped — dedicated | Dedicated page covers já, ainda, mesmo, só and other short items whose interpretation depends on discourse context. |
| 668 | pragmatic uses of tense/mood | condicional; imperative; subjunctive-overview; politeness; speech-acts | mapped — embedded | Conditional forms soften requests; imperative can act as instruction/invitation; subjunctive and modal constructions encode wishes and interpersonal stance. |
| 669 | pragmatic uses of negation | pragmatics-overview; negation-nao | mapped — embedded | `pragmatics-overview` explicitly teaches corrective `Não` (`Não, não foi ontem; foi hoje`), while `negation-nao` supplies sentence and constituent negation. Refusal, mitigation, disagreement and rhetorical negation remain depth checks. |
| 670 | pragmatic uses of diminutives | diminutives; augmentatives; register | mapped — dedicated/embedded | Diminutive and augmentative pages explain affection, closeness, evaluation and context-sensitive positive/ironic/negative readings. |
| 671 | register | register-and-directness; pragmatics-overview | mapped — dedicated | Dedicated page distinguishes neutral, conversational, formal and written formulations and warns against treating register as grammatical correctness. |
| 672 | formality | register-and-directness; politeness; forms-of-address | mapped — embedded | Register and politeness pages give formal vs neutral formulations and regional address choices. |
| 673 | conversational implicature | `conversational-implicature` | mapped — dedicated (draft) | Added a dedicated draft explaining contextual inference, cancellability, scalar implicature and indirect answers. Draft requires source/claim review, variety/register verification and editorial QA before publication. |
| 674 | discourse-sensitive interpretation | pragmatics-overview; information-structure; modal-particles; reference-overview | mapped — dedicated/embedded | Pragmatics, information structure and reference pages explicitly show how context, focus, referent status and particles affect interpretation. |

### Section AB interim result

- 26 inventory units inspected (649–674).
- **19** have dedicated or plausible embedded candidate owners; **7** remain partial.
- Strongest coverage: pragmatic overview, speech acts, requests, commands, advice, invitations, permission/prohibition, correction, politeness, directness/indirectness, social distance, address forms, pragmatic particles, tense/mood uses, diminutives, register/formality and discourse-sensitive interpretation.
- Partial areas: offers, agreement/disagreement, confirmation, refusal, hedging, pragmatic uses of negation and conversational implicature.
- Do not infer that a general speech-act page fully covers each interactional act; offers, confirmation and refusal need their own examples and response sequences.

**Cumulative structural crosswalk progress:** sections A–AB now cover units 1–674. Running totals: **494 dedicated/plausible embedded candidate owners and 180 partial units**. Totals sum to 674 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section AC, discourse and text (units 675–701). Keep discourse cohesion, information structure, text genres, reported speech, direct quotation and paraphrase distinct.

## Inventory section AC — Discourse and text (units 675–701)

The repository has a useful discourse cluster for information structure, cohesion, ellipsis and discourse markers. It also has draft-status direct/indirect speech pages. Coverage is much thinner for text genres and paragraph-level organization; these should not be inferred from a general discourse overview.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 675 | discourse overview | discourse-overview | mapped — dedicated | Dedicated page defines discourse as connected language beyond a sentence and introduces cohesion, reference and discourse organization. |
| 676 | topic/comment | information-structure | mapped — dedicated | Dedicated page distinguishes topic from comment and relates topic placement to discourse context and word order. |
| 677 | theme/rheme | information-structure | mapped — embedded | The information-structure page covers topic/comment and given/new distinctions that overlap with theme/rheme; terminology and theoretical equivalence should be made explicit. |
| 678 | focus | information-structure; emphasis-focus; clefts | mapped — dedicated | Dedicated page distinguishes focus from topic and shows focus through word order, clefts and particles. |
| 679 | given/new information | information-structure; reference-overview | mapped — embedded | Information-structure and reference pages explain new vs previously identifiable referents and how articles/pronouns maintain them. |
| 680 | contrastive focus | information-structure; emphasis-focus; clefts | mapped — dedicated/embedded | Pages give contrastive/corrective focus and syntactic strategies such as clefts and marked position. |
| 681 | anaphoric cohesion | cohesion-reference; reference-overview | mapped — dedicated | Dedicated cohesion page explicitly explains anaphora, pronoun reference and lexical chains. |
| 682 | lexical cohesion | cohesion-reference | mapped — dedicated | Cohesion page treats repetition and synonymic replacement as lexical links between sentences. |
| 683 | textual reference | cohesion-reference; reference-overview | mapped — dedicated | Dedicated pages explain referential chains and how articles/pronouns identify the discourse referent. |
| 684 | ellipsis | ellipsis | mapped — dedicated | Dedicated page treats recoverable omission, coordinated structures, null subjects and short answers as distinct ellipsis environments. |
| 685 | discourse markers | discourse-markers; modal-particles | mapped — dedicated | Dedicated page covers então, afinal, aliás, enfim and related markers, with distinctions between discourse and lexical/temporal functions. |
| 686 | paragraph-level cohesion | `paragraph-cohesion` | mapped — dedicated (draft) | Added paragraph-level topic progression, reference chains, logical transitions and cohesion diagnostics. Draft requires source/claim review and editorial QA before publication. |
| 687 | sequencing | discourse-markers; sequence-of-tenses; discourse-overview | mapped — embedded | Discourse markers include sequencing and transition functions; tense sequencing provides temporal ordering. A full text-level sequencing framework remains a depth check. |
| 688 | narrative discourse | `discourse-modes` | mapped — dedicated (draft) | Added narrative macrostructure, event sequence and viewpoint as a text-sequence model. Draft requires source/claim review and editorial QA before publication. |
| 689 | description | `discourse-modes` | mapped — dedicated (draft) | Added descriptive purpose, attribute selection and descriptive progression. Draft requires source/claim review and editorial QA before publication. |
| 690 | exposition | `discourse-modes` | mapped — dedicated (draft) | Added exposition/explanation structure from phenomenon through cause/process to result. Draft requires source/claim review and editorial QA before publication. |
| 691 | argumentation | `discourse-modes` | mapped — dedicated (draft) | Added argumentative structure with claim, reasons/evidence, counterargument and conclusion. Draft requires source/claim review and editorial QA before publication. |
| 692 | academic/formal prose | `formal-journalistic-prose` | mapped — dedicated (draft) | Added academic/formal prose conventions for claims, evidence, stance and precise procedural language. Draft requires source/claim review and editorial QA before publication. |
| 693 | journalistic prose | `formal-journalistic-prose` | mapped — dedicated (draft) | Added journalistic lead, verified detail, attribution and context structure. Draft requires source/claim review and editorial QA before publication. |
| 694 | spoken discourse | `spoken-discourse` | mapped — dedicated (draft) | Added spoken interaction structure: turn-taking, backchannels, repair and contextually licensed fragments. Draft requires source/claim review and editorial QA before publication. |
| 695 | direct speech | direct-speech | mapped — draft candidate | A dedicated direct-speech page exists in discourse-production.ts, but status=draft. It defines quotation as an independent utterance and gives statement/question examples; punctuation and speaker framing need completion. |
| 696 | indirect speech | indirect-speech | mapped — draft candidate | A dedicated indirect-speech page exists with status=draft; it introduces embedding, pronoun/tense/deictic shifts and indirect questions. |
| 697 | reported speech | indirect-speech; sequence-of-tenses | mapped — draft candidate | The draft indirect-speech page is the likely umbrella owner; it needs broader reported assertions, questions, directives, modality and register coverage before publication. |
| 698 | sequence of tense in reported speech | sequence-of-tenses; indirect-speech | mapped — dedicated/embedded | Dedicated sequence-of-tenses page explains temporal reference in subordinate/reporting contexts; draft indirect-speech page provides reported-speech examples. |
| 699 | deictic shift in reported speech | indirect-speech; reference-overview | mapped — draft candidate | Draft indirect-speech page explicitly says that time/place expressions can shift with the new reference point; no published focused owner was found. |
| 700 | pronoun shift in reported speech | indirect-speech; pronouns | mapped — draft candidate | Draft indirect-speech page identifies person/pronoun changes; pronoun pages supply forms, but the reporting transformation is still draft. |
| 701 | paraphrase and grammatical reformulation | `paraphrase-reformulation` | mapped — dedicated (draft) | Added lexical and grammatical paraphrase operations, including active/passive and verb/nominal recoding. Draft requires source/claim review and editorial QA before publication. |

### Section AC interim result

- 27 inventory units inspected (675–701).
- **19** have dedicated or plausible embedded candidate owners; **8** remain partial.
- The 19 candidates include **6 draft-dependent reported-speech owners** (direct speech, indirect speech, reported speech, deictic shift, pronoun shift and paraphrase/reformulation). They are not publication-ready coverage.
- Strongest published coverage: discourse overview, topic/comment, focus, given/new, contrastive focus, anaphoric/lexical cohesion, textual reference, ellipsis, discourse markers and sequencing.
- Partial areas: paragraph-level cohesion, narrative/description/exposition/argumentation genres, academic/journalistic prose and spoken-discourse organization.
- Do not treat a register page as a genre curriculum; likewise, reported-speech draft pages should not be counted as published content until reviewed and promoted.

**Cumulative structural crosswalk progress:** sections A–AC now cover units 1–701. Running totals: **513 dedicated/plausible embedded candidate owners and 188 partial units**. Totals sum to 701 inspected units and remain structural dispositions, not claim-level closure. Six candidate owners in this section are draft-dependent.

**Next sequence:** section AD, lexical grammar (units 702 onward). Map collocations, idioms, fixed expressions, valency, lexical selection and phraseological patterns separately from general syntax.

## Inventory section AD — Lexical grammar (units 702–718)

The repository has a focused lexical-grammar cluster with a collocations overview, verb–noun collocations, adjective government and false friends. The valency/government cluster supplies fixed prepositional frames; regional/register pages supply variation evidence. The main unresolved area is the broader phraseological system beyond collocations.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 702 | collocations overview | collocations-overview | mapped — dedicated | Dedicated page defines collocations as lexically preferred combinations that grammar alone cannot predict and gives verb–noun, verb–preposition and adjective–noun examples. |
| 703 | verb–noun collocations | verb-noun-collocations; collocations-overview | mapped — dedicated | Dedicated page covers tomar uma decisão, dar um exemplo, prestar atenção, ter acesso and related support-verb patterns. |
| 704 | adjective–noun collocations | collocations-overview | mapped — embedded | Overview explicitly gives forte chuva and grande importância and explains that adjective choice is lexically constrained. |
| 705 | verb–preposition collocations | government-overview; verb-preposition; verb-government-infinitive | mapped — dedicated/embedded | Dedicated government overview explains lexical selection of prepositions; verb-preposition and infinitive-government pages provide frames and examples. |
| 706 | adjective–preposition collocations | adjective-government | mapped — dedicated | Dedicated page covers capaz de, interessado em, responsável por, habituado a and meaning-sensitive alternations. |
| 707 | noun–preposition collocations | collocations-overview; verb-noun-collocations; government-overview | mapped — embedded | Collocations overview gives ter medo de and dar importância a; verb–noun page gives ter acesso a and prestar atenção a. A broader noun-class inventory remains a depth check. |
| 708 | lexicalised constructions | collocations-overview; verb-noun-collocations; word-formation-affixes | mapped — embedded | Collocation pages explain that combinations are lexically fixed and not mechanically generated; word-formation page separately warns about lexicalised derivations. |
| 709 | fixed prepositional frames | government-overview; verb-preposition; adjective-government; verb-government-infinitive | mapped — dedicated/embedded | Verb/adjective government pages explicitly teach preposition + lexical head frames; verb-infinitive government adds infinitival complements. |
| 710 | semantic restrictions on lexical combinations | collocations-overview; verb-meaning-alternations | mapped — embedded | Collocation overview explains natural vs unnatural combinations; valency/meaning-alternation pages connect lexical choice with meaning and argument frame. |
| 711 | support/light verbs | verb-noun-collocations; collocations-overview | mapped — embedded | The dedicated verb–noun page explicitly groups fazer, dar, tomar, ter and prestar with typical nouns; it functions as a practical light/support-verb owner, though a theoretical classification is absent. |
| 712 | multiword expressions | `multiword-expressions` | mapped — dedicated (draft) | Added a taxonomy distinguishing collocations, idioms, lexicalized compounds and routine formulas. Draft requires lexical specialist review and dictionary/corpus evidence before publication closure. |
| 713 | formulaic sequences | `formulaic-sequences` | mapped — dedicated (draft) | Added function-labelled social, discourse and text-organizing formulaic sequences with register/context labels. Draft requires lexical specialist review and dictionary/corpus evidence before publication closure. |
| 714 | false friends for Ukrainian speakers | false-friends | mapped — dedicated | Dedicated page gives context-sensitive false friends with valency and usage notes, including pretender, assistir, eventualmente and pasta. |
| 715 | lexical calques | `lexical-calques` | mapped — dedicated (draft) | Added a transfer-diagnostic framework distinguishing calques, false friends, government errors and collocational interference. Draft requires lexical specialist review and dictionary/corpus evidence before publication closure. |
| 716 | lexical choice constrained by grammar | government-overview; verb-valency-frames; adjective-government; collocations-overview | mapped — dedicated/embedded | Government/valency pages explicitly connect lexical selection to complement type and preposition; collocation page adds lexically preferred word combinations. |
| 717 | lexical variation by register | `lexical-register-variation` | mapped — dedicated (draft) | Added neutral/formal/administrative/academic lexical contrasts and register-selection diagnostics. Draft requires lexical specialist review and dictionary/corpus evidence before publication closure. |
| 718 | lexical variation by region | `lexical-regional-variation` | mapped — dedicated (draft) | Added a region-labelled lexical comparison framework with evidence, meaning, register and internal-variation cautions. Draft requires lexical specialist review and dictionary/corpus evidence before publication closure. |

### Section AD interim result

- 17 inventory units inspected (702–718).
- **14** have dedicated or plausible embedded candidate owners; **3** remain partial.
- Strongest coverage: collocations, verb–noun and adjective–noun patterns, verb/adjective government, fixed prepositional frames, lexicalised constructions, support/light verbs, false friends and register/region-sensitive lexical choice.
- Partial areas: the broader multiword-expression taxonomy, formulaic sequences and an explicit lexical-calque framework.
- The audit distinguishes collocations from idioms/formulaic sequences; a collocation page is not a complete phraseology curriculum.

**Cumulative structural crosswalk progress:** sections A–AD now cover units 1–718. Running totals: **527 dedicated/plausible embedded candidate owners and 191 partial units**. Totals sum to 718 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section AE, variation, standards and registers (units 719–743). Distinguish pluricentric standards from social/register variation and evidence-scoped regional claims.

## Inventory section AE — Variation, standards and registers (units 719–743)

The regional module has a coherent pluricentric framework, focused PT-BR/PT-PT comparison and individual pages for Angola, Mozambique and other Lusophone varieties. It also gives regional address and sentence-type variation. The main limitation is that coverage of social, spoken/written, phonetic, agreement and discourse variation is selective; regional examples must remain evidence-scoped.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 719 | pluricentric Portuguese | pluricentric | mapped — dedicated | Dedicated page defines multiple centres of norm/use and explicitly rejects treating another variety as incorrect merely because it differs from PT-BR or PT-PT. |
| 720 | European Portuguese | pt-br-pt-pt; pluricentric | mapped — dedicated/embedded | Dedicated comparison page provides PT-PT patterns for progressive, clitics, address, existential haver and article use; regional pages add context. |
| 721 | Brazilian Portuguese | pt-br-pt-pt; pluricentric | mapped — dedicated/embedded | Dedicated comparison page provides PT-BR patterns and warns that colloquial and formal usage must not be conflated. |
| 722 | Angolan Portuguese | angola; pluricentric | mapped — dedicated | Dedicated page distinguishes historical written-standard orientation from spoken variation and cautions against treating Angola as “PT-PT in Africa”. |
| 723 | Mozambican Portuguese | mozambique; pluricentric | mapped — dedicated | Dedicated page describes written-standard orientation, spoken variation and contact context while warning against unsupported contact explanations. |
| 724 | other Lusophone varieties | other-lusophone; pluricentric | mapped — dedicated | Dedicated page covers Cape Verde, Guinea-Bissau, São Tomé and Príncipe, and Timor-Leste, distinguishing local Portuguese from creole languages. |
| 725 | standard language vs descriptive variation | pluricentric; pt-br-pt-pt | mapped — dedicated/embedded | Pluricentric page distinguishes standard norms from descriptive usage and explicitly says regional variants are not errors in another norm. |
| 726 | grammaticality vs normative status | pluricentric; pt-br-pt-pt; register-and-directness | mapped — embedded | Regional pages distinguish a form's grammaticality from whether it belongs to a selected standard/register; frequency and register are also named separately. |
| 727 | frequency vs grammaticality | pt-br-pt-pt; progressive-br-pt; clitics-br-pt | mapped — embedded | Regional comparison repeatedly frames differences as frequency/tendency, not mutual prohibition (e.g. progressive and clitic placement). Verify claims with variety-specific sources where categorical. |
| 728 | regional variation | pluricentric; pt-br-pt-pt; angola; mozambique; other-lusophone | mapped — dedicated | Regional overview and focused country pages establish a multi-centre map and explicitly avoid a single “African Portuguese” generalization. |
| 729 | social variation | `sociolinguistic-variation` | mapped — dedicated (draft) | Socially conditioned lexical/grammatical variation is now organised in a dedicated framework with profile/context cautions. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 730 | register variation | register-and-directness; politeness; pluricentric | mapped — dedicated/embedded | Dedicated register/directness page contrasts neutral, conversational and formal formulations; regional pages warn that register conventions vary across varieties. |
| 731 | spoken vs written variation | `sociolinguistic-variation` | mapped — dedicated (draft) | Spoken vs written variation now has explicit channel diagnostics for planning, repair, ellipsis and formal written conventions. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 732 | formal vs informal variation | register-and-directness; politeness; forms-of-address | mapped — dedicated | Dedicated pages give formal/neutral alternatives and address forms, with context and variety labels. |
| 733 | address-system variation | tu-voce-regional; forms-of-address; politeness | mapped — dedicated | Focused pages cover tu/você/o senhor/a senhora, regional distributions and social meaning, including mixed tu + 3sg in parts of Brazil. |
| 734 | clitic-placement variation | clitics-br-pt; clitic-placement; pluricentric | mapped — dedicated | Dedicated comparison page distinguishes PT-PT enclisis from widespread spoken PT-BR proclisis while preserving formal PT-BR enclisis and construction-specific triggers. |
| 735 | progressive-construction variation | progressive-br-pt; estar-gerundio; estar-a-infinitive | mapped — dedicated | Dedicated pages compare estar + gerúndio and estar a + infinitivo by frequency and variety, without calling either construction ungrammatical in the other variety. |
| 736 | article variation | articles-regional; articles-definite; pt-br-pt-pt | mapped — embedded | Regional article page and PT-BR/PT-PT comparison cover article use with possessives and proper names; verify country/region boundaries and genre. |
| 737 | pronunciation variation | `sociolinguistic-variation` | mapped — dedicated (draft) | Pronunciation variation now has a dedicated dimension with region/accent labels and evidence requirements. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 738 | lexical variation | `sociolinguistic-variation` | mapped — dedicated (draft) | Lexical variation now has a framework for region, genre, register and frequency labels. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 739 | spelling variation | spelling-br-pt; acordo-ortografico | mapped — dedicated | Dedicated page gives PT-BR/PT-PT spelling pairs and explains AO90; spelling differences are not treated as a simple phonetic rule. |
| 740 | variation in agreement | `sociolinguistic-variation` | mapped — dedicated (draft) | Agreement variation is included with variety/register/context labels and a warning against treating all variation as error. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 741 | variation in syntax | sentence-type-variation-pt-br-pt-pt; word-order; clitics-br-pt; progressive-br-pt | mapped — embedded | Dedicated sentence-type page and focused syntax pages compare questions, word order, clitics and progressive constructions across PT-BR/PT-PT. |
| 742 | variation in discourse/pragmatics | `sociolinguistic-variation` | mapped — dedicated (draft) | Discourse/pragmatic variation is included with situation, relationship, directness and interactional-marker dimensions. The page is a framework draft; each specific empirical claim still needs variety-scoped evidence and editorial review. |
| 743 | evidence-scoped regional notes | pluricentric; angola; mozambique; other-lusophone | mapped — dedicated | The `pluricentric` page sets an explicit evidence boundary: describe varieties separately only where there is sufficient descriptive basis, tie claims to country and source, and avoid treating African Portuguese as one grammar. Claim-by-claim bibliographic provenance remains a separate quality-control task. |

### Section AE interim result

- 25 inventory units inspected (719–743).
- **19** have dedicated or plausible embedded candidate owners; **6** remain partial.
- Strongest coverage: pluricentric framework, PT-BR/PT-PT, Angola, Mozambique, other Lusophone varieties, normative vs descriptive distinctions, frequency, register, address, clitic placement, progressive constructions, article use, spelling and syntactic variation.
- Partial areas: broader social variation, systematic spoken/written comparison, comprehensive regional pronunciation, agreement variation, discourse-pragmatic variation and consistent evidence provenance for regional claims.
- Regional pages appropriately caution against unsupported generalizations; their illustrative examples should not be promoted to unique national norms without external descriptive evidence.

**Cumulative structural crosswalk progress:** sections A–AE now cover units 1–743. Running totals: **546 dedicated/plausible embedded candidate owners and 197 partial units**. Totals sum to 743 inspected units and remain structural dispositions, not claim-level closure.

**Next sequence:** section AF, contrastive Ukrainian learner needs and transfer (units 744 onward). Check contrastive explanations, predictable transfer errors, learner diagnostics and evidence quality without duplicating the grammar topic itself.

## Inventory section AF — Adverbs and adverbial locutions (units 744–781)

The adverb cluster has a published overview, degree and position pages, and focused pages for já/ainda and sim/não. Additional deep-dive pages cover scope, sentence/epistemic/evaluative/connective adverbs and -mente; some are status=review. Time adverbs, manner adverbs and adverbial locutions have status=draft. The broad map is substantial, but noun-phrase modification and register variation remain under-specified.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 744 | adverb system overview | adverbs-overview | mapped — dedicated | Overview defines adverbs by what they modify (verb, adjective, another adverb or wider utterance) and introduces time, place, manner, degree and evaluation. |
| 745 | adverbs vs adjectives | adverbs-overview; adjective-position | mapped — embedded | Overview distinguishes an adverb modifying an adjective (muito interessante) from an adverb modifying a verb (trabalhar muito); adjective pages supply the contrasting adjectival function. |
| 746 | adverb formation | mente-formation; adverbs-mente; word-formation-affixes | mapped — dedicated | The -mente pages explain formation from the feminine adjective base and lexical restrictions; the affix page supplies the wider derivational context. |
| 747 | adverbial locutions | adverbial-locutions | mapped — draft candidate | A dedicated page exists with status=draft; it defines multiword adverbial units (de manhã, à tarde, com cuidado, em silêncio) and distinguishes them from any arbitrary PP. |
| 748 | manner adverbs | manner-adverbs; adverbs-overview | mapped — draft candidate | A dedicated manner-adverbs page exists with status=draft; the overview supplies the main manner category and examples such as bem. |
| 749 | place adverbs | adverbs-overview; wh-questions; relative-onde; adverbial-locutions | mapped — embedded | The overview includes place adverbs; interrogative/relative pages cover onde and related locative forms; the draft locution page adds multiword place expressions. |
| 750 | direction adverbs | wh-questions; relative-onde; adverbial-locutions | mapped — embedded | Where-to/from/through patterns are represented by aonde/de onde/por onde and spatial locutions; verify the distinction between static location and direction in a dedicated paradigm. |
| 751 | time adverbs | time-adverbs; ja-ainda; adverbs-overview | mapped — draft candidate | A dedicated time-adverbs page exists with status=draft; já/ainda and the overview provide published examples of temporal reference and expectation. |
| 752 | frequency adverbs | time-adverbs; adverbs-overview | mapped — draft candidate | The draft time-adverbs page classifies frequency and recurrence; published examples include sempre, nunca and já/ainda in adjacent pages. |
| 753 | duration adverbs | time-adverbs; adverbs-overview | mapped — draft candidate | The draft time-adverbs page treats duration and temporal span; a full contrast with frequency and aspect remains a depth check. |
| 754 | degree adverbs | adverbs-degree | mapped — dedicated | Dedicated page covers muito, pouco, bastante, tão and their modification of verbs, adjectives and adverbs. |
| 755 | quantity adverbs | adverbs-degree; quantifiers-overview | mapped — embedded | The degree page contrasts adverbial muito with quantificational muito before nouns; quantifier overview supplies the NP-side analysis. |
| 756 | focus adverbs | adverb-scope; adverb-position; emphasis-focus | mapped — embedded | Só, também, quase and related elements are treated as scope/focus-sensitive; information-structure pages explain contrastive focus. |
| 757 | restriction/exclusion adverbs | adverb-scope; adverb-position; negation | mapped — embedded | Só and related restrictive elements are included in scope examples; negative/exclusive readings are cross-linked to negation. |
| 758 | sentence adverbs | sentence-adverbs | mapped — review candidate | Dedicated high-depth page (status=review) distinguishes proposition-level evaluation, speaker stance and discourse transition from event manner. |
| 759 | epistemic adverbs | epistemic-adverbs; sentence-adverbs; modality-overview | mapped — review candidate | Dedicated review-status page covers probably/possibly-type stance adverbs and distinguishes them from lexical manner adverbs. |
| 760 | evaluative adverbs | sentence-adverbs; epistemic-adverbs | mapped — review candidate | Review-status sentence-adverb page explicitly covers evaluative items such as infelizmente and their scope over the proposition. |
| 761 | connective adverbs | connective-adverbs; discourse-markers | mapped — review candidate | Review-status page distinguishes portanto/contudo/além disso as connective adverbs from coordinating conjunctions and discourse markers. |
| 762 | interrogative adverbs | wh-questions; interrogative-pronouns | mapped — embedded | Wh-question pages cover como, quando, onde and related interrogative forms; verify their adverb vs pronoun/determiner classification. |
| 763 | relative adverbs | relative-onde; relative-que; locative-clauses | mapped — embedded | Relative pages cover onde and related locative constructions; locative-clause draft owner extends the clause-level use. |
| 764 | negative adverbs | nunca-jamais; negation-ninguem; double-negation | mapped — dedicated/embedded | Dedicated pages cover nunca, jamais, nem and negative indefinites, with preverbal/postverbal negative concord. |
| 765 | adverb position | adverb-position | mapped — dedicated | Dedicated page gives a diagnostic procedure based on semantic type, scope, syntax and information focus, with time/place fronting examples. |
| 766 | adverb scope | adverb-scope | mapped — review candidate | Dedicated review-status page distinguishes local vs clause-wide scope and gives ambiguity examples for só, também, quase and provavelmente. |
| 767 | adverb + adjective | adverbs-degree; adverbs-overview | mapped — embedded | Dedicated degree page explicitly gives muito interessante and explains adjective modification. |
| 768 | adverb + adverb | adverbs-overview; adverb-position | mapped — embedded | Overview explicitly states that an adverb can modify another adverb; a fuller inventory of degree + manner combinations remains a depth check. |
| 769 | adverb + verb | adverbs-degree; adverb-position; adverbs-overview | mapped — dedicated/embedded | Pages give trabalhar muito, falar bem and adverb placement with the verb phrase. |
| 770 | adverbial modification of the clause | sentence-adverbs; connective-adverbs | mapped — review candidate | Review-status sentence-adverb page explicitly treats proposition-wide evaluation and epistemic stance; connective-adverb page covers inter-clausal relations. |
| 771 | adverbial modification of the noun phrase | `adverbs-degree` — `adverbs.ts`; supporting: `quantifiers-overview`, `adverb-scope` | mapped — expanded existing owner (draft); claim-level review open | Expanded degree-adverb guide: `quase` can take scope over an NP (`quase todos os desportos`), distinguished from `muito` as NP quantifier vs adjective/VP modifier; covers focus `até` and multifunctional `mesmo`. Linked Ciberdúvidas and Gulbenkian grammar sources. Draft only. |
| 772 | degree modification | adverbs-degree; comparatives | mapped — dedicated/embedded | Degree page covers intensification and quantity; comparison pages supply comparative degree constructions. |
| 773 | comparative adverbial constructions | comparatives; adverbs-degree | mapped — embedded | Comparative pages and degree-adverb page cover tão… como, mais/menos and manner/degree comparisons; a dedicated adverbial comparison paradigm remains a depth check. |
| 774 | adverb agreement and invariability | adverbs-overview; mente-formation | mapped — embedded | Overview treats adverbs as invariable modifiers; -mente pages contrast the invariant adverb with the agreeing adjective base used in formation. |
| 775 | adverbs ending in -mente | mente-formation; adverbs-mente | mapped — dedicated | Dedicated published and review-status pages cover the feminine base + -mente formation, spelling and lexical restrictions. |
| 776 | semantic interpretation of -mente adverbs | adverbs-mente; sentence-adverbs | mapped — review candidate | Review-status page distinguishes manner and sentence-adverb interpretations and explains scope/context; further corpus-based contrasts remain a depth check. |
| 777 | Portuguese vs Ukrainian adverb placement | adverb-position; adverb-scope | mapped — dedicated/embedded | Adverb-position page explicitly warns against transferring Ukrainian word order and gives a stepwise placement/scope procedure. |
| 778 | adverbial ambiguity | adverb-scope; adverb-position | mapped — review candidate | Review-status scope page gives structural ambiguity examples where placement changes interpretation; adverb-position supplies diagnostics. |
| 779 | fixed adverbial expressions | adverbial-locutions | mapped — draft candidate | Draft-status page treats lexicalised multiword adverbial units and warns that not every PP is an adverbial locution. |
| 780 | discourse-pragmatic adverbs | sentence-adverbs; connective-adverbs; discourse-markers | mapped — review candidate | Review pages classify stance/evaluation and connective functions; published discourse markers supply the interactional layer. |
| 781 | adverbial register variation | `adverbial-locutions` — `adverbs-production-3.ts`; supporting: `register-and-directness`, `time-adverbs` | mapped — expanded existing owner (draft); claim-level review open | Added a scoped register/variety map: informal PT-BR `à beça`, `pra burro`, `tem + time`, frequentative `vira e mexe`; contrasts `cem anos atrás` with `há cem anos`, while explicitly noting corpus limits and avoiding unsupported PT-PT labels for shared locutions. Sources: Móia & Alves (2004), Porcel Bueno/Hummel et al. (2019), Ciberdúvidas. Draft only. |

### Section AF interim result

- 38 inventory units inspected (744–781).
- **36** have dedicated or plausible embedded candidate owners; **2** remain partial.
- Candidate owners include **3 draft-status pages** (time adverbs, manner adverbs, adverbial locutions) and **5 review-status deep-dive pages** (scope, sentence, epistemic, connective and -mente adverbs). These are structural candidates, not publication-ready closure.
- Strongest coverage: adverb overview, adjective/adverb distinction, -mente formation, time/manner/place/degree classes, focus/scope, sentence/epistemic/evaluative/connective functions, interrogative/relative/negative adverbs, position, modification and Ukrainian contrast.
- Partial areas: adverbial modification of noun phrases and adverbial register variation.
- Do not confuse NP quantifiers with adverbs modifying an NP; syntactic category and scope must be established separately.

**Cumulative structural crosswalk progress:** sections A–AF now cover units 1–781. Running totals: **582 dedicated/plausible embedded candidate owners and 199 partial units**. Totals sum to 781 inspected units and remain structural dispositions, not claim-level closure. Eight candidate owners in this section are review/draft dependent.

**Next sequence:** section AG, conjunctions and connective expressions (units 782–813). Distinguish conjunctions from connective adverbs, discourse markers and multiword conjunctional locutions.


## 12. Inventory section AG — Conjunctions and connective expressions (units 782–813)

This batch checks the canonical conjunction and subordinate-clause modules against the inventory. It distinguishes a conjunction from a connective adverb/discourse marker and records editorial status separately from structural existence. A catalog row or loaded draft is not publication-ready coverage.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 782 | conjunction system overview | coordinating; subordinating; coordination | mapped — embedded | `coordinating` and `subordinating` provide the two core conjunction-system overviews, distinguish equal-rank coordination from dependent clauses, and connect subordinators with clause type/mood. A unified cross-map of constituent vs clause coordination, locutions, correlatives and connective adverbs remains a depth check. |
| 783 | coordinating conjunctions | coordinating | mapped — dedicated | The page explains e, nem, ou and mas, gives the traditional subclasses, examples, Ukrainian contrasts and PT-BR/PT-PT notes. Reconcile its treatment of conclusives/explanatives with modern analyses of connective adverbs. |
| 784 | subordinating conjunctions | subordinating; subordinate clause family | mapped — dedicated | The page explains clause dependency, semantic classes and indicative/conjunctive selection, with examples and Ukrainian contrasts. Its inventory of classes is selective rather than exhaustive. |
| 785 | conjunctive locutions | subordinating; compound-prepositions; subordinate clause family | mapped — embedded | `subordinating` and the subordinate-clause family explicitly list conjunctive forms such as `ainda que`, `assim que`, `já que` and `para que`; `compound-prepositions` helps distinguish prepositional locutions. A consolidated taxonomy separating conjunctive, prepositional and adverbial connectives remains a depth check. |
| 786 | additive conjunctions | coordinating | mapped — embedded | e and nem are explicitly treated as additive/cumulative; nem... nem is exemplified. Additive correlatives such as não só... mas/como também need fuller treatment. |
| 787 | alternative conjunctions | coordinating | mapped — embedded | ou, ou... ou, quer... quer and seja... seja are named; confirm ora... ora and the inclusive/exclusive readings with more examples. |
| 788 | adversative conjunctions | coordinating; connective-adverbs; discourse-markers | mapped — embedded | `coordinating` explicitly contrasts prototypical adversative `mas` with connective adverbs `porém`, `contudo` and `todavia`, including mobility and punctuation examples. Full diagnostics across theoretical traditions remain a depth check. |
| 789 | explanatory conjunctions | coordinating; causal-clauses | mapped — embedded | `coordinating` explicitly lists explanatory `pois`, `que` and `porque` in their coordinating use and warns to distinguish them from causal subordination. Detailed distributional diagnostics remain a depth check. |
| 790 | conclusive conjunctions | coordinating; connective-adverbs; discourse-markers | mapped — embedded | `coordinating` explicitly lists traditional conclusive `logo`, `portanto` and `pois`, while distinguishing `por isso` as a connective expression and noting non-uniform syntactic status. Full construction-by-construction diagnostics remain a depth check. |
| 791 | causal conjunctions | causal-clauses; subordinating | mapped — dedicated/embedded | Dedicated causal-clause owner exists and names porque, como and visto que. The article remains concise; expand the range of causal connectors and the factuality/information-structure conditions where needed. |
| 792 | temporal conjunctions | temporal-clauses; subordinating | mapped — dedicated/embedded | Dedicated temporal-clause page covers factual, habitual, future and unrealized events; examples contrast indicative with future conjunctive. Verify coverage of the main temporal locutions. |
| 793 | conditional conjunctions | conditional-clauses; subordinating | mapped — dedicated | Dedicated page covers open, hypothetical and counterfactual conditions and the future/imperfect conjunctive. Check the range of conditional markers beyond se. |
| 794 | concessive conjunctions | concessive-clauses; subordinating | mapped — dedicated | Dedicated page contrasts embora + conjunctive with apesar de + NP/infinitive and distinguishes concession from cause. Expand marker inventory and register notes if required. |
| 795 | final/purpose conjunctions | purpose-clauses; subordinating | mapped — dedicated | Dedicated page contrasts para + infinitive with para que + conjunctive and considers subject control. |
| 796 | comparative conjunctions | comparative-clauses; comparatives | mapped — dedicated | Dedicated page covers inequality, equality, correlatives and ellipsis; do not conflate a comparative marker with a fixed conjunction in every construction. |
| 797 | consecutive conjunctions | consecutive-clauses; subordinating | mapped — dedicated | Dedicated page covers degree/result with tão/tanto... que. Verify that the degree operator in the main clause is not mislabeled as part of a single conjunctional locution. |
| 798 | conformative conjunctions | `specialized-conjunctions` | mapped — dedicated (draft) | Added conformative connectors (conforme, segundo, consoante) with clause/NP patterns and usage examples. Draft requires grammatical/source review; locative items are classified by syntactic function, not label alone. |
| 799 | proportional conjunctions | `specialized-conjunctions` | mapped — dedicated (draft) | Added proportional patterns (à medida que, à proporção que, quanto mais… mais) with correlated-clause examples. Draft requires grammatical/source review; locative items are classified by syntactic function, not label alone. |
| 800 | modal conjunctions | `specialized-conjunctions` | mapped — dedicated (draft) | Added modal/hypothetical comparison patterns such as como se and separated them from other conjunction classes. Draft requires grammatical/source review; locative items are classified by syntactic function, not label alone. |
| 801 | locative conjunctions | `specialized-conjunctions` | mapped — dedicated (draft) | Added locative linking with onde/aonde/de onde while explicitly distinguishing relative/interrogative adverbs from conjunctions. Draft requires grammatical/source review; locative items are classified by syntactic function, not label alone. |
| 802 | conjunction vs discourse connective | coordinating; subordinating; connective-adverbs; discourse-markers | mapped — embedded | `coordinating` explicitly distinguishes conjunction `mas` from mobile connective adverbs `porém/contudo/todavia` and connective expression `por isso`; `discourse-markers` explains their discourse functions. A complete diagnostic toolkit for mobility, co-occurrence and constituent coordination remains a depth check. |
| 803 | conjunction selection and meaning | coordinating; subordinating; individual clause pages | mapped — embedded | `coordinating` and `subordinating` classify semantic relations and explain that semantic labels do not guarantee syntactic category; subordinate pages connect clause meaning with mood selection. A full decision procedure for polyfunctionality, register, factuality and distribution remains a depth check. |
| 804 | coordination with asyndesis | `syntactic-rhetorical-figures` — `syntax.ts` (dedicated draft); supporting: `coordination` | mapped — dedicated (draft); claim-level review open | The dedicated draft defines assíndeto as coordination without an expected conjunction, distinguishes it from any ordinary list, gives an example and contrasts polissíndeto. It also supplies a structure-first diagnostic and Ciberdúvidas reference. Structural owner confirmed; draft claims still require review. |
| 805 | coordination with multiple conjunctions | `syntactic-rhetorical-figures` — `syntax.ts` (dedicated draft); `coordinating` — `conjunctions.ts` | mapped — dedicated (draft); claim-level review open | The dedicated draft explicitly defines polissíndeto as deliberate repetition of the coordinator and contrasts it with assíndeto; `coordinating` adds paired forms such as `ou… ou…`, `quer… quer…` and `nem… nem…`. Structural owner confirmed, but full scope/claim review remains open because the page is draft. |
| 806 | correlative conjunctions | coordinating | mapped — embedded | `coordinating` explicitly includes correlative alternatives (`ou… ou`, `quer… quer`) and negative `nem… nem`; its table also includes additive `não só… mas também`. Full definition and parallelism/agreement diagnostics remain a depth check. |
| 807 | negative coordination (nem... nem) | coordinating | mapped — embedded | The page explicitly treats nem and nem... nem, negative concord and the Ukrainian equivalent; clarify additive vs alternative analyses where relevant rather than forcing one universal label. |
| 808 | additive correlative patterns | coordinating | mapped — embedded | The `coordinating` page explicitly lists `não só… mas também` as an additive correlative pattern. Wider pairs such as `não só… como também` and `tanto… como`, plus parallelism/agreement rules, remain depth checks. |
| 809 | conjunctions and punctuation | punctuation; subordinate-clause-punctuation | mapped — embedded | General punctuation and a subordinate-specific draft owner exist. The latter is draft, so exact comma rules for coordinate/subordinate clauses still need a published, reviewed synthesis. |
| 810 | conjunctions and clause mood | subordinating; subjunctive-triggers; individual clause pages | mapped — embedded | The subordinating page explicitly links semantic class to indicative/conjunctive choice and gives future temporal/conditional examples. Check each construction family and exceptions at claim level. |
| 811 | Portuguese vs Ukrainian conjunction correspondence | coordinating; subordinating | mapped — embedded | Both overview pages include Ukrainian contrasts, including the mismatch between Ukrainian future forms and Portuguese futuro do conjuntivo. A systematic false-equivalent inventory is not yet present. |
| 812 | false-equivalent conjunctions | `specialized-conjunctions` | mapped — dedicated (draft) | Added contrastive guidance for Ukrainian-Portuguese conjunction equivalents, requiring clause type, mood and semantic relation rather than one-to-one translation. Draft requires grammatical/source review; locative items are classified by syntactic function, not label alone. |
| 813 | fixed conjunctive expressions | subordinating; compound-prepositions; individual clause pages | mapped — embedded | `coordinating`, `subordinating` and the individual subordinate-clause pages provide fixed expressions such as `nem… nem`, `ainda que`, `já que`, `assim que` and `para que`. A consolidated inventory distinguishing conjunctional locutions from prepositional locutions and adverbial connectives remains a depth check. |

### Section AG interim result

- 32 inventory units inspected (782–813).
- **15** have a dedicated or plausible embedded owner; **17** remain partial.
- Four candidate owners in this section are explicitly draft-status: conformative, proportional, modal and locative clauses. The subordinate-clause punctuation page is also draft-status. Do not count these as reviewed/published closure merely because their catalog IDs exist.
- The highest-priority conceptual correction is the boundary between conjunctions and connective adverbs/discourse markers. In particular, porém, contudo, todavia, portanto and por isso must not automatically be classified as conjunctions solely because they connect clauses.
- nem... nem is genuinely negative and additive in many uses; traditional disjunctive labels should not erase this semantic fact.
- Consecutive tão/tanto... que constructions require a distinction between the degree operator in the main clause and the subordinate que.
- **Cumulative structural crosswalk progress:** sections A–AG now cover units 1–813. Running totals: **597 dedicated/plausible embedded candidate owners and 216 partial units**. These are structural dispositions, not claim-level closure or a content-quality score.
- **Next sequence:** section AH, interjections and exclamative expressions (units 814–830). Keep interjections, pragmatic particles, discourse markers, vocatives and ordinary lexical items distinct.

### Sources consulted for this section

- Ciberdúvidas, [Conjunções e preposições](https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/conjuncoes-e-preposicoes/34609) — distinction between coordinating/subordinating conjunctions and conjunctional locutions.
- Ciberdúvidas, [Conjunções e advérbios conectivos](https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/conjuncoes-correlativas-conjuncoes-subordinativas-e-adverbios-conectivos/38273) — diagnostics separating conjunctions from mobile connective adverbs and correlatives.
- Ciberdúvidas, [Coordenadas conclusivas e subordinadas consecutivas](https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/coordenadas-explicativas-e-subordinadas-consecutivas/35035) — distinction between conclusive coordination/connectors and degree-based consecutive subordination.
- Ciberdúvidas, [Coordenação correlativa: nem... nem...](https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/coordenacao-correlativa-nem-nem/38821) — negative additive interpretation of correlative nem... nem.


## 13. Inventory section AH — Interjections and exclamative expressions (units 814–830)

This batch inspected the interjection, exclamative, speech-act, discourse-marker and punctuation owners. It records editorial status separately from the existence of catalog rows: both the interjections article and the general exclamatives article are explicitly draft-status, as are the focused exclamative word-order and sentence-type/intonation pages. Consequently, no unit in this batch is treated as reviewed/published closure.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 814 | interjection system overview | interjections; speech-acts; pragmatics-overview | mapped — dedicated candidate | `interjections` is a substantial dedicated draft with 12 use cases, 49 examples and 10 sources; it groups reactions, greetings/farewells, attention calls, response tokens and discourse-management uses, while distinguishing interjections from particles and discourse markers. Draft status and full taxonomy review remain open. |
| 815 | primary interjections | interjections | mapped — embedded candidate | The dedicated `interjections` draft labels typical primary forms (ah, oh, ai, ufa) and gives contextual contrasts within a 49-example, 10-source guide. This is a learner sample, not an exhaustive inventory or phonological account; draft status remains. |
| 816 | secondary interjections | interjections; speech-acts | mapped — embedded candidate | The `interjections` draft gives a cautious traditional teaching distinction and examples of lexical items used interjectionally (e.g. atenção!, bravo!). Category boundaries and fuller sourced examples remain under review. |
| 817 | interjectional locutions | interjections; discourse-markers | mapped — embedded candidate | The `interjections` draft defines locuções interjetivas and illustrates ora essa! and ai de mim!; fixedness, productivity and boundary cases remain open. |
| 818 | vocal reactions and written interjections | interjections | mapped — embedded candidate | The `interjections` draft explains contextual/prosodic interpretation and conventional written forms. It does not provide systematic phonetic transcription or a full prosody guide; draft status remains. |
| 819 | greetings and farewell formulas as interjectional expressions | interjections; speech-acts | mapped — embedded candidate | The `interjections` draft includes olá, bom dia, até logo and adeus as communicative formulas and avoids treating every greeting/farewell as a primary interjection. Formula inventory and regional usage need review. |
| 820 | calls and attention-getters | interjections | mapped — embedded candidate | The `interjections` draft contrasts ei/psiu with integrated vocative ó + name and illustrates address punctuation. Register limits and the wider addressee system remain open. |
| 821 | surprise and admiration | interjections; exclamatives | mapped — embedded candidate | The `interjections` draft includes uau, nossa and bolas; the dedicated `exclamatives` draft separately covers que/como/tão/tanto/quão with positive and negative evaluation. Both owners remain draft; no publication sign-off is implied. |
| 822 | pain, fear and relief | interjections | mapped — embedded candidate | The `interjections` draft distinguishes pain (ai), relief (ufa) and fear/startle (Que susto!) as contextually different reactions. Pragmatic range and regional acceptability still need source review. |
| 823 | agreement, disagreement and hesitation | speech-acts; discourse-markers; modal-particles | mapped — embedded candidate | The `interjections` draft includes claro!/pois!/exato!, colloquial PT-BR que nada!, and hum.../hã? with response-context explanations. This is a learner sample, not a comprehensive response-token taxonomy. |
| 824 | discourse-management interjections | interjections; discourse-markers; modal-particles | mapped — embedded candidate | The `interjections` draft includes bem..., ora... and então... as transition/topic-management examples, while explicitly noting that these often function as discourse markers rather than autonomous interjections. The boundary remains context-sensitive. |
| 825 | interjection + vocative | interjections; forms-of-address | mapped — embedded candidate | The `interjections` draft contrasts Ei, João, espera! / Olá, João! with Ó João, espera!, noting that ó is integrated into the vocative. Construction coverage remains selective. |
| 826 | interjections vs pragmatic particles | interjections; modal-particles | mapped — embedded candidate | The `interjections` draft provides a first diagnostic contrasting autonomous reactions/calls with sentence-integrated particles such as já, ainda and só. The boundary remains lexeme- and context-sensitive. |
| 827 | interjections vs ordinary lexical items | interjections; parts-of-speech | mapped — embedded candidate | The `interjections` draft contrasts lexical items used as standalone reactions (atenção!, bravo!) with ordinary lexical uses. Conversion and syntactic diagnostics remain incomplete. |
| 828 | punctuation with interjections | punctuation; interjections | mapped — embedded candidate | The draft `sentence-type-vs-punctuation` page explicitly contrasts Ah, que bom... with Ah! Que bom..., covers capitalization after !, vocative commas, ó + vocative and informal ?!, with 14 examples. It remains draft and the full punctuation system still needs review. |
| 829 | register and regional variation of interjections | interjections; register-and-directness; regional pages | mapped — dedicated candidate | The dedicated `interjections` draft has a substantial regional/register section and 10 sources: PT-PT ó pá!, stylistic epá/opá spellings, PT-BR ué/nossa, and Priberam's register labels for fixe/legal. PALOP coverage and fuller claim-level source review remain absent; draft status remains. |
| 830 | Ukrainian-Portuguese false equivalents of interjections | interjections; false-friends | partial — Ukrainian-L1 corpus use documented; no target error confirmed | The canonical page now includes time-aligned COPLE2 evidence from both Ukrainian-L1 participants in the spoken subcorpus (`ua006` and `ua008`): `ah`, `hum`, `hã?` and `eh pá` occur as turn-opening, hesitation, clarification or colloquial discourse forms; a further `ah, e é assim` turn at 02:06.12–02:08.57 is used to introduce the next point; no clear pragmatic misuse is demonstrated. A corpus-wide CQL search for `ai` returned 12 hits, none in the two Ukrainian-L1 transcript files. Gomes & Silva (2014) and Duarte & Carvalho (2018) remain contextual evidence, not proof of a false-equivalence error. Keep Partial: two speakers are a small sample and no incorrect Ukrainian–Portuguese interjection mapping has been observed. |

### Section AH interim result

- 17 inventory units inspected (814–830).
- **0** units can currently be treated as reviewed/published structural closure; **17** remain partial.
- The main candidate interjections page and the exclamatives page are both status: draft. Focused exclamative word-order and sentence-type/intonation pages are also draft-status. Catalog presence must not be mistaken for editorial closure.
- The most important missing distinctions are primary vs secondary interjections; interjections vs pragmatic particles; interjections vs ordinary lexical items used interjectionally; and interjectional locutions vs discourse markers.
- Functional coverage is thin: pain/relief, greeting and attention-getting have isolated examples, while fear, agreement/disagreement, hesitation, discourse management, vocative combinations, farewell formulas and false equivalents need explicit treatment.
- **Cumulative structural crosswalk progress:** sections A–AH now cover units 1–830. Running totals remain **597 dedicated/plausible embedded candidate owners and 233 partial units**. These are structural dispositions, not claim-level closure.
- **Next sequence:** section AI, sentence types, polarity and illocutionary force (units 831–853). Keep grammatical sentence type, speech act, intonation, punctuation and pragmatic force distinct.

### Sources and evidence boundary

This section is based on direct inspection of the interjections and exclamatives source modules and the existing speech-act, discourse-marker, pragmatic-particle and punctuation owners. The two main candidate articles are draft-status, so this is a structural/editorial gap assessment, not a claim that the examples have passed a full linguistic source review.


## 14. Inventory section AI — Sentence types, polarity and illocutionary force (units 831–853)

This batch checks sentence-type coverage against the published sentence, question, mood, negation, pragmatics and discourse pages, while treating draft-status focused articles as unresolved.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 831 | declarative sentences | sentence-basics; word-order | mapped — embedded | The basic sentence article explains neutral SVO, subject omission, polarity and the declarative baseline. A full declarative subtype taxonomy is not established. |
| 832 | interrogative sentences | questions-yesno; wh-questions; question-word-order | mapped — dedicated/embedded | Published pages cover yes/no and wh-questions, word order and PT-BR/PT-PT patterns. They do not yet establish all interrogative subtypes. |
| 833 | exclamative sentences | exclamatives; exclamative-word-order | mapped — dedicated candidate | `exclamatives` is a substantial dedicated draft: que + NP/adjectival patterns, como + predicate, tão/tanto/quão/quanto, evaluative que…que clauses, ellipsis, negative evaluation and exclamative/question boundaries; it includes four Ciberdúvidas references. `exclamative-word-order` separately covers non-inversion, focus and constituent order. Both pages remain draft; claim-level and prosodic/regional review are still required. |
| 834 | imperative sentences | imperative-affirmative; imperative-negative; clitics-imperative | mapped — dedicated | Published affirmative/negative imperative pages and clitic combinations provide a strong owner. Check sentence-level force and regional paradigms at claim level. |
| 835 | optative/wish constructions | optative-wish-constructions; subjunctive-overview; speech-acts | mapped — dedicated candidate | `optative-wish-constructions` is a dedicated draft with Que + conjuntivo, Oxalá, Tomara que, Quem me dera + infinitive/que-clause, 4 use cases, 10 examples and six sources including Ciberdúvidas and Universidade de Coimbra. Draft status remains; mood selection, curse/wish subtypes and regional distribution need specialist review. |
| 836 | hortative and exhortative constructions | `hortative-exhortative` | mapped — dedicated (draft) | Added dedicated hortative/exhortative models and contrasted vamos + infinitivo with literal motion and discourse-marker uses. Draft requires source/claim verification and editorial QA before publication. |
| 837 | direct vs indirect directive constructions | `directive-constructions` | mapped — dedicated (draft) | Added direct and indirect directive patterns: imperative, interrogative requests and conditional/subjunctive formulations. Draft requires source/claim verification and editorial QA before publication. |
| 838 | affirmative polarity | `affirmative-marked-declaratives` | mapped — dedicated (draft) | Added explicit affirmative/negative polarity distinction and separated polarity from emphatic focus. Draft requires source/claim verification and editorial QA before publication. |
| 839 | negative polarity | negation-nao; double-negation; negation-ninguem | mapped — dedicated/embedded | Dedicated negation pages cover sentence negation, negative concord and negative indefinites. Check the polarity system and its interaction with questions/imperatives separately. |
| 840 | marked declaratives | `affirmative-marked-declaratives` | mapped — dedicated (draft) | Added marked declarative structures for topicalization, contrastive focus and resumptive reference. Draft requires source/claim verification and editorial QA before publication. |
| 841 | sentence fragments and verbless clauses | sentence-fragments; ellipsis; sentence-basics | mapped — dedicated candidate | `sentence-fragments` is a dedicated draft distinguishing recoverable ellipsis, nominal reactions, verbless adjectival answers, headings/signs and discourse fragments; it has six use cases, 11 examples and four sources. Draft status remains; the full taxonomy of verbless predication and genre-specific licensing is open. |
| 842 | answer fragments and elliptical responses | `minimal-answers` — `syntax-closure-2.ts`; supporting: `ellipsis`, `spoken-discourse` | mapped — expanded existing owner (review); claim-level review open | Expanded the canonical short-answer page beyond polar sim/não to non-polar NP/PP/locative/temporal fragments, contrastive corrections and context-recoverable ellipsis; distinguishes fragments from particles and warns that not every short response has the same syntactic analysis. Sources: André Eliseu, Ciberdúvidas, Ana Lúcia Santos, Gulbenkian and DGE. Review status retained. |
| 843 | question tags and confirmation questions | question-tags; biased-polar-questions; questions-yesno | mapped — dedicated candidate | `question-tags` is a dedicated draft with six formula patterns and six use cases, distinguishing PT-PT não saiu?/não é?/pois não? from colloquial PT-BR né? and the separately researched Brazilian pois não interactional construction; six sources are listed. Draft status remains; claim-level verification and PALOP coverage are open. |
| 844 | echo questions | echo-questions; wh-questions | mapped — dedicated candidate | `echo-questions` is a dedicated draft with repeated-word echoes, clarification, surprise, referent/number repair and wh-in-situ; it has five use cases, 11 examples and four sources including the IARI PT-PT questionnaire and Figueiredo Silva & Grolla on PT-BR. Draft status remains; prosody and broader regional distribution need review. |
| 845 | rhetorical questions | rhetorical-questions; speech-acts | mapped — dedicated candidate | `rhetorical-questions` is a dedicated draft defining non-information-seeking interrogatives and distinguishing assumed answers, evaluation/reproach and context-dependent force; it includes examples, mistakes, regional caveat and two grammar/reference sources. Draft status remains; subtype and prosodic diagnostics need review. |
| 846 | exclamative word order | exclamative-word-order; exclamatives; information-structure | mapped — dedicated candidate | `exclamative-word-order` is a dedicated draft with five use cases and 14 examples, covering canonical order without obligatory inversion, que + NP, full evaluative clauses, focus/fronting and elliptical fragments; three sources are listed. Draft status remains; prosodic and regional claims need review. |
| 847 | imperative softening and intensification | `imperative-softening-intensification` | mapped — dedicated (draft) | Dedicated draft owner exists and covers softening/intensification, politeness, directness and context; fuller particle/intonation inventory remains open. Draft requires source/claim verification and editorial QA before publication. |
| 848 | sentence type vs speech act | sentence-type-vs-speech-act; speech-acts | mapped — dedicated candidate | `sentence-type-vs-speech-act` is a dedicated draft defining grammatical form vs contextual action and illustrating interrogative requests and declarative directives; it includes diagnostics against form-only classification and two reference sources. Draft status remains; a reviewed diagnostic framework and fuller act inventory are open. |
| 849 | sentence type vs intonation | sentence-type-vs-intonation; questions-yesno; exclamatives | mapped — dedicated candidate | `sentence-type-vs-intonation` is a dedicated draft distinguishing syntax from prosody and illustrating interrogative and echo/surprise readings; it includes explicit limits on written examples and two reference sources. Draft status remains; actual contour inventories and PT-BR/PT-PT acoustic/prosodic contrasts are not covered. |
| 850 | sentence type vs punctuation | sentence-type-vs-punctuation; punctuation | mapped — dedicated candidate | `sentence-type-vs-punctuation` is a dedicated draft with four use cases and 14 examples, distinguishing syntactic type from terminal punctuation and treating question/exclamation marks, interjection boundaries, vocative commas and informal ?! separately; two reference sources are listed. Draft status remains; editorial and variety-specific punctuation claims need review. |
| 851 | sentence-type variation across PT-BR/PT-PT | `sentence-type-variation-pt-br-pt-pt` | mapped — dedicated (draft) | Added a consolidated PT-BR/PT-PT comparison framework for questions, directives, clitic order and prosody, with internal-variation caveats. Draft requires source/claim verification and editorial QA before publication. |
| 852 | illocutionary force and grammatical form | speech-acts; sentence-type-vs-speech-act; illocutionary-force-and-grammatical-form | mapped — dedicated candidate | `illocutionary-force-and-grammatical-form` is a dedicated draft distinguishing directives, indirect requests and declaratives that may function as information, complaint or hints depending on shared context and intonation; six examples and two reference sources are present. Draft status remains; a complete assertive/directive/commissive/expressive/declaration taxonomy and diagnostics are open. |
| 853 | grammaticalisation of discourse functions | grammaticalisation-of-discourse-functions; discourse-markers; modal-particles | mapped — dedicated candidate | `grammaticalisation-of-discourse-functions` is a dedicated draft distinguishing lexical from discourse-marker uses of olha, discussing aliás polyfunctionality and constructional specialization, and explicitly warning against equating frequency with grammaticalisation; it has four use cases, eight examples and five sources including Fagard, Lopes, and Mendes & Lejeune. Draft status remains; diachronic trajectories must stay construction-specific. |

### Section AI interim result

- 23 inventory units inspected (831–853).
- **4** have dedicated or plausible embedded published owners; **19** remain partial.
- Published coverage is strongest for declarative baseline, interrogatives, imperatives and sentence negation. This does not establish a complete sentence-type taxonomy.
- Focused owners for exclamatives, rhetorical questions, imperative softening, sentence type vs speech act/intonation/punctuation, illocutionary force and grammaticalisation are draft-status. The minimal-answer owner is review-status.
- The draft page bodies for `question-tags` and `echo-questions` have now been confirmed and refined; they remain partial because their review status is draft. `biased-polar-questions` and some emphatic/marked sentence types still need loader-level owner reconciliation and claim review.
- **Cumulative structural crosswalk progress:** sections A–AI now cover units 1–853. Running totals: **601 dedicated/plausible embedded candidate owners and 252 partial units**. These are structural dispositions, not claim-level closure.
- **Next sequence:** section AJ, advanced discourse and information-structure constructions (units 854–889). Preserve the distinction between ellipsis, topicalisation, marked declaratives, discourse markers, prosody and speech acts.


## 15. Inventory section AJ — Additional constituent and discourse structures (units 854–863)

This batch distinguishes phrase-internal structure from clause-level syntax and discourse organisation. Existing examples or a related page are not treated as full coverage unless the relevant constituent/function is explicitly explained.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 854 | adjectival phrase structure | adjective agreement; adjective position; absolute-superlative | mapped — dedicated (draft); claim-level review open | Published adjective pages cover agreement, position and selected degree forms, but no phrase-level account of adjective heads, complements, modifiers and internal ordering was found. |
| 855 | adverbial phrase structure | adverbs-overview; adverb-position; degree-adverbs | mapped — dedicated (draft); claim-level review open | Adverb pages cover classes, scope and position, but do not establish a general internal structure for AdvP, including degree modifiers and complements. |
| 856 | complement of the noun | nominalization; noun compounds; noun complements (no dedicated owner confirmed) | mapped — dedicated (draft); claim-level review open | Nominalisation and noun formation are adjacent; a systematic account of complements selected by nouns, including prepositional and clausal complements, was not confirmed. |
| 857 | modifier of the noun | adjective-position; adjective-agreement; articles | mapped — dedicated (draft); claim-level review open | Adjectival modifiers and determiner use are covered in separate contexts; the wider range of attributive modifiers and their attachment/order is not consolidated. |
| 858 | apposition | cohesion-reference; noun phrase material | mapped — dedicated (draft); claim-level review open | Textual reference and noun phrases provide adjacent material, but no dedicated treatment of restrictive/non-restrictive apposition, punctuation and agreement was found. |
| 859 | complement of the adjective | adjective pages; prepositional phrases (no dedicated owner confirmed) | mapped — dedicated (draft); claim-level review open | No systematic account of adjective-selected complements (e.g. adjective + preposition/infinitive/clause) was matched to a reviewed page body. |
| 860 | coordination of phrases vs coordination of clauses | coordination; coordinating | mapped — plausible embedded | The published `coordination` page now explicitly distinguishes phrase-level coordination (NP and adjectival groups) from clause-level coordination, gives paired examples, and provides a diagnostic based on the units linked and their syntactic level. Ciberdúvidas directly confirms that coordinators connect lexical items, nominal groups and clauses at the same syntactic level. This is a plausible embedded owner, not a dedicated phrase-structure article. |
| 861 | ellipsis types and zeugma | ellipsis | mapped — plausible embedded | The published `ellipsis` page now distinguishes general recoverable omission from zeugma, a subtype in which the omitted term has already been expressed in an earlier clause or sentence. It adds a contrastive example and cites Ciberdúvidas on cross-clausal zeugma. A complete taxonomy of syntactic ellipsis types remains open. |
| 862 | free indirect discourse | `free-indirect-discourse` — `discourse.ts`; supporting: `discourse-modes`, `discourse-overview` | mapped — dedicated (draft); claim-level review open | Added a dedicated guide contrasting direct, indirect and free indirect discourse; covers fused narrator/character voice, third-person narrative frame, imperfect/pluperfect/conditional, character deixis, exclamations, questions and discourse markers. Sources: Dicionário Terminológico, Ciberdúvidas and Cabo Verde 9.º ano manual. Draft only. |
| 863 | denotative words and particles | `modal-particles` — `pragmatics.ts`; supporting: `discourse-markers`, `adverbs-degree` | mapped — expanded existing owner (draft); claim-level review open | Expanded the particle guide with the traditional Brazilian NGB label `palavras denotativas`, categories of inclusion/exclusion/designation/emphasis/rectification/situation/explanation, and a warning that this is not a universal part-of-speech class; contrasts contextual functions of até/só/mesmo/aliás/é que. Sources: Bechara, Aulete and Ciberdúvidas. Draft only. |

### Section AJ interim result

- 10 inventory units inspected (854–863).
- **2** have plausible embedded published owners (coordination and ellipsis); **8** remain partial.
- Phrase-internal syntax is not closed by separate pages on adjective position, adverb position or noun formation. Those are related subtopics, not a complete phrase-structure account.
- Free indirect discourse has no confirmed owner. Do not infer coverage from the direct-speech page.
- Cumulative structural crosswalk progress: units 1–863, with **603 dedicated/plausible embedded candidate owners and 260 partial units**. These are structural dispositions, not claim-level linguistic closure.

## 16. Inventory section AK — Advanced syntax, constructional style and sentence-level rhetoric (units 864–875)

This batch separates lexicalised prepositional frames from syntactic analysis and treats rhetorical figures as marked patterns rather than as ordinary grammatical rules.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 864 | prepositional locutions | compound-prepositions | mapped — dedicated | The published locuções prepositivas page gives stable frames (por causa de, de acordo com, apesar de, em vez de, a fim de, perto de), complements, contractions and common errors. |
| 865 | semantic and syntactic status of prepositional locutions | compound-prepositions | mapped — plausible embedded | The published `compound-prepositions` page now distinguishes degrees of lexicalisation and semantic transparency, stable locution frames, final-preposition complement patterns, and verb-selected prepositional arguments. It adds a specialist USP study by Hardarik Blühdorn. Detailed classification of borderline locutions and headedness remains open. |
| 866 | rhetorical/syntactic construction devices overview | syntactic-rhetorical-figures | mapped — dedicated (draft) | The module-backed `syntactic-rhetorical-figures` page now gives an integrated taxonomy of repetition, omission, inversion and construction break, with a four-step syntax-before-style diagnostic. It remains draft pending specialist review. |
| 867 | pleonasm and pleonastic constructions | syntactic-rhetorical-figures; topicalization | mapped — dedicated (draft) | The page distinguishes emphatic/contextual pleonasm from unmotivated redundancy and separates regular topic–clitic doubling from purely rhetorical repetition; variety and register caveats remain explicit. |
| 868 | hyperbaton and anastrophe | syntactic-rhetorical-figures; word-order | mapped — dedicated (draft) | The page distinguishes traditional `hipérbato`/`anástrofe` labels from ordinary postverbal subjects, topicalization and focus; terminology is noted as tradition-dependent. |
| 869 | prolepsis as syntactic fronting | syntactic-rhetorical-figures; topicalization; information-structure | mapped — dedicated (draft) | The canonical rhetorical-figures page now distinguishes traditional syntactic `prolepse/antecipação` (fronting a constituent from a subordinate clause into a preceding clause/topic-comment structure) from narrative prolepsis (later event narrated in advance) and rhetorical pre-emption of objections. It also contrasts syntactic anticipation with anacoluthon. Sources: Kleppa (2020), Müller (2024) and Infopédia. Draft claim-level review remains open. |
| 870 | anacoluthon | syntactic-rhetorical-figures; topicalization | mapped — dedicated (draft) | The page defines construction break and contrasts it with regular left dislocation with a resumptive clitic, using the Ciberdúvidas diagnostic example. |
| 871 | syntactic/semantic agreement (syllepsis) | agreement-special | mapped — plausible embedded | The published special-agreement page now defines `silepse` as agreement by interpreted/semantic centre and contrasts standard agreement with the closer-noun interpretation in `Gotas de água pesadas e frias` / `Gotas de água pesada e fria`. Ciberdúvidas supports the contrast. This is an embedded owner, not a dedicated syllepsis article. |
| 872 | asyndeton as a marked coordination pattern | syntactic-rhetorical-figures; coordination | mapped — dedicated (draft) | The page contrasts omitted coordinators with overt coordination and distinguishes the rhetorical figure from the broader syntactic relation of parataxis. |
| 873 | polysyndeton as a marked coordination pattern | syntactic-rhetorical-figures; coordination | mapped — dedicated (draft) | The page defines repeated coordinators, contrasts them with asyndeton and treats rhythm/insistence as contextual effects rather than fixed meanings. |
| 874 | syntactic anaphora as a discourse-structuring repetition | cohesion-reference | mapped — plausible embedded | The published cohesion page now explicitly distinguishes referential anaphora from rhetorical anaphora and includes a Portuguese example of repeated `tão` at the start of successive segments, supported by a 2026 Ciberdúvidas answer. It remains an embedded owner rather than a dedicated rhetorical-anaphora article. |
| 875 | distinction between grammatical construction and stylistic figure | syntactic-rhetorical-figures; word-order; information-structure | mapped — dedicated (draft) | The page supplies a four-step diagnostic: parse syntax, check variety/register, identify markedness and only then infer a context-supported stylistic effect. |

### Section AK interim result

- 12 inventory units inspected (864–875).
- **1** has a dedicated published owner and **3** have plausible embedded published owners (prepositional locutions, silepsis, rhetorical anaphora); **8** now have dedicated draft ownership through the existing `syntactic-rhetorical-figures` page in `syntax.ts`; **0** remain Partial in this section.
- The locution page is a strong owner for unit 864; the lexicalisation/semantics distinction supports unit 865 without claiming a complete taxonomy of borderline locutions.
- The published special-agreement and cohesion pages provide plausible embedded owners for units 871 and 874.
- The rhetorical-figures guide now covers units 866–870, 872–873 and 875. Its prolepsis subsection separates traditional syntactic anticipation from narrative prolepsis and rhetorical pre-emption; the page remains draft, not editorial or publication closure.
- Cumulative structural crosswalk progress: units 1–875, with **615 dedicated/plausible embedded candidate owners and 260 partial units**. These are structural dispositions, not claim-level linguistic closure.

## 17. Inventory section AL — Additional syntax, reference and variation structures (units 876–889)

This final batch checks the explicit closure identities added to the canonical inventory. Catalog rows are not counted as coverage unless a page body can be matched; draft/review status remains an editorial blocker.

| Unit | Inventory unit | Candidate catalog ID / page | Status | Evidence and remaining check |
|---:|---|---|---|---|
| 876 | null direct objects | null-direct-objects (`core-production-3.ts`) | mapped — dedicated candidate | `null-direct-objects` is a dedicated draft with 3 use cases, 5 examples and 3 sources; it distinguishes transitivity/intransitivity, anaphoric and situational recovery, generic readings, null-complement anaphora and DP/clitic alternatives. Draft status remains; licensing conditions and variety-specific restrictions need claim review. |
| 877 | null oblique objects | null-oblique-objects (`core-production-3.ts`) | mapped — dedicated candidate | `null-oblique-objects` is a dedicated draft with 2 use cases, 4 examples and 3 sources; it distinguishes verb-selected PP arguments from adjuncts and preserves lexical prepositions in frames such as `gostar de`. Draft status remains; argument/adjunct diagnostics and variety licensing need specialist review. |
| 878 | null possessors | null-possessors (`core-production-3.ts`) | mapped — dedicated candidate | `null-possessors` is a dedicated draft with 4 use cases, 7 examples and 3 sources; it distinguishes internal null possessors, external possessor subjects and dative external possessors, with an explicit PT-PT scope caveat for one study. Draft status remains; construction taxonomy and regional claims need specialist review. |
| 879 | verbal phrase ellipsis (VP ellipsis) | vp-ellipsis (`core-production-3.ts`); ellipsis | mapped — dedicated candidate | `vp-ellipsis` is a dedicated draft with 3 use cases, 4 examples and 2 research sources; it distinguishes V-stranding VP ellipsis from null-object/DP ellipsis, null-complement anaphora and gapping, and notes an EP/BP verbal-sequence contrast. Draft status remains; detailed licensing diagnostics need review. |
| 880 | emphatic affirmation | `emphatic-affirmation` (`reference-production-2.ts`, draft); `emphasis-focus`; `sim-nao-emphasis` | mapped — dedicated candidate | `emphatic-affirmation` is a dedicated draft with 3 use cases, 8 examples and 2 specialist sources; it distinguishes contrastive `sim` from PT-PT finite-verb reduplication (`O João vai vir, vai.`), without generalizing that pattern to PT-BR. Draft status remains; claim-level, variety and register review are open. |
| 881 | biased polar questions | `biased-polar-questions` (`reference-production-2.ts`, draft); `questions-yesno` | mapped — dedicated candidate | `biased-polar-questions` is a dedicated draft with 3 use cases, 7 examples and a specialist source; it distinguishes neutral polar questions from contextually biased questions and warns that a negative marker alone does not prove bias. Draft status remains; prosody and discourse-context diagnostics need review. |
| 882 | minimal answers to yes/no questions | `minimal-answers` — `syntax-closure-2.ts`; alias route: `minimal-yes-no-answers` — `reference-production-2.ts` | mapped — canonical owner expanded (review); claim-level review open | The canonical `minimal-answers` guide now covers both the yes/no polarity system (sim/não, verb repeats, negative questions) and wider answer fragments; `minimal-yes-no-answers` remains a compatibility alias, not a second grammar system. Sources include Cambridge *The Syntax of Portuguese* and Ana Lúcia Santos. |
| 883 | bare nominals and determinerless noun phrases | bare-nominals (`core-production-3.ts`); zero-article; generic-reference-articles | mapped — dedicated candidate | `bare-nominals` is a dedicated draft with 6 use cases, 10 examples and 3 sources; it distinguishes kind/generic, weak existential, institutional/fixed and predicative readings, and explicitly limits BP bare-singular evidence. Draft status remains; matched minimal contrasts and claim-level regional review are open. |
| 884 | Brazilian Portuguese topic-subject constructions | brazilian-topic-subject (`core-production-3.ts`); information-structure; topicalization | mapped — dedicated candidate | `brazilian-topic-subject` is a dedicated draft with 3 use cases, 5 examples and 3 sources; it distinguishes the sourced topic-subject candidate from left dislocation and topicalized objects, and scopes the construction to PT-BR. Draft status remains; further source/claim review and PALOP/PT-PT boundaries remain open. |
| 885 | definite null subjects | null-and-expletive-subjects (`coverage-closure-production-2.ts`) | mapped — embedded candidate | The integrated draft `null-and-expletive-subjects` distinguishes referential pro from non-specific agents and impersonal clauses; it includes 5 use cases, 14 examples and 3 sources across the null-subject cluster. The shared owner is still draft; subtype-specific licensing and review remain open. |
| 886 | indefinite null subjects | null-and-expletive-subjects (`coverage-closure-production-2.ts`) | mapped — embedded candidate | The integrated draft `null-and-expletive-subjects` distinguishes indefinite 3PL agents from generic null subjects and notes partial-null-subject variation between PT-BR and PT-PT. The shared owner is still draft; subtype-specific diagnostics and regional review remain open. |
| 887 | expletive null subjects | null-and-expletive-subjects (`coverage-closure-production-2.ts`) | mapped — embedded candidate | The integrated draft `null-and-expletive-subjects` separates weather/existential/impersonal clauses from referential pro and discusses generic-subject variation. The shared owner is still draft; construction-specific licensing and claim review remain open. |
| 888 | secondary stress | stress-phonology (`phonetics.ts`) | mapped — embedded (draft) | The existing draft stress/prosody page explicitly distinguishes secondary prominence from primary lexical stress and orthographic accent. It now scopes the BP rhythmic hierarchy against comparative EP/BP research: Abaurre & Galves (1998) describe different and variable placements across varieties, while Vigário & Martínez-Paricio (2024) caution that rhythmic secondary stress is generally not an observable pattern in current EP speech. Claim-level phonetic review and style-specific evidence remain open. |
| 889 | discourse markers and discourse-marker functions | discourse-markers (`discourse.ts`); discourse-overview; cohesion-reference; information-structure | mapped — dedicated (introductory; depth review open) | Expanded the existing owner beyond a four-marker list: distinguished temporal, inferential and turn-management uses of `então`; context-sensitive `afinal`, `aliás` and `enfim`; and the syntactic/terminological distinction between `mas` and movable connective adverbs such as `contudo` and `portanto`. Added PT-PT positional/punctuation examples, an explicit PT-BR terminology caveat, and six specialist sources (Ciberdúvidas, two studies on `afinal/enfim`, and a 2024 SciELO study of textual relations). The page remains at its existing status; this is not a claim-level closure of all discourse-marker functions or varieties. |

### Section AL interim result

- 14 inventory units inspected (876–889); all **14** now have a visible structural owner.
- Units 876–887 and 889 retain their existing dedicated/embedded draft or introductory owners. Unit **888** now maps to the existing `stress-phonology` section as **mapped — embedded (draft)** after adding comparative PT-BR/PT-PT evidence and an explicit caution about the limits of rhythmic secondary stress in current EP speech.
- The null-object, null-possessor, VP-ellipsis, bare-nominal, Brazilian topic-subject and null-subject subtype pages remain draft candidates; their licensing, variety scope and claims still require specialist review. The minimal-answer compatibility alias remains a content/status reconciliation item, not a second grammar system.
- Cumulative structural crosswalk progress: units **1–889 of 889**, with **629 dedicated/plausible embedded candidate owners and 260 partial units**. This completes the structural mapping pass; it does not mean all 889 units have been linguistically reviewed or published.

---

## Follow-up disposition — 2026-11-30

The catalog/page mismatch for `comecar-a` identified in the 889-unit crosswalk has been isolated and corrected in a separate dependent draft PR:

- [PR #15 — Align começar a catalog metadata with its actual page scope](https://github.com/ClippyFirst/Portuguese-Grammar/pull/15)
- The page body in `src/content/pages/periphrases.ts` teaches only `começar a + infinitivo`.
- The catalog had advertised `começar a / continuar a / deixar de`, overstating the material actually present.
- PR #15 narrows the catalog labels, summary and aliases to the construction the page teaches.
- It changes one catalog row only; no grammar-page body, canonical ID, slug or route is changed.
- PR #15 is stacked on PR #14 and remains draft/unmerged. Its exact HEAD `fa3374285ad6871a250de482acf1ae2ae0191ffa` passed Reference QA run [46449758668](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46449758668); no separate Validate static site run is recorded for that exact follow-up HEAD.

This closes the catalog/body *label mismatch* in the proposed branch, not the broader aspectual-periphrasis coverage question. The missing treatment of `continuar a` and `deixar de` remains an explicit content gap to assess separately.


## Follow-up disposition — draft content-quality fixes (2026-11-30)

Two focused follow-ups now address substantive quality issues identified in the structural crosswalk:

- [PR #16 — Refine draft coverage for null arguments, possessors and VP ellipsis](https://github.com/ClippyFirst/Portuguese-Grammar/pull/16) improves four draft pages: null direct objects, null prepositional arguments, null possessors and VP ellipsis. It corrects conceptual boundaries and examples, strengthens PT-BR/PT-PT qualification, and adds specialist sources. Exact-head Reference QA passed.
- [PR #17 — Correct personal infinitive forms of ver](https://github.com/ClippyFirst/Portuguese-Grammar/pull/17) corrects a false example in the personal-infinitive page: `vermos` is the personal infinitive of `ver`; `virmos` is its future subjunctive (or the personal infinitive of `vir`); `viermos` is the future subjunctive of `vir`. It adds direct source locators. Exact-head Reference QA passed.

Both remain draft and unmerged. The five pages retain draft status; these targeted repairs improve correctness but do not close the 13 partial units in section AL or constitute specialist editorial approval. The `continuar a` / `deixar de` aspectual-periphrasis gap also remains separate after PR #15 narrowed the catalog claim to match the current `começar a` page.



## Focused partial-resolution batch — foundations (2026-12-01)

A page-body check was completed for the first three high-signal partial units in section A against the live PR #14 tree at `2a57cd0b89a73f32ca9aec050b5a16c975bb5d91`:

- **Unit 2 — lexical word / grammatical word / word-form:** `parts-of-speech` explicitly distinguishes word classes and gives inflectional form pairs (`casa/casas`, `falo/falamos`), but does not define the lexeme, grammatical word and word-form as distinct analytical levels. This is a missing explicit distinction, not an absent word-class page.
- **Unit 3 — lemma / stem / ending:** `word-formation-affixes` uses bases in derivational patterns and `parts-of-speech` supplies inflectional pairs, but no reviewed page gives a unified lemma → stem + inflectional ending analysis. This is a missing worked morphological explanation; derivation alone does not close inflectional segmentation.
- **Unit 8 — phrase / constituent:** `sentence-basics` names clause functions and `valency-overview` distinguishes arguments from modifiers, but neither defines constituenthood, phrase heads, phrase nesting or constituent diagnostics. This is a missing phrase-structure framework, not a missing sentence-basics page.

**Disposition:** all three remain `partial`; no page was marked closed and no new catalog identity was invented. The crosswalk now specifies the exact missing claim/depth for follow-up content work. This batch does not resolve the remaining partial units in sections A–AL.


## Focused partial-resolution batch — morphology (2026-12-01)

Units 4 and 5 were resolved at page-body level in `word-formation-affixes`. The page now defines morpheme and distinguishes root, derivational affixes and inflectional markers; it contrasts inflection (same lexeme, new grammatical form) with derivation (new lexeme), using `casa → casas`, `falo → falamos`, `feliz → infeliz`, and `formar → formação`. It also warns that allomorphy and opaque boundaries make mechanical segmentation unsafe. The distinction is intentionally explanatory rather than a claim that every Portuguese word has a transparent one-to-one morpheme segmentation.

A regression assertion was added first and failed on the pre-change page (Reference QA run [46601512757](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46601512757) succeeded because that workflow does not execute the test suite; the failing RED evidence is Validate static site run [46601512698](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46601512698), whose `Test` step failed at the expected missing `morfem` match). The content was added, then the test was tightened to assert the actual Portuguese examples. The final content/test HEAD `a3a80720fc43553f740667d15c51b6f38ddbc97a` passed [Reference QA 46602306898](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46602306898) and [Validate static site 46602306895](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46602306895).


## Focused partial-resolution batch — borrowed-noun gender unit 29 (2026-12-01)

Rechecked the live noun owners in `src/content/pages/nouns.ts`. The dedicated `noun-gender` page correctly states that grammatical gender is a property of the noun and affects articles/agreement, and illustrates lexical gender exceptions (`o problema`, `a mão`, `o mapa`). The Ukrainian-contrast page explains that Portuguese gender can differ from Ukrainian and affects agreement. Neither page explains how borrowed nouns receive gender, how adaptation/analogy interacts with assignment, or which examples are lexicalized rather than predictable. The inventory unit therefore remains partial; the current material is relevant but does not establish the loanword-specific claim. Smallest adequate follow-up: a short sourced section distinguishing gender assignment by form/analogy, semantic class and lexical convention, with explicit cautions against a universal ending rule. No new catalog identity, article body, or review-status change was made.


## Focused partial-resolution batch — profession and personal-noun gender (unit 28, 2026-12-01)

Inspected the live `professions-gender` and `common-epicene` page bodies in `src/content/pages/nouns.ts`. The dedicated professions page gives paired `o professor / a professora`, a common-gender pair `o estudante / a estudante`, and `a médica`; it correctly warns against deriving every feminine form with one suffix. However, it does not explain how feminine professional titles are distributed across contemporary usage, nor distinguish grammatical formation from sociolinguistic preferences, institutional style or regional variation. The common-gender page supplies only two examples and does not expand the profession-specific variation question.

**Disposition:** retain unit 28 as mapped — dedicated/embedded, but keep its depth/variation check open. The present evidence supports existence of the topic, not comprehensive coverage of inclusive forms or sociolinguistic/register variation. Smallest follow-up: sourced, carefully dated examples of common feminine professional titles plus a note separating grammatical acceptability from style-guide or individual preference. No new ID, article-body change or review-status upgrade was made.


## Focused partial-resolution batch — proper-name gender (unit 30, 2026-12-01)

Re-read the live `articles-proper-names` and `articles-geography` owners in `src/content/pages/articles.ts`. The proper-name page explicitly states that personal-name gender normally follows the bearer's sex in the described standard, shows agreement in `o João / a Joana`, and explains nickname gender by the lexical head (`o Gaúcho / a Pantera`). The geography page gives fixed lexical gender and agreement for toponyms (`o Brasil`, `a França`, `os Países Baixos`) and contrasts Portuguese with Ukrainian gender. This is substantive embedded coverage, not absence. However, the pages primarily teach article distribution and contractions; they do not present a unified account of grammatical gender across personal names, surnames/family names, nicknames, titles and toponyms, nor systematically explain agreement when the referent's sex/gender and the lexical gender of a name diverge. **Disposition: partial — mapped embedded owners, depth and category boundaries remain open.** Smallest follow-up: clarify lexical gender vs referent, explain agreement in apposition/titles and names with fixed lexical gender, and source any exceptional cases. No page, catalog ID or status changed.

## Focused partial-resolution batch — gender vs Ukrainian (unit 31, 2026-12-01)

Re-read the live `gender-vs-ukrainian` catalog body in `src/content/pages/nouns.ts` and the full nominal-agreement owner `agreement-na` in `src/content/pages/agreement.ts`. The contrast page states that Portuguese grammatical gender may diverge from Ukrainian and affect articles/adjectives/pronouns, but its worked lexical contrasts are limited to `o problema é sério` and `a foto está pronta`. The agreement owner adds the high-value correction `um problema sério` vs the Ukrainian-influenced error `uma problema séria`, and explicitly relates adjective agreement to the Portuguese noun's grammatical gender.

**Disposition: mapped — dedicated owner, with depth/contrastive-example review still open.** The current pages establish the central principle and one productive false-equivalence diagnostic, but do not yet provide a representative set of high-frequency false friends or distinguish lexical-gender mismatch from differences in the Ukrainian translation's grammatical form (e.g. neuter/collective or mass-like translations). Keep unit 31 mapped rather than partial for topic presence; do not claim comprehensive contrastive coverage. Smallest follow-up: add a sourced, curated mini-set of frequent mismatches and label the exact agreement target in each example. No article, ID or status changed.

### Progress record — 2026-12-01: inventory units 32–41, noun number and plural formation

Read the live `noun-number`, `plural-formation`, `ao-plurals` and `irregular-plurals` owners in `src/content/pages/nouns.ts`. This is a bounded page-body check, not a claim that all nominal morphology is closed.

- **32 — noun number: mapped/dedicated.** `noun-number` defines singular/plural and distinguishes noun-form marking from determiner/adjective agreement and verbal agreement.
- **33 — regular plural formation: mapped/dedicated-embedded.** The short `plural-formation` owner points to the fuller `noun-number` treatment, which gives the major productive patterns.
- **34 — plural in -s: embedded.** Examples include `casa → casas`, `livro → livros`, and `café → cafés`.
- **35 — plural after consonants: embedded.** The page explicitly covers `-r/-z → -es`, `-m → -ns`, and `-al/-el/-ol/-ul → -ais/-éis/-óis/-uis`, with examples.
- **36 — plural in -ão: mapped/dedicated.** `ao-plurals` distinguishes `-ões`, `-ães` and `-ãos` and correctly warns that the choice is substantially lexical.
- **37 — irregular plural formation: mapped/dedicated.** `irregular-plurals` distinguishes stem/final-vowel changes, lexicalized `-ão` patterns and invariant graphic forms.
- **38 — stem alternations: partial.** Examples such as `cão → cães` and `mão → mãos` are present, but the page does not yet systematically distinguish stem alternation from suffix choice or explain the relevant phonological/lexical subclasses.
- **39 — invariant nouns: mapped/dedicated after correction.** `lápis` and `vírus` are now the only examples in the unchanged-graphic-form groups. `crise → crises` has been moved to the regular vowel-final plural examples, because `crise` takes ordinary plural `-s`; Priberam confirms `crises` as the feminine plural of `crise` (https://www.dicionario.priberam.org/crises). A regression test now protects both placements.
- **40 — singularia tantum: partial.** The inspected pages do not explain lexical nouns restricted to singular; mass-noun treatment is not an equivalent substitute.
- **41 — pluralia tantum: partial.** The inspected pages do not explain lexical nouns restricted to plural or their agreement behaviour.

**Disposition:** units 32–37 have visible coverage at the level described above; units 38–41 remain partial for the specific reasons recorded. The highest-value correction is to remove `crise → crises` from the invariant-form examples or relocate it to an ordinary plural pattern, then add explicit singularia/pluralia distinctions if those inventory units remain in scope. No article body, catalog ID or review status was changed in this audit checkpoint.

### Implementation follow-up — 2026-12-01: correct `crise → crises`

Moved `crise → crises` into the regular plural-after-vowel examples in `noun-number`, and removed it from both invariant-form groups (`noun-number` and `irregular-plurals`). The invariant examples now contain only `lápis` and `vírus`. Added a regression test that checks the ordinary-plural placement and rejects the example in either invariant section. The test was first run RED on commit `b65c3cb` (205 passed, 1 failed for the expected missing placement), then passed on implementation commit `8131821`. Exact-head checks: [Reference QA](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46653543834) and [Validate static site](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/46653543887) both succeeded. Unit 39 is now closed for this example-placement defect; units 38, 40 and 41 remain partial.


## Progress record — 2026-12-01: noun-number units 38–41 page-body audit

Re-read the live `irregular-plurals` and `noun-number` owners in `src/content/pages/nouns.ts` after the `crise → crises` correction. Unit 38 has a “Зміна основи” section and several non-trivial examples (`cão → cães`, `mão → mãos`, `caráter → caracteres`), but it does not systematically separate stem alternation from suffix selection, accent/spelling changes and lexicalized forms; keep partial. Unit 39 now has correct invariant-spelling examples `lápis` and `vírus`, but lacks a clear spelling-vs-pronunciation distinction; keep partial. Unit 40 has no explicit singular-only lexical class. Unit 41 has plural-only/lexicalized examples (`férias`, `óculos`, `costas`) without naming or explaining `pluralia tantum` and its agreement; keep partial. No article, ID or review status changed. This is a source-tree depth audit, not a claim-level certification.


## Progress record — 2026-12-01: inventory unit 43 collective nouns

Rechecked the catalog and live `src/content/pages/agreement.ts`. There is no dedicated `noun-classes` catalog identity. `agreement-special` does explicitly discuss collective nouns (`a maioria`, `um grupo`) and singular formal vs plural notional agreement, so the topic is not absent. It does not provide a semantic/classification account of collective nouns or a broad set of contextual examples; unit 43 remains partial. This is an owner-depth finding, not a claim that Portuguese collective agreement has been exhaustively checked. No article, catalog ID or review status changed.


## Focused partial-resolution batch — noun classes and multi-noun phrases (units 45 and 48, 2026-12-01)

Re-read the live noun and article page modules on PR #14 HEAD `ab7e8149efb8f8561a40e908d2fd32a6435e12aa`, focusing on the actual learner-facing bodies rather than catalog labels.

- **Unit 45 — proper vs common nouns: partial.** The live `articles-proper-names` owner explains article distribution with personal and geographical proper names, but that is not a general definition or contrast of proper-name and common-noun classes. The inspected noun module has no `noun-classes` owner or explicit class-level treatment. Article behaviour is useful adjacent coverage, not a substitute for the semantic/grammatical distinction.
- **Unit 48 — noun phrases with multiple nouns: partial.** The dedicated `compound-nouns` page defines a compound as one lexical/nominal unit and teaches component-sensitive plural formation (e.g. `guarda-chuva → guarda-chuvas`, `segunda-feira → segundas-feiras`). This does not cover syntactic multi-noun groups: coordination, apposition, noun complements or stacked nominal groups. Do not infer phrase structure from compound morphology.
- **Unit 46 — compound nouns: mapped — dedicated.** The same page provides a definition, structural patterns, plural examples, exceptions and learner warnings; the remaining question is claim-level/source validation, not whether a dedicated owner exists.

Units 45 and 48 remain partial for distinct reasons. No new catalog identity or article was added; no content, metadata or review status changed. Units 44 and 47 were not reclassified in this pass. This is a bounded owner-depth audit, not a complete resolution of the nominal inventory.


## Focused partial-resolution audit — anaphoric reference (unit 56, 2026-12-02)

Inspected the live bodies of `articles-definite`, `reference-overview` and `discourse-overview`. Unit 56 has genuine article-specific coverage: the definite-article page explains first introduction with an indefinite article followed by definite re-mention, and gives article-selection context; the reference overview independently names the anaphoric referent and contrasts it with situational definiteness and nonspecificity. The discourse overview correctly broadens anaphora to pronouns and definite nominal groups. This means the unit is not absent and the prior crosswalk wording understated the existing coverage. It remains **partial** because no page yet teaches antecedent accessibility/identifiability in depth, bridging or associative anaphora, competing antecedents, or cases where a definite NP is licensed without a direct textual antecedent. These are depth and discourse-interpretation gaps, not a missing basic rule. No article body, catalog ID, route or review status was changed.


## Focused partial-resolution audit — reference and article/preposition units (2026-12-02)

Inspected the live source bodies for `discourse-overview`, `cohesion-reference`, `relative-que`, `relative-restrictive`, the four preposition + definite-article contraction pages, demonstrative contractions, and the article-omission page.

- **Unit 57 — cataphoric reference:** no explicit forward-reference explanation was found. Existing anaphora and relative-clause content is adjacent but does not teach a pronoun/definite expression anticipating a later full NP. Keep partial as a real content gap; do not infer cataphora from general cohesion coverage.
- **Unit 65 — article after prepositions:** the prior crosswalk understated coverage. Dedicated pages already teach all four standard contraction series (`de/em/a/por` + definite article), including forms and obligatory contraction, while related pages cover zero-article contexts and preposition + demonstrative forms. Keep partial because there is no consolidated contrastive account of article-bearing vs bare/idiomatic NPs and combinations that remain uncontracted.
- **Unit 66 — article in fixed expressions:** existing pages provide genuine examples such as `ter fome`, `em casa`, `a pé`, and article-bearing fixed frames. Coverage remains partial because these examples are distributed among article and preposition pages rather than organized as a systematic inventory of idioms, institutional names and frozen prepositional patterns.

This was a bounded evidence/crosswalk audit only. No content page, catalog identity, route, or review status was changed.


## Focused partial-resolution audit — article distribution units 58–64 (2026-12-02)

Inspected the live bodies of `articles-proper-names`, `articles-regional`, `articles-geography`, and the dedicated `articles-professions-roles`, `articles-abstract-nouns`, and `articles-mass-nouns` pages.

- **Unit 59 — personal names:** the prior “embedded candidate” label was too weak. The proper-names page has a dedicated personal-name section and contrasts PT-PT, neutral PT-BR, regional/register uses, vocatives, modifiers and contractions. Reclassify as mapped — dedicated.
- **Unit 61 — countries and regions:** the geography page has a dedicated country/region inventory, with and without articles, prepositional contractions, lexical exceptions and regional variation. Reclassify as mapped — dedicated; keep lexical facts source-checkable.
- **Unit 62 — professions and roles:** dedicated page substantively distinguishes classificatory zero from identified/indefinite role reference. It remains draft.
- **Unit 63 — abstract nouns:** dedicated page teaches context-driven article choice and separates abstractness from countability; noun-class page carries the broader countability distinction. Both remain draft.
- **Unit 64 — mass nouns:** dedicated page contrasts substance, identified mass and portion/unit readings. Quantifier interaction is not a complete paradigm yet, so do not overstate closure; page remains draft.

This was a bounded audit of existing owners and mapping quality. No content page, catalog identity, route, or review status was changed.


## Focused partial-resolution audit — conjunction/connective boundaries (units 788, 790, 802; 2026-12-02)

Re-read the live page bodies in `src/content/pages/conjunctions.ts` and `src/content/pages/discourse.ts`, plus the sentence-adverb owners in `src/content/pages/adverbs-deep.ts`.

- **Unit 788 — adversative conjunctions: partial.** The coordinating page groups `mas`, `porém`, `contudo` and `todavia` under the traditional adversative class, but its own usage note says the latter forms often occur after a full stop or semicolon. That is useful descriptive coverage, yet it does not establish a consistent syntactic diagnostic for conjunctional use versus mobile connective-adverb use. The discourse-marker page's actual examples (`então`, `afinal`, `aliás`, `enfim`) do not fill this lexical/structural gap.
- **Unit 790 — conclusive conjunctions: partial.** `logo`, `portanto`, `por isso` and `pois` appear in the traditional class/table, but the page offers a worked example only for `logo` (`Penso, logo existo`). It does not compare clause-linking behaviour, mobility, punctuation and discourse-level scope across the other forms. The discourse page's `por isso` example is a causal/result relation in connected text, not a syntactic classification of all conclusive markers.
- **Unit 802 — conjunction vs discourse connective: partial.** The sentence-adverb page explicitly notes that the boundary among sentence adverbs, discourse markers and particles depends on lexical item and context. This is a correct caution, not a learner-facing diagnostic. The coordinating page still places several mobile forms inside traditional conjunction classes without a contrastive account of their distribution.

**Disposition:** retain all three units as `partial`. Do not reclassify every traditional adversative/conclusive item as a conjunction, and do not reclassify every mobile item as an adverb without lexical/contextual evidence. The smallest useful follow-up is a sourced contrastive section with syntactic integration, mobility, scope, punctuation and clause-structure diagnostics, using separate worked examples for `mas/porém/contudo/todavia` and `logo/portanto/por isso/pois`. No learner-facing page, catalog identity, route or review status changed.


## Focused claim-level follow-up — null arguments and VP ellipsis (units 876–879; 2026-12-02)

Re-read the actual draft bodies in `src/content/pages/core-production-3.ts`, not only the crosswalk rows.

- **Unit 876 — null direct objects: retain partial.** The page correctly identifies a recoverable direct-object argument and gives discourse/situation examples (`Já li`, `Já comprei`, `Eu trouxe o café e já bebi`). However, the body does not yet distinguish null-object licensing from ordinary intransitive use, object drop licensed by verb class, clitic substitution, generic/indefinite object readings, or discourse-anaphoric recovery. Its examples establish the basic phenomenon, not a diagnostic system.
- **Unit 877 — null oblique objects: retain partial.** The draft gives selected preposition-governed frames (`gostar de`, `falar com`, `precisar de`) and short-answer/parallel examples. It does not yet establish which oblique arguments can be omitted with which predicates, how argument omission differs from adjunct omission, or the limits across PT-PT/PT-BR and registers. Preserve the governing preposition in the lexical frame; do not infer that the verb's valency changes.
- **Unit 878 — null possessors: retain partial.** The body provides possessive-recovery examples with body parts and contextual ownership (`Ela lavou as mãos`, `O rapaz levantou a cabeça`). It does not yet distinguish syntactic possessor omission from Portuguese body-part constructions with an external possessor, dative possessor, reflexive clitic or affected participant; the variety/construction boundaries need specialist review.
- **Unit 879 — VP ellipsis: retain partial.** The page's examples (`Eu comprei o livro, e a Maria também`; `Eu fui de comboio, e ele de carro`) illustrate recoverable predicate material, but the body does not provide enough diagnostics to distinguish VP ellipsis from gapping, stripping/minimal answers, contrastive omission or ordinary coordination with shared material. The broad definition should not be treated as a complete syntactic account.

**Disposition:** all four remain partial and draft. The shared sources listed (Gramática do Português, Vols. II–III; Camões PLE) are credible starting points but the current page does not attach pinpoint support to the specific licensing and construction contrasts above. No learner-facing page, catalog identity, route or review status changed. This is an audit-only clarification; exact-head CI for the preceding content/doc commit remains the relevant technical signal, not linguistic sign-off.


## Focused claim-level follow-up — bare nominals and Brazilian topic-subject (units 883–884; 2026-12-02)

Re-read the live draft bodies in `src/content/pages/core-production-3.ts`.

- **Unit 883 — bare nominals: retain partial.** The page correctly rejects the idea that a bare NP is simply an omitted article and identifies number, mass/count status, predicate, reference, construction and variety as relevant dimensions. It gives mass/generic examples (`Café faz mal em excesso`, `Crianças aprendem depressa`) and a PT-BR-labelled plural example (`Estudantes chegaram cedo`). However, the examples do not yet establish a diagnostic contrast among kind/generic, weak existential, institutional, predicative and discourse-anaphoric readings; nor do they show which contrasts are PT-PT/PT-BR/register-sensitive. The article-omission and generic-reference pages remain adjacent owners, not substitutes for this constructional map. The page remains draft and its cited sources need pinpoint support for the individual claims.
- **Unit 884 — Brazilian topic-subject constructions: retain partial.** The draft correctly warns against equating topic-subject constructions with ordinary topicalisation and identifies agreement, semantic roles and predication as diagnostics. But its example set needs stricter classification: `Esse livro eu já li` is a topicalized object/topic-comment pattern, not by itself evidence of a topic-subject construction; `Essa casa bate muito sol` is the clearer candidate for a topic-subject pattern. `Essa cidade tem muitos problemas` is not a safe standalone diagnostic without an explicit syntactic analysis, since its surface form can be read as an ordinary subject-predicate clause. Keep PT-BR scope explicit and require source-backed analysis for each example before teaching it as a construction type.

**Disposition:** both units remain partial and draft. No page body, catalog identity, route or review status changed. The immediate content-quality task is not to add more examples indiscriminately, but to source and classify minimal contrasts that separate bare-NP readings and topic-subject from ordinary topicalisation/canonical subject clauses.


## Focused claim-level follow-up — discourse markers (unit 889; 2026-12-02)

Re-read the live `discourse-markers` and adjacent `discourse-overview`, `information-structure` and `cohesion-reference` owners in `src/content/pages/discourse.ts`.

- **Unit 889 — discourse markers:** the dedicated owner explicitly defines discourse markers as organizing relations between turns or text segments, cautions that one form may have conjunctional, temporal or discourse functions, and gives examples for `então`, `afinal`, `aliás` and `enfim`. This is substantive introductory coverage, not a mere keyword match.
- **Functional depth remains limited:** the four entries cover consequence/conclusion/transition, return to an issue, clarification/correction/addition, and closure/summary. The page does not yet give a systematic functional taxonomy or minimal contrasts across interactional, textual, epistemic, reformulative and turn-management uses; its regional note is general rather than evidence-backed by individual form/register.
- **Adjacent owners do not close the gap automatically:** `discourse-overview` gives anaphora and a causal link; `information-structure` covers topic/focus; `cohesion-reference` covers anaphora, repetition and reference chains. These are useful neighbouring modules, but not a full discourse-marker inventory.

**Disposition:** keep unit 889 mapped to its dedicated owner, but treat it as introductory coverage rather than claim-level closure. The structural crosswalk classification remains valid; the remaining work is a bounded content-depth and source audit, not a new overview page. No learner-facing page, catalog identity, route or review status changed.


## 2026-12-02 follow-up — unit 889 disposition boundary

The dedicated `discourse-markers` owner is correctly mapped and contains meaningful introductory explanations for `então`, `afinal`, `aliás` and `enfim`. The adjacent `discourse-overview`, `information-structure` and `cohesion-reference` owners add anaphora, topic/focus and reference-chain coverage, but do not collectively demonstrate a complete discourse-marker taxonomy. The current evidence supports **mapped — dedicated** as a structural ownership decision, not claim-level closure. Keep the existing status and do not create another overview. Remaining work is targeted source-backed expansion of interactional, textual, epistemic, reformulative and turn-management functions, with variety/register evidence attached to individual forms rather than a generic regional note.


## 2026-12-02 follow-up — unit 889 source-level owner check

The source module `src/content/pages/discourse.ts` confirms that the dedicated `discourse-markers` owner is substantive, not merely a catalog stub. It defines `então` (consequence, conclusion, transition, return to topic), `afinal` (return to a question / explanatory conclusion), `aliás` (clarification, correction, relevant aside), and `enfim` (closure, summary, transition after a list), with examples and a warning against one-to-one translation. Its regional note acknowledges variation by region, genre and generation, but does not attach sourced variety/register distinctions to each form.

The adjacent `cohesion-reference` owner explicitly names anaphora, repetition, synonymic substitution, conjunctions and temporal links; its examples demonstrate repeated nominal reference and a relative-clause link, but not a developed lexical-chain progression. `discourse-overview` adds anaphora and explicit causal linking; `information-structure` distinguishes topic from contrastive/new focus. These are valid neighboring owners, not evidence that all discourse functions are covered by `discourse-markers`.

**Claim-level disposition:** mapped and meaningful introductory coverage is confirmed. The page summary advertises `portanto` and `contudo`, but the inspected marker examples currently develop only `então`, `afinal`, `aliás` and `enfim`; avoid counting the summary list as full treatment. No learner-facing content was changed. The remaining gap is sourced, function-by-function coverage (including epistemic stance, reformulation, interaction management and turn-taking), with explicit examples and register/variety qualification.


## 2026-12-02 follow-up — connective-adverb owner boundary (units 788, 790, 802)

A further source-level check of `src/content/pages/conjunctions.ts` and `src/content/pages/adverbs-deep.ts` refines, but does not close, the earlier partial dispositions:

- The coordinating-conjunction owner explicitly lists `mas/porém/contudo/todavia` as adversatives and `logo/portanto/por isso/pois` as conclusives. Its worked examples include `mas`, `porém` and `logo`, but do not give a consistent contrastive test across all listed items.
- There is a distinct `connective-adverbs` owner in `adverbs-deep.ts`. It explicitly warns that translation does not determine syntactic status and gives worked examples for `portanto` and `contudo`. This is stronger ownership evidence than the generic sentence-adverb caution alone.
- The connective-adverbs owner still does not compare the same lexemes across syntactic integration, mobility, scope, punctuation and clause structure, nor distinguish each item's conjunctional, adverbial and discourse uses in matched contexts.

**Revised disposition:** retain units 788, 790 and 802 as partial, but record `connective-adverbs` as an explicit adjacent owner for unit 802 and as a useful comparison source for 788/790. Do not describe these units as having no owner; the remaining gap is a contrastive diagnostic and lexical distribution, not basic topic presence. No learner-facing content, catalog ID, route or review status changed.


## 2026-12-02 follow-up — connective inventory: lexical coverage versus diagnostics

Re-read the live source entries for `coordinating` in `src/content/pages/conjunctions.ts` and `connective-adverbs` in `src/content/pages/adverbs-deep.ts`.

- The coordinating page gives a genuine adversative contrast for `mas` and `porém` (including a worked `porém` example), but `contudo` and `todavia` are currently named in the class inventory rather than individually contrasted in matched clause contexts.
- The same page lists `logo`, `portanto`, `por isso` and `pois` as conclusives. The worked `logo` example is the fixed maxim `Penso, logo existo`; there is no matched comparison of the other three forms, and `pois` is separately acknowledged as polyfunctional (conclusive, explanatory and, in PT-PT, interactional).
- The connective-adverbs page supplies sentence examples for `portanto` and `contudo`, and distinguishes connective-adverb status from conjunctions and discourse markers. It does not establish that every item in the coordinating inventory has the same syntactic distribution.
- The current source examples are not a controlled minimal-pair set. They do not compare clause integration, mobility, punctuation, scope and register for each lexeme. The source's `pois` note also deserves a separate editorial/example check before it is treated as a model sentence; this audit does not silently rewrite it.

**Disposition:** retain units 788/790/802 as partial and preserve the existing owners. The evidence supports real lexical ownership, not a claim that all listed forms have been individually taught or syntactically distinguished. Next step is source-backed, matched-context review of `mas/porém/contudo/todavia` and `logo/portanto/por isso/pois`; do not add examples or change learner-facing content until the contrasts and the `pois` example are validated. No learner-facing page, catalog identity, route or review status changed.


## 2026-12-02 source-backed connective contrast review

Reviewed the existing `coordinating` and `connective-adverbs` owners against specialist descriptions and research on Portuguese connective syntax and use. This is a claim-level source review, not a corpus frequency study of the repository's own examples.

### Adversative set: `mas / porém / contudo / todavia`

- The distinction between `mas` and the other three forms is not merely register. Specialist descriptions treat `mas` as the prototypical adversative coordinating conjunction, while `porém`, `contudo` and `todavia` behave as connective adverbials with greater positional mobility. The Portuguese grammar-text reference reproduces this distinction and shows medial placement and comma delimitation for the adverbial connectors (Universidade Nova de Lisboa, *Gramática Textual do Português*, https://cadeiras.fcsh.unl.pt/texto/Organizadores%20textuais.pdf, p. 8; Iva Svobodová, *Sintaxe da Língua Portuguesa*, https://falaminhalingua.com/wp-content/uploads/2018/09/sintaxe_da_lingua_portuguesa.pdf, p. 73).
- A recent corpus-based study of scientific abstracts likewise reports `mas` in a fixed anchor position between discourse segments, while `contudo`, `entretanto`, `no entanto` and `todavia` occur in initial and medial positions. This is evidence from a defined academic-abstract corpus, not a universal distributional rule (Gonçalves, 2025, https://periodicos.ufes.br/contextoslinguisticos/pt_BR/article/download/45138/33379/173355).
- The current learner page's grouping is a useful traditional-semantic inventory, but it risks implying that all four items have the same syntactic status. The page should preserve the functional contrast while making the conjunction/connective distinction explicit if a later learner-facing revision is approved.

### Conclusive set: `logo / portanto / por isso / pois`

- The four forms share a broad conclusion/consequence function but should not be taught as freely interchangeable synonyms. A diachronic and textual-sequence study treats `portanto`, `por isso`, `logo` and `então` as distinct constructions and finds that broader textual sequence conditions selection (Floret, 2024, https://periodicos.pucminas.br/scripta/article/view/32796).
- `por isso` is best described as a connective locution/adverbial expression rather than simply another conjunction. The *Gramática do Português* account quoted by Ciberdúvidas lists it among conclusive-value connectors and analyses it as a peripheral prepositional adverbial adjunct (https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/a-clasificacao-gramatical-de-por-isso/33811).
- `pois` needs separate treatment by position and discourse function: it can be explanatory, conclusive (notably postposed in traditional descriptions), and interactional in PT-PT. A broad label in a class table is not enough to teach these distributions.
- The current worked `Penso, logo existo` is a familiar fixed maxim, not a matched comparison of `logo` with `portanto`, `por isso` and `pois`. No new learner examples are proposed in this audit.

**Disposition:** the specialist evidence supports a real diagnostic gap in the existing owner, not a missing topic. Keep units 788, 790 and 802 partial; retain the current owners and do not rewrite learner-facing examples in this pass. A future content change should contrast syntactic status, positional mobility, punctuation and textual context, and should separately validate the existing `pois` example. No catalog ID, route, learner-facing page or review status changed.


## 2026-12-02 AG learner-content implementation follow-up — units 788–790 and 802

After the source-backed review above, the canonical `coordinating` article was revised on the live audit branch.

- It now distinguishes `mas` as the prototypical adversative coordinating conjunction from the more mobile connective-adverb uses of `porém`, `contudo` and `todavia`.
- It adds matched examples showing initial and medial placement, including comma delimitation, rather than presenting these forms as interchangeable members of one conjunction class.
- It separates the traditional conclusive label from syntactic status: `logo` and `portanto` are treated as connective adverbials in the illustrated uses; `por isso` as a connective expression; and `pois` by its explanatory vs postposed conclusive uses.
- The earlier malformed/semantically opaque example `Está frio, pois fecha a janela` was removed. The page now uses the explicit explanatory example `Leva um casaco, pois está frio` and the formal postposed conclusive example `Estava doente; não veio, pois, à reunião`.
- The article adds direct specialist source locators and cross-links to the connective-adverbs and discourse-markers owners. A regression test guards the core distinctions and examples.

**Disposition remains conservative:** units 788, 790 and 802 remain partial pending a full claim-level review of the lexical distribution and the interaction of syntactic position, punctuation, scope and register. Unit 789 also remains partial because the explanatory uses of `pois`, `que` and `porque` still need a complete contrast with causal subordination. This implementation closes a concrete diagnostic/example defect; it does not close the entire AG inventory or certify every connective as interchangeable.

No catalog identity, slug or route changed. The next unreviewed inventory section is AH, interjections and exclamative expressions (units 814–830).


## 2026-12-02 AH learner-content refinement — interjections (units 815–818, 820, 825–827)

The draft owner `interjections` in `src/content/pages/fundamentals-production.ts` was refined without changing its catalog identity or editorial status.

- Added a cautious, explicitly traditional teaching distinction between primary interjections (e.g. `ah`, `oh`, `ai`, `ufa`) and lexical items used interjectionally (e.g. `Atenção!`, `Bravo!`). The page does not present this as a universal or uncontested taxonomy.
- Added multiword interjectional expressions (`Ora essa!`, `Ai de mim!`) and explained that a phrase is not automatically a locução interjetiva merely because it is short or emotional.
- Added a contrast between autonomous interjections, sentence-integrated pragmatic particles (`já`, `ainda`, `só`) and discourse markers (`então`, `afinal`).
- Added a construction-level distinction between an independent call plus vocative (`Olá, João!`, `Ei, João, espera!`) and `ó` integrated into the vocative (`Ó João, espera!`). The page now cites Ciberdúvidas on the special punctuation of `ó`, including PT-BR `ô` variation.
- Added direct dictionary/specialist locators for the lexical definition, autonomous syntactic behaviour, `ora essa`, and the `ó/ô` distinction. Added a regression test for the principal contrasts.

**Disposition remains conservative:** the article is still `draft`. Units 815–818, 820, 825–827 remain partial — draft candidates; no AH unit is closed by this pass. Units 819, 821–824 and 828–830 retain their previous gaps, including farewell formulas, fear, response/turn-management systems, punctuation coverage, sourced PT-PT/PT-BR/PALOP variation and evidence-based Ukrainian false equivalents. This is a bounded learner-content refinement, not full review of all 17 AH units.


## 2026-12-02 AH expanded learner-content pass — response functions, exclamatives and punctuation

The second AH pass extends the previous interjections edit and adds a fuller exclamative construction account.

- The interjections page now covers greetings and farewells; surprise/admiration/disapproval; pain, fear and relief; agreement/disagreement/hesitation; discourse-management transitions; register-labelled PT-PT/PT-BR examples; and contextual Ukrainian correspondences. It explicitly warns that greetings are formulaic expressions rather than automatically primary interjections, that response particles are context-dependent, and that cross-language mappings are not one-to-one false-friend claims.
- The exclamatives page now teaches que + NP/adjective, como + predicate, tão + adjective/adverb, agreeing tanto/a/os/as + noun, invariant adverbial tanto, quão/quanto, evaluative que ... que clauses, elliptical fragments, and the distinction between an exclamative construction and an interjection. It adds examples with gender/number agreement and both positive and negative evaluation.
- The exclamative word-order page now illustrates that exclamative force does not require subject–verb inversion; it distinguishes canonical order, focused/topicalised material and elliptical fragments.
- The sentence-type/punctuation page now contrasts comma-integrated and separately punctuated interjections, explains vocative boundaries and ó + vocative, and distinguishes Portuguese closing exclamation punctuation from Spanish opening ¡. Added Ciberdúvidas sources for exclamative que/quão and interjection punctuation, plus a SciELO study for one PT-BR disagreement construction.
- Regression tests were added for these distinctions. The first static workflow runs on intermediate commits reported expected red failures while the relevant content was not yet integrated; the exact integrated HEAD must be checked after all changes.

**Disposition remains conservative:** units 814–830 all remain partial — draft candidates or partial. The pages remain `draft`; no unit is marked closed and no review status is promoted. Remaining work includes claim-level source review, a fuller PALOP comparison, a systematic prosody guide, response-sequence coverage, and evidence-based learner error validation.


**AL addendum — units 880–882:** The loaded page bodies and catalog identities were reconciled rather than assumed from titles. Units 880 and 881 now have canonical draft pages (`emphatic-affirmation` and `biased-polar-questions`) plus concise coverage in their broader parent guides. Unit 882 uses `minimal-answers` as its sole substantive body, while `minimal-yes-no-answers` is retained as a short draft alias pointing to that canonical guide. All three units remain partial pending review; no canonical ID or route was removed.


**889 follow-up — 2026-12-03:** the canonical `discourse-markers` page was deepened in place; no catalog ID, slug or route changed. New regression coverage checks the contrast between `mas` and mobile connective adverbs and verifies PT-PT/PT-BR qualification. Structural disposition remains mapped/dedicated; content-depth and regional verification remain open.
\n\n## 2026-12-03 implementation follow-up — phrase / constituent structure (unit 8)\n\nAdded the canonical draft page `phrase-constituents` in `src/content/pages/fundamentals.ts` and registered its catalog row. The guide explains constituents, heads/dependents, nested groups, and the distinction between phrase category, clause function and valency. It includes NP, PP, AdjP and AdvP examples, a qualified VP treatment, bracketed structures, Ukrainian contrast and explicit theory caveats. Source links point to Eckhard Bick's Portuguese syntax manuals. Added a regression test covering the core distinctions. Unit 8 is now structurally mapped to a dedicated draft owner; this does not close the independent NP/VP/PP units 9–11 or claim-level review. Section A now has 11 mapped and 14 partial units. Cumulative structural dispositions update to 609 dedicated/plausible owners and 280 partial units; these remain structural counts, not quality or publication sign-off.\n

## 2026-12-03 implementation follow-up — NP, VP and PP (units 9–11)

Added three canonical draft pages to `src/content/pages/syntax.ts` and registered them in `src/content/catalog.ts`: `noun-phrase`, `verb-phrase`, and `prepositional-phrase`. Unit 9 covers NP head/dependents, determinatives, number, adjective position, PP/relative-clause modifiers, deverbal noun arguments and agreement. Unit 10 covers AUX/MV chains, non-finite forms, PT-PT/PT-BR progressives, clitic placement and VP-theory caveats. Unit 11 covers P + complement, complement categories, argument/adjunct distinction, NP/AP dependencies and PP-headedness caveats. Source links include Bick's Portuguese syntax manual and the Tycho Brahe syntactic annotation manual. Section A is now 25 mapped and 0 partial. Cumulative structural dispositions are 621 dedicated/plausible owners and 268 partial units; these are not quality scores or publication sign-off. All three pages remain drafts pending exact-HEAD CI and claim-level editorial review.


## 2026-12-03 implementation follow-up — lexical morphology and grammatical categories (units 2, 3, 6)

Added three canonical draft guides in `src/content/pages/fundamentals.ts` and registered them in `src/content/catalog.ts`:

- **2 — `lexeme-word-and-word-form`:** distinguishes the abstract lexeme, dictionary lemma, contextual word-form and grammatical/function words. The page explicitly scopes the ambiguous term “grammatical word”, contrasts inflection with derivation, and notes contractions such as `do` and `na`.
- **3 — `lemma-stem-ending`:** distinguishes lemma, stem, theme vowel and inflectional ending, with worked regular `fal-a-mos`, `com-e-mos`, `part-i-mos` patterns; it flags irregular stems and theory-dependent segmentation.
- **6 — `grammatical-categories`:** maps gender, number, person, tense, aspect, mood, definiteness and agreement across nominal/verbal domains; distinguishes lexical vs word-form categories and inflection from analytic expression. It explicitly avoids importing Ukrainian noun case into Portuguese morphology.

Source grounding: Bassani's 2026 Oxford Handbook chapter on Portuguese morphology; Bick's analysis of lexical and word-form categories; VISL's Portuguese morphology/syntax manual; PortiLexicon-UD morphological feature inventory; Mateus & d'Andrade on Portuguese inflection. These sources are linked in the pages.

Added three regression tests for lexeme/function-word distinctions, lemma/stem/theme-vowel segmentation and the distribution of grammatical categories. Catalog now has **367 rows / 367 unique IDs**, no duplicate category/slug routes, and all related IDs on the three new pages resolve.

Section A units 1–25 are now **25 structurally mapped / 0 partial**. Cumulative structural dispositions move from 624/265 to **631 mapped/dedicated-plausible and 258 partial**. Structural mapping does not mean claim-level review or publication closure; all three pages remain draft. The previous two partial units in Section A are resolved as structural identities, not as reviewed content. Strict TDD RED was not captured before implementation; no strict TDD claim is made. PR #14 remains draft and unmerged; `main` is untouched. Exact-HEAD CI is pending.


## 2026-12-03 implementation follow-up — grammatical gender classes (units 27, 29, 30)

Added the canonical draft guide `noun-gender-classes` in `src/content/pages/nouns.ts` and registered it in the catalog. It distinguishes grammatical gender from referent sex; common-gender, overcommon and epicene nouns; gender assignment to established borrowings; and gender/agreement in personal and place names. It explicitly qualifies personal-name article use by region/register and treats -o/-a as tendencies rather than deterministic rules.

Evidence links include Linguagem.pt's noun/gender taxonomy; the peer-reviewed study on grammatical gender in European Portuguese; and Skahill's corpus-based study of nominal Anglicisms in Brazilian Portuguese. Added one regression test for the core class distinctions and examples.

Section B units 26–48 now have **23 mapped / 0 partial** (the three new structural mappings are 27, 29 and 30; partial units 38, 39, 40, 41, 43, 45 and 48 remain). Cumulative structural dispositions move from 621/268 to **624 mapped/dedicated-plausible and 265 partial**. Catalog now has **368 rows / 368 unique IDs**. This is structural mapping, not claim-level review; the new page remains draft. Exact-head CI pending.


## 2026-12-03 implementation follow-up — noun number and nominal classes (units 38–41, 43, 45, 48)

Added two canonical draft guides in `src/content/pages/nouns.ts` and registered them:

- **`noun-number-classes`:** distinguishes stem alternations and plural allomorphy (`cão/cães`, `anel/anéis`, `caráter/caracteres`), invariant spelling with overt agreement (`o lápis novo / os lápis novos`), singularia tantum and pluralia tantum; includes documented PT-BR agreement variation with `óculos/férias`.
- **`noun-classes-and-collectives`:** distinguishes common vs proper nouns, lexical collectives vs quantificational heads, syntactic vs notional agreement, coordination, apposition, noun complements and nested multi-noun phrases.

Sources linked in-page include *Fundamentos de Gramática do Português* on number inflection; a USP study documenting variation with `óculos/férias`; Linguagem.pt on agreement; and Ciberdúvidas on `um grupo de` / `a maioria de`.

Added two regression tests for number classes and nominal/collective structures. Section B units 26–48 now have **23 mapped / 0 partial**; cumulative structural dispositions move from 624/265 to **631 mapped/dedicated-plausible and 258 partial**. Catalog is now **370 rows / 370 unique IDs**. This remains structural mapping, not claim-level review; both new pages remain drafts. Exact-head CI pending.


## 2026-12-03 implementation follow-up — articles, discourse reference and determiner contrasts (units 56–57, 65–66, 68–69, 73, 75, 82, 84–85)

Added four canonical draft guides:

- `anaphora-cataphora` in `discourse.ts`: backward vs forward reference, article/pronoun/demonstrative chains, antecedent accessibility, ambiguity and associative bridging.
- `article-prepositions-fixed-expressions` in `articles.ts`: all four definite-article contraction series, demonstrative contractions, non-contraction with an infinitive-clause subject, and fixed frames with/without articles.
- `demonstrative-discourse-reference` in `determiners.ts`: speaker/addressee/distant spatial deixis, textual anaphora/cataphora, proposition reference and PT-BR/PT-PT caveats.
- `determiner-contrasts-negative-distributive` in `determiners.ts`: nenhum, cada, ambos, mesmo and próprio with scope, agreement, distribution and register distinctions.

Added four regression tests. Sources linked in pages include Ciberdúvidas and DGE on anaphora/cataphora; Linguagem.pt on contractions; Valentim's *Manual of Deixis in Romance Languages* and Fragoso (2018) on demonstratives; and Portuguese reference grammar/research on ambos, mesmo and próprio.

Section C units 49–88 now have **40 mapped / 0 partial** (units 56, 57, 65, 66, 69, 73, 75, 82, 84 and 85 moved from partial; unit 68 upgraded from embedded candidate to dedicated draft owner). Cumulative structural dispositions move from 631/258 to **641 mapped/dedicated-plausible and 248 partial**. Catalog is now **374 rows / 374 unique IDs**. Structural mapping is not claim-level review; all four pages remain drafts. Exact-head CI pending.


**Section D cumulative update (2026-12-03):** the two former partial units (102 and 106) now have explicit owners. Cumulative structural dispositions move from **641 mapped/dedicated-plausible and 248 partial** to **643 mapped/dedicated-plausible and 246 partial** across the 889-unit inventory. Catalog is **375 rows / 375 unique IDs**. This is a structural count only; new and expanded pages remain draft and claim-level validation is still open.


## Partial reconciliation diagnostic (2026-12-03)

A row-level reconciliation pass found that this crosswalk currently contains **1,320 data rows for 889 distinct inventory unit IDs**. There are **431 rows beyond one row per unit**, so historical totals must not be read as if every row represented a unique unit. A provisional last-occurrence normalization yields **240 Partial-family units**: 183 with the exact status `partial` and 57 with qualified Partial statuses (draft candidate(s), review candidate, review/alias candidate, integrated draft owner, embedded draft candidate, or inventory/terminology anomaly). The remaining 649 units have non-Partial labels; those labels do not imply claim-level validation or publication readiness.

This 240 figure is a diagnostic count, not a final canonical crosswalk total: repeated rows are not yet reconciled semantically, and “last occurrence wins” is only a temporary counting rule. The earlier cumulative figure of 246 Partial (recorded after Section D) is historical and should not be used as the current normalized count. Do not bulk-change unit statuses on the basis of this diagnostic alone. In particular, draft owners remain Partial until their claims, examples, source support, and regional/register boundaries have been reviewed.

The first focused content pass covered Sections AH (interjections, 814–830), AI (sentence types and speech acts, 831–853), and AL (late additions, 876–889). It confirmed substantial draft owners for most of these units, but also confirmed unresolved scope and claim-level review. No unit in these groups was promoted to mapped or marked claim-level closed in this pass.


### Section H focused closure — units 191–197 and 199 (2026-12-03)

Expanded the existing canonical `prep-other` page rather than creating duplicate topic IDs. It now distinguishes spatial/topic/abstract `sobre`; spatial, temporal and choice-set `entre`; endpoint, quantitative and inclusive-adverb `até`; spatial/temporal origin `desde`; opposition/contact `contra`; formal/institutional `perante`; literal/figurative `sob`; and the inventory/locution/adverb distinction for `trás`. Added a comparison table, error contrasts and direct dictionary/grammar references (DGE, Ciberdúvidas, Infopédia). The page remains draft.

Units 191–197 now have a dedicated draft owner; unit 199 has an embedded draft owner with a terminology caveat. Unit 198 remains an inventory anomaly because it duplicates `sobre` (unit 191); it is deliberately not counted as a distinct closed grammar topic. Units 200–208 and 210, 213–215 remain Partial because their broader spatial/temporal/semantic systems and noun/prepositional government still need integrated treatment.


### Crosswalk row-consistency follow-up (2026-12-03)

A second pass over the 1,320 rows found **141 distinct IDs with conflicting repeated statuses**; **44 IDs specifically have both a mapped label and a Partial-family label**. The duplicates are not all harmless repeats, so no global last-row-wins rewrite is justified. The H pass above provides evidence for eight targeted status changes (191–197 and 199) only.

After those targeted changes, provisional last-occurrence normalization is **232 Partial-family units**: 176 exact `partial` and 56 qualified Partial variants. This supersedes the earlier 240 diagnostic figure in the preceding note; the older 246 figure remains historical. The 232 count is still provisional until repeated rows are semantically reconciled. Draft owners are structural mappings, not claim-level validation.


### Section E targeted review follow-up (2026-12-03)

Three previously Partial units were reclassified after direct page inspection: 119 (the dedicated `se-reciprocal` page covers reciprocal/reflexive ambiguity, plural/coordinate subjects, BR `a gente se`, disambiguating markers and alternatives); 125 (the `negation-ninguem` page now distinguishes independent negative pronouns from determiners and documents preverbal/postverbal negative concord with Ciberdúvidas sources); and 139 (the `anaphora-cataphora` page covers competing antecedents, agreement/semantic/discourse accessibility and ambiguous `ela`, with DGE/Ciberdúvidas sources). These are structural mappings; claim-level review remains open. Units 116, 120, 121, 134, 135 and 140 remain Partial.

After these three targeted dispositions, the provisional last-occurrence count is **229 Partial-family units** (173 exact `partial`, 56 qualified variants). This supersedes the prior 232 figure; the 141 conflicting repeated IDs and 44 mapped-vs-Partial conflicts remain unresolved.


## 2026-12-03 AJ follow-up — phrase-internal and discourse owner recheck (units 854–863)

Re-read the loaded canonical page bodies rather than relying on catalog titles or related-topic links. This is a negative/partial adjudication pass; no status promotion is justified for the eight remaining Partial units.

| Unit | Page-body evidence rechecked | Decision and exact remaining gap |
|---:|---|---|
| 854 — adjectival phrase structure | `attributive-adjectives` covers NP-internal adjective function, pre/postnominal patterns and interpretation; `predicative-adjectives` covers predicate-level adjective use; `noun-phrase` shows an embedded AdjP example. | **Keep Partial.** No general AP internal-structure account of adjective heads, degree modifiers, selected complements and ordering/dependency relations. |
| 855 — adverbial phrase structure | Existing adverb pages cover lexical classes, degree, scope and position. | **Keep Partial.** No general AdvP structure showing an adverb head, degree modification, complements and internal ordering. Position/class pages are not a phrase-structure substitute. |
| 856 — complement of the noun | `noun-phrase` distinguishes PP modifiers from noun-selected/nominalised arguments and gives `a proposta de recomeçarmos`; `prepositional-phrase` includes noun- and adjective-selected PP examples. | **Keep Partial.** These examples establish the phenomenon but not a systematic noun-complement taxonomy (PP vs infinitival/finite clause), selection diagnostics or contrasts with adjunct modifiers. |
| 857 — modifier of the noun | `noun-phrase` covers determinatives, numerals, adjective position, PP and relative-clause dependents; `attributive-adjectives` develops adjectival modification. | **Keep Partial.** No integrated inventory of nominal modifiers and attachment/order contrasts across adjectives, determiners, quantifiers, PPs, relative clauses and appositive material. |
| 858 — apposition | `noun-phrase` and the noun-class page mention proper-name/appositive examples; discourse-reference pages cover referential cohesion. | **Keep Partial.** No dedicated contrast of restrictive/non-restrictive apposition, nominal vs clausal apposition, punctuation, agreement and ambiguity/attachment. |
| 859 — complement of the adjective | `prepositional-phrase` explicitly recognises AP complements and gives `orgulhoso do filho` and `difícil de explicar`; adjective-governance material supplies selected lexical frames. | **Keep Partial.** No systematic adjective-complement class covering PPs, infinitives and finite clauses, selection/omission diagnostics, and complement vs depictive/adjunct contrasts. |
| 862 — free indirect discourse | Direct/indirect speech and discourse overview are adjacent owners only. | **Keep Partial.** No body-level account of mixed narrator/character voice, tense/person/deixis anchoring, expressive perspective or contrast with direct and indirect speech. |
| 863 — denotative words and particles | `modal-particles` and `discourse-markers` cover pragmatic/discourse functions. | **Keep Partial.** These do not establish the inventory's denotative-word/particle taxonomy or distinguish lexical, grammatical, focus, modal and discourse functions consistently. |

Units **860** and **861** remain plausible embedded mappings, not newly closed topics: `coordination` explicitly contrasts phrase vs clause coordination; `ellipsis` distinguishes general recoverable omission from zeugma. Their broader inventories remain depth checks.

**Result:** 854–859 and 862–863 remain Partial; no catalog identity, page, route, learner-facing content or publication status changed. This pass confirms why nearby examples are insufficient evidence for a full structural owner. The crosswalk's existing aggregate count is unchanged: **1,320 rows / 889 unique IDs / 145 Partial-family IDs / 97 mapped-subtype conflicts / 0 mapped-vs-Partial conflicts**. Structural mapping remains distinct from claim-level validation and publication readiness.


## 2026-12-03 phonetics Partial body audit — units 551, 557–560, 568–581

Inspected the actual five canonical bodies in `src/content/pages/phonetics.ts` (`phonetics-overview`, `vowels-phonetics`, `nasal-vowels`, `consonants-phonetics`, `stress-phonology`) and the adjacent reading-rule, punctuation, contraction and question/clitic material. This is a source-body coverage audit, not a new phonetic analysis or claim-level certification.

| Unit | Actual body evidence | Decision / remaining scope |
|---:|---|---|
| 551 — phoneme vs allophone | Overview distinguishes grapheme, phoneme and phonetic realization; consonant page gives position/variety-conditioned realizations for selected segments. | **Keep Partial.** No systematic contrastive phoneme/allophone diagnostics, complementary vs free variation, conditioning environments or minimal-pair procedure. |
| 557 — oral diphthongs | Vowel page develops vowel quality; nasal-vowel page explicitly treats nasal diphthongs and final -am/-em/-ão patterns. | **Keep Partial.** No complete oral diphthong inventory, stress/position restrictions or production/listening contrasts. |
| 558 — triphthongs | Existing nasal diphthong examples do not define triphthongs. | **Keep Partial.** No triphthong inventory or diagnostic separating glide sequences, triphthongs and hiatus. |
| 559 — semivowels/glides | Diphthong examples imply glide transitions but do not define /j, w/ or their syllabic distribution. | **Keep Partial.** No explicit glide/semivowel category, onset/coda analysis or alternation with vowel sequences. |
| 560 — consonant system | Consonants page focuses on r/rr, s, x and nh/lh/ch; reading rules cover selected grapheme correspondences c/ç, g/j and b/v. | **Keep Partial.** These are selected difficult spellings/sounds, not a full consonant phoneme inventory with place, manner, voicing and regional allophones. |
| 568 — syllable structure | Overview/stress pages refer to syllables and stress-bearing units. | **Keep Partial.** No onset/nucleus/coda model, permissible clusters, syllable weight or variety-aware phonotactic inventory. |
| 569 — syllabification | Reading rules and stress classification help decode and identify stress. | **Keep Partial.** No stepwise syllabification procedure, consonant-cluster edge cases, hiatus/diphthong decisions or orthographic-vs-phonological syllable distinction. |
| 572 — prosody | Overview names rhythm and stress; sentence/discourse pages mention prosody in selected question/focus contexts. | **Keep Partial.** No integrated phrase-level prosodic phrasing, boundary tones, prominence, syntax–prosody mapping or learner progression. |
| 573 — intonation | Questions and information-structure pages refer to intonation contextually. | **Keep Partial.** No contour inventory, phonological notation, pragmatic contrasts or perception/production practice. |
| 574 — rhythm | Overview notes PT-BR/PT-PT rhythmic differences; stress page now has a limited BP secondary-prominence note. | **Keep Partial.** No rhythmic-unit/timing model, speech-rate measures, stress-timing diagnostics or balanced variety/style evidence. |
| 575 — connected speech | Clitic placement covers morphosyntactic clitic positioning, not phonetic joining across word boundaries. | **Keep Partial.** No systematic linking, resyllabification, boundary assimilation or connected-speech listening/production account. |
| 576 — reduction/deletion in connected speech | Vowel page covers broad unstressed-vowel reduction, especially PT-PT vs PT-BR. | **Keep Partial.** No cross-word reduction/deletion inventory or conditioning by boundary, speech rate, register and segmental environment. |
| 577 — elision | Contraction pages teach morphosyntactic/orthographic contractions. | **Keep Partial.** No separate phonetic elision account with optionality, prosodic conditioning and contrast against grammatical contraction. |
| 578 — linking phenomena | Clitic and contraction pages describe grammatical attachment and written contraction. | **Keep Partial.** No phonetic liaison/linking or resyllabification analysis; do not treat orthographic contractions as evidence for connected-speech coverage. |
| 579 — IPA transcription | IPA symbols appear selectively in vowel/consonant descriptions. | **Keep Partial.** No IPA key, broad/narrow transcription conventions, stress/length/diacritic guidance or transcription method. |
| 580 — pronunciation lookup methodology | Reading rules and overview offer general decoding context. | **Keep Partial.** No learner workflow for selecting a variety, consulting dictionary audio, reading IPA, comparing variants and recording uncertainty. |
| 581 — pronunciation of unfamiliar words | Reading rules cover selected grapheme patterns; overview warns spelling is not one-to-one with sound. | **Keep Partial.** No morphology-aware decoding strategy for loans/names/unfamiliar lexemes, exception handling or evidence hierarchy. |

**Disposition:** all 16 inspected units remain Partial. The five phonetics pages provide a useful foundation, but no status change is warranted for a topic whose required inventory, diagnostics or learner procedure is missing. No learner-facing page, catalog identity, route or editorial status changed. Aggregate crosswalk figures remain **1,320 rows / 889 unique IDs / 145 Partial-family IDs / 97 mapped-subtype conflicts / 0 mapped-vs-Partial conflicts**.


## 2026-12-03 orthography and semantics Partial body audit — units 601–605, 609–610, 612, 616, 619–624, 628–629, 642, 645–646

Inspected the actual canonical bodies for `punctuation` (`spelling.ts`), `aspect-overview` and `reference-overview` (`semantics.ts`), `adverb-scope` (`adverbs-deep.ts`), and the related direct-speech, reading-rule, relative-clause and tense/aspect material. No promotion is justified where the page body supplies only an adjacent example or a broad introductory mention.

| Unit | Actual body evidence | Decision / remaining scope |
|---:|---|---|
| 601 — dash | Punctuation overview names dash as a structural/stylistic marker. | **Keep Partial.** No full rule set for dialogue, parenthetical insertion, interruption, emphasis, spacing or genre/editorial conventions. |
| 602 — quotation marks | Punctuation function table lists quotation marks for quotations/direct speech; direct-speech page is a separate draft candidate. | **Keep Partial.** No complete quote typography, nested quotations, punctuation placement, spacing, dialogue paragraphs or citation conventions. |
| 603 — parentheses and brackets | Punctuation overview does not provide a dedicated treatment or worked contrast. | **Keep Partial.** Need functions, nesting, square-bracket editorial insertions, punctuation interaction and contrasts with commas/dashes. |
| 604 — question and exclamation marks | Interrogative/exclamative pages use sentence-final marks; punctuation overview does not systematically teach their orthographic scope. | **Keep Partial.** Need question/exclamation scope, multiple/interacting marks, quoted questions, rhetorical/exclamative uses and variety/editorial conventions. |
| 605 — ellipsis points | Syntax/discourse `ellipsis` teaches recoverable omission and zeugma, not the typographic sign. | **Keep Partial.** Need reticências for omission, hesitation, suspension, unfinished quotation, editorial omission and spacing/terminal-punctuation conventions. |
| 609 — punctuation and information structure | Punctuation overview states a link to syntax and partial prosodic organisation; information-structure pages explain topic/focus. | **Keep Partial.** No systematic mapping from comma/dash/colon to topicalisation, left/right dislocation, focus, parenthesis and prosodic boundaries. |
| 610 — punctuation and direct speech | Direct-speech material exists as a draft; punctuation overview only links quotation/direct speech. | **Keep Partial.** No verified integrated account of speaker framing, quotation marks vs dash conventions, paragraphing, dialogue turns and punctuation with reporting clauses. |
| 612 — word division | Hyphenation/reading rules address compounds, prefixes and orthographic hyphens. | **Keep Partial.** No end-of-line division procedure, syllabic constraints, consonant clusters, prohibited breaks or exceptions. |
| 616 — lexical vs grammatical meaning | Aspect and reference overviews explain selected grammatical meaning systems; modality adds another semantic domain. | **Keep Partial.** No general lexical/grammatical meaning distinction, morpheme/lexeme diagnostics or framework spanning lexical meaning, inflection and function words. |
| 619 — lexical aspect | Aspect overview distinguishes completed event, background/state/habit and progressive examples. | **Keep Partial.** No lexical aspect classes (state, activity, accomplishment, achievement) or telicity/duration/dynamicity diagnostics. |
| 620 — event structure | Phase periphrases and causative constructions cover selected event transitions/causation. | **Keep Partial.** No unified decomposition into process, endpoint, culmination, result state and argument/event structure. |
| 621 — states | State readings occur in imperfect and ser/estar examples. | **Keep Partial.** No predicate-class account or diagnostics distinguishing states from activities and dynamic events. |
| 622 — activities | Progressive/gerund examples show ongoing activity. | **Keep Partial.** No activity predicate class, atelicity/duration tests or contrast with states and telic events. |
| 623 — accomplishments | Completed-event and phase examples occur in aspect/periphrasis pages. | **Keep Partial.** No telic process-with-endpoint class or diagnostics separating accomplishments from activities/achievements. |
| 624 — achievements | Punctual changes of state occur in examples, but are not classified as a lexical-aspect class. | **Keep Partial.** No punctuality/change-of-state diagnostics or contrast with accomplishments and states. |
| 628 — continuation | Aspect overview names continuing situations; other-periphrasis pages provide adjacent progressive/phase patterns. | **Keep Partial.** The construction `continuar a + infinitive` lacks focused meaning, distribution and contrast with `seguir a`, `andar a` and `ficar a`. |
| 629 — termination | `acabar de` page primarily teaches recent-past meaning; phase overview names ending but does not provide a termination system. | **Keep Partial.** Need `deixar de`, `parar de`, `terminar de` and diagnostics for cessation vs recent past/completion. |
| 642 — cataphora | Reference overview covers anaphoric re-identification and deixis; anaphora/cataphora page provides forward reference as a concept but the inventory row still requires explicit diagnostic coverage. | **Keep Partial.** Need clearer minimal contrasts, antecedent position/size, syntactic constraints and ambiguity resolution; a label or brief mention is not a complete cataphora guide. |
| 645 — semantic ambiguity | Adverb-scope page gives local vs wide scope examples; scope-and-reference pages handle selected quantifier/adverb ambiguity. | **Keep Partial.** No general semantic ambiguity taxonomy or systematic interpretation/diagnostic procedure across lexical, scope and pragmatic ambiguity. |
| 646 — structural ambiguity | Word-order, relative-clause and scope pages show local alternative readings. | **Keep Partial.** No competing-parse presentation with constituency/attachment diagnostics, structural bracketing and tests to resolve ambiguity. |

**Disposition:** all 20 units remain Partial. This confirms specific gaps rather than absence of adjacent teaching material. No learner-facing page, catalog identity, route or publication status changed. Aggregate crosswalk figures remain **1,320 rows / 889 unique IDs / 145 Partial-family IDs / 97 mapped-subtype conflicts / 0 mapped-vs-Partial conflicts**.


## 2026-12-03 lexical variation and multiword-expression Partial body audit — units 712–713, 715, 717–718

Inspected the loaded bodies for `collocations-overview`, `verb-noun-collocations` and `false-friends` in `lexical-grammar.ts`; `speech-acts` and `register-and-directness` in `pragmatics.ts`; `discourse-markers` in `discourse.ts`; and the regional comparison/country pages in `regional.ts`. The review distinguishes a useful example set from the broader taxonomy or cross-variety inventory requested by each unit.

| Unit | Actual body evidence | Decision / remaining scope |
|---:|---|---|
| 712 — multiword expressions | Collocations overview and verb–noun collocations give lexicalised combinations across noun–verb, verb–preposition and adjective–noun patterns. | **Keep Partial.** These are genuine collocation owners, but no integrated multiword-expression taxonomy spans idioms, compounds, routine formulas, phrasal constructions and fixed expressions; boundaries between lexical and syntactic multiword units remain open. |
| 713 — formulaic sequences | Speech-acts provides request/advice/invitation formulas; discourse-markers covers selected interactional/textual markers; collocations pages give lexical combinations. | **Keep Partial.** There is no systematic formulaic-sequence inventory organised by communicative function, frequency/register/variety, pragmatic conditions or a progression from recognition to productive retrieval. Do not equate collocations or discourse markers with the entire formulaic-language domain. |
| 715 — lexical calques | False-friends includes selected transfer risks (e.g. `assistir`, `eventualmente`) and collocations pages warn against literal lexical combinations. | **Keep Partial.** These examples do not establish a taxonomy of lexical calques, distinguish semantic/structural/phraseological transfer, or provide a repeatable detection and correction method with sourced Ukrainian–Portuguese contrasts. |
| 717 — lexical variation by register | Register-and-directness contrasts a small number of neutral/formal address formulations and explicitly warns that register is not grammatical correctness. | **Keep Partial.** The page is pragmatic and example-led; it does not provide systematic lexical register sets across everyday, colloquial, formal, administrative, academic and journalistic contexts, with usage labels and corpus/dictionary evidence. |
| 718 — lexical variation by region | PT-BR/PT-PT overview gives a grammar-oriented contrast map and says lexical variation exists; Angola, Mozambique and other Lusophone pages discuss sociolinguistic context and warn against unsupported generalisations. | **Keep Partial.** No source-scoped lexical comparison across PT-BR, PT-PT and PALOP varieties is present, with region-labelled lexical items, meanings, frequency/register, geographic limits and evidence. The existing regional pages are not a lexical atlas. |

**Disposition:** all five units remain Partial. Existing collocation, false-friend, register and regional pages provide meaningful adjacent coverage, but do not satisfy the broader requested inventories. No learner-facing page, catalog identity, route or publication status changed. Aggregate crosswalk figures remain **1,320 rows / 889 unique IDs / 145 Partial-family IDs / 97 mapped-subtype conflicts / 0 mapped-vs-Partial conflicts**.


## 2026-12-03 coordination figures Partial adjudication — units 804–805 and 812

Inspected the full `coordination` body in `syntax.ts`, the dedicated `syntactic-rhetorical-figures` draft in the same module, and the `coordinating` / `subordinating` bodies in `conjunctions.ts`.

| Unit | Actual body evidence | Decision / remaining scope |
|---:|---|---|
| 804 — coordination with asyndesis | `syntactic-rhetorical-figures` explicitly defines assíndeto, distinguishes it from an ordinary list, gives a constructed example and explains its stylistic effect; the draft cites Ciberdúvidas. | **Map to dedicated draft owner.** The page is `status: "draft"`; this confirms structural ownership only. Claim-level source/example review and publication approval remain open. |
| 805 — coordination with multiple conjunctions | The same draft defines polissíndeto as deliberate coordinator repetition and contrasts it with assíndeto. `coordinating` also covers paired forms such as `ou… ou…`, `quer… quer…` and `nem… nem…`. | **Map to dedicated draft owner.** The requested structural pattern has an explicit owner; full scope and claim-level review remain open because the page is draft. |
| 812 — false-equivalent conjunctions | `coordinating` and `subordinating` explain Portuguese conjunction classes and syntax; `false-friends` gives lexical examples but no conjunction-specific transfer inventory. | **Keep Partial.** Need a sourced contrastive set of high-risk Ukrainian–Portuguese conjunction pairs, context-dependent equivalents and diagnostics; generic false-friend coverage is not sufficient. |

**Disposition:** units 804 and 805 move from Partial to `mapped — dedicated (draft)`; unit 812 remains Partial. This is structural ownership, not claim-level closure or publication readiness. No learner-facing page content or publication status changed. Aggregate crosswalk figures: **1,320 rows / 889 unique IDs / 143 Partial-family IDs / 97 mapped-subtype conflicts / 0 mapped-vs-Partial conflicts**.


## 2026-12-03 adverbial noun-phrase modification and register Partial body audit — units 771 and 781

Inspected the full adverb pages in `adverbs.ts` (overview, position, degree and related entries), the deep adverb pages in `adverbs-deep.ts`, and the candidate quantifier page in `determiners.ts`.

| Unit | Actual body evidence | Decision / remaining scope |
|---:|---|---|
| 771 — adverbial modification of the noun phrase | `adverbs-overview` distinguishes adverbs modifying verbs, adjectives, adverbs and whole utterances; `adverbs-degree` contrasts `muito interessante` with `muito trabalho`; `quantifiers-overview` treats quantification within NP. | **Keep Partial.** The pages correctly distinguish degree-adverb modification from nominal quantification, but do not establish an inventory or syntactic analysis of adverb-like NP modifiers (e.g. `quase`, `até`, `mesmo`), their attachment, scope and category diagnostics. Do not misclassify nominal quantifiers as adverbs to force a match. |
| 781 — adverbial register variation | `adverb-position` gives scope/position diagnostics and notes PT-BR/PT-PT frequency and naturalness differences; the inspected adverb pages do not provide a register-labelled lexical inventory. | **Keep Partial.** No systematic colloquial/neutral/formal/academic contrasts for adverbs or adverbial locutions, with variety, genre, frequency and source labels, were found. General register guidance elsewhere is not adverb-specific evidence. |

**Disposition:** both units remain Partial. The existing pages provide useful category and scope distinctions but do not meet the requested NP-modification or register-variation scope. No learner-facing page, catalog identity, route or publication status changed. Aggregate crosswalk figures remain **1,320 rows / 889 unique IDs / 143 Partial-family IDs / 97 mapped-subtype conflicts / 0 mapped-vs-Partial conflicts**.


## Поточний повний перелік Partial

Повний перевірений перелік 143 унікальних Partial-family ID, згрупований за доменами й з позначенням draft/review/anomaly-кандидатів, міститься в `docs/audits/current/PARTIAL-CROSSWALK-CONFLICT-REGISTER-2026-12-03.md` у розділі **«Повний актуальний реєстр Partial»**. Перерахунок канонічної таблиці: **1,320 рядків / 889 унікальних ID / 97 різних повторних статусів / 0 mapped-vs-Partial / 143 Partial-family ID**. Попередні згадки 1,379 рядків були помилковим агрегатом і виправлені в актуальних підсумках.


## 2026-12-03 numeral coverage implementation — units 163–178 (10 units)

Created nine new learner-facing draft pages in `src/content/pages/numerals.ts` and registered them in `src/content/catalog.ts`:

- **163 multiplicative numerals** → `multiplicative-numerals`
- **164 fractional numerals** → `fractional-numerals`
- **165 collective numerals** → `collective-numerals`
- **166 decimal numbers** and **167 percentages** → `decimals-and-percentages`
- **171 durations** → `durations`
- **172 money amounts** → `money-amounts`
- **173 measurements and units** → `measurements-units`
- **174 ranges and intervals** → `ranges-intervals`
- **178 numerals as noun phrases** → `numerals-as-noun-phrases`

Each draft includes a Ukrainian explanation, productive patterns, examples and common errors; the pages distinguish PT/BR lexical and construction differences where relevant. Crosswalk status is reconciled to `mapped — dedicated (draft)` for structural ownership only. These ten units are not claim-level or publication-ready closures: sources, detailed fact-checking, editorial review and build/CI checks remain required. Aggregate Partial-family count decreases from 143 to **133**; total rows remain 1,320 and unique IDs 889. No base-branch changes.


## 2026-12-03 pragmatic speech-act implementation — units 654, 658, 661 and 673

Added four dedicated Ukrainian-facing draft pages in `src/content/pages/pragmatics.ts` and registered them in `src/content/catalog.ts`:

- **654 offers** → `offers`: offers of an action, service or item; distinguished from requests and invitations.
- **658 agreement/disagreement** → `agreement-disagreement`: direct and mitigated agreement, partial agreement and disagreement.
- **661 refusal** → `refusals`: direct/softened refusal, reasons, alternatives and register.
- **673 conversational implicature** → `conversational-implicature`: contextual inference, scalar inference, cancellability and indirect answers.

All repeated Partial rows for these IDs were reconciled in place to `mapped — dedicated (draft)`, avoiding mapped-vs-Partial conflicts. The pages are draft owners, not publication-ready closures; source verification and editorial review remain open. Partial-family inventory decreases from 133 to **129**.


## 2026-12-03 semantic implementation — units 616, 619–624, 628–629, 645–646

Added five dedicated draft pages in `src/content/pages/semantics.ts` and registered them in `src/content/catalog.ts`:

- **616** → `lexical-vs-grammatical-meaning`: lexeme meaning vs grammatical meaning and form.
- **619, 621–624** → `lexical-aspect-classes`: states, activities, accomplishments and achievements, with diagnostics and contrasts.
- **620** → `event-structure`: process, culmination, transition and result state.
- **628–629** → `continuation-termination`: continuation vs cessation/completion, including continuar a, seguir a, deixar de, parar de, terminar de and the recent-past use of acabar de.
- **645–646** → `ambiguity-diagnostics`: lexical/scope ambiguity vs structural attachment ambiguity and interpretation procedure.

All repeated Partial rows for these 11 IDs were reconciled in place to `mapped — dedicated (draft)`. These are substantive draft owners, not claim-level or publication-ready closure; specialist/source review and CI remain required. Remaining Partial-family inventory decreases from 129 to **118**.


## 2026-12-03 discourse and text-type implementation — units 686, 688–694 and 701

Added five dedicated draft pages in `src/content/pages/discourse.ts` and registered them in `src/content/catalog.ts`:

- **686** → `paragraph-cohesion`: topic progression, reference chains, connective relations and paragraph diagnostics.
- **688–691** → `discourse-modes`: narrative, descriptive, expository and argumentative text sequences.
- **692–693** → `formal-journalistic-prose`: academic/formal prose and journalistic structure, attribution and evidence.
- **694** → `spoken-discourse`: turn-taking, backchannels, repair, ellipsis and spoken interaction.
- **701** → `paraphrase-reformulation`: lexical and grammatical paraphrase, voice changes and nominal recoding.

All repeated Partial rows for these nine units were reconciled in place to `mapped — dedicated (draft)`. The new material is draft-level, not publication-ready; sources, claim-level review and CI remain open. Partial-family inventory decreases from 118 to **109**.


## 2026-12-03 phonetics implementation — 17 units (551, 557–560, 568–569, 572–581)

Added six dedicated draft pages in `src/content/pages/phonetics.ts` and registered them in `src/content/catalog.ts`:

- **551, 560** → `phonological-system`: phoneme/allophone diagnostics and consonant classification.
- **557–559** → `vowel-glide-sequences`: oral diphthongs, triphthongs, glides and hiatus.
- **568–569** → `syllable-structure`: onset/nucleus/coda, phonotactics and syllabification procedure.
- **572–574** → `prosody-intonation-rhythm`: prosodic phrasing, intonation, prominence and rhythm.
- **575–578** → `connected-speech-processes`: reduction, deletion, elision, linking and resyllabification, distinguished from orthographic contractions and clitic syntax.
- **579–581** → `ipa-pronunciation-workflow`: IPA conventions, dictionary/audio lookup and unfamiliar-word decoding workflow.

All repeated Partial rows for these 17 units were reconciled in place to `mapped — dedicated (draft)`. Because these topics are specialist and variety-sensitive, phonetics specialist review and verified variety-labelled audio/source examples are mandatory before publication. Partial-family inventory decreases from 109 to **92**.


## 2026-12-03 pronoun and relative-construction implementation — units 120, 134–135

Added three dedicated draft owners in `src/content/pages/pronouns.ts` and registered them in `src/content/catalog.ts`:

- **120** → `pronoun-omission`: null subject conditions, contrastive overt subjects, recoverability and variety notes; explicitly distinguishes subject omission from null objects.
- **134** → `o-que-constructions`: direct/embedded questions, o que é que and relative uses.
- **135** → `free-relative-constructions`: quem/o que/onde free relatives contrasted with headed relative clauses.

All repeated Partial rows for these IDs were reconciled to `mapped — dedicated (draft)`. Remaining Partial-family count decreases from 92 to **89**. These are draft pages and still require source/claim review and editorial QA.


## 2026-12-03 sentence-type and directive implementation — units 836–840, 847 and 851

Added four dedicated draft pages in `sentence-types-production-2.ts` and catalogued them:

- **836** → `hortative-exhortative`: inclusive vamos + infinitivo, literal motion and discourse uses.
- **837** → `directive-constructions`: direct imperatives, indirect questions and formal subjunctive/conditional requests.
- **838 and 840** → `affirmative-marked-declaratives`: polarity, emphasis, topicalization and marked declarative focus.
- **847** → existing `imperative-softening-intensification` draft owner; broader particle/intonation inventory remains open.
- **851** → existing regional page `sentence-type-variation-pt-br-pt-pt` in `regional.ts`, expanded with question, address and imperative/clitic examples plus a comparison table.

All repeated Partial rows for these six units were reconciled to `mapped — dedicated (draft)`. These are draft owners only; specialist source review, variety-specific evidence and publication QA remain open. Remaining Partial-family inventory decreases from 89 to **83**.


## 2026-12-03 punctuation and cataphora implementation — units 601–605, 609–610, 612 and 642

Expanded existing owners rather than creating duplicate pages:

- **601–605, 609–610, 612** → `punctuation` in `spelling.ts`: dash/dialogue, quotation and nested quotes, parentheses/brackets, question/exclamation marks, ellipsis points, punctuation with topic/focus and direct speech, and end-of-line word division.
- **642** → `anaphora-cataphora` in `discourse.ts`: forward-reference diagnostics, cataphoric examples, and distinction between coreference and associative links.

All repeated Partial rows for these nine units were reconciled in place. Remaining Partial-family inventory decreases from 83 to **74**. Existing pages are expanded, but source/claim verification and editorial review remain open.


## 2026-12-03 lexical coverage implementation — units 712, 713, 715, 717 and 718

Added five dedicated draft pages in `src/content/pages/lexical-grammar.ts` and registered them in `src/content/catalog.ts`:

- **712** → `multiword-expressions`: collocations, idioms, lexicalized compounds and routine formulas.
- **713** → `formulaic-sequences`: social, discourse and text-organizing sequences with function and register labels.
- **715** → `lexical-calques`: calques vs false friends, government errors and collocational interference, with a verification workflow.
- **717** → `lexical-register-variation`: neutral/formal/administrative/academic lexical choices.
- **718** → `lexical-regional-variation`: region-labelled lexical comparison and evidence requirements for PT-BR/PT-PT/PALOP claims.

All repeated Partial rows for these five units were reconciled to `mapped — dedicated (draft)`. Lexical dictionary/corpus verification remains required. Partial-family inventory decreases from 74 to **69**.


## 2026-12-03 sociolinguistic variation implementation — units 729, 731, 737, 738, 740 and 742

Added and catalogued `sociolinguistic-variation` in `regional.ts`. It covers social variation, spoken vs written channel, pronunciation, lexical choice, agreement and discourse/pragmatic variation. It provides a shared evidence-card model (variety, register, region, frequency, source) and cautions against treating socially or regionally marked forms as errors or generalising from a single speaker.

All repeated Partial rows for these six units were reconciled to `mapped — dedicated (draft)`. The page is a framework draft, not a verified empirical atlas; each concrete regional/social claim still needs source evidence. Remaining Partial-family inventory decreases from 69 to **63**.


## 2026-12-03 specialized conjunction implementation — units 798–801 and 812

Added `specialized-conjunctions` in `conjunctions.ts` and registered it. The page covers conformative linkers (conforme/segundo/consoante), proportional structures (à medida que, quanto mais… mais), modal/hypothetical comparison (como se), and locative linkers (onde/aonde/de onde). It explicitly warns that locative onde forms are relative/interrogative adverbs in relevant analyses, not automatically conjunctions. It also supplies a contrastive method for Ukrainian-Portuguese conjunction equivalents.

All repeated Partial rows for units 798–801 and 812 were reconciled to `mapped — dedicated (draft)`. Grammar/source review remains open. Remaining Partial-family inventory decreases from 63 to **58**.


### Phrase-internal structure implementation — units 854–859 (2026-12-04)

- Added the dedicated draft guide `phrase-internal-structure` in `src/content/pages/syntax.ts` and registered it in `src/content/catalog.ts`.
- Covers adjective phrases (AdjP), adverb phrases (AdvP), complements of nouns, noun modifiers, apposition, and complements of adjectives. Distinguishes head-selected complements from degree modifiers, restrictive from appositive modification, and syntactic apposition from selected nominal complements.
- Added Portuguese examples and Ukrainian functional contrasts, with explicit caveats where terminology varies across grammatical frameworks. Sources include Eckhard Bick's *Portuguese Syntax* (AdjP/AdvP and group-level functions), Ciberdúvidas on noun/adjective complements and modifiers, and the Tycho Brahe Portuguese parsing manual.
- Reconciled all 6 matching crosswalk rows for units 854–859 to `mapped — dedicated (draft); claim-level review open`. This is structural ownership, not final claim-level validation or publication readiness.
- Remaining Partial-family inventory: **52** (from 58). No base-branch changes.


## 2026-12-04 spatial, nominal-government and comparative coverage — units 200, 208, 213 and 215

Added four dedicated draft owners and catalog identities:
- **200** → `spatial-prepositions`: static location, source, path, goal, boundary and orientation, with a spatial-role matrix and regional caveats.
- **208** → `comparative-markers`: equality/inequality, relative superlative, `em comparação com`, and the distinct syntactic functions of `que`, `do que`, `como`, `quanto` and `de`.
- **213** → `nominal-government`: prepositional complements selected by nouns, adjectives and adverbs; distinction from possession and free modification.
- **215** → `preposition-meaning-contrasts`: participant-role and lexical-meaning contrasts across predicates, plus selected government vs free adjuncts and sourced PT-PT/PT-BR variation.

Sources include UNESP work on spatial image schemas, a semantic classification of Portuguese prepositions, Tycho Brahe/UNICAMP syntactic annotation, Pereira, Pinto & Pratas (2014), Ciberdúvidas, Linguagem.pt and a 2024 *Languages* study of prepositional accusatives.

All four matching crosswalk rows now map to dedicated draft owners. Partial-family inventory decreases from **38 to 34** (22 exact `partial`, 12 qualified Partial statuses). Aggregate crosswalk remains 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. The pages remain drafts; claim-level, regional and specialist review remain open.


## 2026-12-04 lexical aspect, temporal adverbials and indicative overview — units 263, 288 and 289

- **263** → strengthened the existing `lexical-aspect-classes` owner in `semantics.ts`: states, activities, accomplishments and achievements; predicate/argument sensitivity; telicity; and `durante` vs `em` diagnostics. No duplicate page was created.
- **288** → expanded `time-adverbs` and `ja-ainda`: deictic and anaphoric time, reference-time anchoring, frequency, duration, starting/ending boundaries, and interaction with tense/aspect. Corpus-based `por/durante` variation is qualified rather than reduced to a regional binary.
- **289** → added the dedicated draft `indicative-overview` page and catalog entry, covering the function of indicativo, its tense map, compound forms, future/epistemic readings, and terminology variation.
- All three units now have visible dedicated draft owners. The register falls from **34 to 31 Partial-family IDs**: **19 exact `partial` and 12 qualified**. Structural progress against the 143-unit Partial worklist: **112/143 (78.3%)**, with 31 remaining. Catalog: **424 unique IDs**. Crosswalk remains 1,320 rows / 889 inventory IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts.
- **TDD RED:** test-only HEAD `d31609f` failed exactly at the three missing content contracts (271 passed, 3 failed; [Validate static site run 47369995186](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47369995186)). Reference QA on that test-only HEAD passed [run 47369995120](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47369995120). Final implementation requires fresh exact-HEAD CI; draft status and claim-level review remain open.


## 2026-12-04 resolution — unit 390 (pragmatic uses of negation)

Expanded the existing canonical `pragmatics-overview` page in `src/content/pages/pragmatics.ts`; no duplicate catalog ID or route was created. The page now distinguishes propositional correction/repair, metalinguistic rejection, interactional rejection of a prior speech act, direct and indirect refusals, mitigation and PT-BR findings on variant negation and multimodal cues. It links to the existing `refusals`, `agreement-disagreement`, `conversational-implicature` and syntactic-negation owners. PT-BR word-order and gesture findings are explicitly scoped and are not generalised to PT-PT or PALOP.

Both repeated crosswalk rows for unit 390 now agree on `mapped — dedicated (draft)`. This is structural ownership only; claim-level verification, PT-PT/PALOP evidence and specialist review remain open. Partial-family inventory decreases from **28 to 27 IDs** (15 exact `partial`, 12 qualified); structural progress is **116/143 (81.1%)**. Aggregate crosswalk remains 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts.


## 2026-12-04 resolution — unit 428 (right dislocation)

Added a dedicated `right-dislocation` draft page in `src/content/pages/syntax.ts`, registered it in `src/content/catalog.ts`, and cross-linked it from `topicalization` and `information-structure`. The guide defines right dislocation / `deslocação à direita` / `antitópico` as a right-peripheral phrase with a referential correlate inside the clause, and requires syntax, information status and prosody to be considered together. It distinguishes the construction from left dislocation, ordinary postverbal subjects, unintegrated afterthoughts and heavy-NP shift.

Evidence is variety-scoped. Abalada (2011) discusses PE antitopics/contractopics, including right-peripheral subjects and overt/null correlates; De Rosa (2021) gives illustrative PB examples for subject/object/indirect/prepositional correlates but reports no antitopic tokens in the analysed written heritage-speaker corpus. Garassino (2024) provides a peer-reviewed Romance overview. The page does not infer equal frequency or a universal clitic template across varieties.

Both repeated rows for 428 now agree on `mapped — dedicated (draft)`. This is structural ownership only; the page remains draft pending claim-level verification and specialist review. Partial-family inventory decreases from **27 to 26 IDs** (14 exact `partial`, 12 qualified); structural progress is **117/143 (81.8%)**. Aggregate crosswalk remains 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts.


## 2026-12-04 resolution — units 442 and 443

| Unit | Resolved owner | Evidence-based disposition |
|---:|---|---|
| 442 — constituent tests | `phrase-constituents` in `src/content/pages/fundamentals.ts` | **mapped — dedicated (draft)**; substitution, movement, coordination, clefting and question-answer diagnostics are explained with examples and warnings that no single test is infallible |
| 443 — ambiguity and attachment | `ambiguity-diagnostics` in `src/content/pages/semantics.ts`, supported by `phrase-constituents` | **mapped — dedicated (draft)**; competing PP attachment parses, verbal vs nominal attachment, coordination ambiguity, relative-clause repair and contextual/prosodic caveats are explicit |

Both repeated crosswalk rows for each unit are reconciled to `mapped — dedicated (draft)`. Unit 443 reuses the existing ambiguity owner already associated with structural ambiguity (inventory unit 646); this is a deliberate crosswalk reuse, not a duplicate content page. The mapping remains structural: source-claim review, independent specialist review and publication readiness remain open.
