# Partial crosswalk repeated-row conflict register

**Date:** 2026-12-04  
**Branch:** `audit/coverage-benchmark-2026-11-29`  
**Source:** `docs/audits/current/INVENTORY-CATALOG-CROSSWALK-2026-11-29.md`

## Purpose

The crosswalk has 1,320 data rows for 889 distinct inventory IDs. Repeated rows represent successive audit passes, but some later rows changed candidate owners or dispositions without explicitly reconciling the earlier evidence. This register began as a diagnostic baseline. Its adjudication sections now record page-first decisions, align the corresponding repeated rows in the canonical crosswalk, and preserve unresolved scope caveats. A `mapped` disposition means a structural owner is evidenced; it does not close claim-level review or imply publication readiness.

## Findings

- **97** inventory IDs have more than one distinct Status value after the current page-first adjudication passes (141 in the original 2026-12-03 baseline).
- **0** IDs remain with both `mapped — …` and Partial-family statuses (all 44 original mapped-vs-Partial conflicts have now been adjudicated).
- **3** unique IDs still have a Partial-family disposition in the current crosswalk; this count includes qualified Partial labels and does not imply 47 missing pages.
- The other **97** conflicts are differences among mapped subtypes or candidate/disposition labels; these can still change interpretation and need reconciliation.
- Do not use “last row wins” as a canonical resolution rule. Later evidence may be more specific, but it may also omit an earlier constraint.
- Resolve each conflict by re-opening the actual canonical page(s), comparing the evidence notes, checking whether the page is draft/review/published, and deciding whether the unit's scope is fully met. Preserve an audit trail for each resolution.

## Mapped-vs-Partial conflicts (highest priority)

| Unit | Inventory topic | Distinct statuses | Source rows |
|---:|---|---|---|

## All repeated-row status conflicts

| Unit | Inventory topic | Distinct statuses | Source rows |
|---:|---|---|---|
| 318 | infinitive control | mapped — dedicated; mapped — dedicated/embedded | 570, 1431 |
| 340 | participle agreement | mapped — embedded candidate; mapped — embedded | 592, 1453 |
| 345 | repetitive constructions | mapped — dedicated/embedded; mapped — dedicated | 621, 1477 |
| 359 | `poder / dever / querer` | mapped — dedicated; mapped — embedded | 635, 1491 |
| 360 | phase vs tense vs aspect | mapped — dedicated/embedded; mapped — embedded | 636, 1492 |
| 369 | `se` in lexicalised constructions | mapped — embedded; mapped — dedicated | 669, 1521 |
| 377 | negative indefinites | mapped — embedded; mapped — dedicated | 698, 1548 |
| 378 | `ninguém` | mapped — dedicated; mapped — embedded | 699, 1549 |
| 382 | `jamais` | mapped — dedicated; mapped — embedded | 703, 1553 |
| 383 | `nem` | mapped — dedicated; mapped — embedded | 704, 1554 |
| 388 | negation and clitic placement | mapped — embedded; mapped — dedicated/embedded | 709, 1559 |
| 389 | negation and mood | mapped — embedded; mapped — dedicated/embedded | 710, 1560 |
| 393 | interrogative pronouns | mapped — dedicated/embedded; mapped — dedicated | 734, 1583 |
| 405 | inversion | mapped — dedicated/embedded; mapped — dedicated | 746, 1595 |
| 416 | null-subject syntax | mapped — dedicated; mapped — embedded | 781, 1625 |
| 417 | predicate structure | mapped — embedded; mapped — dedicated/embedded | 782, 1626 |
| 422 | adjuncts | mapped — dedicated; mapped — dedicated/embedded | 787, 1631 |
| 430 | pseudo-clefts | mapped — dedicated; mapped — embedded | 795, 1639 |
| 431 | focus | mapped — dedicated/embedded; mapped — dedicated | 796, 1640 |
| 436 | control | mapped — dedicated; mapped — dedicated/embedded | 801, 1645 |
| 448 | explanatory coordination | mapped — embedded; mapped — dedicated | 843, 1676 |
| 449 | conclusive coordination | mapped — embedded; mapped — dedicated | 844, 1677 |
| 455 | discourse connectives | mapped — dedicated; mapped — dedicated/embedded | 850, 1683 |
| 456 | subordinate clauses overview | mapped — embedded; mapped — dedicated/embedded | 871, 1703 |
| 463 | non-restrictive relatives | mapped — dedicated; mapped — embedded | 878, 1710 |
| 472 | conformative clauses | mapped — dedicated candidate; mapped — draft candidate | 887, 1719 |
| 473 | proportional clauses | mapped — dedicated candidate; mapped — draft candidate | 888, 1720 |
| 474 | modal clauses | mapped — dedicated candidate; mapped — draft candidate | 889, 1721 |
| 475 | locative clauses | mapped — dedicated candidate; mapped — draft candidate | 890, 1722 |
| 476 | reduced clauses overview | mapped — dedicated candidate; mapped — draft candidate | 891, 1723 |
| 477 | infinitival reduced clauses | mapped — dedicated candidate; mapped — draft candidate | 892, 1724 |
| 478 | gerundial reduced clauses | mapped — dedicated candidate; mapped — draft candidate | 893, 1725 |
| 479 | participial reduced clauses | mapped — dedicated candidate; mapped — draft candidate | 894, 1726 |
| 480 | finite vs non-finite subordination | mapped — dedicated candidate; mapped — dedicated | 895, 1727 |
| 481 | clause mood selection | mapped — embedded; mapped — dedicated/embedded | 896, 1728 |
| 482 | subordinate-clause punctuation | mapped — dedicated candidate; mapped — dedicated | 897, 1729 |
| 487 | relative onde | mapped — dedicated; mapped — dedicated/embedded | 926, 1754 |
| 489 | preposition + relative | mapped — embedded; mapped — dedicated/embedded | 928, 1756 |
| 492 | relative-clause punctuation | mapped — embedded candidate; mapped — dedicated/embedded | 931, 1759 |
| 503 | existential ter in Brazilian usage | mapped — dedicated; mapped — dedicated/embedded | 962, 1789 |
| 506 | temporal fazer | mapped — dedicated/embedded; mapped — embedded | 965, 1792 |
| 507 | impersonal predicates | mapped — embedded; mapped — dedicated/embedded | 966, 1793 |
| 510 | passive vs resultative | mapped — dedicated; mapped — dedicated/embedded | 969, 1796 |
| 511 | nominal agreement overview | mapped — embedded; mapped — dedicated | 990, 1816 |
| 513 | determiner agreement | mapped — dedicated; mapped — embedded | 992, 1818 |
| 516 | mixed-gender agreement | mapped — embedded; mapped — dedicated/embedded | 995, 1821 |
| 517 | coordinated subjects | mapped — dedicated/embedded; mapped — embedded | 996, 1822 |
| 518 | collective nouns | mapped — embedded; mapped — dedicated/embedded | 997, 1823 |
| 519 | a gente agreement | mapped — dedicated; mapped — dedicated/embedded | 998, 1824 |
| 520 | haver agreement | mapped — dedicated; mapped — dedicated/embedded | 999, 1825 |
| 522 | numeral agreement | mapped — embedded; mapped — dedicated/embedded | 1001, 1827 |
| 524 | semantic vs grammatical agreement | mapped — embedded; mapped — dedicated/embedded | 1003, 1829 |
| 525 | agreement in complex noun phrases | mapped — embedded; mapped — dedicated/embedded | 1004, 1830 |
| 526 | derivation vs inflection | mapped — dedicated/embedded; mapped — dedicated | 1025, 1850 |
| 536 | nominalisation | mapped — dedicated/embedded; mapped — dedicated | 1035, 1860 |
| 540 | conversion / zero derivation | mapped — embedded candidate; mapped — embedded | 1039, 1864 |
| 546 | productive vs lexicalised derivation | mapped — embedded; mapped — dedicated | 1065, 1870 |
| 554 | unstressed-vowel reduction | mapped — embedded; mapped — dedicated/embedded | 1082, 1897 |
| 561 | r/rr | mapped — dedicated; mapped — dedicated/embedded | 1089, 1904 |
| 563 | x | mapped — dedicated; mapped — dedicated/embedded | 1091, 1906 |
| 571 | word stress patterns | mapped — embedded; mapped — dedicated/embedded | 1099, 1914 |
| 588 | accentuation | mapped — dedicated/embedded; mapped — dedicated/draft | 1136, 1950 |
| 589 | oxytone/paroxytone/proparoxytone patterns | mapped — dedicated; mapped — dedicated/embedded | 1137, 1951 |
| 593 | tilde | mapped — dedicated; mapped — dedicated/embedded | 1141, 1955 |
| 598 | comma | mapped — embedded; mapped — dedicated | 1146, 1960 |
| 606 | punctuation with coordination | mapped — embedded; mapped — dedicated/embedded | 1154, 1968 |
| 607 | punctuation with subordination | mapped — embedded candidate; mapped — dedicated | 1155, 1969 |
| 611 | hyphenation | mapped — dedicated candidate; mapped — draft candidate | 1179, 1973 |
| 613 | compound spelling | mapped — embedded; mapped — draft candidate | 1181, 1975 |
| 627 | inception | mapped — dedicated; mapped — dedicated/embedded | 1209, 2009 |
| 630 | resultative meaning | mapped — dedicated; mapped — dedicated/embedded | 1212, 2012 |
| 632 | possibility | mapped — dedicated; mapped — embedded | 1214, 2014 |
| 633 | necessity | mapped — dedicated; mapped — embedded | 1215, 2015 |
| 637 | definiteness | mapped — dedicated; mapped — dedicated/embedded | 1219, 2019 |
| 638 | specificity | mapped — embedded; mapped — dedicated | 1220, 2020 |
| 640 | deixis | mapped — embedded; mapped — dedicated/embedded | 1222, 2022 |
| 641 | anaphora | mapped — embedded; mapped — dedicated/embedded | 1223, 2023 |
| 644 | scope | mapped — dedicated; mapped — dedicated/embedded | 1226, 2026 |
| 667 | pragmatic particles | mapped — dedicated/embedded; mapped — dedicated | 1269, 2068 |
| 670 | pragmatic uses of diminutives | mapped — dedicated; mapped — dedicated/embedded | 1272, 2071 |
| 674 | discourse-sensitive interpretation | mapped — embedded; mapped — dedicated/embedded | 1276, 2075 |
| 677 | theme/rheme | mapped — dedicated; mapped — embedded | 1299, 2097 |
| 679 | given/new information | mapped — dedicated; mapped — embedded | 1301, 2099 |
| 680 | contrastive focus | mapped — dedicated; mapped — dedicated/embedded | 1302, 2100 |
| 682 | lexical cohesion | mapped — embedded; mapped — dedicated | 1304, 2102 |
| 683 | textual reference | mapped — dedicated/embedded; mapped — dedicated | 1305, 2103 |
| 695 | direct speech | mapped — dedicated candidate; mapped — draft candidate | 1317, 2115 |
| 696 | indirect speech | mapped — dedicated candidate; mapped — draft candidate | 1318, 2116 |
| 697 | reported speech | mapped — dedicated; mapped — draft candidate | 1319, 2117 |
| 699 | deictic shift in reported speech | mapped — embedded; mapped — draft candidate | 1321, 2119 |
| 700 | pronoun shift in reported speech | mapped — embedded; mapped — draft candidate | 1322, 2120 |
| 705 | verb–preposition collocations | mapped — dedicated; mapped — dedicated/embedded | 1347, 2145 |
| 710 | semantic restrictions on lexical combinations | mapped — dedicated/embedded; mapped — embedded | 1352, 2150 |
| 725 | standard vs descriptive variation | mapped — dedicated; mapped — dedicated/embedded | 1387, 2184 |
| 730 | register variation | mapped — dedicated; mapped — dedicated/embedded | 1392, 2189 |
| 736 | article variation | mapped — dedicated; mapped — embedded | 1398, 2195 |
| 741 | variation in syntax | mapped — dedicated/embedded; mapped — embedded | 1403, 2200 |

## Resolution protocol

1. Treat the current page body, catalog owner and editorial status as primary evidence; candidate IDs alone are not proof of coverage.
2. Separate **structural ownership** from **claim-level validation**. A draft owner can justify a structural mapping only when the relevant distinction is actually present; it does not justify publication readiness.
3. If the repeated rows refer to materially different scopes, split the inventory unit only through an explicit inventory change, not by silently choosing one row.
4. If a row is obsolete, retain its line reference in the resolution note and explain why the newer disposition supersedes it.
5. Update the canonical crosswalk only after the row pair/group has been adjudicated. Add a focused regression test when a closure depends on a specific distinction.
6. Recompute Partial counts from one canonical disposition per unit only after reconciliation; until then, report provisional counts with the normalization method.



## Adjudication pass 1 — infinitive and gerundial constructions (2026-12-03)

The following repeated-row conflicts were resolved against the canonical page bodies, not by row recency:

| Unit | Decision | Page-level evidence | Remaining boundary |
|---:|---|---|---|
| 322 | **mapped — embedded** | `impersonal-infinitive` explicitly treats perception verbs `ver`, `ouvir`, `sentir` with a separate perceived participant; examples include `Vi-os chegar` and `Ouvi a porta fechar-se`. | Finite complement alternatives and regional preferences still need claim-level review. |
| 324 | **mapped — embedded** | `infinitive-prepositions` explicitly defines `ao + infinitivo` as temporal and gives `ao chegarmos` / `Ao entrares`; `infinitival-reduced-clauses` independently includes `Ao chegar`. | Contrast with finite `quando` clauses and aspectual readings remains a depth check. |
| 329 | **mapped — dedicated** | The dedicated `gerundial-reduced-clauses` page covers independent gerundial predication, simultaneity, manner, context-dependent causal/conditional readings, subject identification and distinction from `estar + gerúndio`. | Fine-grained register and regional-frequency evidence remains open; the page remains draft. |

The three Partial-family rows were updated to these evidence-backed structural dispositions. The corresponding earlier/later repeated rows now agree, reducing the baseline from 141 to **138** conflicting IDs and from 44 to **41** mapped-vs-Partial conflicts. No publication status was changed.

### Partial-family cases retained after page review

| Unit | Decision | Why Partial remains |
|---:|---|---|
| 320 — infinitival clauses | **retain Partial** | The dedicated reduced-infinitive page covers purpose, temporal clauses and separate subjects, but does not yet provide a complete typology across infinitival complements, clause functions and syntactic diagnostics. |
| 341 — aspectual periphrases overview | **retain Partial** | `aspect-overview` gives a phase formula (`começar a / continuar a / acabar de`) but lacks an integrated map with explained examples and boundaries for the phase system. |
| 343 — continuative constructions | **retain Partial** | `other-periphrases` covers `andar a` and `ficar a`, while `aspect-overview` merely names `continuar a`; no actual explanation/example of `continuar a` was found. |
| 349 — `continuar a` | **retain Partial** | No construction-specific treatment was found in the periphrases module; a bare mention in the aspect formula is not substantive coverage. |

| 368 — anticausative `se` | **retain Partial** | `se-middle` explicitly labels itself middle/anticausative and gives causative alternations, but the inventory separately lists middle and anticausative; the page does not yet establish whether these are distinct intended units or overlapping labels with separate diagnostics. |

These six cases were not promoted. Their Partial status is an evidence-based scope decision, not a claim that no related material exists.


## Adjudication pass 2 — questions and coordination punctuation (2026-12-03)

| Unit | Decision | Page-level evidence | Remaining boundary |
|---:|---|---|---|
| 407 | **mapped — dedicated** | Dedicated `echo-questions` page covers reactive repetition for unheard words, surprise, quantity/reference clarification and contextual wh-in-situ; `sentence-type-vs-intonation` adds prosodic interpretation. | Both pages remain draft; detailed prosodic variation still needs review. |
| 409 | **mapped — embedded** | `questions-yesno` has a dedicated expected-answer/bias section with negative PT-BR and PT-PT examples, neutral comparison and explicit context/prosody/discourse caveats. | Response-polarity patterns and a fuller presupposition account remain depth checks. |
| 410 | **mapped — dedicated** | Dedicated `rhetorical-questions` page distinguishes information-seeking from obvious-answer, evaluative and reproachful rhetorical uses. | Draft status and claim-level review remain open. |
| 411 | **mapped — embedded** | `sentence-type-vs-intonation` explains prosodic contribution, yes/no question intonation, echo/surprise and the difference between prosody and punctuation. | No detailed contour inventory or perception/production progression. |
| 454 | **mapped — embedded** | `punctuation` explicitly contrasts comma with `mas` and no comma with `e`; `coordinating` adds connector-placement punctuation notes. | Multi-member lists and coordination edge cases need further depth. |

The corresponding repeated-row dispositions were aligned to these page-backed mappings. Together with pass 1, the original baseline of 141 conflicting IDs is now **133**, with **36** mapped-vs-Partial conflicts remaining.

### Partial-family cases retained after this pass

| Unit | Decision | Why Partial remains |
|---:|---|---|
| 451 — coordinated adjectives | **retain Partial** | `coordination` gives a predicative adjective pair (`O livro é interessante e completo`), but does not yet teach coordinated attributive adjective phrases, shared modification and agreement diagnostics as a system. |
| 464 — free relatives | **retain Partial pending owner verification** | The newer row points to `relative-quem`, but no canonical page body with that ID was located in the inspected source modules. The catalog/crosswalk reference alone is not proof of a module-backed owner; verify the loader-selected page before promotion. |

No content-page editorial status was changed, and no claim-level closure was asserted.


## Adjudication pass 3 — free relatives (2026-12-03)

| Unit | Decision | Page-level evidence | Remaining boundary |
|---:|---|---|---|
| 464 | **mapped — embedded** | The canonical `relative-quem` page is module-backed and marked `review`. It explicitly identifies `quem quiser` as a free-relative construction without an overt nominal antecedent and contrasts it with an antecedent-bearing relative clause. | The wider paradigm (`o que`, `quanto`, etc.) and diagnostics for nominal distribution remain depth checks. |

This resolves the last repeated-row mapped-vs-Partial conflict in this pass without treating one example as proof of exhaustive coverage. The repeated-status register now contains **132** conflicting IDs, including **35** mapped-vs-Partial conflicts.


