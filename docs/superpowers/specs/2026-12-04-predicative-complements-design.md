# Predicative complements — design

## Intent
Resolve Partial unit 421 by strengthening the existing `predicative-complements` guide with explicit subject/object predication, diagnostics and contrasts with ordinary complements and adjuncts.

## Goals
- Distinguish the predicative complement of the subject after copular verbs from the predicative complement of the direct object after transitive-predicative verbs.
- Show the predicative's semantic relation: it attributes a property, state, identity or location to the subject or direct object.
- Explain constituent forms: nominal, adjectival, prepositional and adverbial groups where licensed by the construction.
- Add diagnostics, including direct-object clitic substitution in object-predicative examples and contrasts with direct objects and manner adjuncts.
- Qualify verbs such as andar, continuar, ficar and estar as context-sensitive; do not classify by verb list alone.

## Non-goals
- Do not create a duplicate page.
- Do not claim one syntactic framework's terminology is universal across all Portuguese grammars.
- Do not treat every adjective after a verb as a predicative complement; secondary predication and adjunct analyses can vary.
- Do not modify `main`, merge PR #14 or publish the draft.

## Selected approach
Expand `predicative-complements` in `src/content/pages/valency.ts`, preserving its canonical ID and route.

## Evidence base
- Ciberdúvidas, “Predicativo do sujeito ‘vs.’ complementos” (Eva Arim, 2006).
- Direção-Geral da Educação, GTA 16, “Constituintes da frase e funções sintáticas”, p. 8.
- Dicionário Terminológico, definitions of subject predicative and copular verbs.

## Review boundaries
- Keep subject predicatives distinct from direct/indirect objects.
- Keep object predicatives distinct from the direct object they predicate over.
- Use clitic substitution only as one diagnostic, not as a standalone proof.
- Label context-sensitive and framework-dependent cases.
