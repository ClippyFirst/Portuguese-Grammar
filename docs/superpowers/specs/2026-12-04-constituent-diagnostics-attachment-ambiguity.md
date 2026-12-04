# Specification — constituent diagnostics and attachment ambiguity

**Date:** 2026-12-04  
**Inventory units:** 442 and 443  
**Canonical owners:** `phrase-constituents`; `ambiguity-diagnostics`

## Problem

Unit 442 was only partially supported by isolated valency/argument-adjunct diagnostics. Learners lacked a systematic but appropriately cautious introduction to constituency tests. Unit 443 lacked an integrated account of structural attachment ambiguity even though a broader `ambiguity-diagnostics` page already existed for unit 646.

## Decisions

1. Expand `phrase-constituents`; do not create a second constituent-tests page.
2. Teach substitution, movement, coordination, clefting and question-answer diagnostics with Portuguese examples.
3. Explicitly state that tests are heuristics, not infallible binary rules. Their outcomes depend on grammaticality, construction type, context, information structure and prosody; distinguish constituency diagnostics from valency tests.
4. Expand the existing `ambiguity-diagnostics` owner for unit 443; do not create a duplicate page.
5. Show the two parses of `Vi o homem com o telescópio`: PP as verbal adjunct/instrument vs nominal adjunct/possessor. Add coordination ambiguity and a relative-clause paraphrase that forces the nominal reading.
6. Cross-link the two owners and preserve the separate distinction between lexical, scope and structural ambiguity.
7. Keep both pages draft. Structural mapping does not imply claim-level validation or publication readiness.

## Evidence base

- André Eliseu, *Sintaxe do Português*, section “Testes de diagnóstico de constituintes”: movement and substitution as diagnostic procedures, with the hypothesis/test method. [Source](https://www.ispsn.org/sites/default/files/documentos-virtuais/pdf/sintaxe_do_portugues_andre_eliseu_z-library.pdf)
- Carla Viana Coscarelli (2002), “Entendendo a leitura”, *Revista de Estudos da Linguagem* 10(1), 7–27: syntactic ambiguity example “Eu vi o homem com o telescópio” and the two attachment interpretations. [UFMG PDF](https://periodicos.ufmg.br/index.php/relin/article/download/28880/22796)
- Andrade Peres & Mascarenhas, “Notes on sentential connections (predominantly) in Portuguese”: demonstrates that syntactic tests may produce different profiles across construction types, supporting a non-mechanical approach. [ResearchGate record](https://www.researchgate.net/publication/331976360_Notes_on_sentential_connections_predominantly_in_Portuguese_Revised_2009)

## Acceptance criteria

- [x] Dedicated content already exists; no duplicate catalog IDs/routes.
- [x] Multiple constituent diagnostics and their limitations are explicit.
- [x] Attachment ambiguity shows two distinct structural parses.
- [x] Lexical and scope ambiguity remain separately identified.
- [x] Examples include a disambiguating relative clause and coordination ambiguity.
- [x] Crosswalk repeated rows are reconciled and active Partial IDs removed.
- [ ] CI green on final source/docs HEAD.
- [ ] Independent specialist review and source-claim audit.