## Adjudication pass 4 — derivation and compound nouns (2026-12-03)

| Unit | Decision | Page-level evidence | Remaining boundary |
|---:|---|---|---|
| 537 | **mapped — embedded** | `word-formation-affixes` explicitly lists adjectival suffix families `-ável/-ível`, `-oso`, `-al`, with examples and category-change framing. | Base-class diagnostics and productivity restrictions need more depth. |
| 538 | **mapped — embedded** | The same page explicitly lists verbal suffixes `-izar`, `-ecer`, `-ificar` and examples `organizar`, `anoitecer`, `simplificar`. | Base restrictions, semantic subclasses and productivity limits remain depth checks. |
| 542 | **mapped — dedicated** | `compound-nouns` defines the class, distinguishes internal structures and teaches component-sensitive plural formation with several examples. | Lexical exceptions and orthographic edge cases remain claim-level checks. |

### Partial-family cases retained after this pass

| Unit | Decision | Why Partial remains |
|---:|---|---|
| 451 — coordinated adjectives | **retain Partial** | The syntax overview gives a predicative pair (`O livro é interessante e completo`), but does not systematically cover attributive adjective coordination, shared modification and agreement diagnostics. |
| 541 — compounding | **retain Partial** | The dedicated compound-noun page is strong for one word class, but a general compounding overview across nouns, adjectives and other classes is not established by the affix page. |
| 545 — lexicalisation | **retain Partial** | The affix page notes lexicalised derivations and restricted suffix choice, but does not systematically teach semantic opacity, productivity loss and the boundary between productive patterns and stored lexemes. |

This pass resolves three repeated-row conflicts from direct page evidence. The register now contains **129** conflicting IDs, including **32** mapped-vs-Partial conflicts.


## Adjudication pass 5 — epistemic and pragmatic functions (2026-12-03)

| Unit | Decision | Page-level evidence | Remaining boundary |
|---:|---|---|---|
| 636 | **mapped — embedded** | `modality-overview` explicitly explains epistemic possibility through `poder + infinitivo` and gives `Ele pode estar em casa`; future/conditional readings add inference resources. | Evidential source types and inference-strength contrasts need depth. |
| 660 | **mapped — embedded** | The `question-tags` page covers confirmation checks (`não é?`, PT-PT verb-repetition tags, `pois não?`, PT-BR `né?`) with regional and contextual distinctions; yes/no questions add biased-polar patterns. | Broader dialogue sequencing and response strategies remain depth checks. |
| 664 | **mapped — embedded** | `politeness` teaches conditional indirect requests; `register-and-directness` contrasts neutral and formal formulations. | Epistemic qualification, approximation and evidential distance are not yet a full hedge inventory. |
| 669 | **mapped — embedded** | `pragmatics-overview` explicitly treats corrective `Não`; `negation-nao` supplies sentence and constituent negation. | Refusal, mitigation, disagreement and rhetorical negation remain depth checks. |

These four units now have page-backed embedded owners. Their broader pragmatic inventories remain open at claim level; no publication status was changed.


## Adjudication pass 6 — retain Partial where evidence is narrower than the inventory unit (2026-12-03)

The following 24 repeated-row conflicts were resolved conservatively by aligning the over-broad mapped row to `partial`. The existing page owner remains useful evidence, but it does not cover the full inventory scope.

| Unit | Final disposition | Reason Partial is retained |
|---:|---|---|
| 320 — infinitival clauses | **partial** | The reduced-infinitive page covers important functions but not a complete typology, distribution and syntactic diagnostics. |
| 341 — aspectual periphrases overview | **partial** | Aspect is explained and phase periphrases are named, but there is no usable inventory and contrastive map of the full system. |
| 343 — continuative constructions | **partial** | `andar a` and `ficar a` are covered; the continuative class and contrasts remain incomplete, especially `continuar a`. |
| 349 — `continuar a` | **partial** | It is named in a formula but has no focused construction-level explanation. |
| 357 — `ter de / ter que` | **partial** | `ter de` is covered; the paired `ter que` pattern and regional/register boundaries are not established. |
| 451 — coordinated adjectives | **partial** | No systematic coverage of attributive coordination, shared modification, ambiguity and agreement diagnostics. |
| 541 — compounding | **partial** | Compound nouns are covered, but a general account across word classes and structures is absent. |
| 545 — lexicalisation | **partial** | Lexicalisation is mentioned, but semantic opacity and productivity loss are not taught systematically. |
| 583 — regional pronunciation variation | **partial** | The `pronunciation-variation` draft links AD-CLUP, CORAA NURC-SP (21 aligned audio files), the Braga sociolinguistic corpus (90 hours), PORTULAN and PALMA. The 2012 IJA poster lists all 20 exact stimuli; public transcripts confirm seven phrase-level matches: #2 and #11 in sample 20 (Marinha Grande, Leiria), #3 in sample 139 (Santa Maria da Feira, Aveiro), #8 and #19 in sample 23 (Sé, Porto), #13 in sample 37 (Cinfães, Viseu), and #12 in sample 92 (Castelo, Lisboa). The candidate #4 in sample 121 was rejected after checking the full transcript: it contains repetitions (`é … é muito … é diferente`), not the exact stimulus phrase. One-word #17 (`livros`) occurs in sample 119 (Santa Maria Maior, Vila Real), while #16 (`porque`) occurs in multiple records; these are ambiguous occurrences, not unique mappings. Eleven stimulus strings remain without a located occurrence; all audio timecodes are unresolved. Keep Partial: sample-level joins, speaker/context metadata and specialist review remain open. |
| 601 — dash | **partial** | The sign is listed, but dialogue, parenthetical/emphatic uses and dash/hyphen distinction are not systematically taught. |
| 609 — punctuation and information structure | **partial** | The relationship is stated, but comma/dash placement is not mapped to topic, focus, dislocation and prosodic boundaries. |
| 628 — continuation | **partial** | Continuation is named; `continuar a` lacks focused explanation and diagnostics. |
| 701 — paraphrase and grammatical reformulation | **partial** | Indirect speech covers one subtype, not a general paraphrase/restructuring system. |
| 712 — multiword expressions | **partial** | Collocations and prepositional locutions do not establish a taxonomy spanning idioms, compounds, routines and fixed expressions. |
| 713 — formulaic sequences | **partial** | Examples exist, but no systematic inventory or retrieval/production progression. |
| 715 — lexical calques | **partial** | Selected transfer errors are corrected, but no calque taxonomy or systematic correction strategy exists. |
| 717 — lexical variation by register | **partial** | Address/directness contrasts do not establish lexical register pairs and genre-conditioned choices. |
| 718 — lexical variation by region | **partial** | Regional variation is acknowledged, but no source-scoped lexical comparison across varieties is provided. |
| 729 — social variation | **partial** | Address pages cover some social factors, not a broader map of age, class, community and urban/rural variation. |
| 731 — spoken vs written variation | **partial** | Country pages note oral/written differences, but no systematic cross-domain comparison exists. |
| 737 — pronunciation variation | **partial** | Selected contrasts are covered, not a conditioned regional/social/register map. |
| 738 — lexical variation | **partial** | Selected cautions/examples do not form a structured lexical comparison across varieties and genres. |
| 740 — variation in agreement | **partial** | Selected non-canonical patterns are covered, not a variety-by-variety account across constructions. |
| 742 — variation in discourse/pragmatics | **partial** | Selected address/particle/formula differences do not form a country/community/genre map. |

## Adjudication pass 7 — page-backed embedded/dedicated mappings (2026-12-03)

| Unit | Final disposition | Page-level evidence | Remaining boundary |
|---:|---|---|---|
| 368 — anticausative `se` | **mapped — embedded** | `se-middle` explicitly calls the construction medial/anticausative, gives the patient-subject formula, causative alternations and contrasts with passive/reflexive readings. | Fine-grained diagnostics for borderline middle readings remain a depth check. |
| 599 — semicolon | **mapped — embedded** | `punctuation` assigns the semicolon a stronger internal-boundary function and explicitly asks whether coordinated parts already contain commas. | A fuller taxonomy and worked multi-clause examples remain a depth check. |
| 743 — evidence-scoped regional notes | **mapped — dedicated** | `pluricentric` explicitly requires country/source-scoped descriptions where there is sufficient descriptive basis and warns against generalising African Portuguese as one grammar. | Claim-by-claim bibliographic provenance remains a separate quality-control task. |

### Remaining mapped-vs-Partial conflict

| Unit | Status | Next verification |
|---:|---|---|
| 581 — pronunciation of unfamiliar words | **unresolved** | Crosswalk points to `reading-rules`, but the corresponding module-backed page body was not located in the inspected page modules. Do not promote or downgrade until the canonical page owner and content are verified. |

After passes 6–7, the crosswalk still has 1,320 data rows and 889 unique IDs. **98** IDs retain differing statuses across repeated rows; only **one** is a mapped-vs-Partial conflict (unit 581). This adjudication changes crosswalk mapping statuses only; it does not change editorial publication status or certify full claim-level completeness.


## Page-owner audit of additional Partial units — passes 9–12 (2026-12-03)

A further 30 units were promoted from Partial-family to mapped after direct inspection of canonical page bodies. Each mapping is structural; the remaining scope caveats are deliberately retained.

| Unit | Disposition | Verified page-level owner | Remaining depth check |
|---:|---|---|---|
| 116 — `lhe` vs `o/a` | **mapped — dedicated** | `lhe-vs-o` directly contrasts indirect-object `lhe` with direct-object `o/a/os/as`, with examples. | Lheísmo and colloquial PT-BR object strategies. |
| 121 — emphatic pronouns | **mapped — embedded** | `subject-pronouns` covers contrastive subjects; `prepositional-pronouns` covers tonic forms after prepositions. | Unified inventory of emphatic/contrastive environments. |
| 140 — pronouns in discourse | **mapped — embedded** | `cohesion-reference` teaches referential anaphora and pronoun reference chains in connected text. | Deixis and broader topic-continuity diagnostics. |
| 151 — relative clauses and clitic placement | **mapped — embedded** | `proclisis` identifies relative operators as clitic triggers; `advanced-relatives` covers relative-clause structures. | Full interaction across clause types and registers. |
| 160 — clitic placement and register | **mapped — embedded** | `clitic-placement` and `clitics-br-pt` contrast PT-PT written enclisis with PT-BR colloquial proclisis and formal/colloquial patterns. | Within-variety register and spoken/written continuum. |
| 177 — numerals as determiners | **mapped — embedded** | `cardinals` contrasts bare quantity with `os dois irmãos`. | Full determiner/pronoun distribution. |
| 181 — large-number syntax | **mapped — embedded** | `cardinals` teaches `milhão + de`, PT-PT long scale and PT-BR `bilhão`. | Arbitrarily large compound-number syntax. |
| 201 — direction and destination | **mapped — embedded** | `prep-a`, `prep-para` and `por-para` teach destination, goal and path contrasts. | Fine-grained selection across motion predicates. |
| 202 — temporal prepositions | **mapped — embedded** | `prep-a`, `prep-em` and `prep-other` teach time points, endpoints and starting points. | Full duration/deadline contrast. |
| 203 — cause | **mapped — embedded** | `compound-prepositions` teaches `por causa de`; `prep-por` identifies cause. | Contrast with causal conjunctions. |
| 204 — purpose | **mapped — embedded** | `prep-para` and `compound-prepositions` teach purpose, including `a fim de + infinitive`. | Contrast with finite `para que` clauses. |
| 205 — means and instrument | **mapped — embedded** | `prep-com` has an explicit instrument/means section and examples. | Wider instrumental-adjunct inventory. |
| 206 — origin/source | **mapped — embedded** | `prep-de` explicitly teaches origin. | Informational-source and source-type contrasts. |
| 207 — manner | **mapped — embedded** | `prep-com` explicitly gives `com cuidado` as manner. | Wider manner-PP distribution. |
| 210 — preposition + infinitive | **mapped — dedicated** | `infinitive-prepositions` teaches `PREP + INF` and core prepositions with examples. | Subject interpretation and finite alternatives. |
| 214 — prepositional complements | **mapped — embedded** | `verb-complement-types` distinguishes PP arguments; `argument-vs-adjunct` supplies diagnostics. | Predicate-by-predicate valency. |
| 265 — productive verbal morphology | **mapped — embedded** | `word-formation-affixes` teaches `-izar`, `-ecer`, `-ificar` with examples. | Inflection/derivation boundary and wider productivity restrictions. |
| 268 — present with habitual meaning | **mapped — embedded** | `presente` explicitly lists habitual meaning. | Habitual/progressive contrast and frequency diagnostics. |
| 269 — present with generic meaning | **mapped — embedded** | `presente` explicitly lists general-fact/generic use. | Representative generic statements and generic/habitual diagnostics. |
| 281 — tense and discourse reference | **mapped — embedded** | `sequence-of-tenses` frames subordinate tense against the main clause and names the temporal relations. | Full speech-time/reference-time/event-time model. |
| 283 — anteriority | **mapped — embedded** | `sequence-of-tenses` names anteriority; pluperfect/compound-tense pages supply forms. | Cross-construction paradigm. |
| 284 — simultaneity | **mapped — embedded** | `sequence-of-tenses` gives a simultaneous reported-speech example; imperfect adds overlap/background. | Full mapping across reporting and subordinate types. |
| 285 — posteriority | **mapped — embedded** | `sequence-of-tenses` gives `Disse que viria`; conditional teaches future-in-the-past. | Interaction with future and subordinate mood selection. |
| 299 — relative clauses and mood | **mapped — embedded** | `futuro-subjuntivo` explicitly includes future-reference free relatives; `subjunctive-triggers` covers non-specific contexts. | Full specific/non-specific and restrictive/non-restrictive contrast. |
| 303 — independent subjunctive | **mapped — embedded** | `subjunctive-overview` identifies rare independent uses and gives `Talvez venha`, `Oxalá corra bem`. | Optative/exhortative/concessive discourse distribution. |
| 309 — epistemic modality | **mapped — embedded** | `modality-overview` defines possibility/supposition and gives epistemic `poder + infinitive`. | Graded epistemic/evidential scale and source contrasts. |
| 311 — volitional modality | **mapped — embedded** | `subjunctive-triggers` groups querer/desejar/preferir/esperar under volition. | Desire/intention/willingness/directive-force distinctions. |
| 313 — infinitive overview | **mapped — embedded** | `personal-vs-impersonal` integrates subject identity/control; personal, impersonal and finite/non-finite pages provide paradigms. | Clitics, full complement/adjunct range and regional distribution. |
| 375 — constituent negation | **mapped — embedded** | `negation-nao` explicitly distinguishes constituent from sentence negation (`Quero café, não chá`). | Scope, focus, prosody and ambiguity diagnostics. |
| 387 — contrastive negation | **mapped — embedded** | `negation-nao` gives constituent contrast and corrective negation; `information-structure` covers focus. | Full scope/contrastive-focus system. |

These 30 decisions do not reduce the 97 remaining repeated-status conflicts, because they concern units whose rows were Partial-only rather than mapped-vs-Partial conflicts. The broader Partial-family inventory now contains **196** unique IDs; it remains a separate content-completeness workstream.


## Further Partial page-owner audit — tense, lexical ambiguity and conjunctions (2026-12-03)

Twelve additional Partial-only units were mapped to existing page content. These are embedded structural mappings with the remaining depth explicitly retained.

| Unit | Disposition | Verified page-level owner | Remaining depth check |
|---:|---|---|---|
| 494 — relative-clause mood | **mapped — embedded** | `futuro-subjuntivo` includes future-reference free relatives; `subjunctive-triggers` covers non-specific/search antecedents. | Full restrictive/explanatory and specific/non-specific selection matrix. |
| 647 — lexical ambiguity | **mapped — embedded** | `false-friends` teaches context-dependent polysemy/ambiguity with `pasta` and `eventualmente`. | Homonymy-vs-polysemy taxonomy and systematic disambiguation procedure. |
| 782 — conjunction system overview | **mapped — embedded** | `coordinating` and `subordinating` provide the two core system overviews. | Unified cross-map of constituent/clause coordination, locutions, correlatives and connective adverbs. |
| 785 — conjunctive locutions | **mapped — embedded** | `subordinating` and subordinate-clause pages give `ainda que`, `assim que`, `já que`, `para que`; `compound-prepositions` helps delimit adjacent categories. | Consolidated taxonomy of conjunctive vs prepositional vs adverbial connectives. |
| 788 — adversative conjunctions | **mapped — embedded** | `coordinating` distinguishes conjunction `mas` from connective adverbs `porém/contudo/todavia`, with mobility/punctuation examples. | Full diagnostics across theoretical traditions. |
| 789 — explanatory conjunctions | **mapped — embedded** | `coordinating` lists `pois`, `que`, `porque` in coordinating explanatory uses and contrasts causal subordination. | Detailed distributional diagnostics. |
| 790 — conclusive conjunctions | **mapped — embedded** | `coordinating` lists `logo`, `portanto`, `pois` and distinguishes `por isso` as connective expression. | Full construction-by-construction syntactic diagnostics. |
| 802 — conjunction vs discourse connective | **mapped — embedded** | `coordinating` distinguishes `mas` from mobile connective adverbs and `por isso`; `discourse-markers` gives discourse functions. | Complete mobility/co-occurrence/constituent-coordination diagnostic toolkit. |
| 803 — conjunction selection and meaning | **mapped — embedded** | `coordinating` and `subordinating` classify semantic relations and warn that semantic labels do not guarantee syntactic category; subordinate pages connect meaning with mood. | Decision procedure for polyfunctionality, register, factuality and distribution. |
| 806 — correlative conjunctions | **mapped — embedded** | `coordinating` includes `ou… ou`, `quer… quer` and negative `nem… nem`; table also lists additive correlation. | Full correlativity definition and parallelism/agreement diagnostics. |
| 808 — additive correlative patterns | **mapped — embedded** | `coordinating` explicitly lists `não só… mas também`. | Wider pairs and full parallelism/agreement rules. |
| 813 — fixed conjunctive expressions | **mapped — embedded** | `coordinating`, `subordinating` and subordinate pages contain several fixed expressions. | Consolidated inventory separating conjunctional locutions from prepositional locutions and adverbial connectives. |

The crosswalk still contains **97** repeated-status conflicts, all among mapped subtypes/candidate labels; none are mapped-vs-Partial. The Partial-family count is now **184** unique IDs.


