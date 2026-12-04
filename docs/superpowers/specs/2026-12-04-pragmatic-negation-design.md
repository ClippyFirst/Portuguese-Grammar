# Pragmatic uses of negation — design

## Intent
Resolve Partial unit 390 by extending the existing canonical `pragmatics-overview` page. The grammar pages already describe clausal `não`, negative concord, refusals and disagreement separately; the missing layer is an integrated explanation of how negative forms function in interaction.

## Goals
- Distinguish truth-conditional/propositional negation from interactional rejection of a prior utterance or speech act.
- Explain correction/repair, denial, disagreement, refusal, metalinguistic rejection and turn-management uses without treating them as interchangeable.
- Show that refusal can be direct or indirect and can be mitigated by thanks, explanation, alternatives or other supportive moves; link to the existing `refusals` page rather than duplicating its phrasebook.
- Describe PT-BR research on variant clausal negation and multimodal cues with explicit limits: form/function relations are context-sensitive, and gestures/prosody contribute to interpretation.
- Preserve variety and register boundaries; do not generalise PT-BR findings to PT-PT or PALOP.

## Non-goals
- Do not duplicate the syntactic paradigms on `negation-nao` or `double-negation`.
- Do not claim that every standalone `não` is impolite, a refusal, or a turn interruption.
- Do not present indirect refusals as grammatical negation when no negative form is present.
- Do not claim a categorical PT-PT/PT-BR contrast without comparative evidence.
- Do not change `main`, merge PR #14 or mark the page as published.

## Selected approach
Expand `pragmatics-overview` in `src/content/pages/pragmatics.ts`. Existing dedicated pages already own refusals, agreement/disagreement and conversational implicature; add an integrated map and cross-links instead of creating a duplicate page or catalog route.

## Evidence base
- Eliana Amarante Mendonça Mendes (1996), “Aspectos da recusa (negação) na conversação em português-brasileiro”, *Revista de Estudos da Linguagem* 4(1), 31–41, DOI 10.17851/2237-2083.4.1.31-41. Pragmatic factors in refusal in Brazilian Portuguese.
- Paloma Batista Cardoso (2024), “Fala, gestos das mãos e face: uma proposta de abordagem multimodal para descrever estruturas negativas com não no Português Brasileiro”, *Revista de Estudos da Linguagem* 31(2), 719–763, DOI 10.17851/2237-2083.31.2.719-763. PT-BR pre-, double- and post-verbal `não`, interactional functions and multimodal cues. The paper proposes a multimodal analysis; do not treat it as a settled one-to-one form/function mapping.
- Gabriel Henrique Galvão Passetti (2025), “A negação acional no português brasileiro sob a perspectiva da Gramática Discursivo-Funcional”. Doctoral thesis (205 pp.) based on PT-BR corpora and a controlled recording; its abstract distinguishes turn interruption from rejection of a prior speech act.
- Adriano Souza Marinho (2019), “O uso do não no português brasileiro: a atenuação da negação como estratégia de polidez”. A literature-based account of mitigation and face-work in Brazilian Portuguese that draws on Mendes (1996); it is not independent corpus evidence.
- Existing canonical guides `refusals`, `agreement-disagreement`, `conversational-implicature`, `negation-nao` and `double-negation`.

## Review boundaries
- Keep syntactic negation distinct from interactional rejection.
- Distinguish an explicit negative form from an indirect refusal inferred from context.
- Scope multimodal and non-canonical word-order observations to the cited PT-BR studies.
- Avoid prescriptive judgements about directness; appropriateness depends on context, relationship and register.
