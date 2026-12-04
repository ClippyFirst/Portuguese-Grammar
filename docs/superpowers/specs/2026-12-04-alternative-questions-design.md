# Alternative questions — design

## Intent
Resolve Partial unit 408 (alternative questions) with a focused learner guide that distinguishes explicit-choice interrogatives from polar questions, wh-questions, tag questions and ordinary declarative disjunction.

## Goals
- Define alternative interrogatives as questions that present two or more explicit answer alternatives, typically coordinated with `ou`.
- Distinguish choice between options (e.g. `Queres queijo ou preferes fruta?`) from a binary yes/no alternative such as `Prometes-me isso ou não?`.
- Explain nominal, phrasal and clausal alternatives, optional repeated `ou...ou`, and indirect alternative questions introduced by `se`.
- Separate alternative interrogatives from ordinary declarative disjunction, neutral polar questions, open wh-questions and confirmation/tag questions.
- Preserve a cautious treatment of prosody and regional variation.

## Non-goals
- Do not duplicate the general yes/no or wh-question paradigms.
- Do not claim that every sentence containing `ou` is an alternative question.
- Do not generalise a single source's prosodic observations to all PT-BR/PT-PT/PALOP varieties.
- Do not change `main`, merge PR #14 or mark the guide as published.

## Selected approach
Add a dedicated `alternative-questions` page in `src/content/pages/questions.ts` and register it in `src/content/catalog.ts`. Existing pages do not provide a systematic account of the answer-selection function and its boundaries.

## Evidence base
- Ana Cristina Macário Lopes, *Pragmática: uma introdução*, section on alternative questions, p. 180: choice alternatives vs the `ou não` polar response.
- Moniz, Batista, Trancoso & Mata, “Análise de interrogativas em diferentes domínios”, Associação Portuguesa de Linguística.
- Ciberdúvidas, “«Ou… ou»: conjunções coordenativas correlativas disjuntivas” (2026), for the syntax of repeated disjunctive `ou`.

## Review boundaries
- Keep the answer type explicit: choose an offered alternative vs answer sim/não.
- Distinguish interrogative coordination from disjunction in declarative clauses.
- Treat indirect questions as embedded structures, not direct questions with question punctuation.
- Do not encode exact pitch contours without variety-specific acoustic evidence.