## Additional Partial page-body audit — interaction and text genres (2026-12-03)

Reviewed the canonical bodies in `src/content/pages/pragmatics.ts` and `src/content/pages/discourse.ts`, rather than relying on catalog titles or related links. No status promotions were justified in this batch; the existing Partial dispositions remain conservative and evidence-backed.

| Unit | Scope checked | Page evidence | Decision / remaining gap |
|---:|---|---|---|
| 654 | Offers | `speech-acts` gives requests, advice and invitations; its overview mentions proposals. | **Keep partial.** No explicit offer formulas, offer–acceptance/rejection sequences or register/variety contrasts. |
| 658 | Agreement and disagreement | `speech-acts`, `modal-particles` and `discourse-markers` supply adjacent interactional resources. | **Keep partial.** No systematic agreement scale, disagreement mitigation, response-token inventory or commitment distinctions. |
| 661 | Refusal | `speech-acts` and `politeness` cover requests/directness; `negation-nao` covers polarity/correction. | **Keep partial.** Refusal is not developed as a speech-act family with mitigation, reasons, alternatives or response sequences. |
| 673 | Conversational implicature | `pragmatics-overview` explains context-dependent indirect requests and utterance force. | **Keep partial.** No explicit inference model, cancellability, conversational maxims or worked implicature diagnostics. |
| 686 | Paragraph-level cohesion | `discourse-overview` gives anaphora and logical links; `cohesion-reference` covers reference chains. | **Keep partial.** Sentence-level cohesion does not establish paragraph progression, topic-chain maintenance or paragraph transitions. |
| 688 | Narrative discourse | Tense/aspect and reported-speech pages provide relevant grammatical resources; discourse overview is generic. | **Keep partial.** No narrative macrostructure, event progression, viewpoint or orientation/complication/resolution model. |
| 689 | Description | Adjective, copula and noun-phrase pages provide descriptive grammar. | **Keep partial.** No descriptive-text organization, spatial sequencing or attribute-ordering framework. |
| 690 | Exposition | Discourse markers and information structure provide adjacent connective tools. | **Keep partial.** No expository genre structure, explanatory sequencing or definition–example–conclusion pattern. |
| 691 | Argumentation | Modality, focus and discourse markers provide stance and logical links. | **Keep partial.** No claim/evidence/warrant/counterargument model or argumentative progression. |
| 692 | Academic/formal prose | `register-and-directness` contrasts neutral, conversational, formal and written formulations. | **Keep partial.** No academic stance, hedging/reporting conventions, citation language or genre-level organization. |
| 693 | Journalistic prose | Reported speech and discourse markers are relevant resources. | **Keep partial.** No news structure, headline/lead conventions, attribution practices or journalistic register account. |
| 694 | Spoken discourse | Discourse markers include conversational continuation prompts; pragmatics covers contextual interaction. | **Keep partial.** No systematic turn-taking, adjacency pairs, repair, overlap, disfluency or spoken/written comparison. |

This is a negative adjudication pass, not a claim that the topics lack all supporting material. Related grammar pages are not promoted to structural owners when they only supply adjacent examples or tools. No catalog/page content or status was changed in this pass.

Historical baseline at the preceding pass: 1,320 data rows / 889 unique IDs / 97 repeated-status conflicts / 0 mapped-vs-Partial conflicts / 184 Partial-family IDs. A subsequent sentence-type adjudication pass recalculated the current totals below.


## Sentence-type and illocutionary-force Partial adjudication — 12 dedicated draft owners (2026-12-03)

Re-read the actual page bodies and source lists in `syntax-production.ts`, `coverage-closure-production-3.ts`, `sentence-types-production.ts` and `sentence-types-production-2.ts`. Twelve units now have substantive, topic-specific page owners. Their crosswalk disposition is **mapped — dedicated candidate**, not published or claim-level closed: every owner remains `status: "draft"` and still needs specialist review.

| Unit | Page owner | Evidence in the actual body | Remaining qualification |
|---:|---|---|---|
| 833 | `exclamatives` | Que + NP/adjectival models, como + predicate, tão/tanto/quão/quanto, evaluative que…que clauses, ellipsis, negative evaluation, and explicit exclamative/question/interjection boundaries; four Ciberdúvidas sources. | Full prosodic and regional review; the focused word-order page is separately tracked under 846. |
| 835 | `optative-wish-constructions` | Que + conjuntivo, Oxalá, Tomara que, Quem me dera + infinitive/que-clause; 4 use cases, 10 examples, 3 formulas and 6 sources including Ciberdúvidas and Universidade de Coimbra. | Mood selection, curse/wish subtypes and regional distribution. |
| 841 | `sentence-fragments` | Recoverable ellipsis, nominal reactions, verbless adjectival answers, headings/signs and discourse fragments; 6 use cases, 11 examples and 4 sources. | Full taxonomy of verbless predication and genre-specific licensing. |
| 843 | `question-tags` | Six formula patterns and six use cases; distinguishes PT-PT `não saiu?`, `não é?`, `pois não?` from colloquial PT-BR `né?`; six sources including a Brazilian study of `pois não`. | Claim-level verification and PALOP coverage. |
| 844 | `echo-questions` | Repetition, clarification, surprise, referent/number repair and wh-in-situ; 5 use cases, 11 examples and 4 sources including IARI PT-PT and Figueiredo Silva & Grolla on PT-BR. | Prosody and broader regional distribution. |
| 845 | `rhetorical-questions` | Dedicated definition and distinction between assumed answers, evaluation/reproach and context-dependent force; examples, error warning, regional caveat and 2 references. | Fuller subtype and prosodic diagnostics. |
| 846 | `exclamative-word-order` | Five use cases and 14 examples: canonical order without obligatory inversion, que + NP, full evaluative clauses, focus/fronting and elliptical fragments; 3 sources. | Prosodic and regional claims. |
| 848 | `sentence-type-vs-speech-act` | Explicitly distinguishes grammatical form from contextual action and illustrates interrogative requests and declarative directives; 2 use cases, 4 examples and 2 references. | Reviewed diagnostic framework and fuller speech-act inventory. |
| 849 | `sentence-type-vs-intonation` | Explicit syntax/prosody distinction with interrogative and echo/surprise readings, written-example limitation and 2 references. | Actual contour inventories and PT-BR/PT-PT acoustic contrasts are not covered. |
| 850 | `sentence-type-vs-punctuation` | Four use cases and 14 examples covering syntax vs terminal punctuation, question/exclamation marks, interjection boundaries, vocative commas and informal `?!`; 2 references. | Editorial and variety-specific punctuation review. |
| 852 | `illocutionary-force-and-grammatical-form` | Directives, indirect requests and declaratives interpreted as information, complaint or hints according to shared context and intonation; 3 use cases, 6 examples and 2 references. | Complete assertive/directive/commissive/expressive/declaration taxonomy and diagnostics. |
| 853 | `grammaticalisation-of-discourse-functions` | Lexical vs discourse-marker `olha`, `aliás` polyfunctionality and constructional specialization; 4 use cases, 8 examples and 5 sources including Fagard, Lopes, Mendes & Lejeune. | Keep diachronic claims construction-specific; no universal trajectory inferred from frequency. |

**Retained Partial after body review:**
- **836 — hortative/exhortative constructions:** relevant examples and a Fortaleza PT-BR study are mentioned in the earlier draft note, but no dedicated canonical page owner was confirmed; do not generalize the evidence to PT-PT/PALOP.
- **837 — direct vs indirect directives:** `speech-acts` and `politeness` offer adjacent contrasts, but no complete directive taxonomy/diagnostic framework was found.
- **838 — affirmative polarity:** affirmative declaratives occur implicitly; no explicit polarity system was mapped.
- **840 — marked declaratives:** topic/focus pages are adjacent mechanisms, not a systematic taxonomy of marked declaratives.
- **842 — answer fragments:** `minimal-answers` is still review-status; answer types and response conditions remain unreviewed.
- **847 — imperative softening/intensification:** the draft has only two broad use cases and examples; notably, three of its listed Ciberdúvidas sources concern punctuation/interjections rather than imperative mitigation. The source mismatch and missing particle/intonation inventory make promotion premature.
- **851 — PT-BR/PT-PT sentence-type variation:** individual question/imperative contrasts exist, but no consolidated cross-type comparison.

The crosswalk was recalculated after the 12 status changes: **1,320 data rows / 889 unique IDs / 97 repeated-status conflicts / 0 mapped-vs-Partial conflicts / 172 Partial-family IDs**. The 97 remaining conflicts are mapped subtype/label disagreements, not mapped-vs-Partial disagreements.


## Null arguments, ellipsis and related reference structures — 11 owner mappings (2026-12-03)

Inspected the actual canonical bodies in `core-production-3.ts`, `reference-production-2.ts` and `coverage-closure-production-2.ts`, plus the phonology owner in `phonetics.ts`. Eleven units now have sufficiently substantive dedicated/integrated structural owners to change their crosswalk disposition to mapped candidate. This is **not** content approval: every dedicated owner remains draft, and the shared null-subject owner remains draft.

| Unit | Owner | Body evidence | Remaining work |
|---:|---|---|---|
| 876 | `null-direct-objects` | 3 use cases, 5 examples, 3 sources; distinguishes transitivity/intransitivity, anaphoric/situational recovery, generic readings, null-complement anaphora and DP/clitic alternatives. | Licensing conditions and variety restrictions. |
| 877 | `null-oblique-objects` | 2 use cases, 4 examples, 3 sources; distinguishes selected PP arguments from adjuncts and preserves lexical prepositions in frames such as `gostar de`. | Argument/adjunct diagnostics and variety licensing. |
| 878 | `null-possessors` | 4 use cases, 7 examples, 3 sources; distinguishes internal null possessors, external possessor subjects and dative external possessors. | Construction taxonomy and regional claims. |
| 879 | `vp-ellipsis` | 3 use cases, 4 examples, 2 research sources; distinguishes V-stranding VP ellipsis from null-object/DP ellipsis, null-complement anaphora and gapping. | Detailed licensing diagnostics and EP/BP scope. |
| 880 | `emphatic-affirmation` | 3 use cases, 8 examples, 2 specialist sources; distinguishes contrastive `sim` from PT-PT finite-verb reduplication, without generalizing to PT-BR. | Claim-level, variety and register review. |
| 881 | `biased-polar-questions` | 3 use cases, 7 examples and a specialist source; distinguishes neutral from contextually biased polar questions and warns that negation alone does not prove bias. | Prosody and discourse-context diagnostics. |
| 883 | `bare-nominals` | 6 use cases, 10 examples, 3 sources; distinguishes kind/generic, weak existential, institutional/fixed and predicative readings, with a BP evidence caveat. | Matched minimal contrasts and regional review. |
| 884 | `brazilian-topic-subject` | 3 use cases, 5 examples, 3 sources; distinguishes a sourced topic-subject candidate from left dislocation and topicalized objects; explicitly scopes to PT-BR. | Claim/source review and explicit PT-PT/PALOP boundaries. |
| 885–887 | `null-and-expletive-subjects` | One integrated draft with 5 use cases, 14 examples and 3 sources distinguishes referential pro, indefinite 3PL agents, generic subjects, weather/existential/impersonal clauses and partial-null-subject variation. | Keep these as three inventory units but one shared page owner; subtype-specific licensing and specialist review remain open. |

**Retained Partial:**
- **882 — minimal answers to yes/no questions:** the substantive `minimal-answers` owner is still `review`; its alias is not a second content owner. Review must verify answer types and response conditions before mapping.
- **888 — secondary stress:** the `stress-phonology` body has a single Major (2026) source and a specific BP rhythmic-hierarchy claim. PT-PT and style-specific evidence is absent, and the catalog's secondary-stress unit remains only embedded coverage; retain Partial pending claim-level validation and clearer canonical ownership.

After this batch the crosswalk has **1,320 data rows / 889 unique IDs / 97 repeated-status conflicts / 0 mapped-vs-Partial conflicts / 161 Partial-family IDs**. The 97 remaining conflicts are mapped subtype/label differences.


## Interjection system Partial adjudication — 16 structural owner mappings (2026-12-03)

Inspected the full `interjections` body in `fundamentals-production.ts` (13,351 characters, 12 use cases, 49 examples and 10 sources) and the `sentence-type-vs-punctuation` body in `sentence-types-production-2.ts` (4 use cases, 14 examples and 2 references). Sixteen units now have a real dedicated or embedded structural owner and are marked mapped candidate in the crosswalk. The `interjections` page remains `status: "draft"`; no unit is approved for publication or claim-level closure.

| Unit | Mapping | Evidence / remaining scope |
|---:|---|---|
| 814 | mapped — dedicated candidate | Overview groups reactions, greetings/farewells, attention calls, response tokens and discourse-management uses; distinguishes interjections, particles and discourse markers. Full taxonomy review remains. |
| 815–822 | mapped — embedded candidate | The body covers typical primary forms, secondary/interjectional lexical uses, locutions, vocal/written reactions, greetings/farewells, attention-getters, surprise/admiration, and pain/fear/relief. Inventories, phonetic transcription, prosody and regional acceptability remain incomplete. |
| 823–824 | mapped — embedded candidate | Claro/pois/exato, PT-BR que nada, hum/hã and bem/ora/então appear with contextual notes. This is not a comprehensive response-token or discourse-marker taxonomy; category boundaries remain context-sensitive. |
| 825–827 | mapped — embedded candidate | Interjection + vocative, particles vs autonomous reactions, and lexical items used interjectionally are explicitly contrasted. Construction coverage and syntactic diagnostics remain selective. |
| 828 | mapped — embedded candidate | The punctuation draft explicitly treats Ah, que bom... vs Ah! Que bom..., capitalization, vocative commas, ó + vocative and ?!; the whole punctuation system remains open. |
| 829 | mapped — dedicated candidate | Regional/register section distinguishes PT-PT ó pá!/epá/opá from PT-BR ué/nossa and Priberam's fixe/legal labels, supported by 10 sources. PALOP coverage and claim-level review remain absent. |

**Retained Partial:**
- **830 — Ukrainian-Portuguese false equivalents of interjections:** the page now includes direct COPLE2 evidence from both Ukrainian-L1 participants in the spoken subset (`ua006` and `ua008`), with audio-linked turns containing `ah`, `hum`, `hã?` and `eh pá`. The observed functions are turn opening, hesitation, clarification and colloquial discourse; no clear pragmatic misuse is demonstrated. A corpus-wide CQL query for `ai` returns 12 hits, none in the two Ukrainian-L1 transcript files. Gomes & Silva (2014) and Duarte & Carvalho (2018) remain contextual evidence, not proof of a false-equivalence error. Keep Partial: two speakers are a small sample and no incorrect Ukrainian–Portuguese interjection mapping has been observed.

The crosswalk now totals **1,320 data rows / 889 unique IDs / 97 repeated-status conflicts / 0 mapped-vs-Partial conflicts / 145 Partial-family IDs**. The 97 remaining conflicts concern mapped subtype/label variants.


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


## 2026-12-03 lexical variation and multiword-expression Partial adjudication — units 712–713, 715, 717–718

Inspected canonical bodies in `lexical-grammar.ts`, `pragmatics.ts`, `discourse.ts` and `regional.ts`. All five units remain Partial:

- **712 multiword expressions:** collocations are present, but idioms, compounds, routines and fixed expressions are not covered by one taxonomy.
- **713 formulaic sequences:** requests/invitations, discourse markers and collocations supply examples, not a function-labelled, register/variety-aware inventory or productive retrieval progression.
- **715 lexical calques:** selected false friends and unnatural collocations do not amount to a calque taxonomy or a reusable transfer-detection method.
- **717 lexical variation by register:** a few address/directness contrasts do not establish lexical choices across colloquial, formal, administrative, academic and journalistic registers.
- **718 lexical variation by region:** the regional overview is primarily grammatical/sociolinguistic; no sourced PT-BR/PT-PT/PALOP lexical atlas or bounded lexical comparison is present.

No mapped subtype was changed and no learner-facing page/catalog/route/publication status was edited. The existing aggregate crosswalk baseline is unchanged: 1,320 rows, 889 unique IDs, 145 Partial-family IDs, 97 mapped-subtype conflicts and zero mapped-vs-Partial conflicts.


## 2026-12-03 coordination figures adjudication — units 804–805 and 812

Re-opened the actual canonical bodies in `syntax.ts` and `conjunctions.ts`:

- **804 coordination with asyndesis:** `syntactic-rhetorical-figures` explicitly defines and exemplifies assíndeto, contrasts it with ordinary listing and polissíndeto, and supplies a diagnostic. Reconciled the crosswalk row to **mapped — dedicated (draft)**. The page remains draft; claim-level review is open.
- **805 coordination with multiple conjunctions:** the same dedicated draft explicitly defines polissíndeto; `coordinating` supplies paired coordinators. Reconciled the crosswalk row to **mapped — dedicated (draft)**. The page remains draft; claim-level review is open.
- **812 false-equivalent conjunctions:** the conjunction guides teach Portuguese classes but no contrastive Ukrainian–Portuguese false-equivalent inventory. Keep Partial.

The two Partial rows were reconciled in place rather than duplicated, so this creates no mapped-vs-Partial conflict. Current aggregate: 1,320 rows, 889 unique IDs, 97 mapped-subtype conflicts, zero mapped-vs-Partial conflicts and 143 unique Partial-family IDs. No learner-facing content or publication state changed.


## 2026-12-03 adverbial modification/register adjudication — units 771 and 781

Inspected `adverbs.ts`, `adverbs-deep.ts` and `determiners.ts` candidate owners. Both units remain Partial:

- **771 adverbial modification of the noun phrase:** the adverb pages distinguish degree modification from nominal quantification (e.g. `muito interessante` vs `muito trabalho`), but do not analyse adverb-like NP modifiers such as `quase`, `até` and `mesmo`, their attachment/scope or category diagnostics. Do not count determiners/quantifiers as adverbs.
- **781 adverbial register variation:** adverb pages discuss position/scope and limited PT-BR/PT-PT naturalness differences, but no register-labelled inventory of adverbs/adverbial locutions across colloquial, neutral, formal and academic usage was found.

