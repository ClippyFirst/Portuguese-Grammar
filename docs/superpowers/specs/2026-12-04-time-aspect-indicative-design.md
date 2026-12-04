# Time, lexical aspect and indicative mood — design

## Intent
Resolve inventory Partial units 263 (lexical aspect), 288 (tense interpretation with temporal adverbials), and 289 (indicative overview) for Ukrainian-speaking learners, without duplicating existing grammar owners.

## Goals
- Teach lexical aspect as a property of predicates in context, with four Vendler-style classes and practical diagnostics.
- Expand the existing time-adverbs page to connect deictic and anaphoric location, frequency, duration, temporal boundaries, and reference time with tense/aspect.
- Add a dedicated indicative overview that maps its role and tense system while linking to existing tense paradigms and the indicative/subjunctive contrast.
- Preserve PT-PT/PT-BR distinctions and conservative draft status.

## Non-goals
- Do not rewrite individual tense paradigms or the subjunctive system.
- Do not claim that Portuguese lexical aspect maps one-to-one to Ukrainian grammatical aspect.
- Do not turn corpus tendencies into categorical regional rules.
- Do not publish, merge, or change main.

## Approaches
1. Add three new pages: rejected because lexical aspect and temporal adverbs already have canonical owners, and duplication would fragment navigation.
2. Expand existing lexical-aspect and time-adverb owners, plus add one dedicated indicative overview: selected because it closes the evidenced gaps with the smallest coherent surface.
3. Fold all three units into one combined tense/aspect page: rejected because lexical aspect, temporal anchoring and mood are separate concepts and need separate navigation.

## Selected implementation
- Extend `lexical-aspect-classes` in `src/content/pages/semantics.ts`.
- Expand `time-adverbs` in `src/content/pages/adverbs-production-2.ts` and `ja-ainda` in `src/content/pages/adverbs.ts`.
- Add `indicative-overview` to `src/content/pages/moods.ts` and register it in `src/content/catalog.ts`.
- Add regression tests, reconcile the two audit documents, and keep all new/expanded teaching material in draft/review status pending claim-level specialist review.

## Constraints
- Preserve all existing canonical IDs and routes.
- Do not silently alter the inventory.
- Explain time, aspect, mood, and assertion as distinct dimensions.
- Source claims on lexical aspect, temporal adverbials, and indicative/subjunctive distribution.
- Keep the PR open and draft; leave `main` untouched.