No mapping or publication status changed. Aggregate remains 1,320 rows, 889 unique IDs, 58 Partial-family IDs, 97 mapped-subtype conflicts and zero mapped-vs-Partial conflicts.


## Повний актуальний реєстр Partial (звірено з crosswalk на 2026-12-04)

Поточний перелік перераховано з останнього статусу кожного з 889 ID у канонічному crosswalk. Після звірки одиниць 333, 408, 421, 390, 428, 442, 443 і 451 **залишилося 13 Partial-family ID**: 3 зі статусом `partial` та 10 із кваліфікованими Partial-статусами. У таблиці збережено поточних кандидатів-власників; наявність кандидата не означає достатньої глибини або закриття одиниці.

| Unit | Inventory topic | Current status | Candidate owner(s) |
|---:|---|---|---|
| 198 | `sobre` (second occurrence in the inventory) | partial / inventory anomaly | `prep-other` |










| 583 | regional pronunciation variation | partial — audio corpora linked; token-level alignment pending | pronunciation-variation; regional; phonetics-overview; consonants-phonetics |


| 830 | Ukrainian-Portuguese false equivalents of interjections | partial — two Ukrainian-L1 transcripts inspected; no target error confirmed | interjections; false-friends |



| 882 | minimal answers to yes/no questions | partial — review/alias candidate | `minimal-answers` (`syntax-closure-2.ts`, review); `minimal-yes-no-answers` (`reference-production-2.ts`, draft alias) |

**Важливі винятки та межі інтерпретації:**

- **198 (`sobre`)** — повторний інвентарний запис; це anomaly, а не автоматичне завдання на нову сторінку.

- **830, 842, 882 і 888** зберігають кваліфіковані draft/review/alias-статуси. Їх не можна рахувати як повністю закриті.
- **804 і 805** уже зіставлено з `syntactic-rhetorical-figures` як dedicated draft; **854–859** тепер мають окремого dedicated draft-власника `phrase-internal-structure`. Усі ці одиниці структурно зіставлені, але claim-level review і редакційне затвердження залишаються відкритими.
- Перелік не є списком 39 відсутніх сторінок: частина одиниць потребує поглиблення чинних сторінок, джерел, варіантних контрастів, прикладів або спеціалістичної перевірки.

**Поточний контрольний підсумок:** 1,320 рядків / 889 унікальних ID / 97 ID із різними повторними статусами / 0 mapped-vs-Partial конфліктів / **13 Partial-family ID**.

## 2026-12-03: numeral topics now have dedicated draft owners

Units **163, 164, 165, 166, 167, 171, 172, 173, 174 and 178** were moved out of the unresolved Partial list after nine dedicated drafts were added and catalogued in the numerals section. This is a structural ownership change only. The new pages are draft content and still need source/claim verification, editorial review and CI validation before they can be considered complete or published. Current Partial-family inventory: **133 unique IDs** (down from 143); the full list above is the remaining unresolved set.


## 2026-12-03 pragmatic speech-act drafts

Units **654, 658, 661 and 673** now have dedicated catalogued draft owners in `pragmatics.ts`: offers, agreement/disagreement, refusals and conversational implicature. The crosswalk’s repeated Partial rows for these IDs have been reconciled in place. Current unresolved Partial-family count: **129**. These are draft pages; source verification, editorial QA and CI validation remain open.


## 2026-12-03 semantic drafts

Units **616, 619–624, 628–629, 645–646** now have dedicated catalogued draft owners in `semantics.ts`. The crosswalk reconciles all repeated Partial rows for these IDs. Current unresolved Partial-family inventory: **118**. Drafts still need specialist/source verification, editorial QA and passing CI.


## 2026-12-03 discourse drafts

Units **686, 688–694 and 701** now have dedicated catalogued draft owners in `discourse.ts`. The crosswalk reconciles all repeated Partial rows for these IDs. Current unresolved Partial-family inventory: **109**. Drafts still need source/claim review, editorial QA and successful CI.


## 2026-12-03 phonetics drafts

Units **551, 557–560, 568–569 and 572–581** now have six dedicated catalogued draft owners in `phonetics.ts`. The crosswalk reconciles all repeated Partial rows. Current unresolved Partial-family inventory: **92**. Specialist review and variety-labelled source/audio verification remain mandatory; these drafts are not publication-ready.


## 2026-12-03 pronoun/relative drafts

Units **120, 134 and 135** now have dedicated catalogued draft owners in `pronouns.ts`; all repeated Partial rows were reconciled. Current unresolved Partial-family inventory: **89**. Drafts require source verification and editorial QA.


## 2026-12-03 sentence-type drafts

Units **836–840, 847 and 851** now have dedicated catalogued draft owners; units 838/840 share the polarity/marked-declarative page, and 851 uses the expanded existing regional owner. All repeated Partial rows were reconciled. Current unresolved Partial-family inventory: **83**. The drafts require source verification, variety review and editorial QA.


## 2026-12-03 punctuation/cataphora expansion

Units **601–605, 609–610, 612 and 642** now have expanded existing owners (`punctuation` and `anaphora-cataphora`); repeated Partial rows were reconciled. Current unresolved Partial-family inventory: **74**. Expanded material still needs source/claim verification and editorial QA.


## 2026-12-03 lexical coverage drafts

Units **712, 713, 715, 717 and 718** now have dedicated catalogued draft owners in `lexical-grammar.ts`; all repeated Partial rows were reconciled. Current unresolved Partial-family inventory: **69**. Dictionary/corpus verification and editorial QA remain open.


## 2026-12-03 sociolinguistic variation draft

Units **729, 731, 737, 738, 740 and 742** now share the dedicated `sociolinguistic-variation` draft. Current unresolved Partial-family inventory: **63**. The framework is in place; empirical examples and generalisations still need scoped sources and specialist review.


## 2026-12-03 specialized conjunction draft

Units **798–801 and 812** now have a dedicated catalogued owner, `specialized-conjunctions`. Current unresolved Partial-family inventory: **58**. Review the classification of locative linkers and verify all examples against grammar references before publication.


## 2026-12-04: compounding and lexical-creation draft owner — units 541, 543–545 and 547

Added and catalogued `compounding-and-lexical-creation` in `src/content/pages/word-formation.ts`. It covers morphological vs morphosyntactic composition; noun, adjective and verb compounds; adjective agreement patterns; lexical compound verbs vs syntactic verbal periphrases; lexicalisation, semantic opacity and productivity; and neologism mechanisms including borrowing/adaptation, blending, truncation and semantic extension. Source trail: the DGE `Dicionário Terminológico`, Ciberdúvidas on lexical creation and lexicalisation, and the 2022 `Estudos do léxico` volume.

The regression test was committed first and produced the expected RED on test-only HEAD `99b60dc`: 266 passed, 1 failed because the dedicated guide was absent (Validate static site run [47312709346](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47312709346)). The content and catalog owner were then added. All repeated crosswalk rows for the five IDs now point to the draft owner. This is structural coverage only; claim-level verification, regional/lexical review and editorial approval remain open.

Current Partial-family count: **47** (from 52). Aggregate crosswalk remains 1,320 rows / 889 unique inventory IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. No base-branch changes.


## 2026-12-04: irregular and suppletive verb paradigms — units 243, 252 and 253

Expanded the existing canonical `irregular-verbs` page in `src/content/pages/verbs.ts` rather than creating a duplicate topic. The guide distinguishes irregularity in stems/endings from orthographic accommodation; explains suppletivism and the historical stem series of `ser` and `ir`; and gives the major forms of `fazer` and `dizer`, including present, strong preterite, subjunctive, future subjunctive and participle. Sources: Ciberdúvidas on ser/ir and regular vs irregular verbs; Linguagem.pt on irregular paradigms; Priberam conjugation tables for fazer and dizer.

TDD RED: test-only HEAD `33b59ee` failed exactly because the expanded canonical guide was absent (267/268 passed; Validate static site run [47313864027](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47313864027)). The page expansion followed that failure. This is structural mapping only; the page remains draft pending claim-level, regional and editorial review.

Current Partial-family inventory: **44**. Crosswalk aggregate: 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. No new catalog identity or route was created.

## 2026-12-04: aspectual and phase periphrases — units 341, 343, 344, 349 and 350

Expanded the existing aspect-overview and continuation-termination pages in src/content/pages/semantics.ts; no duplicate page or catalog ID was created. The overview now distinguishes lexical aspect, grammatical viewpoint and phase operators, and maps inceptive, progressive, continuative, iterative, cessative/terminative and resultative constructions. The detailed phase page explains continuar a, andar a, ficar a, deixar de, parar de, terminar de and the context-sensitive readings of acabar de.

The examples distinguish PT-PT infinitival patterns from frequent PT-BR gerundial patterns without presenting a categorical ban. The source trail includes Ciberdúvidas on lexical vs grammatical aspect and verbal periphrases; Roberlei Bertucci's USP thesis on aspectual verbs in Brazilian Portuguese; Lúcia Moreira Pereira's UCPEL dissertation (sections on Brazilian and European Portuguese); and a Revista GELNE overview of aspectual periphrases.

**TDD RED:** test-only HEAD 65ee3bb failed exactly at the absent integrated phase map (268/269 passed; Validate static site [run 47325412748](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47325412748)). Reference QA [run 47325412725](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47325412725) passed typecheck, lint, content audit and build on the test-only HEAD. Content expansion followed the expected RED failure.

All repeated crosswalk rows for units 341, 343, 344, 349 and 350 now point to the existing expanded draft owners. Unit 357 (ter de / ter que) remains Partial for separate modal-construction and regional/register review. The Partial-family count decreases from 44 to **39**: 26 exact Partial and 13 qualified Partial IDs. Aggregate crosswalk remains 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. This is structural draft mapping, not final claim-level approval or publication readiness.



## 2026-12-04: modal necessity and ter de / ter que — unit 357

Expanded the existing canonical `ter-de` page in `src/content/pages/periphrases.ts`; no duplicate page, catalog ID or route was created. The guide now distinguishes:
- modal `ter de + infinitivo` and modal `ter que + infinitivo` as current variants for necessity/obligation;
- the separate relative-`que` reading in examples such as `Tenho muito que fazer` and `Não tenho nada que comer`;
- tense/person inflection on `ter`, with the lexical verb remaining in the infinitive;
- PT-PT/PT-BR frequency tendencies and register caveats, without treating either form as geographically exclusive or automatically incorrect.

The 70% / 30% ratio is explicitly limited to one reported PT-PT journalistic sample from 2012–2019. The cited author notes that the sample did not filter spoken vs written language or register, omitted some verb forms, and should not be generalized to all varieties. The PT-BR frequency statement is presented as a qualified tendency, not as a quantified result from that same sample.

Source trail: Ciberdúvidas (2016) on the historical normative distinction and actual modal use; Ciberdúvidas (2025) on contemporary usage and the limited corpus sample; Direção-Geral da Educação learning resource; Dicio lexical entry for the contemporary Brazilian description.

**TDD RED:** test-only HEAD `3df27e9` failed exactly because the canonical page did not yet contain the paired modal example `Tenho que trabalhar` (269/270 passed; Validate static site [run 47331212080](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47331212080)). The initial test locator was corrected after its first run exposed a test-selector mismatch; the subsequent RED failure reached the intended missing-content assertion. The content expansion followed that expected failure. The test was then aligned to the exact learner-facing examples and Ukrainian terminology in the expanded page.

All repeated crosswalk rows for unit 357 now point to the expanded canonical draft owner. Partial-family inventory decreases from 39 to **38** (25 exact `partial`, 13 qualified Partial statuses). Aggregate crosswalk remains 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. The page remains draft; claim-level and specialist review remain open.


## 2026-12-04: spatial, nominal-government and comparative coverage — units 200, 208, 213 and 215

Added and catalogued four draft owners:
- **200** — `spatial-prepositions`: location, source, path, goal, boundary and spatial orientation.
- **208** — `comparative-markers`: equality and inequality, superlative, `em comparação com`, and syntactic distinctions among comparative markers and prepositions.
- **213** — `nominal-government`: selected complements of nouns, adjectives and adverbs, distinct from possessive and free-modifier groups.
- **215** — `preposition-meaning-contrasts`: meaning/participant-role changes, lexical government vs adjuncts, and qualified variety notes.

All four current Partial rows have been reconciled to the new canonical draft owners. The active register now contains **31 IDs** (19 exact `partial`, 12 qualified), matching the crosswalk. Aggregate crosswalk: 1,320 rows / 889 unique IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. Structural draft mapping only; source claim review, specialist review and publication readiness remain open.

**TDD RED:** test-only HEAD `fdabef1` failed exactly at the missing `spatial-prepositions` owner (270/271 passed; Validate static site [run 47333202306](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47333202306)). A subsequent test run caught a selector/fixture mismatch: it searched for the abstract string `falar de` instead of the concrete example `Falei da Ana.`; the assertion was aligned to the learner-facing examples rather than changing correct Portuguese content.

**Exact source/test HEAD** `b7942b89ace8ed3e7c31b9cf93599a05f4546f17`: Reference QA [run 47334185904](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47334185904) passed typecheck, lint, `audit:content` and production build. Validate static site [run 47334185916](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47334185916) passed **271/271 tests**, typecheck, lint, static build, sitemap generation and artifact verification.

**Self-review:** no Critical or Important issue identified. Deferred: specialist review of the a/para spatial distinction across varieties, corpus evidence for regional movement constructions, and a deeper comparison of syntactic frameworks for comparative clause ellipsis and nominal complement terminology. This was author self-review, not independent review; all four pages remain `draft`.


## 2026-12-04 resolution — units 263, 288 and 289

Removed these three exact Partial IDs from the active list after verifying their canonical page bodies and catalog routes:

| Unit | Resolved owner | Evidence-based disposition |
|---:|---|---|
| 263 — lexical aspect | `lexical-aspect-classes` (existing canonical page) | **mapped — dedicated (draft)**; now includes four classes, argument-sensitive readings, telicity and duration/endpoint diagnostics |
| 288 — tense interpretation with temporal adverbials | `time-adverbs` + `ja-ainda` | **mapped — dedicated (draft)**; now maps deictic/anaphoric time, frequency, duration, boundaries, reference time and tense/aspect interaction |
| 289 — indicative overview | `indicative-overview` (new canonical page) | **mapped — dedicated (draft)**; now maps the indicative system, simple/compound forms, future/epistemic uses and variety terminology |

These are structural mappings only. The three owners remain draft; source-claim verification, specialist review, regional evidence and publication readiness remain open. The active register now contains **31 IDs** (19 exact `partial`, 12 qualified). Structural progress against the 143-unit Partial worklist: **112/143 (78.3%)**, with 31 remaining. Crosswalk aggregate: 1,320 rows / 889 unique inventory IDs / 97 differing repeated-status IDs / 0 mapped-vs-Partial conflicts. Catalog: 424 unique IDs.


## 2026-12-04 resolution — unit 333 (regular participles)

Expanded the existing canonical `participle` owner in `src/content/pages/gerund.ts`; no duplicate page or catalog route was created. The learner guide now gives the productive regular formation pattern (-ar → -ado; -er/-ir → -ido), a three-class paradigm, examples including `construído`, and a functional contrast among invariable compound-tense participles with `ter/haver`, agreeing passive participles with `ser`, and resultative/adjectival uses with `estar/ficar`. It cross-links the existing irregular and double-participle guides and explicitly cautions against treating auxiliary distribution as an exceptionless rule.

The canonical crosswalk rows for unit 333 now agree on **mapped — dedicated (draft)**. The full current Partial list above removes 333 and corrects the stale 213 exception note; unit 198 remains an inventory anomaly, not a new page request. Current Partial-family inventory: **30 IDs** (18 exact `partial`, 12 qualified). Structural progress: **113/143 (79.0%)**. This is structural ownership only; claim-level verification and specialist review remain open.


## 2026-12-04 resolution — unit 408 (alternative questions)

Added the dedicated `alternative-questions` guide in `src/content/pages/questions.ts` and registered the canonical route in `src/content/catalog.ts`. The page distinguishes choice questions with two or more explicit alternatives, the polar `A ou não?` pattern, indirect alternative questions introduced by `se`, optional correlative `ou...ou`, ordinary declarative disjunction, yes/no questions, wh-questions and confirmation tags. It avoids unsupported claims about region-wide prosodic patterns.

The canonical crosswalk rows for unit 408 now agree on **mapped — dedicated (draft)**. The current Partial list above removes 408. Current Partial-family inventory: **29 IDs** (17 exact `partial`, 12 qualified). Structural progress: **114/143 (79.7%)**. This is structural ownership only; source/claim review, regional prosodic evidence and specialist approval remain open.


## 2026-12-04 resolution — unit 421 (predicative complement)

Expanded the existing `predicative-complements` page in `src/content/pages/valency.ts`; no duplicate page or catalog route was created. The guide now distinguishes `predicativo do sujeito` from `predicativo do complemento direto`, defines copular and transitive-predicative frames, illustrates nominal/adjectival/prepositional/adverbial forms, and gives a direct-object clitic-substitution diagnostic (`Considero a Ana competente → Considero-a competente`). It contrasts participant predication with manner modification and flags secondary-predication and context-sensitive copular analyses rather than overstating them.

Both canonical crosswalk rows for unit 421 now agree on **mapped — dedicated (draft)**. The current Partial list above removes 421. Current Partial-family inventory: **28 IDs** (16 exact `partial`, 12 qualified). Structural progress: **115/143 (80.4%)**. This is structural ownership only; framework-specific analysis and specialist/source review remain open.


## 2026-12-04 resolution — unit 390 (pragmatic uses of negation)

Expanded the existing `pragmatics-overview` page rather than creating a duplicate owner. The integrated section now separates truth-conditional negation from correction/repair, metalinguistic rejection and interactional rejection of a prior speech act; distinguishes explicit refusal from contextually inferred indirect refusal; and explains mitigation without equating directness with impoliteness. PT-BR studies on pre-/double/post-verbal `não` and multimodal cues are variety-scoped. Existing dedicated pages for refusals, agreement/disagreement and conversational implicature remain the focused references.

Both repeated crosswalk rows are reconciled to `mapped — dedicated (draft)`. The active Partial register removes 390. Remaining inventory: **27 IDs** (15 exact `partial`, 12 qualified); progress **116/143 (81.1%)**. This is a structural draft mapping, not claim-level or publication approval. Independent specialist review and separate PT-PT/PALOP evidence remain open.


## 2026-12-04 resolution — unit 428 (right dislocation)

Added and registered the dedicated `right-dislocation` page; the existing `topicalization` and `information-structure` pages now link to it. The guide distinguishes right-peripheral antitopics from left dislocation, ordinary postverbal subjects, unintegrated afterthoughts and heavy-NP shift. It explains clause-internal correlates, including clitics and null/overt subjects, plus the role of prosody and given information.

The PT-PT account is based on Abalada (2011). PT-BR examples are drawn from De Rosa (2021), whose written heritage-speaker corpus contained no attested antitopics; examples are therefore marked as typological illustrations, not corpus frequency evidence. Garassino (2024) supplies a peer-reviewed Romance overview. The page remains a draft.

Both repeated crosswalk rows are reconciled to `mapped — dedicated (draft)`; the active Partial register removes 428. At that stage, remaining inventory: **26 IDs** (14 exact `partial`, 12 qualified); progress **117/143 (81.8%)**. Claim-level verification and independent specialist review remain open.


## 2026-12-04 resolution — units 442 and 443

Removed units 442 and 443 from the active Partial list after expanding and verifying their canonical page owners:

- **442 — constituent tests:** `phrase-constituents` now explains substitution, movement, coordination, clefting and question-answer diagnostics, with Portuguese examples and explicit cautions about grammaticality, context and the limits of each test.
- **443 — ambiguity and attachment:** existing `ambiguity-diagnostics` now presents two PP-attachment parses for `Vi o homem com o telescópio`, distinguishes verbal from nominal attachment, adds coordination ambiguity and a relative-clause repair, and discusses context/prosody. It reuses the canonical page also mapped to unit 646; no duplicate page was created.

Both repeated rows per unit in the canonical crosswalk now agree on `mapped — dedicated (draft)`. Current Partial-family inventory: **24 IDs** (12 exact `partial`, 12 qualified); structural progress: **119/143 (83.2%)**. All mapped owners remain drafts; claim-level verification, independent specialist review and publication approval remain open.


## Adjudication pass 8 — coordinated adjectives (2026-12-04)

| Unit | Final disposition | Page-level evidence | Remaining boundary |
|---:|---|---|---|
| 451 | **mapped — dedicated (draft)** | Expanded canonical `adjective-coordination` in `src/content/pages/adjectives-production-2.ts`. The page now distinguishes shared modification (`duas casas grandes e bonitas`) from distributive adjective pairs over a plural noun (`os domingos anterior e posterior ao Natal`, `as blusas verde e amarela)); covers `e`/inclusive vs exclusive `ou`, attributive vs predicative coordination, agreement diagnostics, scope ambiguity and disambiguation. Sources include Gulbenkian's *Gramática do Português* and Ciberdúvidas (2010, 2011, 2020, 2023 and 2026). | Draft only. Independent specialist review, claim-level source checking, and fuller PT-BR/PT-PT/corpus verification remain open. |

The canonical crosswalk's two repeated rows for unit 451 now agree on `mapped — dedicated (draft); claim-level review open`. The current Partial-family register decreases from 24 to **23** (11 exact `partial`, 12 qualified). Structural mapping is not publication approval.


### Adjudication pass 9 — subject and predicative clauses (2026-12-04)

Units 458 and 460 are now structurally mapped to the new canonical draft page `subject-predicative-clauses` in `src/content/pages/syntax-production-3.ts`. The guide distinguishes a completive clause functioning as subject from a direct-object completive and from a predicative complement after a copular verb. It covers postverbal and preposed subject clauses, infinitival subjects, the limits of `isso` substitution, and inverse copular structures. Four Ciberdúvidas responses and the Gulbenkian *Gramática do Português* are linked in the page. Both units remain draft pending claim-level and specialist review; they are removed from the active Partial register. Partial-family count decreases from 23 to **21** (9 exact `partial`, 12 qualified), recalculated from the last disposition of each of the 889 unique inventory IDs.


### Adjudication pass 10 — passive agents and meteorological predicates (2026-12-04)

Units **497** and **505** now map to expanded existing canonical owners in `src/content/pages/passive.ts`; no duplicate page or catalog route was created.

- **497:** `agent-expression` now distinguishes the passive agent from cause, instrument, adjective complement and other prepositional dependents. It explains the usual `por` marker, contractions (`pelo/pela/pelos/pelas`), the context-sensitive/restricted `de` alternative, and the active-subject correspondence diagnostic. Sources: Ciberdúvidas on the passive agent and adjective complement vs passive agent; Dúvidário on oblique vs agent complements.
- **505:** `impersonal-constructions` now inventories meteorological verbs (`chover, nevar, trovejar, ventar, relampejar`), third-person singular in literal impersonal uses, `fazer` + weather noun, `estar` + adjective, PT-PT `estar a + infinitive`, PT-BR `estar + gerund`, existential `haver`, and personal figurative uses such as `Choveram críticas`. Sources: Ciberdúvidas (PLE impersonal verbs; fazer for weather) and Instituto Federal Sul-rio-grandense.
- Added two regression tests for the agent-function contrasts and meteorological inventory/variety distinctions. The tests were committed before the content expansion, but no completed test-only RED workflow was observed; do not claim a captured RED.
- All four repeated crosswalk rows for 497 and 505 now point to the expanded draft owners. Both units are removed from the active Partial list. Partial-family count moves from 21 to **19** (7 exact `partial`, 12 qualified), with zero mapped-vs-Partial conflicts.
- Both pages remain draft; source-claim verification, specialist review and editorial approval remain open. Exact-HEAD Reference QA and static-site validation are required.


### Adjudication pass 11 — NP-scope adverbs and adverbial register variation (2026-12-04)

Units **771** and **781** now map to expanded existing canonical owners; no duplicate page or catalog route was created.

- **771:** expanded `adverbs-degree` with NP-scope `quase` (`quase todos os desportos`), its distinction from verbal scope, the three syntactic environments for `muito` (`muito trabalho`, `muito interessante`, `trabalhar muito`), and focus uses of `até` and `mesmo`. Sources: Ciberdúvidas (NP scope of quase; functions of mesmo; proclisis-attracting adverbs) and Gulbenkian *Gramática do Português*, Vol. II.
- **781:** expanded `adverbial-locutions` with register and variety examples. Móia & Alves (2004) document corpus-based EP/BP differences in temporal adverbials: BP `cem anos atrás` vs the shared `há cem anos`, informal BP `tem + time`, and BP frequentative `vira e mexe`. Porcel Bueno (2019) reviews informal intensifiers such as `à beça` and `pra burro`. The page explicitly records the corpus limits and does not overgeneralise register/region labels.
- Added two regression tests before implementation; updated the NP-scope source assertion to match citations attached through the existing helper.
- Reconciled all repeated crosswalk rows and removed both units from the Partial register. Partial-family count moves from 19 to **17** (5 exact `partial`, 12 qualified), with zero mapped-vs-Partial conflicts.
- Both owners remain draft pending claim-level and specialist review.


### Adjudication pass 12 — free indirect discourse and denotative particles (2026-12-04)

Units **862** and **863** now have dedicated/expanded draft coverage.

- **862:** added `free-indirect-discourse` to `src/content/pages/discourse.ts` and registered it in the catalog. The page contrasts direct, indirect and free indirect reporting; explains the blended narrator/character voice, third-person narrative frame, imperfect/pluperfect/conditional, character-centred deixis, expressive questions and discourse markers. Sources: Dicionário Terminológico, Ciberdúvidas (direct-free vs indirect-free; worked example), and the Cabo Verde 9.º year Portuguese manual.
- **863:** expanded `modal-particles` in `src/content/pages/pragmatics.ts`. It treats `palavras denotativas` as a traditional descriptive label especially associated with the Brazilian NGB, not a universal part-of-speech category; covers inclusion, exclusion, designation, emphasis, rectification, situation and explanation, while noting contextual overlap with adverbs, focus operators, conjunctions and discourse markers. Sources: Bechara, Aulete and Ciberdúvidas.
- Added two regression tests for the discourse contrast and the denotative taxonomy.
- Reconciled all crosswalk rows and removed both units from the Partial register. Partial-family count moves from 17 to **15** (3 exact `partial`, 12 qualified), with zero mapped-vs-Partial conflicts.
- Both guides remain draft pending claim-level and specialist review.


### Adjudication pass 13 — answer fragments and minimal answers (2026-12-04)

Units **842** and **882** now map to the expanded canonical `minimal-answers` page in `src/content/pages/syntax-closure-2.ts`; the compatibility alias `minimal-yes-no-answers` remains, but is not treated as a separate grammar system.

The page now covers polar `sim/não` answers, verb repeats and negative-question polarity as before, and adds non-polar answer fragments (`A quem telefonaste? — À Maria`, `Quem trouxe o bolo? — A Ana`, `Onde estiveste? — Em Lisboa`), contrastive PP fragments (`Não, de carro)), and the recoverability/context diagnostic. It distinguishes answer fragments from independent particles and notes that not every short response has a single uncontested syntactic analysis.

Sources include André Eliseu's *Sintaxe do Português* (fragmentary responses), Ciberdúvidas on elliptical clauses, Ana Lúcia Santos's *Minimal Answers*, Cambridge *The Syntax of Portuguese*, Gulbenkian *Gramática do Português* and DGE terminology.

Added one regression test for non-polar fragments and recoverable ellipsis. The canonical page remains in `review` status; the alias remains a draft compatibility page. Partial-family count decreases from 15 to **13** (2 exact `partial`, 11 qualified), with zero mapped-vs-Partial conflicts.


## Adjudication pass 14 — syntactic and rhetorical construction figures (2026-12-04)

Units **866, 867, 868, 870, 872, 873 and 875** now map to the existing module-backed canonical draft page `syntactic-rhetorical-figures` in `src/content/pages/syntax.ts`. The page already existed; this pass strengthened its diagnostic coverage. An initial duplicate copy was briefly added to `syntax-advanced.ts`, but the exact-head content audit caught the duplicate ID; that copy was removed and the regression test now targets the canonical page.

- **866:** integrated taxonomy of repetition, omission, inversion and construction break; syntax-before-style diagnostic.
- **867:** distinguishes emphatic/contextual pleonasm from unmotivated redundancy and treats topic–clitic doubling as a construction-sensitive case, not automatically a stylistic error.
- **868:** distinguishes traditional `hipérbato`/`anástrofe` labels from ordinary subject postposition, topicalization and focus.
- **870:** contrasts anacoluthon (construction break) with regular left dislocation and a resumptive clitic.
- **872–873:** contrasts asyndeton and polysyndeton and separates asyndeton from the broader relation of parataxis.
- **875:** adds a four-step diagnostic: parse syntax, check variety/register, identify markedness, then infer only a context-supported stylistic effect.

The page cites Ciberdúvidas on the taxonomy, anacoluthon vs hipérbato, and asyndeton/polysyndeton. This pass adds a clear distinction between asyndeton and parataxis, a neutral postverbal-subject counterexample to overbroad hyperbaton labelling, and a pleonastic-redundancy example. A regression test checks the canonical page. The page remains `draft`; these are structural mappings, not claim-level approval or publication readiness.

**Unit 869 remains Partial.** The term `prolepsis/prolepse` is used inconsistently for syntactic fronting and narrative anticipation. The existing topicalization page distinguishes left dislocation with resumptive clitics from narrative prolepsis, but does not establish a separate syntactic construction. Specialist terminology reconciliation is still required.

The seven module-backed units are removed from the active Partial list. The Partial-family count decreases from **13 to 6** (remaining units: 198, 320, 583, 830, 869 and 888); structural coverage increases from **130/143 (90.9%) to 137/143 (95.8%)**. No editorial status was upgraded.


## Adjudication pass 15 — secondary stress (unit 888, 2026-12-04)

Unit **888** now maps to the existing `stress-phonology` page in `src/content/pages/phonetics.ts` as **mapped — embedded (draft)**. The page explicitly covers secondary prominence in pretonic syllables and distinguishes it from primary lexical stress and orthographic accent.

The content was strengthened with comparative variety evidence:
- **PT-BR:** Major (2026) describes a rhythmic hierarchy assigning secondary prominence to pretonic syllables.
- **PT-BR/PT-PT comparison:** Abaurre & Galves (1998) document different and variable secondary-stress placement and relate it to pretonic-vowel reduction.
- **PT-PT:** Vigário & Martínez-Paricio (2024) report that rhythmic secondary stress is generally not an observable pattern in current speech, while discussing the limited evidence for prosodic feet and prominence.

A regression test checks the canonical page, the variety caveat and the comparative source locators. The page is explicitly marked `draft`; no claim-level or publication status is implied. Acoustic evidence, style-specific distributions and specialist review remain open.

The Partial-family count decreases from **6 to 5** (remaining IDs: 198, 320, 583, 830 and 869); structural coverage increases from **137/143 (95.8%) to 138/143 (96.5%)**. The remaining split is **3 exact `partial` and 2 qualified Partial**. No editorial status was upgraded.


## Adjudication pass 16 — infinitival clauses (unit 320, 2026-12-04)

Unit **320** now maps to the existing canonical draft page `infinitival-reduced-clauses` in `src/content/pages/subordinate-production-4.ts` as **mapped — dedicated (draft)**. The page was expanded from a narrow purpose/time/personal-infinitive overview into a function-based typology:

- **Argument/nominal functions:** subject, direct object, and complements of verbs, nouns, adjectives and prepositions.
- **Adverbial functions:** purpose, time, cause, concession, condition and manner.
- **Subject relations:** shared/controlled subjects vs independently expressed subjects with the personal infinitive.
- **`para` diagnostics:** purpose adjunct vs verbal complement, with a caution that connector form alone does not determine function.
- **Finite comparison:** infinitival vs finite/subjunctive alternatives, with differences in subject expression and temporal/mood properties.

Added sources include Bick, *Portuguese Syntax*, §7.2.1, and Silvano & Cunha (2020) on the temporal properties of completive and final infinitives with `para` in European Portuguese. A regression test checks the typology and key contrasts.

The page remains `draft`; no claim-level or publication status is implied. Exact-head Reference QA and static-site validation passed on source HEAD `e75f8e3`; the static workflow completed **295/295 tests** plus build, sitemap and artifact verification.

The Partial-family count decreases from **5 to 4** (remaining IDs: 198, 583, 830 and 869); structural coverage increases from **138/143 (96.5%) to 139/143 (97.2%)**. The remaining split is **2 exact `partial` and 2 qualified Partial**. No editorial status was upgraded.


## Adjudication pass 17 — interjection equivalence (unit 830; content expanded, Partial retained)

Expanded the existing canonical `interjections` page in `src/content/pages/fundamentals-production.ts`. It now contains a function-based contrastive matrix for Ukrainian `ой/гей/хм/та ну!` and Portuguese `ai/ah/oh/ei/alô/psiu/hum/hã/puxa/poxa`, with register and PT-BR/PT-PT caveats. A second table records predicted transfer risks.

**Unit 830 remains Partial.** The transfer ledger is explicitly labelled as hypotheses, not observed learner errors. No learner corpus or documented learner-error evidence was found to substantiate the proposed false-equivalence patterns. The page is a draft and does not turn predictions into empirical claims. Sources include Ciberdúvidas on `ai` and `puxa`, a Ukrainian interjection classification reference, and Só Português.

## Adjudication pass 18 — prolepsis (unit 869, 2026-12-04)

Unit **869** now maps to the existing `syntactic-rhetorical-figures` draft page in `src/content/pages/syntax.ts` as **mapped — dedicated (draft)**. The new subsection separates three uses of `prolepse`:

1. **Traditional syntactic prolepsis/anticipation:** a constituent of a subordinate clause is placed at the left edge of a preceding clause; modern descriptions often analyze the pattern as a topic-comment construction.
2. **Narrative prolepsis:** a later story event is announced or evoked in advance.
3. **Rhetorical prolepsis:** a possible objection is anticipated and then refuted.

The page contrasts syntactic anticipation with anacoluthon and supplies constructed examples for each sense. Sources: Lou-Ann Kleppa (2020), *Topic-comment constructions in Jornal Nacional*; Blažka Müller (2024), *Prolepse* in European Portuguese narrative; and the Infopédia dictionary entry. A regression test checks the three-way distinction.

The page remains `draft`; this is a structural mapping, not specialist or publication approval. Exact-head Reference QA and static-site validation passed on source/test HEAD `2c02db8`, including **297/297 tests**, typecheck, lint, content audit, production build, sitemap generation and artifact verification.

The Partial-family count decreases from **4 to 3** (remaining IDs: 198, 583 and 830); structural coverage increases from **139/143 (97.2%) to 140/143 (97.9%)**. The remaining split is **1 exact `partial` and 2 qualified Partial**. No editorial status was upgraded.


## Unit 583 follow-up — regional pronunciation map (2026-12-05)

- Added the canonical draft page `pronunciation-variation` in `src/content/pages/phonetics.ts` and registered its unique catalog row.
- The map distinguishes PT-PT unstressed-vowel reduction and Faial vowel deletion; PT-BR rhotics, /t,d/ palatalization and final-vowel devoicing/deletion; and rhotic patterns documented across five African Portuguese macro-varieties.
- Each claim is scoped to its study sample and conditioning environment. The page avoids presenting São Paulo, Rio de Janeiro, João Pessoa or an 18-interview African sample as nationally representative.
- Added a separate audio-collection matrix with controlled target words and required metadata. The page now links to the PORTULAN CLARIN aligned-audio corpus (Portugal, Brazil and five African varieties) and PALMA (contemporary urban audio resources for Angola, Mozambique and São Tomé and Príncipe), alongside Corpus África and the ELRA record. These are corpus entry points, not token-level playable clips; exact segment IDs/timecodes and clip provenance still need to be attached.
- **Retain Partial.** The structured map now exists, but actual traceable audio clips for the target tokens, labelled by variety/region/speaker/context, are still missing; African and subnational coverage also remains uneven.
- Added a regression test for the canonical page, catalog evidence, regional scope and audio-evidence caveat. Exact documentation-inclusive HEAD `75e3b67a504257feee084d6962bd7cf982799cf1` passed Reference QA [47494170809](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47494170809) and Validate static site [47494170857](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47494170857). Reference QA passed typecheck, lint, content audit and production build; static validation passed 298 + 60 tests, static build, sitemap generation (470 URLs) and artifact verification (429 catalog pages + 41 shell routes; 471 index files).
- Structural/Partial totals are unchanged until audio evidence and specialist review resolve the remaining scope.


## Unit 198 adjudication — duplicate inventory label (2026-12-05)

- Checked the canonical `docs/CANONICAL-GRAMMAR-INVENTORY.md` on `main`, at baseline `a0ddc6db8580aa93e8d14bcf1154d23d3788013b`, and on the audit branch. Each source has the same sequence: 191 `sobre` … 197 `sob`, 198 `sobre`, 199 `trás`.
- No evidence supports interpreting 198 as a distinct preposition or separate sense. The existing `prep-other` page already covers the attested spatial, topical and other uses of `sobre` for unit 191.
- **Resolved as an inventory alias, not as a grammar-page closure:** crosswalk unit 198 now points to unit 191 with status `cross-link — duplicate inventory alias`. The canonical inventory itself is unchanged; numbering and source text are preserved for traceability.
- Unit 198 is removed from the active Partial list. The 143-item Partial-family worklist now has **141 accounted-for dispositions (98.6%)** and **2 genuine Partial items: 583 and 830**. This is an accounting resolution, not evidence of a new grammar topic or a change to the published content.
- Unit 199 `trás` remains a separate terminology question; this adjudication does not resolve it.
- No source page, catalog row, or runtime code changed. Only the crosswalk and audit documentation were updated.


## Unit 583 follow-up — identified public audio corpora (2026-12-05)

- Corrected the earlier overstatement that no audio examples/resources were available. There are usable audio corpora with aligned transcripts and documented access routes.
- **AD-CLUP:** Veloso & Martins describe a dialect archive with 141 collected samples, 69 publicly exposed samples at the time of the paper, narrow phonetic and orthographic transcriptions, maps and speaker provenance. A separate 2012 study documents 20 real short audio stimuli (about 3 seconds each) for schwa realization/deletion, rhotics, intervocalic /b d g/ and final-syllable devoicing, including the exact lexical strings and seven independent trained transcribers' judgements.
- **CORAA NURC-SP:** 21 audio files with multilevel audio-aligned transcripts for spontaneous São Paulo Portuguese; the corpus record specifies 1971–1977 and CC BY-NC-ND.
- **Perfil Sociolinguístico da Fala Bracarense:** 90 hours of spontaneous speech around Braga, with aligned transcripts and WAV/EXB download instructions; interviews are stratified by gender, age and education.
- The page now links these resources directly, updates its audio matrix, and distinguishes corpus-level availability from token-level evidence. It also retains PORTULAN's cross-variety aligned audio and PALMA's African corpus entry point.
- **Retain Partial.** The key remaining task is no longer to find any audio corpus: it is to map each selected phonetic target to a stable recording/sample ID, exact timecode, speaker/region/context metadata and verified reuse conditions. The AD-CLUP article does not provide permanent URIs for the 20 stimuli, so the public archive must be inspected sample by sample. Do not invent file names or timestamps.
- Added regression assertions for the direct corpus references and the explicit sample-link limitation. Unit 583 remains draft/Partial; no coverage count changes.


### Unit 583 — AD-CLUP sample-level navigation update (2026-12-05)

- Located the live public AD-CLUP sample index: `https://cl.up.pt/arquivo/arquivo/indice.html`. It lists numbered sample pages with location labels; individual sample pages are linked from the index.
- Located the archive's phenomenon atlas (`tabela_fenomenos.pdf`) and descriptive guide (`fenomenostexto.pdf`). They document the archive's attested vowel devoicing/deletion, intervocalic /b d g/ fricativization, rhotics and other dialectal phenomena.
- The archive's own 2013 description states that each public sample page includes a WAV recording, speaker sociodemographic information, orthographic, phonetic and aligned transcriptions, cartographic information and a linguistic description.
- This improves the status from "only corpus-level entry points" to **stable sample-index and phenomenon-atlas access**. The remaining join is specific: match the 20 short stimulus strings in the 2012 inter-judge poster (e.g. `cinco equações matemáticas`, `correr`, `gostei mais da cidade`, `porque`, `livros`) to exact numbered AD-CLUP sample IDs and timecodes. The poster itself does not state those IDs; no match is guessed.
- Regression assertions now require the index, phenomenon table, descriptive guide and archive-methodology link. Unit 583 remains Partial until that sample-level mapping and metadata review are complete.


## Unit 830 follow-up — empirical PLNM evidence located, false-equivalence claim still unproven (2026-12-05)

- Added Gomes & Silva (2014), “Mecanismos de atenuação e intensificação no ensino-aprendizagem do PLE”. In a written intensification dialogue produced by six C1 learners, the authors count two interjection occurrences and quote “Umm! Só de pensar nisso babo-me toda!”. Crucially, they report generally correct and effective use of attenuation/intensification mechanisms; this is learner production evidence, not evidence of an error.
- Added Duarte & Carvalho (2018), “Treino da oralidade na aula de PLE”. The study draws on 14 recorded informal-conversation transcripts and questionnaires from 164 learners; the two classroom groups included one Ukrainian-L1 participant in group B. It lists the interjection “ai” at the beginning of reported speech as a potential comprehension obstacle. It does not report that the Ukrainian participant misused “ai” or confused it with Ukrainian “ой”.
- The same study marks “pronto” and “tipo” as inadequately used in learner interaction. These are discourse markers, not interjections; they must not be counted as empirical interjection errors.
- The interjections page now distinguishes learner production, comprehension obstacles and actual errors, cites both studies, and explicitly states the limits of attribution. Regression assertions cover the source links and evidence caveats.
- **Unit 830 remains Partial.** The evidence supports the pedagogical relevance of pragmatics/interjections but does not substantiate the specific Ukrainian–Portuguese false-equivalence patterns in the risk ledger. Next step: query an accessible learner corpus (e.g. COPLE2/COral-Co) for interjection tokens with context and L1 metadata, or obtain a documented learner-error dataset; do not infer errors from translation predictions.
- Structural totals remain **141/143 (98.6%)**; genuine Partial items remain **583 and 830**.


### Unit 830 — direct COPLE2 inspection of Ukrainian-L1 spoken turns (2026-12-05)

- The public COPLE2 spoken directory lists 12 XML transcripts. The 2016 corpus paper reports 24 spoken informants, including two Ukrainian-L1 learners; the corresponding public files are `ua006_md001.xml` and `es062-CU_ua008.xml`.
- Inspected the XML/TEITOK turn markup, not just the flattened transcript. The `who` attributes identify the Ukrainian participants (`ua006`, `ua008`); each utterance has start/end times and a corresponding WAV link.
- Observed forms in the Ukrainian-L1 turns:
  - `ua008`: `ah` before `boa tarde` (01:07.19–01:10.48); `hum` as a hesitation marker (01:15.72–01:27.10); `ah, e é assim` as a turn transition (02:06.12–02:08.57).
  - `ua006`: `hum, não sei como dizer` / `hum, como falar` (03:54.47–04:07.37); `eh pá` before `não sei nada português` (06:16.05–06:19.82); `hã?` in `seis coisas, hã?` (08:59.31–09:01.37); `ah, como, como?` as a request for repetition (09:05.32–09:07.42).
- The corpus-wide CQL query `[form="ai"]` returned 12 hits, none from either Ukrainian-L1 transcript. Some interjections are encoded as vocalization-description tiers rather than ordinary lexical tokens, so the two transcript XML files were also inspected directly.
- **Interpretation:** these are real learner productions with audio and time alignment. The contexts are compatible with ordinary hesitation, turn-opening, clarification and colloquial PT-PT discourse functions; none is a defensible example of an interjection false-equivalence error. The small sample (two learners) cannot establish absence of errors in the wider Ukrainian learner population.
- The interjections page now contains a compact evidence table with file IDs, timecodes, contexts and explicit caution against treating surrounding grammatical errors as interjection errors. Tests assert the corpus references and sample-level timecodes.
- **Unit 830 remains Partial.** Next step, if more evidence is needed: query the remaining corpus material or obtain a larger Ukrainian-L1 sample, then have the contexts reviewed by a Portuguese pragmatics specialist. Do not manufacture errors from non-target-like syntax.


### Unit 583 — quantified public AD-CLUP geographic coverage (2026-12-05)

- Parsed the live AD-CLUP sample index: **69 public sample entries across 17 exact locality labels**.
- Largest concentrations: Porto 18/69 (26.1%), Braga 10/69 (14.5%), Viseu 6/69 (8.7%), Aveiro 6/69 (8.7%). These four localities account for 40/69 (58.0%) of the public index.
- Mainland localities account for 63/69 (91.3%); island localities (São Miguel, Terceira, Funchal, Ribeira Brava and Porto Santo) account for 6/69 (8.7%).
- The index itself warns that some samples are read testimonies rather than fully spontaneous speech, and that the precision of locality metadata varies. This must be retained as a coverage/representativeness caveat.
- Added the 17-locality count table to the canonical page and regression assertions. This is a descriptive snapshot of the public index, not a population-representative sampling frame.
- **Unit 583 remains Partial:** the 20 short stimulus phrases from the inter-judge study still need a phrase-to-sample-ID/timecode join, and coverage is heavily concentrated in a few mainland localities.


### Unit 583 — two stimulus-to-sample matches verified (2026-12-05)

- The primary 2012 inter-judge poster lists 20 short stimuli, five for each of four phonetic phenomena (schwa, rhotics, intervocalic voiced stops and final-syllable devoicing).
- Public AD-CLUP transcripts now confirm five exact stimulus matches: **#8** `pronto e regressar novamente ao carro` and **#19** `comer umas bolachinhas` in sample **23** (Sé, Porto); **#13** `e basicamente fui` in sample **37** (Cinfães, Viseu); **#4** `é muito diferente` in sample **121** (Porto); and **#12** `a ver os concertos à borla` in sample **92** (Castelo, Lisboa).
- Source transcripts: `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/23.pdf`, `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/37.pdf`, `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/121.pdf`, `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/92.pdf`; sample index: `https://id.letras.up.pt/clup/?page_id=3977`; IJA poster: `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/Poster_SLE.pdf`.
- The transcript PDFs have no time alignment. Exact IDs for the remaining 16 phrases and audio timestamps are not yet established.
- Corrected the archive-count note against the primary CLUP informants page: it states 141 total samples and 69 public, but Table 4 is internally inconsistent (its heading says N=71, while Table 3 and the introduction say N=69). The 71 figure is not treated as a verified alternative snapshot.
- **Unit 583 remains Partial.** Two phrase matches improve reproducibility but do not close the 20-item mapping, timestamp join or geographic/speaker metadata review.


### AD-CLUP inventory-count adjudication (2026-12-05)

- Primary source: `https://id.letras.up.pt/clup/?page_id=4918`. The page states that the complete archive held **141 samples** (December 2012) and that **69** are publicly available; Table 3 also labels the public subset N=69.
- The same page's Table 4 labels the geographic public-subset breakdown N=71, although its rows sum to 71 and conflict with the explicit N=69 statement and Table 3. This is an internal inconsistency in the source page, not evidence for a second release snapshot.
- The live public index independently contains 69 sample entries. Preserve the 69-entry descriptive count; record N=71 as source QA, not as a separate population estimate.
- A 2018 chapter describes approximately 120 publicly available samples, a historical approximate statement that does not override the more explicit archive inventory page.


### Unit 583 — ambiguous one-word IJA stimuli recorded (2026-12-05)

- The five longer phrase-level matches remain: IJA #8/#19 → AD-CLUP sample 23; #13 → sample 37; #4 → sample 121; #12 → sample 92.
- The one-word IJA stimulus **#17 `livros`** appears in sample **119** (Santa Maria Maior, Vila Real), in the transcript segment `trouxe os livros`. This is an observed occurrence, not a uniquely identifying phrase.
- The one-word stimulus **#16 `porque`** appears repeatedly in multiple public transcripts, including samples 62, 111 and 119. It cannot identify a unique recording without audio-level/time-aligned evidence.
- Current evidence therefore comprises **5 phrase-level sample mappings + 2 ambiguous one-word occurrences**; 13 stimulus strings have no located transcript occurrence yet. All 20 audio timecodes remain unresolved. Unit 583 stays Partial.
- Sample 119 transcript: `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/119.pdf`.


### Unit 583 — sixth phrase-level IJA match confirmed (2026-12-05)

- IJA stimulus **#3 `feira medieval`** appears verbatim in AD-CLUP sample **139** (Santa Maria da Feira, Aveiro), including the transcript sequence `temos a feira medieval` and a later repetition `gosto da feira medieval`.
- Source: `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/139.pdf`; sample page/index linked through the public AD-CLUP archive.
- Phrase-level mappings now cover **6 of 20** stimuli across samples 23, 37, 92, 121 and 139. The two ambiguous one-word occurrences (#16 `porque`, #17 `livros`) remain separate. Twelve stimulus strings still have no located transcript occurrence; all timecodes remain unresolved. Unit 583 remains Partial.


### Unit 583 — two additional phrase-level IJA matches (2026-12-05)

- AD-CLUP sample **20** (Marinha Grande, Leiria) contains two exact stimuli: **#2** `também tem as suas desvantagens` and **#11** `gostei mais da cidade`.
- Evidence: `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/20.pdf`, with sample header identifying Marinha Grande, Leiria.
- Phrase-level mappings now cover **7 of 20** stimuli across five public archive records: #2/#11 → sample 20; #3 → 139; #8/#19 → 23; #13 → 37; #12 → 92. Ambiguous one-word occurrences #16 `porque` and #17 `livros` remain separate; eleven stimulus strings still have no located occurrence. All timecodes remain unresolved.


### Unit 830 — additional ua008 transition marker (2026-12-05)

- Rechecked the COPLE2 ua008 transcript and retained the separately time-aligned **02:06.12–02:08.57** turn `ah, e é assim`, which introduces the next point in the learner's account.
- This adds another contextualized Portuguese `ah` use to the learner-evidence table; it is not a false-equivalence error. The two Ukrainian-L1 speakers remain the entire directly inspected spoken subset available in this source, so the evidence is still too small to generalize.
- Regression coverage now asserts the new timecode and phrase. Unit 830 remains Partial.


### Unit 583 — sample 121 candidate rejected after full transcript check (2026-12-05)

- Re-opened the full official transcript for sample **121** (Ermesinde, Porto). The relevant sequence is `é … é muito … é diferente`, with repeated copula/self-repair; the exact stimulus **#4 `é muito diferente`** is not present as a contiguous phrase.
- Removed #4 → sample 121 from the confirmed phrase-level mapping and marked sample 121 as a near-match only in the canonical page. The sample's locality remains documented from its PDF header, but it is not counted as a stimulus match.
- Phrase-level matches therefore stand at **7/20**; ambiguous one-word occurrences #16 `porque` and #17 `livros` remain separate; **11** stimulus strings have no located occurrence. Timecodes remain unresolved.
- Evidence: `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/121.pdf`.


### Unit 583 — six additional exact IJA phrase-to-sample mappings (2026-12-05)

- Continued matching the 20 numbered experimental stimuli against the primary AD-CLUP transcript PDFs. The new exact mappings are: **#1** `cinco equações matemáticas`, **#14** `não é nada de fabuloso`, and **#20** `um livro sobre matemática` in sample **63** (Leça da Palmeira, Porto); **#5** `como refeição` in sample **65** (Ribeira Brava); **#15** `para entregar até` in sample **76** (Vitória, Porto); and **#18** `eu acho que é mesmo desenho` in sample **93** (Mangualde, Viseu).
- Primary transcript PDFs: `63.pdf`, `65.pdf`, `76.pdf` and `93.pdf` under `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/`. Each PDF header supplies the locality; sample 63 contains three distinct stimulus strings, not one repeated match.
- Exact phrase-level mappings now cover **13/20** stimuli across nine archive records: #1/#14/#20 → 63; #2/#11 → 20; #3 → 139; #5 → 65; #8/#19 → 23; #12 → 92; #13 → 37; #15 → 76; #18 → 93. Candidate #4 → sample 121 remains rejected as a near-match only. Ambiguous one-word occurrences #16 `porque` and #17 `livros` remain separate; five stimuli (#4, #6, #7, #9, #10) still lack exact phrase-level mappings.
- The additional 68-row Hugging Face transcript export was useful for discovering candidate localities, but its rows expose no archive sample IDs and its README declares no licence. It was not treated as primary evidence; all six new mappings above were checked against the official numbered PDF transcripts.
- None of the transcript PDFs supplies audio time alignment. All 20 stimulus timecodes remain unresolved. Unit 583 remains Partial pending audio-level joins, speaker/context metadata and specialist review.


### Unit 583 — stimulus #7 verified in primary transcript (2026-12-05)

- IJA stimulus **#7 `arreligiosa`** occurs verbatim in official AD-CLUP sample **38**, in the phrase `apesar de ser arreligiosa`.
- The primary PDF header identifies the locality as **S. José, Viseu**: `https://id.letras.up.pt/clup/wp-content/uploads/2024/01/38.pdf`. The separate Hugging Face row index is not an archive ID; its locality helped identify the candidate, and the official PDF establishes the sample number.
- Exact phrase-level mappings now cover **14/20** stimuli. Four stimuli (#4, #6, #9, #10) still lack exact phrase-level mappings; #4/sample 121 remains a rejected near-match. #9 `quando isto encerra` appears in a third-party 68-row transcript export labelled Santa Marinha, Porto, but the official archive sample ID has not yet been independently mapped. #10 `correr` is a common word with multiple occurrences and cannot identify a unique sample. #6 `e estava tudo revoltado` was not located in that export.
- All 20 audio timecodes remain unresolved. Unit 583 remains Partial.


### Unit 830 — external oral learner-corpus screening (2026-12-05)

- Screened the 2026 overview by Ferreira & Santos, *Transcrição de dados orais produzidos por aprendentes de português como língua não materna: o POPL2*, against the existing COPLE2 evidence.
- **COral-CO:** the article describes 112 PL2 learners across 28 L1s and five proficiency levels (A1–C1+), with learner metadata, audio files and TEITOK-annotated transcripts. This is a potentially useful expansion beyond the 12 COPLE2 spoken texts. However, the accessible article does not enumerate the 28 L1s, so Ukrainian inclusion is not established. The project description endpoint could not be retrieved in this review; no participant-level L1 claim is made.
- **CAL2 oral subcorpus:** the article reports 192 transcribed oral productions, but no corresponding audio. L1 is indicated in metadata, while proficiency is only broadly grouped; access is behind a registration/login page. Without access to participant-level records, neither Ukrainian inclusion nor interjection examples can be verified. Its lack of audio also prevents prosodic adjudication.
- **POPL2:** the same article discusses this as a corpus/project under development at the time of description. No accessible participant-level Ukrainian-L1 inventory or usable new interjection example was verified in this screening.
- Sources: Ferreira & Santos, *DELTA* article (SciELO): `https://www.scielo.br/j/delta/a/cwcS3VW65hy7dwVMMRsjzMc/`; COral-CO project description: `http://teitok2.iltec.pt/coralco/index.php?action=descricao`; CAL2 access page: `https://cal2.clunl.fcsh.unl.pt/imlogin.php`.
- **Evidence decision:** no new learner examples are added and no risk-ledger item is upgraded. COPLE2 remains the only directly inspected source in this audit with two identified Ukrainian-L1 oral participants and turn-level audio timecodes. Unit 830 remains Partial. Next useful step is to inspect COral-CO participant metadata (if the resource permits it) for Ukrainian L1, then query the corresponding transcripts/audio for context-sensitive interjection uses.


### Unit 830 — public TEITOK catalogue cross-check (2026-12-05)

- The public TEITOK project catalogue independently lists **COralCo** under host `teitok2.iltec.pt`, hosted by Universidade de Coimbra, classified as a Portuguese **spoken corpus**, with an indicative size of **743 documents / 63k tokens**. This supports the existence of a publicly listed corpus endpoint, but the catalogue does not expose participant-level metadata or enumerate L1s.
- The 2026 DELTA overview describes **COral-CO** as 112 PL2 learners across 28 L1s with audio, annotated transcripts and learner metadata. The catalogue entry is consistent with the same project naming/host, but the TEITOK index alone does not establish which of the 743 documents are learner records or whether Ukrainian is among the 28 L1s. The corpus endpoint and description endpoint remain inaccessible to the current inspection route.
- Sources: TEITOK project catalogue, `https://www.teitok.org/index.php?action=projects` (COralCo row); Ferreira & Santos, *DELTA* overview, `https://new.scielo.br/j/delta/a/cwcS3VW65hy7dwVMMRsjzMc/?format=html&ilang=es&lang=pt`.
- **Evidence decision:** no participant is assigned Ukrainian L1, no new transcript is cited, and no new interjection example is added. COPLE2 remains the only directly inspected learner corpus in this audit with two identified Ukrainian-L1 oral participants and time-aligned audio. Unit 830 remains Partial.

### Unit 583 — official-source follow-up on unresolved stimuli (2026-12-05)

- Repeated exact-phrase searches for IJA stimuli **#6** `e estava tudo revoltado` and **#9** `quando isto encerra` against the official AD-CLUP host did not return a verifiable transcript PDF. Direct retrieval of candidate numbered PDFs and the archive index was unavailable in this inspection route.
- The third-party transcript-export locality lead for #9 (Santa Marinha, Porto) remains only a discovery hint. It is not converted into an AD-CLUP sample ID; no numbered sample PDF with the exact phrase has been verified.
- No new exact mapping is added. The confirmed set remains **14/20** phrase-level stimuli across ten official sample PDFs; #4 is a rejected near-match, #6 and #9 remain unverified, and #10 `correr` remains non-unique. All 20 audio timecodes remain unresolved. Unit 583 remains Partial.

### Exact-head CI confirmation (2026-12-05)

- Documentation-inclusive HEAD `f7f3ab1aaae6b4835af77fa19784d47d511b1463` has now passed both workflows: Reference QA [47535805895](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47535805895) and Validate static site [47535805852](https://github.com/ClippyFirst/Portuguese-Grammar/actions/runs/47535805852).
- Both runs completed successfully. This supersedes the earlier note that the documentation-only commit had no associated workflow runs. No grammar-page source or tests changed in the commit being verified.


### Unit 830 — COral-Co query capabilities established from corpus paper (2026-12-05)

- Recovered the 2023 corpus-construction paper by Ferreira et al. (*ÉTUDES ROMANES DE BRNO* 44/1; DOI `10.5817/ERB2023-1-14`) and inspected its COral-Co description. It confirms **112 informants / 28 L1s / five CEFR levels**, with audio and aligned TEITOK transcripts; task distribution includes 106 semi-structured interviews, 104 illocutionary-act elicitation files, 109 narratives, 109 picture-naming files and three reading tasks (104–107 files each).
- Crucially, the paper states that the corpus interface supports filtering by **task, proficiency level and L1**, while transcript searches can use lemma, grammatical category or ending. This supplies a concrete next-step method: select Ukrainian in the L1 metadata filter, then inspect relevant task transcripts and aligned audio. It does **not** establish that Ukrainian is one of the 28 L1s; that filter still needs to be queried on the live corpus.
- The paper also explains that learners state their assigned ID, L1 and proficiency at the start of recordings to help transcript identification, but these spoken details are not part of the released audio; the published TEITOK metadata is the appropriate route for L1 screening.
- Source: Ferreira et al. (2023), *Construção do corpus “Produção Oral em Provas de Português L2” (POPL2)*, DOI `https://doi.org/10.5817/ERB2023-1-14`; inspected PDF `https://dialnet.unirioja.es/descarga/articulo/8983442.pdf` (pp. 249–250).
- **Evidence decision:** COral-Co is now a more concrete and higher-priority candidate than the earlier generic screening suggested, but no participant-level L1 result or interjection token has been observed. No learner evidence or risk-ledger item is upgraded. Unit 830 remains Partial.


### Unit 830 — TEITOK catalogue expansion and endpoint access check (2026-12-05)

- Re-opened the public TEITOK project catalogue and followed its project links. It lists **COralCo** (Universidade de Coimbra; Portuguese spoken corpus; indicative 743 documents / 63k tokens) and **PEAPL2** (Universidade de Coimbra; Portuguese learner corpus; indicative 1,000 documents / 216k tokens). These are distinct catalogue entries: COralCo is the oral-corpus candidate; PEAPL2 is a separate learner corpus and must not be cited as oral evidence.
- The catalogue's COralCo link resolves to `https://teitok2.iltec.pt/coralco`; PEAPL2 resolves to `https://teitok2.iltec.pt/peapl2`. Direct page retrieval for both hosts failed in this inspection route. No participant list, L1 filter options, transcript, or audio was retrieved. The earlier paper-based description of COral-Co's L1/task/proficiency filters remains the documented search strategy, not a completed query.
- Evidence: public TEITOK project catalogue, `https://www.teitok.org/index.php?action=projects` (COralCo and PEAPL2 rows). The catalogue explicitly warns that project sizes are indicative and may be outdated.
- **Evidence decision:** PEAPL2 is recorded only as a possible supplementary written learner corpus, not as spoken/interjection evidence. No Ukrainian-L1 participant is inferred for either corpus. Unit 830 remains Partial.

### CI completion confirmation (2026-12-05)

- Exact-head workflows for documentation-inclusive HEAD `0f84f3fbbb89b2e7294eded43606ac1d75afc1ab` have completed successfully: Reference QA **47536160831** and Validate static site **47536160836**. This confirms the audit-register-only update and supersedes the prior in-progress status.
- No grammar-page source or test file changed in the verified commits.


### Unit 830 — COral-Co corpus-size snapshot and pragmatic-use study (2026-12-05)

- Located a corpus-based study of the discourse marker **então** in COral-Co (Duarte, *Portuguese Language Journal*, 2023). It reports a corpus snapshot of **128 adult informants**, 29 Spanish-L1 informants, and 288 occurrences of *então* across the corpus; 67 informants used the marker. The analysis groups use by L1 and proficiency and examines context/cotext, demonstrating that COral-Co has supported pragmatic-discourse research and that participant L1 metadata are operationally available in at least one research workflow.
- This is a later/different corpus snapshot from the 2023 corpus-construction paper's **112 informants / 28 L1s**. The available sources do not explain the difference; do not merge the counts or assume the 16-person increase is a verified cohort expansion without checking versions/dates. The 2023 study of *então* reports 16 L1 groups among users of *então*, but this is **not** a complete L1 inventory of all corpus participants and cannot establish Ukrainian absence or presence.
- *Então* is treated here as a discourse marker, not as an interjection. The study therefore supports the corpus's potential for pragmatic-discourse work, but it adds no direct interjection token or Ukrainian-L1 error evidence to unit 830.
- Sources: Duarte, “Então em produções orais de aprendentes hispanofalantes de PLNM”, *Portuguese Language Journal* 17 (2023), `https://www.portugueselanguagejournal.com/index.php/home/article/view/98`; Ferreira et al. (2023), COral-Co corpus description, `https://digilib.phil.muni.cz/_flysystem/fedora/pdf/ERB_44_2023_1_16.pdf`.
- **Evidence decision:** record the differing corpus snapshots as an unresolved metadata/version question. No Ukrainian-L1 inclusion is inferred, and no interjection risk-ledger item is upgraded. Unit 830 remains Partial.


### Unit 830 — Ukrainian-L1 school corpus lead distinguished from adult learner corpora (2026-12-05)

- Identified the project Diversidade Linguística na Escola Portuguesa (ILTEC / Ministry of Education / Fundação Calouste Gulbenkian; 2003–2007). Its public project description says it collected and analysed **oral and written productions** from primary-school pupils in the Lisbon metropolitan area whose L1s included Ukrainian, alongside Cape Verdean, Gujarati and Mandarin. This is a relevant Ukrainian-L1 oral-data lead, distinct from the adult university corpora COPLE2, COral-Co and PEAPL2.
- The 2011 overview by Maria Helena Mira Mateus confirms the project context and its five-language analytical sample (Mandarin, Gujarati, Cape Verdean, Ukrainian and Portuguese). However, the Ukrainian examples reproduced in the accessible article concern **written nasal-vowel spelling errors** (e.g. <ao> for <ão>), not interjections or oral turns. Public descriptions mention oral materials and two CD-ROMs, but the raw oral recordings/transcripts and participant-level metadata were not available in this review.
- The corpus concerns school-age learners and an earlier educational context, so it can supplement but should not be pooled uncritically with adult university learners. No utterance-level interjection evidence, audio timecode, or Ukrainian-L1 speaker ID has been verified from the oral component.
- Sources: ILTEC project/CD-ROM description, https://ciberduvidas.iscte-iul.pt/atualidades/noticias/diversidade-linguuistica-na-escola-portuguesa-ja-com-2-cd-rom/639; Mateus (2011), https://www.scielo.pt/scielo.php?pid=S1645-72502011000200002&script=sci_arttext; project description and aims also summarized in https://sites.ipleiria.pt/pge/files/2018/01/fausto_cv_pt_jan2018.pdf.
- **Evidence decision:** add this project as a higher-priority archival lead for possible Ukrainian-L1 oral data, but do not add learner examples or claim that its oral component contains interjections. Next verification requires access to the CD-ROM/project archive and separation of oral from written materials. Unit 830 remains Partial.

### Unit 830 — PEAPL2 Ukrainian-L1 presence confirmed, written evidence only (2026-12-05)

- A corpus-based study of Portuguese ser/estar errors explicitly lists Ukrainian among the L1s represented in its PEAPL2-derived sample. The study analysed written texts; it does not provide oral productions or interjection evidence.
- This resolves Ukrainian presence for that particular PEAPL2 study sample, but it does not establish that the entire PEAPL2 inventory is identical or that the corpus can support spoken-language claims. PEAPL2 remains a written learner corpus and must remain separate from COPLE2/COral-Co oral evidence.
- Source: Maria Carmen de Frias e Gouveia, “Using the Verbs Ser e Estar in Portuguese: A Difficult Task for Non Native Learners” (2018), https://www.academia.edu/65482367/Using_the_Verbs_Ser_and_Estar_in_Portuguese_A_Difficult_Task_for_Non_Native_Learners_; the study identifies the PEAPL2 basis and explicitly lists Ukrainian among the L1s in its analysed sample.
- **Evidence decision:** Ukrainian L1 is evidenced in a PEAPL2-derived written sample, not in PEAPL2 oral data. No interjection token or oral learner example is added. Unit 830 remains Partial.


### Unit 830 — DLEP public materials inspected; oral evidence still inaccessible (2026-12-05)

- Located a public digitized copy of the first DLEP CD-ROM, *As Línguas e as Escolas* (ILTEC, 2003–2005), hosted by a school Moodle, and a DGE report that explicitly points to the freely available CD1 contents and says it contains the sociolinguistic sheet and tasks used to collect oral and written productions. The second CD-ROM is described by ILTEC as containing analysis of both oral and written learner productions.
- The CD1 survey reports 110 pupils born in Ukraine, 101 pupils speaking Ukrainian at home, and 34 reporting Ukrainian with friends/colleagues. These are school-survey counts, **not** counts of Ukrainian-L1 participants in the oral-production corpus. The survey covered 410 schools and 74,595 pupils; the production study selected Mandarin, Gujarati, Cape Verdean, Ukrainian and Portuguese for analysis.
- The accessible 2011 project overview states that the published comparative productions analysed there were **written** texts (including a comic-strip narrative); it documents 11 Ukrainian-L1 nasal-vowel orthography errors. Public DGE-hosted narrative-analysis documents likewise give written learner texts and codes such as `4º_UCR_03_1AP`. These materials confirm that Ukrainian-L1 learner production exists, but do not provide interjection tokens or time-aligned spoken turns.
- The DLEP project did collect oral productions, and its second CD-ROM reportedly analyses them, but no public oral transcript/audio file or participant-level oral metadata was located in the accessible materials. Do not infer that the written narrative examples are spoken data, or equate survey counts with corpus sample size.
- Sources: CD1 digitized copy, https://moodle.apvm.net/pluginfile.php/13915/mod_resource/content/0/PORTUGUES_LINGUA_NAO_MATERNA/cd1_linguas_e_escolas.pdf; DGE report identifying CD1 and its oral/written collection tasks, https://dge.mec.pt/sites/default/files/Curriculo/EBasico/PLNM/4_prototipos_de_materiais_e_recursos_plnm.pdf; Mateus (2011), https://www.scielo.pt/scielo.php?pid=S1645-72502011000200002&script=sci_arttext; DGE narrative analysis, https://area.dge.mec.pt/gramatica/pdf_texto-narrativo_analise.pdf; ILTEC notice for CD2, https://ciberduvidas.iscte-iul.pt/atualidades/noticias/diversidade-linguuistica-na-escola-portuguesa-ja-com-2-cd-rom/639.
- **Evidence decision:** DLEP is now a substantiated archival lead for Ukrainian-L1 oral data, with a documented access path to the CD-ROM materials, but not yet a source of verifiable spoken examples. Next step is to obtain/inspect CD2 or the ILTEC archive and isolate oral materials from written tasks. No interjection example added; Unit 830 remains Partial.


### Unit 830 — DLEP CD2 bibliographic recovery and scope distinction (2026-12-05)

- A second search pass recovered additional independent references to the DLEP CD2 contents. The official ILTEC notice states that CD2 includes analysis of oral and written productions from Ukrainian-L1 pupils alongside three other L1 groups. A later DGE-hosted PLNM resource assessment explicitly says that the former ILTEC page made all CD2 contents available online; it lists oral-language exercises, written narrative tasks, multilingual vocabulary and teacher-training texts. This confirms that the CD2 was once a web-distributed resource, not merely a physical disc.
- Recovered bibliographic references to the Ukrainian-language CD2 component: *Diversidade linguística na escola portuguesa: análises e materiais. Ucraniano*, ILTEC, 2006, CD-ROM, 21 pages, cited in a 2008 university repository bibliography. The citation points to the former URL `http://www.iltec.pt/divling/_pdfs/linguas_ucraniano.pdf`. A 2011 article by Maria Helena Mira Mateus also confirms that the project produced two CDs, while its own reproduced learner examples remain written orthography data.
- Further CD2 materials indexed on Academia.edu include Carlos A. M. Gouveia's *Actos de Fala: Quadro Geral* (2006) and *O que se entende por texto?* (2006), plus the later book chapter *Actos de Fala* (2008). These are analytical/teaching materials on pragmatics and speech acts; their availability does not establish that the Ukrainian oral corpus transcripts or recordings are included in these files. The retrieved text of the speech-act framework is general theoretical material, not a learner utterance sample.
- The former ILTEC CD2 page and the old Ukrainian PDF URL could not be retrieved directly; Wayback retrieval attempts also failed in this inspection route. No oral recording, transcript, speaker identifier, timestamp or interjection example was recovered.
- Sources: ILTEC CD2 notice, https://ciberduvidas.iscte-iul.pt/atualidades/noticias/diversidade-linguuistica-na-escola-portuguesa-ja-com-2-cd-rom/639; DGE resource assessment, https://run.unl.pt/bitstream/10362/99491/1/Proto_tipos_de_materiais_e_recursos_para_o_ensino_do_Portugue_s_Li_ngua_na_o_Materna_nos_Ensinos_Ba_sico_e_Secunda_rio.pdf (resource list, pp. 95–96); bibliographic citation for the 21-page Ukrainian CD2 component, https://repositorio.uel.br/srv-c0003-s01/api/core/bitstreams/bef7ec04-9053-401a-baa2-f9b56fc983a4/content; Gouveia, *Actos de Fala: Quadro Geral*, https://www.academia.edu/22480577/6_2006_Actos_de_Fala_Quadro_Geral_In_Diversidade_Lingu%C3%ADstica_na_Escola_Portuguesa_CD2_-_An%C3%A1lises_e_Materiais_Lisboa_Instituto_de_Lingu%C3%ADstica_Te%C3%B3rica_e_Computacional.
- **Evidence decision:** CD2's historic public availability and the existence of a 21-page Ukrainian component are now independently corroborated, but its oral data remain inaccessible. The recovered speech-act texts are not learner corpus evidence. No interjection example is added and no risk-ledger item is upgraded. Unit 830 remains Partial. Next step is direct recovery of the former ILTEC PDF/CD2 archive or a request to the project custodian; do not promote the unit based on catalogue-level evidence alone.


### Unit 830 — DLEP oral-comprehension/production chapter located bibliographically (2026-12-05)

- A more specific oral-language resource was identified: Marcos Antônio Costa, **“Compreensão e produção da linguagem verbal”** (2008), in *Diversidade Linguística na Escola Portuguesa*, pp. 265–270. Multiple independent university-repository bibliographies cite the original ILTEC PDF at `http://www.iltec.pt/divling/_pdfs/cd2_compreensao_producao.pdf`, including a 2012 Universidade Nova dissertation (cited as consulted in 2012), a 2017 Universidade do Algarve dissertation (consulted in 2017), and a 2021 Escola Superior de Educação de Paula Frassinetti research report (consulted in 2021). This establishes a stable bibliographic identity and historical availability of a specific CD2 chapter, not its current retrievability.
- The chapter title explicitly covers verbal-language comprehension and production. It is a stronger retrieval target than the general CD2 landing page, but it may be a methodological/theoretical chapter rather than a set of Ukrainian learner transcripts. No participant-level data are claimed from the title or bibliographic references.
- The former HTTP and HTTPS ILTEC PDF URLs both fail in the current web inspection route. Search-indexed mirrors did not expose the chapter text or an alternate downloadable copy. The 2012 dissertation reproduces the bibliographic reference only; its own subject is distance teaching of oral Portuguese, not the DLEP learner corpus.
- Independent project description: a 2018 CV of project researcher Fausto Caels states that DLEP collected and analysed oral and written productions from Cape Verdean, Chinese, Indian and Ukrainian-origin pupils; it also lists the 2008 chapter “Ucraniano” (pp. 87–107). The CV corroborates project scope and relevant Ukrainian component, but does not expose oral tokens. The official 2006 ILTEC notice separately confirms that CD2 analyses oral and written productions from Ukrainian-L1 pupils.
- Sources: 2012 FCSH dissertation bibliography, https://run.unl.pt/server/api/core/bitstreams/65d54b95-19b0-44d5-936f-097f952d6aa0/content (bibliography p. 59); 2017 UAlg dissertation bibliography, https://sapientia.ualg.pt/server/api/core/bitstreams/302568d4-eb87-4486-bc18-976e608a3c29/content; 2021 ESEPF research report bibliography, https://repositorio.esepf.pt/bitstream/20.500.11796/3265/1/Relat%C3%B3rio%20de%20Investiga%C3%A7%C3%A3o%20-%20vers%C3%A3o%20final.pdf; Fausto Caels CV, https://sites.ipleiria.pt/pge/files/2018/01/fausto_cv_pt_jan2018.pdf; ILTEC CD2 notice, https://ciberduvidas.iscte-iul.pt/atualidades/noticias/diversidade-linguuistica-na-escola-portuguesa-ja-com-2-cd-rom/639.
- **Evidence decision:** new bibliographic lead only. No DLEP learner utterance, audio, speaker ID, timestamp or interjection example recovered. Do not treat the chapter title as corpus data. Unit 830 remains Partial; next recovery target is Costa (2008), pp. 265–270, plus the separate “Ucraniano” chapter (2008), pp. 87–107, via ILTEC/FCG or institutional library holdings.


### Unit 830 — 2008 DLEP volume and Ukrainian chapter independently catalogued (2026-12-05)

- Cross-checked the chapter lead against the author's public CiênciaVitae profile: the chapter is listed as **Eva Arim, Nuno Carvalho & Fausto Caels, “Ucraniano”**, in *Diversidade Linguística na Escola Portuguesa* (2008), pp. 87–107. A separate Universidade Aberta thesis bibliography independently cites the same chapter and editors.
- Located a full bibliographic record for the 2008 book in the University of Aveiro/CIDTFF-linked Memórias de África e do Oriente catalogue: Fundação Calouste Gulbenkian, Lisbon, 347 pages, ISBN 978-972-31-1219-1, with bibliography and CD-ROM noted. A second antiquarian catalogue describes the same 347-page volume and an accompanying CD in the rear cover. This makes an institutional-library or physical-copy request a concrete recovery route.
- The 2008 book is described in a Universidade Aberta thesis as revisiting some content previously distributed across CD-ROM 1 (2005) and CD-ROM 2 (2006). That does not prove that the book's CD contains the original audio files or learner transcripts; contents must be checked directly.
- Sources: CiênciaVitae author bibliography, https://www.cienciavitae.pt/portal/en/2816-90DD-7DD8; Universidade Aberta thesis, https://repositorioaberto.uab.pt/server/api/core/bitstreams/9025bff2-3421-4d3e-b547-5da15c2065f3/content; institutional catalogue, https://mafrica.web.ua.pt/Catalog/ShowRecord.aspx?MFN=250165; book trade catalogue, https://www.castroesilva.com/store/sku/2009RS033/diversidade-linguistica-na-escola-portuguesa.
- **Evidence decision:** the Ukrainian chapter and 2008 volume are now independently bibliographically established, but no actual learner oral material is accessible from these records. The book/CD is a plausible archival acquisition target, not yet corpus evidence. Unit 830 remains Partial.


### Unit 830 — DLEP book/CD acquisition routes cross-checked (2026-12-05)

- A second institutional catalogue search found the 2008 volume's record in the Memórias de África e do Oriente catalogue (ISBN 978-972-31-1219-1; 347 pages; note: bibliography and CD-ROM). A book-trade catalogue independently describes the same edition as a limited print run of 750 copies and says a CD is attached inside the rear cover. This confirms a physical-copy route, but neither record describes the CD's file inventory or guarantees that it contains the original Ukrainian oral recordings/transcripts.
- A separate Instituto Politécnico de Santarém catalogue record was found for the **2005 CD1**, *Diversidade linguística na escola portuguesa* (one optical disc). This is not the 2006 CD2 and must not be cited as proof that CD2 is held there. It may, however, be a useful institutional lead for the project's earlier materials.
- The DGE resource page remains the strongest public evidence that the former ILTEC CD2 page exposed all CD2 contents online; the ILTEC notice confirms the CD2's Ukrainian-L1 oral-and-written corpus analysis. The current search did not recover a working copy of that former page or the Costa chapter PDF.
- Sources: University of Aveiro/CIDAC-linked catalogue record, https://mafrica.web.ua.pt/Catalog/ShowRecord.aspx?MFN=250165; Castro e Silva book-trade catalogue, https://www.castroesilva.com/store/sku/2009RS033/diversidade-linguistica-na-escola-portuguesa; Instituto Politécnico de Santarém catalogue record for the 2005 CD1, https://biblioteca.ipsantarem.pt/Opac/Pages/Search/Results.aspx?Database=105200_GLOBAL&SearchText=ASS%3D%22Lingu%C3%ADstica--Diversidade+lingu%C3%ADstica--Escola+portuguesa--Portugal%22; DGE resource page, https://area.dge.mec.pt/gramatica/divling_escolaportuguesa.htm; ILTEC CD2 notice, https://ciberduvidas.iscte-iul.pt/atualidades/noticias/diversidade-linguuistica-na-escola-portuguesa-ja-com-2-cd-rom/639.
- **Evidence decision:** no new oral learner data, speaker metadata, timecode or interjection token has been obtained. The book/CD remains a plausible acquisition target; the Santarém record is specifically CD1, not CD2. No page or risk-ledger change. Unit 830 remains Partial.


### Unit 583 — third-party forced-alignment export rechecked for unresolved stimuli (2026-12-05)

- Re-opened the Hugging Face dataset `Jarbas/ArquivoDialetalCLUP_splits`. Its public card identifies audio+text, 233 rows, a 186 MB collection, and states that the splits were generated from `ArquivoDialetalCLUP` via forced alignment. The viewer exposes transcript text but does not expose a stable original AD-CLUP sample ID or a speaker/locality field alongside the relevant row in the retrieved view.
- The export contains the exact stimulus #9 string **`quando isto encerra`** inside a longer transcript turn: `... volto outra vez ao meio dia ... saio por volta das oito e meia da noite, porque é quando isto encerra`, followed by a statement about opening and closing duties. This confirms a text occurrence in a third-party export; it does **not** map the phrase to an official AD-CLUP sample number, and the earlier locality hint (Santa Marinha, Porto) remains unverified against the official archive.
- Exact searches for #6 `e estava tudo revoltado` and #10 `correr` did not yield additional official transcript matches. #10 remains non-unique by nature; #6 remains unlocated in the official materials inspected. The primary IJA poster and original paper continue to establish these as experimental stimuli, not archive sample IDs.
- The Hugging Face card displays a generic `cc` license label; the inspected page does not provide a clear full license identifier or source-level provenance for each aligned row. Do not treat this export as primary archive evidence or infer reuse permissions beyond the displayed metadata.
- Sources: Hugging Face dataset card/viewer, https://huggingface.co/datasets/Jarbas/ArquivoDialetalCLUP_splits (233 rows; audio/text; generated from the CLUP archive via forced alignment; generic `cc` label); primary IJA poster, https://id.letras.up.pt/clup/wp-content/uploads/2024/01/Poster_SLE.pdf; original paper, https://ler.letras.up.pt/uploads/ficheiros/16847.pdf.
- **Evidence decision:** #9 remains an unverified third-party transcript lead, not a confirmed official sample mapping. #6 remains not found and #10 remains non-unique. No phrase mapping or timecode is promoted; Unit 583 remains Partial.


### Unit 830 — correction to Costa chapter attribution (2026-12-05)

- A bibliographic attribution used in earlier audit notes and the current PR summary was rechecked. The earlier form **“Marcos Antônio Costa”** is not supported by the newly retrieved records for this DLEP chapter.
- University of Lisbon course bibliography lists **Maria Armanda Costa**, “Compreensão e Produção da Linguagem Verbal”, ILTEC / *Diversidade Linguística na Escola Portuguesa*, and a Slovak university course bibliography gives the full 2008 book citation with pp. 265–270 and ISBN 978-972-31-1219-1. An independent thesis bibliography cites “Maria Armanda da Costa” and page 270. These records support correcting the author to **Maria Armanda Costa**; the variation “Maria Armanda da Costa” appears in one secondary citation.
- A Scribd upload with the same title exposes a four-page student summary, not a verified scan of the original chapter. Its content may summarize the chapter's general psycholinguistic subject matter, but it is not used as a primary source and contains no DLEP learner corpus examples. No audio, transcript, speaker ID or interjection token is established by it.
- Sources: Universidade de Lisboa Fénix course bibliography, https://fenix.letras.ulisboa.pt/courses/cpe-3-283923108070464/sumarios?p=4; Comenius University course bibliography, https://ais2.uniba.sk/repo2/repository/default/ais/informacnelistypodprogramov/2023-2024/FiF/EN/mRO21.pdf; independent thesis citation, https://www.santoandre.sp.gov.br/biblioteca/pesquisa/arquivo.asp?file=373270.PDF; non-primary Scribd summary, https://pt.scribd.com/document/647434762/Compreensao-e-Producao-Da-Linguagem-Verbal.
- **Evidence decision:** correct bibliographic author to Maria Armanda Costa in current status; retain the earlier attribution only as a superseded audit-history record. The original chapter itself remains inaccessible/unverified. No grammar page change; Unit 830 remains Partial.


### Unit 583 — primary IJA paper rechecked for stimulus-to-archive identifiers (2026-12-05)

- Re-inspected the full text of João Veloso & Pedro Tiago Martins, “O ‘Interjudge Agreement’ como forma de validação de transcrições de amostras dialetais” (2018). The paper says the AD-CLUP archive contains about 120 samples, each typically about 90 seconds, with orthographic and narrow phonetic transcripts. For the IJA experiment, the authors selected 20 short phonetic chains (about 1–3 words, max. 3 seconds) from that corpus because their phonetic transcription remained uncertain after first-pass review and acoustic analysis.
- The paper numbers the selected stimuli 1–20 in its own table and reports the IJA panel's phonetic consensus. It does not publish the original AD-CLUP sample IDs, archive filenames, localities, or audio offsets for those 20 extracted chains. This independently supports the audit's rule that stimulus numbers are not archive sample IDs and that a phrase match alone cannot establish a unique mapping.
- The paper reports that final public archive transcriptions were to adopt only IJA results at or above 75%; stimulus 18 is the exception without consensus. This is relevant to interpreting the experiment's purpose, but it does not add archive IDs or timecodes.
- Source: João Veloso & Pedro Tiago Martins, Academia.edu-hosted full text, https://www.academia.edu/71441200/O_interjudge_Agreement_como_forma_de_valida%C3%A7%C3%A3o_de_trascricoes_de_amostras_dialetais (especially printed pp. 534–540; online lines 183–212).
- **Evidence decision:** no stimulus-to-sample ID or timecode recovered. The existing 14 exact phrase matches remain transcript-level phrase matches only, not a complete reconstruction of the IJA experiment's source mapping. Unit 583 remains Partial.


### Unit 830 — Ukrainian-L1 learner study screened; oral evidence boundary confirmed (2026-12-05)

- Screened Célia Lavado Mendes Jorge Pereira Barbeiro, *Abordagem Cognitiva do Domínio da Polissemia pelos Alunos de Português Língua Não Materna: A Construção do Alcance Semântico das Palavras* (2009), a 225-page Universidade Aberta master's dissertation. It studies Ukrainian- and/or Russian-L1 pupils in grades 7–9 in the Leiria area. The school context included 27 pupils from Ukraine and 3 from Russia; the study sample itself is described as a Slavic group, and its individual language composition must be taken from its sociolinguistic tables rather than inferred from the school-wide counts.
- This is not a source of spoken learner turns. The dissertation states that the WISC vocabulary test, which normally elicits an oral response, was deliberately administered in writing so responses could be analysed later and administered in groups. The six polysemy tests were also written tests. The dissertation therefore adds Ukrainian-L1 learner research context but no oral transcript, audio, speaker-turn metadata, timecode or interjection token.
- The word *interjeição* occurs in the dissertation only in a lexical-semantic discussion of the homonymous exclamation **“Fogo!”**; this is a dictionary/lexicographic exclusion from the study of the noun *fogo*, not an utterance produced by a learner. Do not count it as learner evidence.
- Sources: Barbeiro (2009), full text, https://www.academia.edu/111563147/Abordagem_cognitiva_do_dom%C3%ADnio_da_polissemia_pelos_alunos_de_portugu%C3%AAs_l%C3%ADngua_n%C3%A3o_materna_a_constru%C3%A7%C3%A3o_do_alcance_sem%C3%A2ntico_das_palavras (especially abstract and printed pp. 1, 69, 88–91; online lines 1–8, 37–67, 499–504, 630–635).
- **Evidence decision:** retain as a screened written-only learner study, not as oral/interjection evidence. Unit 830 remains Partial; no grammar-page change or risk-ledger upgrade.


### Unit 830 — DLEP Costa chapter title variants reconciled (2026-12-05)

- Rechecked the DLEP-related chapter bibliographic record for Maria Armanda Costa. CIÊNCIAVITAE (author's own profile) and an independent Portuguese linguistics bibliography list the 2008 chapter as **“Compreensão da linguagem verbal”**, pp. 265–270, in *Diversidade linguística na escola portuguesa*.
- University teaching bibliographies (Comenius University, 2021–22 and 2025–26) cite the same author, volume, pages and year, but use the expanded title **“Compreensão e Produção da Linguagem Verbal”**. The original ILTEC file path is named `cd2_compreensao_producao.pdf`, which is consistent with the expanded wording but does not by itself establish the printed chapter heading.
- Bibliographic handling: author and pagination are corroborated; title has two catalogued/cited variants. Prefer the author's profile / specialist bibliography form **“Compreensão da linguagem verbal”** for the chapter title, while recording the expanded form as a secondary citation variant pending inspection of the printed chapter. The older attribution to Marcos Antônio Costa remains incorrect.
- Sources: CIÊNCIAVITAE author profile, https://www.cienciavitae.pt/portal/pt/1F1F-AD90-2479; Rodrigues, Viegas & Oliveira (2021), *Ensinar gramática*, https://ojs.letras.up.pt/index.php/EL/article/view/11075; Comenius University course bibliography, https://ais2.uniba.sk/repo2/repository/default/ais/informacnelisty/2025-2026/FiF/EN/moRO.pdf#page=101.
- **Evidence decision:** bibliographic clarification only; no learner utterance, audio, transcript or interjection evidence recovered. Unit 830 remains Partial.


### Unit 830 — independent DGE confirmation of CD2 online contents, not raw speech access (2026-12-05)

- Rechecked the archival route against the DGE-hosted assessment *Protótipos de materiais e recursos para o ensino do Português Língua Não Materna nos Ensinos Básico e Secundário*. It explicitly says the former ILTEC `cd_2006.html` page made **all CD-ROM 2 contents** available online and lists oral-language teaching exercises, written-narrative exercises, multilingual vocabulary and teacher-training texts.
- This independently corroborates that CD2 had a public online content route, but the assessment's summary is a description of resource categories, not a learner-transcript inventory. It does not identify the exact oral files, participant IDs, recording links or timestamps. The old ILTEC page and Ukrainian-language PDF endpoints remain inaccessible in the current retrieval route.
- The same DGE assessment distinguishes the CD1 `cd_2005.html` route from CD2 `cd_2006.html`; this reinforces that the Santarém catalogue record for the 2005 optical disc cannot be used as evidence of a CD2 holding.
- Sources: DGE-hosted assessment PDF, https://run.unl.pt/bitstream/10362/99491/1/Proto_tipos_de_materiais_e_recursos_para_o_ensino_do_Portugue_s_Li_ngua_na_o_Materna_nos_Ensinos_Ba_sico_e_Secunda_rio.pdf (printed p. 98); ILTEC notice on CD2, https://ciberduvidas.iscte-iul.pt/atualidades/noticias/diversidade-linguuistica-na-escola-portuguesa-ja-com-2-cd-rom/639; Santarém catalogue record for CD1, https://biblioteca.ipsantarem.pt/Opac/Pages/Search/Results.aspx?Database=105200_GLOBAL&SearchText=AUT%3D%22Pereira%2C+Dulce%22.
- **Evidence decision:** do not count resource descriptions or pedagogical exercises as learner speech. No change to the interjection evidence table; Unit 830 remains Partial.
