import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import test from "node:test";

test("grammar content audit passes, including compact constructor contracts", () => {
  assert.doesNotThrow(() => {
    execFileSync(process.execPath, ["scripts/audit-grammar-content.mjs"], {
      cwd: process.cwd(),
      stdio: "pipe",
      encoding: "utf8",
    });
  });
});

test("reviewed high-depth pages remain in their canonical content modules", () => {
  const expected = new Map([
    ["src/content/pages/valency.ts", [
      "verb-valency-frames",
      "verb-valency-arguments",
      "verb-ditransitive-frames",
      "verb-complement-types",
      "verb-clitic-frames",
    ]],
    ["src/content/pages/relative.ts", [
      "relative-que",
      "relative-restrictive",
    ]],
    ["src/content/pages/questions.ts", [
      "wh-questions",
    ]],
    ["src/content/pages/coverage-closure-production-3.ts", [
      "sentence-fragments",
      "optative-wish-constructions",
      "hortative-exhortative-constructions",
    ]],
    ["src/content/pages/sentence-types-production-2.ts", [
      "exclamative-word-order",
      "imperative-softening-intensification",
      "sentence-type-vs-speech-act",
      "sentence-type-vs-intonation",
      "sentence-type-vs-punctuation",
      "illocutionary-force-and-grammatical-form",
      "grammaticalisation-of-discourse-functions",
    ]],
    ["src/content/pages/coverage-closure-production-2.ts", [
      "null-and-expletive-subjects",
      "subject-object-order",
      "subordination-and-coordination",
    ]],
    ["src/content/pages/subordinate-production-4.ts", [
      "reduced-clauses",
      "infinitival-reduced-clauses",
      "gerundial-reduced-clauses",
    ]],
  ]);

  for (const [path, ids] of expected) {
    const source = fs.readFileSync(path, "utf8");
    for (const id of ids) {
      assert.match(source, new RegExp('id: "' + id + '"'), path + ": " + id);
    }
  }
});


test("canonical catalog contains each topic ID exactly once", () => {
  const source = fs.readFileSync("src/content/catalog.ts", "utf8");
  const ids = [...source.matchAll(/^\s*\["([^"]+)",\s*"[^"]+",\s*"[^"]+",/gm)]
    .map((match) => match[1]);
  const counts = new Map();
  for (const id of ids) counts.set(id, (counts.get(id) ?? 0) + 1);
  const duplicates = [...counts]
    .filter(([, count]) => count > 1)
    .map(([id]) => id)
    .sort();

  assert.deepEqual(duplicates, []);
});

test("audit:content runs strict identity audit before rich content audit", () => {
  const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
  assert.equal(
    packageJson.scripts["audit:content"],
    "node scripts/content-audit.mjs && node scripts/audit-grammar-content.mjs",
  );
});

test("word-formation page distinguishes morphemes, inflection and derivation", () => {
  const source = fs.readFileSync("src/content/pages/word-formation.ts", "utf8");
  const start = source.indexOf('id: "word-formation-affixes"');
  const end = source.indexOf("\n  },", start);
  const page = source.slice(start, end < 0 ? undefined : end);
  assert.match(page, /морфем/i);
  assert.match(page, /словозмін/i);
  assert.match(page, /словотвір/i);
  assert.match(page, /закінчен/i);
  assert.match(page, /casa.*casas/s);
  assert.match(page, /feliz.*infeliz/s);
});


test("crise is treated as an ordinary plural, not an invariant noun", () => {
  const source = fs.readFileSync("src/content/pages/nouns.ts", "utf8");

  const numberStart = source.indexOf('id: "noun-number"');
  const numberEnd = source.indexOf('p("plural-formation"', numberStart);
  assert.notEqual(numberStart, -1);
  assert.notEqual(numberEnd, -1);
  const numberPage = source.slice(numberStart, numberEnd);

  const regularStart = numberPage.indexOf('title: "Після голосного"');
  const regularEnd = numberPage.indexOf('title: "Після -r, -z та -m"', regularStart);
  assert.notEqual(regularStart, -1);
  assert.notEqual(regularEnd, -1);
  assert.match(numberPage.slice(regularStart, regularEnd), /crise → crises/);

  const invariantStart = numberPage.indexOf('title: "Фінальне -s та незмінювані форми"');
  const invariantEnd = numberPage.indexOf('title: "Число видно не лише', invariantStart);
  assert.notEqual(invariantStart, -1);
  assert.notEqual(invariantEnd, -1);
  assert.doesNotMatch(numberPage.slice(invariantStart, invariantEnd), /crise/);

  const irregularStart = source.indexOf('id:"irregular-plurals"');
  const irregularEnd = source.indexOf('\n{\n  id:"compound-nouns"', irregularStart);
  assert.notEqual(irregularStart, -1);
  assert.notEqual(irregularEnd, -1);
  const irregularPage = source.slice(irregularStart, irregularEnd);
  const invariantIrregularStart = irregularPage.indexOf('title:"Незмінювана графічна форма"');
  const invariantIrregularEnd = irregularPage.indexOf('title:"Лексикалізована множина"', invariantIrregularStart);
  assert.notEqual(invariantIrregularStart, -1);
  assert.notEqual(invariantIrregularEnd, -1);
  assert.doesNotMatch(
    irregularPage.slice(invariantIrregularStart, invariantIrregularEnd),
    /crise/,
  );
});

test("interjections guide covers response functions, register and false-equivalent cautions", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals-production.ts", "utf8");
  const start = source.indexOf('id: "interjections"');
  assert.notEqual(start, -1);
  const page = source.slice(start, source.indexOf("\n  }", start));
  assert.match(page, /прощання/i);
  assert.match(page, /Adeus/);
  assert.match(page, /страху|переляк/);
  assert.match(page, /Hum/);
  assert.match(page, /Que nada!/);
  assert.match(page, /Enfim/);
  assert.match(page, /PT-BR/);
  assert.match(page, /PT-PT/);
  assert.match(page, /хибн|нееквівалент/);
  assert.match(page, /Ó pá/);
  assert.match(page, /Ciberdúvidas — «Ó pá/);
  assert.match(page, /Priberam — fixe/);
  assert.match(page, /SciELO|repositório/);
});

test("exclamatives guide covers productive degree patterns and clause boundaries", () => {
  const source = fs.readFileSync("src/content/pages/syntax-production.ts", "utf8");
  const start = source.indexOf('id: "exclamatives"');
  assert.notEqual(start, -1);
  const end = source.indexOf("\n  }", start);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /tão \+ прикметник/);
  assert.match(page, /tanto|tanta|tantos|tantas/);
  assert.match(page, /quão|quanto/);
  assert.match(page, /Que bom que/);
  assert.match(page, /узгодж/);
  assert.match(page, /питальн/);
  assert.match(page, /Ciberdúvidas/);
});

test("exclamative word-order guide rejects obligatory inversion", () => {
  const source = fs.readFileSync("src/content/pages/sentence-types-production-2.ts", "utf8");
  const start = source.indexOf('id: "exclamative-word-order"');
  const end = source.indexOf('id: "imperative-softening-intensification"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /не.*обов'язков/);
  assert.match(page, /Que dia tão bonito!/);
  assert.match(page, /Que bom que estás aqui!/);
});

test("punctuation guide distinguishes interjection boundaries from sentence punctuation", () => {
  const source = fs.readFileSync("src/content/pages/sentence-types-production-2.ts", "utf8");
  const start = source.indexOf('id: "sentence-type-vs-punctuation"');
  const end = source.indexOf('id: "illocutionary-force-and-grammatical-form"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /інтер'єкц|вигук/);
  assert.match(page, /Ah,/);
  assert.match(page, /Ah!/);
  assert.match(page, /пунктуац/);
  assert.match(page, /менш експресивн/);
});

test("interjections guide distinguishes autonomous reactions, interjectional locutions and vocatives", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals-production.ts", "utf8");
  const start = source.indexOf('id: "interjections"');
  assert.notEqual(start, -1);
  const page = source.slice(start, source.indexOf("\n  }", start));

  assert.match(page, /первинні вигуки/);
  assert.match(page, /вторинні/);
  assert.match(page, /locução interjetiva/);
  assert.match(page, /Ora essa!/);
  assert.match(page, /Atenção!/);
  assert.match(page, /Olá, João!/);
  assert.match(page, /Ó João, espera!/);
  assert.match(page, /pragmатична частка|прагматична частка/);
  assert.match(page, /Ciberdúvidas — Interjeição ó/);
  assert.match(page, /Ciberdúvidas — «Ora essa!»/);
  assert.match(page, /Xavier & Correia \(2026\)/);
  assert.match(page, /Praat TextGrid/);
  assert.match(page, /не відповіді учасників чи їхні аудіозаписи/);
  assert.match(page, /36 українськомовних і 23 португаломовні/);
  assert.match(page, /не надає індивідуальних відповідей чи записів учасників/);
});

test("coordinating guide distinguishes conjunctions from connective adverbs", () => {
  const source = fs.readFileSync("src/content/pages/conjunctions.ts", "utf8");
  const start = source.indexOf('id: "coordinating"');
  const end = source.indexOf('id: "subordinating"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);

  assert.match(page, /mas — прототиповий протиставний сурядний сполучник/);
  assert.match(page, /porém, contudo, todavia зазвичай є зв'язковими прислівниками/);
  assert.match(page, /Queria ir; estava, contudo, cansado/);
  assert.match(page, /Estava doente; por isso, ficou em casa/);
  assert.match(page, /Leva um casaco, pois está frio/);
  assert.match(page, /não veio, pois, à reunião/);
  assert.match(page, /Ciberdúvidas — Conjunções e advérbios conectivos/);
  assert.doesNotMatch(page, /Está frio, pois fecha a janela/);
});


test("optative guide distinguishes wish constructions from the subjunctive mood itself", () => {
  const source = fs.readFileSync("src/content/pages/coverage-closure-production-3.ts", "utf8");
  const start = source.indexOf('id: "optative-wish-constructions"');
  const end = source.indexOf('id: "hortative-exhortative-constructions"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /Quem me dera ter mais tempo/);
  assert.match(page, /Quem me dera que fosses feliz/);
  assert.match(page, /Ciberdúvidas — «Quem me dera que fosses feliz»/);
  assert.match(page, /Oxalá/);
  assert.match(page, /Tomara que/);
  assert.match(page, /не.*тотож|не є.*тотож|не зводиться/);
  assert.match(page, /Universidade de Coimbra|Portuguese: A Linguistic Introduction/);
});

test("hortative guide contrasts inclusive joint action with literal motion", () => {
  const source = fs.readFileSync("src/content/pages/coverage-closure-production-3.ts", "utf8");
  const start = source.indexOf('id: "hortative-exhortative-constructions"');
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /Vamos ao mercado/);
  assert.match(page, /Vamos começar/);
  assert.match(page, /рух|переміщенн/);
  assert.match(page, /Travis|Silveira|hortative/i);
});

test("sentence fragments distinguish recoverable ellipsis from verbless predication", () => {
  const source = fs.readFileSync("src/content/pages/coverage-closure-production-3.ts", "utf8");
  const start = source.indexOf('id: "sentence-fragments"');
  assert.notEqual(start, -1);
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /Muito giro/);
  assert.match(page, /не потрібно.*вставляти/);
  assert.match(page, /predic|предикат|предикатив/);
});

test("illocutionary guide separates sentence form from contextually inferred force", () => {
  const source = fs.readFileSync("src/content/pages/sentence-types-production-2.ts", "utf8");
  const start = source.indexOf('id: "illocutionary-force-and-grammatical-form"');
  const end = source.indexOf('id: "grammaticalisation-of-discourse-functions"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /Está frio aqui/);
  assert.match(page, /непрямим натяком|прохання/);
  assert.match(page, /контекст/);
});

test("grammaticalisation guide uses attested Portuguese pathways without treating all markers alike", () => {
  const source = fs.readFileSync("src/content/pages/sentence-types-production-2.ts", "utf8");
  const start = source.indexOf('id: "grammaticalisation-of-discourse-functions"');
  assert.notEqual(start, -1);
  const end = source.indexOf("\n  })", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /Olha, não sei/);
  assert.match(page, /Aliás, queria perguntar-te/);
  assert.match(page, /Mendes.*Lejeune|Lejeune.*Mendes/);
  assert.match(page, /Fagard/);
  assert.match(page, /не.*лінійн|не обов'язково.*лінійн|не всі.*однаков/);
});


test("question-tag guide distinguishes European Portuguese patterns from Brazilian né", () => {
  const source = fs.readFileSync("src/content/pages/coverage-closure-production-3.ts", "utf8");
  const start = source.indexOf('id: "question-tags"');
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /A Joana saiu, não saiu\?/);
  assert.match(page, /A Joana não saiu, pois não\?/);
  assert.match(page, /Você vem amanhã, né\?/);
  assert.match(page, /Ciberdúvidas — As interrogativas tag/);
  assert.match(page, /Universidade Federal de Goiás|Gonçalves Nunes Lôbo/);
  assert.match(page, /pois não[?] в обслуговуванні/);
  assert.match(page, /Brazilian Portuguese|português do Brasil|PT-BR/);
});

test("echo-question guide distinguishes echo wh-in-situ from a fresh information question", () => {
  const source = fs.readFileSync("src/content/pages/coverage-closure-production-3.ts", "utf8");
  const start = source.indexOf('id: "echo-questions"');
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /Vais chegar a que horas\?/);
  assert.match(page, /Você comeu o quê\?/);
  assert.match(page, /попередн|попереднь/);
  assert.match(page, /PT-BR|Brazilian Portuguese|португальськ.*Бразил/);
  assert.match(page, /Figueiredo Silva|Grolla/);
  assert.match(page, /questionnaire.*Portuguese|Portuguese.*questionnaire/i);
});


test("ellipsis guide distinguishes general ellipsis from zeugma", () => {
  const source = fs.readFileSync("src/content/pages/discourse.ts", "utf8");
  const start = source.indexOf('id: "ellipsis"');
  const end = source.indexOf("\n  },", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /zeugma/i);
  assert.match(page, /O Pedro foi ao mercado; a Ana, à oficina/);
  assert.match(page, /Ciberdúvidas — Um caso de zeugma/);
  assert.match(page, /já.*mencionad|вже.*виражен/);
});

test("coordination guide distinguishes phrase-level from clause-level coordination", () => {
  const source = fs.readFileSync("src/content/pages/syntax.ts", "utf8");
  const start = source.indexOf('id: "coordination"');
  const end = source.indexOf("\n  },", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /O João e o Pedro foram ao cinema/);
  assert.match(page, /O livro é interessante e completo/);
  assert.match(page, /O João saiu agora e o Rui está a descansar/);
  assert.match(page, /Ciberdúvidas — Conjunções e coordenação de constituintes/);
  assert.match(page, /синтаксичному рівні|same syntactic level|same level|mesmo plano sintático/);
});


test("syntactic figures guide separates grammar from marked stylistic construction", () => {
  const source = fs.readFileSync("src/content/pages/syntax.ts", "utf8");
  const start = source.indexOf('id: "syntactic-rhetorical-figures"');
  assert.notEqual(start, -1);
  const end = source.indexOf("\n  },", start);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /pleonasmo/i);
  assert.match(page, /assíndeto/i);
  assert.match(page, /polissíndeto/i);
  assert.match(page, /hipérbato/i);
  assert.match(page, /anástrofe/i);
  assert.match(page, /anacoluto/i);
  assert.match(page, /não.*erro|не.*помилк/);
  assert.match(page, /Ciberdúvidas — Redundância, tautologia e pleonasmo/);
  assert.match(page, /Ciberdúvidas — Assíndeto \/ polissíndeto/);
  assert.match(page, /Ciberdúvidas — Dúvida sobre anacoluto e hipérbato/);
});

test("topicalization guide distinguishes syntactic fronting from narrative prolepsis", () => {
  const source = fs.readFileSync("src/content/pages/syntax.ts", "utf8");
  const start = source.indexOf('id: "topicalization"');
  const end = source.indexOf('id: "inversion"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /prolepse/);
  assert.match(page, /left dislocation|ліва дислокац|винесенн.*теми/);
  assert.match(page, /narrative|наративн/);
  assert.match(page, /Ciberdúvidas — As figuras de estilo em A Cidade e as Serras/);
});

test("right-dislocation guide distinguishes antitopics from left dislocation and inverted subjects", () => {
  const source = fs.readFileSync("src/content/pages/syntax.ts", "utf8");
  const start = source.indexOf('id: "right-dislocation"');
  const end = source.indexOf('id: "inversion"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /deslocação à direita|deslocamento à direita|antitópico/i);
  assert.match(page, /periferia direita|right periphery/i);
  assert.match(page, /correfer|corefer|резумптив|resumptive/i);
  assert.match(page, /prosód|prosod|інтонац|pause/i);
  assert.match(page, /sujeito|підмет/i);
  assert.match(page, /objeto direto|complemento indireto|додатк/i);
  assert.match(page, /heavy.?NP shift|переміщує повну аргументну групу/i);
  assert.match(page, /Abalada/);
  assert.match(page, /De Rosa/);
  assert.match(page, /Garassino/);

  const catalog = fs.readFileSync("src/content/catalog.ts", "utf8");
  assert.match(catalog, /\["right-dislocation", "syntax", "right-dislocation"/);
});

test("special agreement guide treats silepsis as marked semantic agreement", () => {
  const source = fs.readFileSync("src/content/pages/agreement.ts", "utf8");
  const start = source.indexOf('id: "agreement-special"');
  const end = source.indexOf("\n  },", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /silepse/i);
  assert.match(page, /Gotas de água pesada e fria/);
  assert.match(page, /Gotas de água pesadas e frias/);
  assert.match(page, /Ciberdúvidas — Sobre concordâncias/);
});

test("cohesion guide distinguishes rhetorical anaphora from referential anaphora", () => {
  const source = fs.readFileSync("src/content/pages/discourse.ts", "utf8");
  const start = source.indexOf('id: "cohesion-reference"');
  const end = source.indexOf("\n  },", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /anáfora retórica|риторичн.*анафор/);
  assert.match(page, /referential|референц.*анафор/);
  assert.match(page, /tão leve, tão fresca, tão feliz/);
  assert.match(page, /Ciberdúvidas — Anáfora/);
});

test("compound prepositions guide distinguishes lexicalised frames from uniform syntactic compounds", () => {
  const source = fs.readFileSync("src/content/pages/prepositions.ts", "utf8");
  const start = source.indexOf('id:"compound-prepositions"');
  assert.notEqual(start, -1);
  const end = source.indexOf('depth:"high"', start);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /lexicaliza|лексикаліз|цілісн/);
  assert.match(page, /semântic|семантич/);
  assert.match(page, /regência|керуван/);
  assert.match(page, /USP|Universidade de São Paulo/);
});


test("rhetorical figures draft keeps its canonical catalog identity and review gate", () => {
  const source = fs.readFileSync("src/content/pages/syntax.ts", "utf8");
  const catalog = fs.readFileSync("src/content/catalog.ts", "utf8");
  const start = source.indexOf('id: "syntactic-rhetorical-figures"');
  const end = source.indexOf("\n  },", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /status: "draft"/);
  assert.match(catalog, /\["syntactic-rhetorical-figures", "syntax", "syntactic-rhetorical-figures"/);
});


test("AL null-object guide distinguishes null objects from intransitivity and clitic substitution", () => {
  const source = fs.readFileSync("src/content/pages/core-production-3.ts", "utf8");
  const start = source.indexOf('id: "null-direct-objects"');
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /intransitiv|неперехід/);
  assert.match(page, /clitic|клітич/);
  assert.match(page, /genéricos|generic|узагальнен/);
  assert.match(page, /anaphoric|анафорич/);
});

test("AL null oblique arguments preserve verb-selected prepositions and distinguish adjuncts", () => {
  const source = fs.readFileSync("src/content/pages/core-production-3.ts", "utf8");
  const start = source.indexOf('id: "null-oblique-objects"');
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /argument.*adjunct|аргумент.*обставин/);
  assert.match(page, /gostar de/);
  assert.match(page, /не ототожнює його з непрямим додатком.*датівному сенсі/);
  assert.match(page, /датівний OI.*прийменникові OI/);
  assert.match(page, /PT-PT.*PT-BR|PT-BR.*PT-PT/);
});

test("AL null possessors distinguish subject and dative external possessors by variety", () => {
  const source = fs.readFileSync("src/content/pages/core-production-3.ts", "utf8");
  const start = source.indexOf('id: "null-possessors"');
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /external possessor|зовнішн.*посесор/i);
  assert.match(page, /dative|давальн/);
  assert.match(page, /Brazilian Portuguese|PT-BR/);
  assert.match(page, /European Portuguese|PT-PT/);
});

test("AL VP ellipsis is distinguished from null-object ellipsis and gapping", () => {
  const source = fs.readFileSync("src/content/pages/core-production-3.ts", "utf8");
  const start = source.indexOf('id: "vp-ellipsis"');
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /null object|нульов.*об'єкт/i);
  assert.match(page, /gapping/i);
  assert.match(page, /verbal sequences|дієслівн.*послідовност/);
  assert.match(page, /неоднозначн.*поверхнев|ambiguous.*surface/i);
  assert.match(page, /DP-об'єкту.*V-stranding VP-еліпсису/);
});

test("AL bare nominal guide contrasts generic, existential, institutional and predicative readings", () => {
  const source = fs.readFileSync("src/content/pages/core-production-3.ts", "utf8");
  const start = source.indexOf('id: "bare-nominals"');
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /kind|родов|генерич/);
  assert.match(page, /existential|екзистенц/);
  assert.match(page, /institutional|інституц/);
  assert.match(page, /predicative|предикатив/);
  assert.match(page, /Brazilian Portuguese|PT-BR/);
});

test("AL Brazilian topic-subject guide contrasts topic-subject with left dislocation and canonical subjects", () => {
  const source = fs.readFileSync("src/content/pages/core-production-3.ts", "utf8");
  const start = source.indexOf('id: "brazilian-topic-subject"');
  const end = source.indexOf("\n  })", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /Essa casa bate muito sol/);
  assert.match(page, /O carro furou o pneu/);
  assert.match(page, /Os meus carros furaram o pneu/);
  assert.match(page, /генітивн.*topic-subject|genitive.*topic-subject/i);
  assert.match(page, /Bate muito sol nessa casa/);
  assert.match(page, /left dislocation|ліва дислокац/);
  assert.match(page, /Essa cidade tem muitos problemas/);
  assert.match(page, /agreement|узгоджен/);
  assert.match(page, /Munhoz.*Naves|10\.5433\/2237-4876/);
  assert.match(page, /Brazilian Portuguese|PT-BR/);
});

test("AL null-subject subtype pages separate referential, generic and expletive constructions", () => {
  const source = fs.readFileSync("src/content/pages/coverage-closure-production-2.ts", "utf8");
  const start = source.indexOf('id: "null-and-expletive-subjects"');
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /definite|означен/);
  assert.match(page, /indefinite|неозначен/);
  assert.match(page, /expletive|екзистенц|безособов/);
  assert.match(page, /generic|узагальнен/);
  assert.match(page, /weather|метеоролог/);
});

test("AL secondary stress guide distinguishes phonological prominence from written accent marks", () => {
  const source = fs.readFileSync("src/content/pages/phonetics.ts", "utf8");
  const start = source.indexOf('id: "stress-phonology"');
  assert.notEqual(start, -1);
  const end = source.indexOf("\n  },", start);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /secondary stress|вторинн.*наголос/i);
  assert.match(page, /pretonic|переднаголош/);
  assert.match(page, /written accent|графічн.*наголос|акцентуац/);
});


test("emphasis guide distinguishes emphatic affirmative polarity from neutral confirmation and scopes verb reduplication to EP", () => {
  const source = fs.readFileSync("src/content/pages/syntax.ts", "utf8");
  const start = source.indexOf('id: "emphasis-focus"');
  const end = source.indexOf('id: "reported-speech"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /O João vai vir, vai/);
  assert.match(page, /European Portuguese|PT-PT/);
  assert.match(page, /Brazilian Portuguese|PT-BR/);
  assert.match(page, /emphatic affirmation|підсилен.*ствердж/i);
  assert.match(page, /Cambridge University Press.*Affirmation, Negation|The Syntax of Portuguese/);
});

test("yes-no question guide explains contextual bias in negative polar questions without treating it as a separate form", () => {
  const source = fs.readFileSync("src/content/pages/questions.ts", "utf8");
  const start = source.indexOf('id: "questions-yesno"');
  const end = source.indexOf('id: "wh-questions"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /Você não vem amanhã\?/);
  assert.match(page, /biased polar|очікуван.*відповід/);
  assert.match(page, /context|контекст/);
  assert.match(page, /question-tags|питальн.*хвостик/);
  assert.match(page, /The Syntax of Portuguese|Cambridge University Press/);
});

test("minimal answers guide distinguishes polarity particles from verbal echo answers and keeps one primary owner", () => {
  const source = fs.readFileSync("src/content/pages/syntax-closure-2.ts", "utf8");
  const start = source.indexOf('id: "minimal-answers"');
  const end = source.indexOf("\n  })", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /Terminaste\.|Terminou\.|Vou\./);
  assert.match(page, /verbal answer|дієслівн.*відповід|відповід.*дієслов/);
  assert.match(page, /negative polar|negative question|негативн.*питан/);
  assert.match(page, /Ana Maria Martins|The Syntax of Portuguese/);
  assert.match(page, /status: "review"/);
});


test("emphatic affirmation has an independently discoverable canonical page with variety-scoped strategies", () => {
  const source = fs.readFileSync("src/content/pages/reference-production-2.ts", "utf8");
  const start = source.indexOf('id: "emphatic-affirmation"');
  const end = source.indexOf('id: "biased-polar-questions"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /status: "draft"/);
  assert.match(page, /Comprou, comprou/);
  assert.match(page, /PT-PT/);
  assert.match(page, /PT-BR/);
  assert.match(page, /The Syntax of Portuguese/);
});

test("biased polar questions have an independently discoverable page distinct from neutral yes-no questions and tags", () => {
  const source = fs.readFileSync("src/content/pages/reference-production-2.ts", "utf8");
  const start = source.indexOf('id: "biased-polar-questions"');
  const end = source.indexOf('id: "minimal-yes-no-answers"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /status: "draft"/);
  assert.match(page, /Você não vem amanhã\?/);
  assert.match(page, /Ainda não acabaste\?/);
  assert.match(page, /context|контекст/);
  assert.match(page, /question-tags/);
  assert.match(page, /The Syntax of Portuguese/);
});


test("minimal yes-no answer catalog entry redirects conceptually to the review-status canonical owner", () => {
  const source = fs.readFileSync("src/content/pages/reference-production-2.ts", "utf8");
  const start = source.indexOf('id: "minimal-yes-no-answers"');
  const end = source.indexOf('id: "definite-null-subjects"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /minimal-answers/);
  assert.match(page, /єдиний повний довідник|основний зміст/i);
  assert.match(page, /status: "draft"/);
});


test("discourse markers distinguish pragmatic functions and connective syntax", () => {
  const source = fs.readFileSync("src/content/pages/discourse.ts", "utf8");
  const start = source.indexOf('id: "discourse-markers"');
  const end = source.indexOf('id: "information-structure"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);

  assert.match(page, /часову послідовність|часов/);
  assert.match(page, /Afinal, o que aconteceu[?]/);
  assert.match(page, /Enfim, chegámos a um acordo/);
  assert.match(page, /Não estudei para o exame; não fui, portanto, aprovado/);
  assert.match(page, /Estou constipado\. Vou, contudo, trabalhar/);
  assert.match(page, /Estou constipado, mas vou trabalhar/);
  assert.match(page, /зв'язковий прислівник|зв'язкові прислівники/);
  assert.match(page, /PT-PT/);
  assert.match(page, /PT-BR/);
  assert.match(page, /A classe de palavras de portanto/);
  assert.match(page, /O que, afinal, significa afinal/);
  assert.match(page, /Competição entre afinal e enfim/);
});


test("clause guide distinguishes clause from sentence and finite from non-finite subordination", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals.ts", "utf8");
  const start = source.indexOf('id: "clause-structure"');
  const end = source.indexOf('id: "predicate-structure"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /frase/);
  assert.match(page, /oração/);
  assert.match(page, /неособов/);
  assert.match(page, /syntaxmanual_7/);
});

test("predicate guide separates predicate and predicator; complement guides cover oblique and predicative functions", () => {
  const fundamentals = fs.readFileSync("src/content/pages/fundamentals.ts", "utf8");
  const predicateStart = fundamentals.indexOf('id: "predicate-structure"');
  const vocativeStart = fundamentals.indexOf('id: "vocative-structure"', predicateStart);
  assert.notEqual(predicateStart, -1);
  assert.notEqual(vocativeStart, -1);
  const predicate = fundamentals.slice(predicateStart, vocativeStart);
  assert.match(predicate, /predicador/);
  assert.match(predicate, /predicado/);
  const valency = fs.readFileSync("src/content/pages/valency.ts", "utf8");
  assert.match(valency, /id: "oblique-complements"/);
  assert.match(valency, /id: "predicative-complements"/);
  assert.match(valency, /complemento oblíquo/);
  assert.match(valency, /complemento predicativo/);
});

test("vocative guide distinguishes direct address from subject and scopes comma placement", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals.ts", "utf8");
  const start = source.indexOf('id: "vocative-structure"');
  const end = source.indexOf('id: "sentence-types-overview"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /O Rui chegou/);
  assert.match(page, /Rui, vem cá/);
  assert.match(page, /Carvalho/);
  assert.match(page, /vírgula/);
});

test("sentence type overview separates grammatical form, polarity, intonation and speech act", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals.ts", "utf8");
  const start = source.indexOf('id: "sentence-types-overview"');
  const end = source.indexOf('id: "lexeme-word-and-word-form"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /declarativa/);
  assert.match(page, /interrogativa/);
  assert.match(page, /ato de fala/);
  assert.match(page, /полярн/);
});


test("lexeme guide separates lexemes, word-forms and grammatical function words", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals.ts", "utf8");
  const start = source.indexOf('id: "lexeme-word-and-word-form"');
  const end = source.indexOf('id: "lemma-stem-ending"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /FALAR/);
  assert.match(page, /словоформ/);
  assert.match(page, /службов/);
  assert.match(page, /граматичне слово/);
  assert.match(page, /do/);
});

test("lemma guide distinguishes lemma, stem, theme vowel and inflectional ending", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals.ts", "utf8");
  const start = source.indexOf('id: "lemma-stem-ending"');
  const end = source.indexOf('id: "grammatical-categories"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /lema/);
  assert.match(page, /radical/);
  assert.match(page, /desinência/);
  assert.match(page, /vogal temática/);
  assert.match(page, /fal-a-mos/);
  assert.match(page, /faço/);
});

test("grammatical category guide scopes categories to word classes and analytic constructions", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals.ts", "utf8");
  const start = source.indexOf('id: "grammatical-categories"');
  assert.notEqual(start, -1);
  const page = source.slice(start);
  for (const term of ["género", "número", "pessoa", "tempo", "aspeto", "modo", "definitude", "concordância"]) {
    assert.ok(page.includes(term), "missing category: " + term);
  }
  assert.match(page, /продуктивної відмінкової словозміни/);
  assert.match(page, /Estou a estudar/);
  assert.match(page, /Estou estudando/);
});


test("noun gender classes distinguish common-gender, epicene and overcommon nouns", () => {
  const source = fs.readFileSync("src/content/pages/nouns.ts", "utf8");
  const start = source.indexOf('p("noun-gender-classes"');
  assert.notEqual(start, -1);
  const page = source.slice(start);
  assert.match(page, /o\/a estudante/);
  assert.match(page, /a vítima/);
  assert.match(page, /a cobra/);
  assert.match(page, /macho\/fêmea/);
  assert.match(page, /O software/);
  assert.match(page, /O João/);
  assert.match(page, /a Madeira/);
});


test("noun number classes distinguish stem alternation, invariant spelling and defective number", () => {
  const source = fs.readFileSync("src/content/pages/nouns.ts", "utf8");
  const start = source.indexOf('p("noun-number-classes"');
  const end = source.indexOf('p("noun-classes-and-collectives"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /cão → cães/);
  assert.match(page, /o lápis novo \/ os lápis novos/);
  assert.match(page, /singularia tantum/);
  assert.match(page, /pluralia tantum/);
  assert.match(page, /óculos/);
  assert.match(page, /USP study/);
});

test("noun classes guide distinguishes collective agreement, proper/common nouns and nominal relations", () => {
  const source = fs.readFileSync("src/content/pages/nouns.ts", "utf8");
  const start = source.indexOf('p("noun-classes-and-collectives"');
  assert.notEqual(start, -1);
  const page = source.slice(start);
  assert.match(page, /A família chegou/);
  assert.match(page, /A maioria dos alunos votou/);
  assert.match(page, /Portugal e Espanha/);
  assert.match(page, /O livro de história/);
  assert.match(page, /O escritor Machado de Assis/);
  assert.match(page, /Ciberdúvidas/);
});


test("anaphora and cataphora guide distinguishes backward, forward and associative reference", () => {
  const source = fs.readFileSync("src/content/pages/discourse.ts", "utf8");
  const start = source.indexOf('id: "anaphora-cataphora"');
  assert.notEqual(start, -1);
  const page = source.slice(start);
  assert.match(page, /anáfora/);
  assert.match(page, /catáfora/);
  assert.match(page, /Vi uma casa/);
  assert.match(page, /Só queria dizer-te isto/);
  assert.match(page, /O telhado/);
});

test("article-preposition guide covers all four contractions and fixed zero-article frames", () => {
  const source = fs.readFileSync("src/content/pages/articles.ts", "utf8");
  const start = source.indexOf('id: "article-prepositions-fixed-expressions"');
  assert.notEqual(start, -1);
  const page = source.slice(start);
  for (const form of ["do / da / dos / das", "no / na / nos / nas", "ao / à / aos / às", "pelo / pela / pelos / pelas"]) {
    assert.ok(page.includes(form), "missing contraction series " + form);
  }
  assert.match(page, /em casa/);
  assert.match(page, /a pé/);
  assert.match(page, /de manhã/);
  assert.match(page, /antes de o João chegar/);
});

test("demonstrative guide separates spatial deixis and textual reference with variety caveats", () => {
  const source = fs.readFileSync("src/content/pages/determiners.ts", "utf8");
  const start = source.indexOf('id: "demonstrative-discourse-reference"');
  const end = source.indexOf('id: "determiner-contrasts-negative-distributive"', start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /speaker/);
  assert.match(page, /addressee/);
  assert.match(page, /PT-BR/);
  assert.match(page, /Esta é a questão/);
});

test("determiner contrast guide distinguishes nenhum, cada, ambos, mesmo and próprio", () => {
  const source = fs.readFileSync("src/content/pages/determiners.ts", "utf8");
  const start = source.indexOf('id: "determiner-contrasts-negative-distributive"');
  assert.notEqual(start, -1);
  const page = source.slice(start);
  for (const term of ["Nenhum aluno", "Cada estudante", "Ambos os alunos", "o mesmo livro", "O próprio autor"]) {
    assert.ok(page.includes(term), "missing determiner contrast " + term);
  }
  assert.match(page, /Не \+ nenhum/);
});


test("adjective coordination guide teaches shared modification, order and agreement ambiguity", () => {
  const source = fs.readFileSync("src/content/pages/adjectives-production-2.ts", "utf8");
  const start = source.indexOf('id: "adjective-coordination"');
  const end = source.indexOf("\n  }),", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);
  assert.match(page, /As literaturas brasileira e portuguesa/);
  assert.match(page, /nos domingos anterior e posterior ao Natal/);
  assert.match(page, /antepos|pré-nomin|передіменник/i);
  assert.match(page, /pospos|pós-nomin|післяіменник/i);
  assert.match(page, /mais próximo|найближч/i);
  assert.match(page, /ambiguidade|неоднознач/i);
  assert.match(page, /Ciberdúvidas/);
});

test("adjective degree and compound guides cover analytic patterns, irregular alternatives and inflection", () => {
  const production = fs.readFileSync("src/content/pages/adjectives-production-2.ts", "utf8");
  const compoundSource = fs.readFileSync("src/content/pages/coverage-closure-production-3.ts", "utf8");
  const analyticStart = production.indexOf('id: "analytic-adjective-degree"');
  const compoundStart = compoundSource.indexOf('id: "compound-adjectives"');
  const compoundEnd = compoundSource.indexOf('id: "adjective-substantivisation"', compoundStart);
  assert.notEqual(analyticStart, -1);
  assert.notEqual(compoundStart, -1);
  assert.notEqual(compoundEnd, -1);
  const analytic = production.slice(analyticStart);
  const compound = compoundSource.slice(compoundStart, compoundEnd);
  assert.match(analytic, /tão \+ прикметник/);
  assert.match(analytic, /tanto\/tanta\/tantos\/tantas/);
  assert.match(analytic, /suficientemente/);
  assert.match(analytic, /надмірн/);
  assert.match(analytic, /градуйован/);
  assert.match(analytic, /Camões/);
  assert.match(compound, /luso-brasileiro/);
  assert.match(compound, /surda-muda/);
  assert.match(compound, /azul-escuro/);
  assert.match(compound, /verde-garrafa/);
  assert.match(compound, /cor-de-rosa/);
  assert.match(compound, /Acordo Ortográfico/);

  const irregularSource = fs.readFileSync("src/content/pages/adjectives.ts", "utf8");
  const irregularStart = irregularSource.indexOf('id:"irregular-adjectives"');
  assert.notEqual(irregularStart, -1);
  const irregular = irregularSource.slice(irregularStart);
  assert.match(irregular, /mais pequeno/);
  assert.match(irregular, /mais grande/);
  assert.match(irregular, /melhor/);
  assert.match(irregular, /pior/);
});


test("partial interjection owner preserves pragmatic distinctions, regional labels and source trail", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals-production.ts", "utf8");
  const start = source.indexOf('id: "interjections"');
  assert.notEqual(start, -1);
  const page = source.slice(start);
  assert.match(page, /status: "draft"/);
  for (const term of [
    "первинні вигуки", "Вторинне вигукове вживання", "Locuções interjetivas",
    "Olá, João!", "Ó João, espera!", "que nada!", "Ué, já acabou?",
    "дискурсивний маркер", "функціональні відповідності"
  ]) {
    assert.ok(page.includes(term), "missing interjection distinction: " + term);
  }
  for (const sourceName of ["Infopédia", "Ciberdúvidas", "SciELO", "Priberam", "Universidade Aberta", "Gomes & Silva (2014)", "Duarte & Carvalho (2018)"]) {
    assert.ok(page.includes(sourceName), "missing interjection source: " + sourceName);
  }
  for (const evidence of ["Umm! Só de pensar nisso babo-me toda!", "14 транскрипцій", "164 студентів", "один студент з українською L1", "pronto", "tipo", "не доводять, що українські студенти плутають"]) {
    assert.ok(page.includes(evidence), "missing learner-evidence qualification: " + evidence);
  }
  assert.ok(page.includes("ler.letras.up.pt/uploads/ficheiros/12963.pdf"));
  assert.ok(page.includes("cloud.elearning.ubbcluj.ro/index.php/subbphilologia/issue/download/282/259"));
  for (const corpusEvidence of [
    "Mendes et al. (2016)",
    "xmlfiles/Spoken",
    "Spoken/es062-CU_ua008.xml",
    "Spoken/ua006_md001.xml",
    "Audio/es062-CU_ua008.wav",
    "Audio/ua006_md001.wav",
    "Alves (2015)",
    "aluna I · 8 років",
    "Hum…gosto de tudo",
    "Ah…palavras um bocado difíceis",
    "без доступного аудіо",
    "cql=%5Bform%3D%22ai%22%5D",
    "ua008 · 01:07.19–01:10.48",
    "ua008 · 02:06.12–02:08.57",
    "ah, e é assim",
    "ua006 · 03:54.47–04:02.52",
    "ua006 · 06:16.05–06:19.82",
    "ua006 · 08:59.31–09:01.37"
  ]) assert.ok(page.includes(corpusEvidence), "missing COPLE2 learner evidence: " + corpusEvidence);
  assert.match(page, /не робиться твердження про єдину норму всіх лузофонних країн/);
});

test("partial sentence-type owners distinguish syntax, prosody, punctuation and speech acts", () => {
  const wordOrder = fs.readFileSync("src/content/pages/sentence-types-production-2.ts", "utf8");
  const rhetorical = fs.readFileSync("src/content/pages/sentence-types-production.ts", "utf8");
  const closure = fs.readFileSync("src/content/pages/coverage-closure-production-3.ts", "utf8");
  const take = (source, id, nextId) => {
    const start = source.indexOf('id: "' + id + '"');
    assert.notEqual(start, -1, "missing page " + id);
    const end = nextId ? source.indexOf('id: "' + nextId + '"', start + 8) : -1;
    return source.slice(start, end > start ? end : undefined);
  };
  const intonation = take(wordOrder, "sentence-type-vs-intonation", "sentence-type-vs-punctuation");
  const punctuation = take(wordOrder, "sentence-type-vs-punctuation", "illocutionary-force-and-grammatical-form");
  const speechAct = take(wordOrder, "sentence-type-vs-speech-act", "sentence-type-vs-intonation");
  const exclamativeOrder = take(wordOrder, "exclamative-word-order", "imperative-softening-intensification");
  const illocution = take(wordOrder, "illocutionary-force-and-grammatical-form", "grammaticalisation-of-discourse-functions");
  const grammaticalisation = take(wordOrder, "grammaticalisation-of-discourse-functions");
  const rhetoricalPage = take(rhetorical, "rhetorical-questions");
  const fragments = take(closure, "sentence-fragments", "optative-wish-constructions");
  const optative = take(closure, "optative-wish-constructions", "hortative-exhortative-constructions");
  const hortative = take(closure, "hortative-exhortative-constructions", "frequency-adverbs");
  const tags = take(closure, "question-tags", "echo-questions");
  const echo = take(closure, "echo-questions");
  for (const page of [intonation, punctuation, speechAct, exclamativeOrder, illocution, grammaticalisation, rhetoricalPage, fragments, optative, hortative, tags, echo]) {
    assert.match(page, /status: "draft"/);
  }
  assert.match(intonation, /Amanhã\?/);
  assert.match(punctuation, /Ah! Que bom que vieste!/);
  assert.match(speechAct, /Pode fechar a janela\?/);
  assert.match(exclamativeOrder, /Como estas crianças crescem!/);
  assert.match(illocution, /Está frio aqui/);
  assert.match(grammaticalisation, /Olha, não sei/);
  assert.match(rhetoricalPage, /Quem poderia acreditar nisso\?/);
  assert.match(fragments, /Muito giro/);
  assert.match(optative, /Oxalá/);
  assert.match(hortative, /Vamos começar/);
  assert.match(tags, /A Joana não saiu, pois não\?/);
  assert.match(echo, /Você comeu o quê\?/);
});

test("late Partial syntax owners keep null arguments, topic-subject and ellipsis distinct", () => {
  const core = fs.readFileSync("src/content/pages/core-production-3.ts", "utf8");
  const nullSubjects = fs.readFileSync("src/content/pages/coverage-closure-production-2.ts", "utf8");
  const reference = fs.readFileSync("src/content/pages/reference-production-2.ts", "utf8");
  const phonetics = fs.readFileSync("src/content/pages/phonetics.ts", "utf8");
  for (const id of ["null-direct-objects", "null-oblique-objects", "null-possessors", "vp-ellipsis", "bare-nominals", "brazilian-topic-subject"]) {
    assert.ok(core.includes('id: "' + id + '"'), "missing late Partial page " + id);
  }
  for (const id of ["definite-null-subjects", "indefinite-null-subjects", "expletive-null-subjects"]) {
    assert.ok(reference.includes('id: "' + id + '"'), "missing null-subject alias/catalog page " + id);
  }
  assert.match(nullSubjects, /референтний pro/);
  assert.match(nullSubjects, /PT-BR/);
  assert.match(core, /Gostas de café\? — Gosto\./);
  assert.match(core, /A Maria lavou as mãos/);
  assert.match(core, /V-stranding VP ellipsis/);
  assert.match(core, /Essa casa bate muito sol/);
  assert.match(core, /left dislocation/);
  assert.match(core, /bare singulars/);
  assert.match(phonetics, /вторинна виділеність може припадати на переднаголошені склади/);
  assert.match(phonetics, /Major/);
  const aliasStart = reference.indexOf('id: "minimal-yes-no-answers"');
  assert.notEqual(aliasStart, -1);
  const alias = reference.slice(aliasStart);
  assert.match(alias, /Єдиний повний довідник/);
  assert.match(alias, /minimal-answers/);
});


test("other prepositions distinguish spatial, temporal, scalar and formal uses", () => {
  const source = fs.readFileSync("src/content/pages/prepositions.ts", "utf8");
  for (const term of [
    "sobre a mesa", "sobre política", "entre janeiro e março",
    "entre A e B", "até ao Gerês", "até o computador",
    "desde a infância", "desde Lisboa até ao Porto",
    "contra a proposta", "contra a parede", "perante o tribunal",
    "sob pressão", "sob a mesa", "por trás da casa",
    "прислівником включення", "entre X e Y", "не означає повної взаємозамінності",
    "Direção-Geral da Educação", "Ciberdúvidas",
    "taxa sobre a transação", "até 300 pessoas",
    "Infopédia — sobre", "Infopédia — sob", "Infopédia — contra", "Infopédia — perante",
  ]) {
    assert.ok(source.includes(term), "missing other-preposition contrast: " + term);
  }
});


test("negative pronoun guide distinguishes independent pronouns from determiners and negative concord", () => {
  const source = fs.readFileSync("src/content/pages/negation.ts", "utf8");
  const start = source.indexOf('id: "negation-ninguem"');
  assert.notEqual(start, -1);
  const end = source.indexOf('\n  {', start + 8);
  const page = source.slice(start, end > start ? end : undefined);
  for (const term of ["Nenhum deles respondeu.", "самостійний займенник", "Ninguém veio.", "Não vi ninguém.", "Nenhuma resposta chegou."]) {
    assert.ok(page.includes(term), "missing negative-pronoun distinction: " + term);
  }
});


test("phrase-internal structure guide distinguishes AdjP, AdvP, noun complements, modifiers, apposition and adjective complements", () => {
  const source = fs.readFileSync("src/content/pages/syntax.ts", "utf8");
  const start = source.indexOf('id: "phrase-internal-structure"');
  assert.notEqual(start, -1);
  const end = source.indexOf('\n  {\n    id:', start + 1);
  const page = source.slice(start, end > start ? end : undefined);

  assert.match(page, /status: "draft"/);
  for (const term of [
    "adjective phrase", "adverb phrase", "complement of the noun",
    "modifier of the noun", "apposition", "complement of the adjective",
    "muito inteligente", "muito devagar", "a destruição da ponte",
    "os alunos atentos", "os alunos, atentos,", "difícil de resolver",
    "complemento do nome", "modificador restritivo", "aposto",
    "Ciberdúvidas", "Portuguese Syntax",
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "missing phrase-structure coverage: " + term);
  }
});


test("compounding and lexical-creation guide distinguishes compound classes, lexicalisation and neologisms", () => {
  const source = fs.readFileSync("src/content/pages/word-formation.ts", "utf8");
  const start = source.indexOf('id: "compounding-and-lexical-creation"');
  assert.notEqual(start, -1, "missing dedicated compounding and lexical-creation guide");
  const end = source.indexOf('id: "', start + 8);
  const page = source.slice(start, end > start ? end : undefined);

  assert.match(page, /status: "draft"/);
  for (const term of [
    "composição morfológica", "composição morfossintática",
    "compound adjective", "compound verb", "luso-brasileiro",
    "político-social", "bem-fazer", "maldizer", "guarda-chuva",
    "lexicalisation", "semantic opacity", "productivity",
    "neologism", "borrowing", "blending", "truncation",
    "semantic extension", "Ciberdúvidas", "Dicionário Terminológico",
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "missing compounding/lexical-creation coverage: " + term);
  }
});


test("irregular verb guide distinguishes suppletion, stem irregularity and spelling alternations", () => {
  const source = fs.readFileSync("src/content/pages/verbs.ts", "utf8");
  const start = source.indexOf('id: "irregular-verbs"');
  assert.notEqual(start, -1, "missing expanded irregular-verbs canonical guide");
  const end = source.indexOf('\np("ser"', start);
  const page = source.slice(start, end > start ? end : undefined);

  assert.match(page, /status: "draft"/);
  for (const term of [
    "supletivismo verbal", "ser", "ir", "sou", "fui", "vou", "ia",
    "fazer", "faço", "fiz", "feito", "fizer",
    "dizer", "digo", "disse", "dito", "disser",
    "orthographic", "regular vs irregular", "Ciberdúvidas", "Priberam", "linguagem.pt",
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "missing irregular-verb coverage: " + term);
  }
});


test("aspect guides map phase periphrases and distinguish continuation, cessation and completion", () => {
  const source = fs.readFileSync("src/content/pages/semantics.ts", "utf8");
  const take = (id, nextId) => {
    const start = source.indexOf('id: "' + id + '"');
    assert.notEqual(start, -1, "missing aspect page " + id);
    const end = nextId ? source.indexOf('id: "' + nextId + '"', start + 8) : -1;
    return source.slice(start, end > start ? end : undefined);
  };
  const overview = take("aspect-overview", "modality-overview");
  const continuation = take("continuation-termination", "ambiguity-diagnostics");

  for (const term of [
    "inceptive", "continuative", "cessative", "iterative", "resultative",
    "começar a + infinitivo", "continuar a + infinitivo", "deixar de / parar de / cessar de + infinitivo",
    "estar a + infinitivo", "andar a + infinitivo", "ficar a + infinitivo",
    "continuar + gerúndio", "PT-PT", "PT-BR",
  ]) {
    assert.ok(overview.toLowerCase().includes(term.toLowerCase()), "missing integrated aspect map: " + term);
  }
  for (const term of [
    "Continuamos a trabalhar.", "Continuamos trabalhando.",
    "Deixou de fumar.", "Parou de chover.", "Terminei de ler o livro.",
    "Acabei de chegar.", "recent past", "terminative",
    "cessation", "completion", "Ciberdúvidas", "Bertucci",
  ]) {
    assert.ok(continuation.toLowerCase().includes(term.toLowerCase()), "missing phase-periphrasis contrast: " + term);
  }
});


test("ter de / ter que guide distinguishes modal necessity, lexical que and variety/register evidence", () => {
  const source = fs.readFileSync("src/content/pages/periphrases.ts", "utf8");
  const start = source.indexOf('id: "ter-de"');
  assert.notEqual(start, -1, "missing canonical ter-de page");
  const end = source.indexOf('id: "haver-de"', start);
  assert.notEqual(end, -1, "missing following periphrasis boundary");
  const page = source.slice(start, end);

  for (const term of [
    "Tenho de entregar o relatório hoje.", "Tenho que entregar o relatório hoje.", "ter que + infinitivo",
    "Tenho muito que fazer.", "Não tenho nada que comer.",
    "необхідність", "обов", "відносне", "PT-PT", "PT-BR",
    "регістр", "Ciberdúvidas", "Direção-Geral da Educação",
    "70%", "30%"
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "missing ter de / ter que distinction: " + term);
  }
});


test("spatial, nominal-government, comparison and preposition-choice guides cover their learner-facing distinctions", () => {
  const prepositions = fs.readFileSync("src/content/pages/prepositions.ts", "utf8");
  const valency = fs.readFileSync("src/content/pages/valency.ts", "utf8");
  const comparisons = fs.readFileSync("src/content/pages/comparisons.ts", "utf8");

  for (const [source, id] of [
    [prepositions, "spatial-prepositions"],
    [prepositions, "preposition-meaning-contrasts"],
    [valency, "nominal-government"],
    [comparisons, "comparative-markers"],
  ]) {
    assert.ok(source.includes('id: "' + id + '"'), "missing canonical guide " + id);
  }

  for (const term of [
    "статичне місце", "джерело", "маршрут", "ціль", "межа",
    "em", "a", "para", "de", "por", "sobre", "sob",
  ]) {
    assert.ok(prepositions.includes(term), "spatial/preposition guides must distinguish " + term);
  }
  for (const term of [
    "Falei com a Ana.", "Falei da Ana.", "Falei sobre o projeto.", "roubar", "ao João", "do João",
  ]) {
    assert.ok(prepositions.includes(term), "preposition-meaning guide must distinguish " + term);
  }
  for (const term of ["іменник", "прикметник", "necessidade de ajuda", "confiança em"]) {
    assert.ok(valency.includes(term), "nominal-government guide must distinguish " + term);
  }
  for (const term of [
    "mais", "menos", "do que", "que", "tão", "como", "quanto",
    "em comparação com", "прислівник", "сполучник", "прийменник",
  ]) {
    assert.ok(comparisons.includes(term), "comparison guide must distinguish " + term);
  }
});


test("lexical aspect guide teaches all four classes with compositional diagnostics", () => {
  const source = fs.readFileSync("src/content/pages/semantics.ts", "utf8");
  const start = source.indexOf('id: "lexical-aspect-classes"');
  const end = source.indexOf('id: "event-structure"', start);
  assert.notEqual(start, -1, "missing lexical-aspect-classes page");
  assert.notEqual(end, -1, "missing following event-structure boundary");
  const page = source.slice(start, end);
  for (const term of [
    "estado", "atividade", "accomplishment", "achievement",
    "durante uma hora", "em uma hora", "ler", "o relatório",
    "argument", "telic", "atélico", "PT-PT", "PT-BR",
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "lexical-aspect guide must teach " + term);
  }
});

test("time-adverbs guide maps temporal location, reference time, frequency and duration", () => {
  const source = fs.readFileSync("src/content/pages/adverbs-production-2.ts", "utf8");
  const start = source.indexOf('id: "time-adverbs"');
  const end = source.indexOf("\n  })]", start);
  assert.notEqual(start, -1, "missing time-adverbs page");
  assert.notEqual(end, -1, "missing time-adverbs page boundary");
  const page = source.slice(start, end);
  for (const term of [
    "já", "ainda", "ontem", "amanhã", "naquele momento",
    "todos os dias", "duas vezes por semana", "durante",
    "por", "há três anos", "desde", "até", "reference time",
    "pretérito", "imperfect", "PT-PT", "PT-BR",
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "time-adverbs guide must teach " + term);
  }
});

test("indicative overview has its own canonical page and maps the finite indicative system", () => {
  const source = fs.readFileSync("src/content/pages/moods.ts", "utf8");
  const catalog = fs.readFileSync("src/content/catalog.ts", "utf8");
  const start = source.indexOf('id: "indicative-overview"');
  assert.notEqual(start, -1, "missing indicative-overview page");
  assert.ok(catalog.includes('"indicative-overview"'), "missing indicative-overview catalog entry");
  const end = source.indexOf('\n  {\n    id:', start + 1);
  const page = source.slice(start, end === -1 ? undefined : end);
  for (const term of [
    "Presente do indicativo", "Pretérito perfeito", "Pretérito imperfeito",
    "Pretérito perfeito composto", "Mais-que-perfeito", "Mais-que-perfeito composto",
    "Futuro do indicativo", "Futuro composto", "Condicional", "Condicional composto",
    "assertion", "пропозицію", "indicative-vs-subjunctive",
    "PT-PT", "PT-BR", "epistémico",
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "indicative overview must teach " + term);
  }
});


test("ja and ainda page distinguishes reference time, persistence and negated expectations", () => {
  const source = fs.readFileSync("src/content/pages/adverbs.ts", "utf8");
  const start = source.indexOf('id: "ja-ainda"');
  const end = source.indexOf('p("sim-nao-emphasis"', start);
  assert.notEqual(start, -1, "missing canonical ja-ainda page");
  assert.notEqual(end, -1, "missing following adverb entry");
  const page = source.slice(start, end);
  for (const term of [
    "Já não trabalho naquela empresa.", "Ainda não trabalho naquela empresa.",
    "reference time", "expectativa", "пресупозиційні", "PT-PT", "PT-BR",
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "ja-ainda page must distinguish " + term);
  }
});

test("the three resolved Partial units are reconciled in the canonical crosswalk", () => {
  const source = fs.readFileSync("docs/audits/current/INVENTORY-CATALOG-CROSSWALK-2026-11-29.md", "utf8");
  for (const id of [263, 288, 289]) {
    const row = source.split("\n").find(line => line.startsWith("| " + id + " |"));
    assert.ok(row, "missing crosswalk row for " + id);
    assert.match(row, /mapped — dedicated \(draft\)/, "unit " + id + " must be reconciled as a dedicated draft owner");
  }
});


test("regular participle guide explains productive -ado/-ido formation and agreement", () => {
  const source = fs.readFileSync("src/content/pages/gerund.ts", "utf8");
  const start = source.indexOf('id: "participle"');
  const end = source.indexOf('p("irregular-participles"', start);
  assert.notEqual(start, -1, "missing canonical participle page");
  assert.notEqual(end, -1, "missing following irregular-participles boundary");
  const page = source.slice(start, end);
  for (const term of [
    "-ar", "-er", "-ir", "-ado", "-ido",
    "falar → falado", "comer → comido", "partir → partido",
    "radical", "regular", "ter", "haver", "ser", "estar",
    "invariável", "concordância", "adjetivo",
    "construído", "Ciberdúvidas", "Instituto Politécnico de Macau",
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "regular participle guide must teach " + term);
  }
});


test("alternative-question guide distinguishes choice questions from polar and wh questions", () => {
  const source = fs.readFileSync("src/content/pages/questions.ts", "utf8");
  const catalog = fs.readFileSync("src/content/catalog.ts", "utf8");
  const start = source.indexOf('id: "alternative-questions"');
  assert.notEqual(start, -1, "missing canonical alternative-questions page");
  assert.ok(catalog.includes('"alternative-questions"'), "missing alternative-questions catalog entry");
  const end = source.indexOf('id: "porque-forms"', start);
  const page = source.slice(start, end === -1 ? undefined : end);
  for (const term of [
    "interrogativas alternativas", "coordenação disjuntiva",
    "Queres queijo ou preferes fruta?", "A aula é às 10h ou às 11h?",
    "Prometes-me isso ou não?", "alternativas", "escolha",
    "polar", "wh-questions", "question-tags",
    "pergunta indireta", "Não sei se", "sim ou não",
    "Pragmática: uma introdução", "Associação Portuguesa de Linguística",
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "alternative-question guide must teach " + term);
  }
});


test("predicative-complement guide distinguishes subject and object predication with diagnostics", () => {
  const source = fs.readFileSync("src/content/pages/valency.ts", "utf8");
  const catalog = fs.readFileSync("src/content/catalog.ts", "utf8");
  const start = source.indexOf('id: "predicative-complements"');
  const end = source.indexOf('id: "nominal-government"', start);
  assert.notEqual(start, -1, "missing predicative-complements page");
  assert.notEqual(end, -1, "missing following nominal-government boundary");
  assert.ok(catalog.includes('"predicative-complements"'), "missing predicative-complements catalog entry");
  const page = source.slice(start, end);
  for (const term of [
    "predicativo do sujeito", "predicativo do complemento direto",
    "verbo copulativo", "verbo transitivo-predicativo",
    "A Maria é professora.", "A Ana está cansada.",
    "Considero-a competente.", "Nomearam o Rui diretor.",
    "A Ana chegou cansada.", "A Ana chegou rapidamente.",
    "substituição por clítico", "grupo nominal", "grupo adjetival",
    "grupo preposicional", "grupo adverbial",
    "Ciberdúvidas", "Direção-Geral da Educação", "Dicionário Terminológico",
  ]) {
    assert.ok(page.toLowerCase().includes(term.toLowerCase()), "predicative-complement guide must teach " + term);
  }
});

test("pragmatic uses of negation distinguish propositional denial from interactional acts", () => {
  const source = fs.readFileSync("src/content/pages/pragmatics.ts", "utf8");
  const start = source.indexOf('id: "pragmatics-overview"');
  const end = source.indexOf('\n  {', start + 1);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const page = source.slice(start, end);

  assert.match(page, /прям.{0,30}відмов/i);
  assert.match(page, /непрям.{0,30}відмов/i);
  assert.match(page, /корекц/i);
  assert.match(page, /пом.?якш/i);
  assert.match(page, /заперечує істинність/i);
  assert.match(page, /PT-BR/);
  assert.match(page, /PT-PT/);
  assert.match(page, /Cardoso/);
  assert.match(page, /Mendes/);
});


test("constituent guide teaches multiple diagnostics and their limits", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals.ts", "utf8");
  const start = source.indexOf('id: "phrase-constituents"');
  assert.notEqual(start, -1);
  const end = source.indexOf('id: "clause-structure"', start);
  const page = source.slice(start, end > start ? end : undefined).toLowerCase();
  for (const term of [
    "заміна", "переміщення", "координація", "cleft", "питання",
    "тести на складники", "не механічними правилами", "граматичності", "контексту",
    "os alunos chegaram", "chegaram", "andré eliseu",
  ]) assert.ok(page.includes(term), "missing constituent diagnostic: " + term);
});

test("attachment ambiguity guide presents distinct parses and cautious diagnostics", () => {
  const source = fs.readFileSync("src/content/pages/semantics.ts", "utf8");
  const start = source.indexOf('id: "ambiguity-diagnostics"');
  assert.notEqual(start, -1);
  const end = source.indexOf('\n  {\n    id:', start + 8);
  const page = source.slice(start, end > start ? end : undefined).toLowerCase();
  for (const term of [
    "vi o homem com o telescópio", "instrumento", "modificador do nome",
    "adjunto do verbo", "adjunto do nome", "estrutura 1", "estrutura 2",
    "pp attachment", "coordination ambiguity", "relative clause",
    "contexto", "prosódia", "constituency",
  ]) assert.ok(page.includes(term), "missing attachment ambiguity analysis: " + term);
});


test("subject and predicative clause guide distinguishes clause functions and postverbal subjects", () => {
  const source = fs.readFileSync("src/content/pages/syntax-production-3.ts", "utf8");
  const catalog = fs.readFileSync("src/content/catalog.ts", "utf8");
  const start = source.indexOf('id: "subject-predicative-clauses"');
  const end = source.indexOf('id: "complement-clauses-advanced"', start);
  assert.notEqual(start, -1, "missing subject-predicative-clauses page");
  assert.notEqual(end, -1, "missing following canonical page boundary");
  assert.ok(catalog.includes('"subject-predicative-clauses"'), "missing catalog entry");
  const page = source.slice(start, end);
  for (const term of [
    "É importante que todos participem.", "Convém que chegues cedo.",
    "Que todos participem é importante.", "A verdade é que não temos tempo.",
    "Quero que venhas.", "É bom que venhas.", "A verdade é que vens.",
    "підмет", "предикатив", "Постпозиція",
    "28113", "24141", "31454", "37334",
  ]) assert.ok(page.includes(term), "missing subject/predicative clause distinction: " + term);
  assert.ok(source.includes("Ciberdúvidas"), "missing clause-function sources");
});


test("passive-agent guide distinguishes agent, cause, instrument and alternative prepositions", () => {
  const source = fs.readFileSync("src/content/pages/passive.ts", "utf8");
  const start = source.indexOf('p(\n"agent-expression"');
  const end = source.indexOf("\n];", start);
  assert.notEqual(start, -1, "missing canonical agent-expression page");
  const page = source.slice(start, end);
  for (const term of [
    "Complemento agente da passiva", "por", "de", "відповідає підметові",
    "A decisão foi anunciada ontem.", "інструмент", "Причина", "complemento do adjetivo",
    
  ]) assert.ok(page.includes(term), "missing agent-expression distinction: " + term);
  assert.ok(source.includes("Ciberdúvidas") && source.includes("7486") && source.includes("35100"), "missing agent-expression source metadata");
});

test("impersonal-constructions page covers meteorological predicates and personal figurative uses", () => {
  const source = fs.readFileSync("src/content/pages/passive.ts", "utf8");
  const start = source.indexOf('p(\n"impersonal-constructions"');
  const end = source.indexOf('p(\n"agent-expression"', start);
  assert.notEqual(start, -1, "missing canonical impersonal-constructions page");
  assert.notEqual(end, -1, "missing following canonical page boundary");
  const page = source.slice(start, end);
  for (const term of [
    "chover", "nevar", "trovejar", "ventar", "relampejar",
    "Faz frio hoje.", "Está frio hoje.", "Está a chover.", "Está chovendo há horas.",
    "Choveram críticas depois do anúncio.", "terceira pessoa do singular", "PT-PT", "PT-BR",
  ]) assert.ok(page.includes(term), "missing meteorological predicate distinction: " + term);
  assert.ok(source.includes("Ciberdúvidas") && source.includes("5065") && source.includes("22335"), "missing meteorological source metadata");
});


test("degree-adverb guide distinguishes NP-scope quase, focus particles and quantifier muito", () => {
  const source = fs.readFileSync("src/content/pages/adverbs.ts", "utf8");
  const start = source.indexOf('p(\n"adverbs-degree"');
  const end = source.indexOf("\n];", start);
  assert.notEqual(start, -1, "missing canonical adverbs-degree page");
  const page = source.slice(start, end);
  for (const term of [
    "quase todos os desportos", "quase має сферою дії",
    "Até o professor se riu.", "mesmo", "muito trabalho",
    "trabalhar muito", "quantificational adverbs", "кількісний прислівник",
    
  ]) assert.ok(page.includes(term), "missing NP-scope adverb distinction: " + term);
  for (const sourceId of ["35220", "24475", "35696", "Vol. II"]) assert.ok(source.includes(sourceId), "missing degree-adverb source: " + sourceId);
});

test("adverbial-locutions guide includes evidence-based regional and register contrasts", () => {
  const source = fs.readFileSync("src/content/pages/adverbs-production-3.ts", "utf8");
  const start = source.indexOf('id: "adverbial-locutions"');
  const end = source.indexOf('id: "manner-adverbs"', start);
  assert.notEqual(start, -1, "missing canonical adverbial-locutions page");
  assert.notEqual(end, -1, "missing following canonical page boundary");
  const page = source.slice(start, end);
  for (const term of [
    "vira e mexe", "à beça", "pra burro", "de vez em quando",
    "de tempos a tempos", "неформальну", "PT-PT", "PT-BR",
    "Móia", "Alves", "2004", "Porcel Bueno", "2019",
  ]) assert.ok(page.includes(term), "missing adverbial register/variety evidence: " + term);
});


test("free-indirect discourse guide contrasts direct, indirect and free indirect reporting", () => {
  const source = fs.readFileSync("src/content/pages/discourse.ts", "utf8");
  const start = source.indexOf('id: "free-indirect-discourse"');
  assert.notEqual(start, -1, "missing canonical free-indirect-discourse page");
  const page = source.slice(start, source.indexOf("\n  },", start));
  for (const term of [
    "discurso direto", "discurso indireto", "discurso indireto livre",
    "третя особа", "імперфект", "дейктич", "оповідача", "персонажа",
    "Já era tarde.", "Onde estaria o Rui?",
    "Ciberdúvidas", "34345", "34470", "Dicionário Terminológico",
  ]) assert.ok(page.includes(term), "missing free-indirect discourse diagnostic: " + term);
});

test("denotative words guide scopes the traditional label and classifies discourse functions", () => {
  const source = fs.readFileSync("src/content/pages/pragmatics.ts", "utf8");
  const start = source.indexOf('id: "modal-particles"');
  const end = source.indexOf('id: "register-and-directness"', start);
  assert.notEqual(start, -1, "missing canonical modal-particles page");
  assert.notEqual(end, -1, "missing following canonical page boundary");
  const page = source.slice(start, end);
  for (const term of [
    "palavras denotativas", "Nomenclatura Gramatical Brasileira",
    "inclusão", "exclusão", "designação", "realce", "retificação", "situação",
    "explicação", "até", "só", "eis", "aliás", "é que",
    "Ciberdúvidas", "3559", "Aulete", "Bechara",
  ]) assert.ok(page.includes(term), "missing denotative-particle taxonomy: " + term);
});


test("minimal-answers guide covers non-polar answer fragments and recoverable ellipsis", () => {
  const source = fs.readFileSync("src/content/pages/syntax-closure-2.ts", "utf8");
  const start = source.indexOf('id: "minimal-answers"');
  const end = source.indexOf("\n  })", start);
  assert.notEqual(start, -1, "missing canonical minimal-answers page");
  const page = source.slice(start, end);
  for (const term of [
    "A quem telefonaste?", "À Maria.", "A Luísa veio de comboio?",
    "Não, de carro.", "Quem trouxe o bolo?", "A Ana.",
    "Onde estiveste?", "Em Lisboa.", "respostas fragmentárias",
    "еліпсис", "віднов", "контекст",
    "Sintaxe do Português", "37858",
  ]) assert.ok(page.includes(term), "missing answer-fragment diagnostic: " + term);
});

test("syntactic-rhetorical-figures guide distinguishes construction, rhetorical effect and related syntax", () => {
  const source = fs.readFileSync("src/content/pages/syntax.ts", "utf8");
  const start = source.indexOf('id: "syntactic-rhetorical-figures"');
  const end = source.indexOf("\n  },", start);
  assert.notEqual(start, -1, "missing canonical syntactic-rhetorical-figures page");
  assert.notEqual(end, -1, "missing canonical rhetorical page boundary");
  const page = source.slice(start, end);
  for (const term of [
    "pleonasmo", "hipérbato", "anástrofe", "anacoluto", "assíndeto", "polissíndeto",
    "A mim ninguém me fala.", "Subiu para cima.", "Chegou ontem a encomenda.",
    "As pernas parecia que tinham desaprendido de andar.", "Cheguei e observei e registei.",
    "Ciberdúvidas", "7037", "29436", "15745", "паратаксис", "стилістичн"
  ]) assert.ok(page.toLowerCase().includes(term.toLowerCase()), "missing rhetorical-figure distinction: " + term);
});

test("stress-phonology guide scopes secondary stress across PT-BR and PT-PT", () => {
  const source = fs.readFileSync("src/content/pages/phonetics.ts", "utf8");
  const start = source.indexOf('id: "stress-phonology"');
  const end = source.indexOf("\n  },", start);
  assert.notEqual(start, -1, "missing canonical stress-phonology page");
  assert.notEqual(end, -1, "missing canonical stress-phonology page boundary");
  const page = source.slice(start, end);
  for (const term of [
    "Вторинний наголос у ритмічній структурі", "переднаголошені склади",
    "графічною акцентуацією", "Abaurre", "Galves", "Vigário",
    "Martínez-Paricio", "1998", "2024", "PT-PT", "PT-BR",
    "спонтанному мовленні"
  ]) assert.ok(page.toLowerCase().includes(term.toLowerCase()), "missing secondary-stress scope: " + term);
  assert.ok(source.includes("10.1590/S0102-44501998000200005") && source.includes("10.3390/languages9110332"), "missing comparative secondary-stress sources");
});

test("infinitival reduced clauses page maps argument and adverbial functions and diagnoses para", () => {
  const source = fs.readFileSync("src/content/pages/subordinate-production-4.ts", "utf8");
  const start = source.indexOf('page({id: "infinitival-reduced-clauses"');
  const end = source.indexOf('page({id: "gerundial-reduced-clauses"', start);
  assert.notEqual(start, -1, "missing canonical infinitival reduced clauses page");
  assert.notEqual(end, -1, "missing infinitival page boundary");
  const page = source.slice(start, end);
  for (const term of [
    "Аргументні / номінальні функції", "Адвербіальні функції",
    "Ler regularmente faz bem.", "Decidimos sair cedo.", "A vontade de viajar aumentou.",
    "Gosta de caminhar ao amanhecer.", "Por estar doente, ficou em casa.",
    "Apesar de estar cansado, continuou.", "A continuar assim, vamos chegar atrasados.",
    "Pediu para sair.", "Para que os alunos cheguem cedo",
    "Personal infinitive", "фінітна й нефінітна", "Bick", "Silvano", "Cunha",
    "10.26334/2183-9077/rapln7ano2020a19", "PT-BR", "PT-PT"
  ]) assert.ok(page.toLowerCase().includes(term.toLowerCase()), "missing infinitival clause distinction: " + term);
});

test("interjections page distinguishes contextual equivalents from false pragmatic equivalence", () => {
  const source = fs.readFileSync("src/content/pages/fundamentals-production.ts", "utf8");
  const start = source.indexOf('id: "interjections"');
  const end = source.indexOf("\n  }\n];", start);
  assert.notEqual(start, -1, "missing canonical interjections page");
  assert.notEqual(end, -1, "missing interjections page boundary");
  const page = source.slice(start, end);
  for (const term of [
    "хибну прагматичну еквівалентність", "ой!", "гей!", "хм", "ai!", "puxa!",
    "ei!", "hum", "hã?", "olá!", "PT-BR", "PT-PT",
    "Потенційні ризики перенесення", "не зафіксовані помилки студентів",
    "Ciberdúvidas", "21975", "23514", "subjectum", "Só Português"
  ]) assert.ok(page.toLowerCase().includes(term.toLowerCase()), "missing interjection equivalence distinction: " + term);
  for (const term of [
    "Projecto Aproximações", "75 респондентів з України в анкетуванні", "чотирма учасниками української спільноти",
    "ED.34", "EJ.38", "É assim… eu nasci no tempo de União Soviético.",
    "não sei, não posso dizer de política.", "аудіо й часові мітки",
    "не додають підтвердженого вживання первинного вигуку", "не слід автоматично позначати як Ukrainian-L1", "рідну мову саме цих двох мовців встановити не можна",
    "Das representações às práticas", "один назвав українську рідною мовою, двоє — російську",
    "V.148", "V.146", "sei lá", "дискурсивний маркер перебігу розповіді",
    "не збільшують кількість незалежних вибірок", "аудіо й часові мітки",
    "Ucranianas no Brasil: Aquisição do Português", "Halya", "Natalya", "Liudmyla",
    "Nossa", "ui",
    "uau", "uau", "не встановлює індивідуальну першу мову", "говорила з братами українською", "російськомовне домашнє середовище", "L1 невизначеною",
    "не демонструють прагматичної помилки", "có có có",
    "Priberam — nossa", "Michaelis — ui", "Michaelis — uau",
    "A imigração e a língua de acolhimento em Portugal", "Marta Luísa Torres dos Santos Marques", "10451/18458", "Dados das entrevistas do Grupo II", "oh minha querida", "oh marido", "ã: ah todos dias", "ah não", "hum hum", "E2.1–E2.5", "citações de terceiros", "п’ятьох учасників групи II", "E2.1", "тематично відібрані транскрибовані фрагменти всіх п’ятьох учасників групи II", "але не доказ помилки",
    "Перспективний корпусний маршрут: COral-CO", "112 дорослих учнів PL2",
    "еліцитація іллокутивних актів", "наявність саме українськомовних учасників COral-CO ще не підтверджена",
    "Ferreira & Santos (2026)", "104 аудіофайли", "106 файлів"
  ]) assert.ok(page.includes(term), "missing Ukrainian interview discourse evidence: " + term);
});

test("prolepsis is disambiguated as syntactic anticipation, narrative prolepsis and rhetorical pre-emption", () => {
  const source = fs.readFileSync("src/content/pages/syntax.ts", "utf8");
  const start = source.indexOf('id: "syntactic-rhetorical-figures"');
  const end = source.indexOf("\n  },", start);
  assert.notEqual(start, -1, "missing canonical rhetorical figures page");
  assert.notEqual(end, -1, "missing rhetorical figures page boundary");
  const page = source.slice(start, end);
  for (const term of [
    "prolepse", "antecipação", "tópico-comentário", "Essas frutas parece que não prestam.",
    "Só muitos anos depois descobriria a verdade.", "Alguém poderia objetar",
    "Cadernos de Linguística", "Kleppa", "Müller", "Infopédia",
    "10.4312/linguistica.64.2.47-59", "Cadernos de Linguística"
  ]) assert.ok(page.toLowerCase().includes(term.toLowerCase()), "missing prolepsis distinction: " + term);
});


test("regional pronunciation map scopes phonetic claims by region, conditioning and evidence limits", () => {
  const source = fs.readFileSync("src/content/pages/phonetics.ts", "utf8");
  const start = source.indexOf('id:"pronunciation-variation"');
  const end = source.indexOf("\n  },", start);
  assert.notEqual(start, -1, "missing canonical regional pronunciation page");
  assert.notEqual(end, -1, "missing regional pronunciation page boundary");
  const page = source.slice(start, end);
  for (const term of [
    "PT-PT", "PT-BR", "AFR", "Сан-Паулу", "Ріо-де-Жанейро",
    "João Pessoa", "Кабо-Верде", "Гвінеї-Бісау", "Мозамбіку",
    "Сан-Томе і Принсіпі", "[h, ɦ]", "[x, ɣ]", "[tʃ, dʒ]",
    "просодичної позиції", "ненаголошених голосних",
    "18 соціолінгвістичних інтерв'ю", "46 мовців", "5 413 токенів",
    "контрольовані цілі для пошуку/запису",
    "не готові універсальні транскрипції", "не є сам по собі аудіокорпусом",
    "Corpus África", "PORTULAN CLARIN", "PALMA", "BIPA", "status:\"draft\""
  ]) assert.ok(page.toLowerCase().includes(term.toLowerCase()), "missing regional pronunciation evidence/qualification: " + term);
  assert.ok(page.includes("periodicos.ufba.br/index.php/estudos/article/view/55618"));
  assert.ok(page.includes("www.mdpi.com/2226-471X/9/12/364"));
  assert.ok(page.includes("portulanclarin.net/repository/browse/spoken-portuguese-geographical-and-social-varieties"));
  assert.ok(page.includes("aclanthology.org/2022.lrec-1.539"));
  assert.ok(page.includes("VELOSO_MARTINS_2013.pdf"));
  assert.ok(page.includes("Poster_SLE.pdf"));
  assert.ok(page.includes("id.letras.up.pt/clup/wp-content/uploads/2024/01/23.pdf"));
  assert.ok(page.includes("id.letras.up.pt/clup/wp-content/uploads/2024/01/37.pdf"));
  assert.ok(page.includes("id.letras.up.pt/clup/wp-content/uploads/2024/01/121.pdf"));
  assert.ok(page.includes("id.letras.up.pt/clup/wp-content/uploads/2024/01/92.pdf"));
  assert.ok(page.includes("id.letras.up.pt/clup/wp-content/uploads/2024/01/119.pdf"));
  assert.ok(page.includes("id.letras.up.pt/clup/wp-content/uploads/2024/01/139.pdf"));
  assert.ok(page.includes("id.letras.up.pt/clup/wp-content/uploads/2024/01/20.pdf"));
  for (const sample of ["38", "63", "65", "76", "93"]) assert.ok(page.includes(`id.letras.up.pt/clup/wp-content/uploads/2024/01/${sample}.pdf`));
  assert.ok(page.includes("зразку №92 (Castelo, Lisboa)"));
  assert.ok(page.includes("зразку №139 (Santa Maria da Feira, Aveiro)"));
  assert.ok(page.includes("зразку №20 (Marinha Grande, Leiria)"));
  assert.ok(page.includes("зразку AD-CLUP №63 (Leça da Palmeira, Porto)"));
  assert.ok(page.includes("зразку №65 (Ribeira Brava)"));
  assert.ok(page.includes("зразку №76 (Vitória, Porto)"));
  assert.ok(page.includes("зразку №93 (Mangualde, Viseu)"));
  assert.ok(page.includes("sample 38 transcript (S. José, Viseu)"));
  assert.ok(page.includes("14 стимулів мають точні фразові зіставлення"));
  assert.ok(page.includes("4 стимули не мають точного фразового зіставлення"));
  for (const phrase of ["cinco equações matemáticas", "não é nada de fabuloso", "um livro sobre matemática", "como refeição", "para entregar até", "eu acho que é mesmo desenho", "apesar de ser arreligiosa"]) assert.ok(page.includes(phrase));
  assert.ok(page.includes("«também tem as suas desvantagens»"));
  assert.ok(page.includes("«gostei mais da cidade»"));
  assert.ok(page.includes("однослівний стимул №17 «livros»"));
  assert.ok(page.includes("14 стимулів мають точні фразові зіставлення"));
  assert.ok(page.includes("4 стимули не мають точного фразового зіставлення"));
  assert.ok(page.includes("id.letras.up.pt/clup/?page_id=4918"));
  assert.ok(page.includes("141 зразок у повному архіві"));
  assert.ok(page.includes("69 публічних"));
  assert.ok(page.includes("внутрішня арифметична/редакційна неузгодженість"));
  assert.ok(page.includes("експериментальних стимулів"));
  assert.ok(page.includes("зразку №37 (Cinfães, Viseu)"));
  assert.ok(page.includes("sample 121 transcript (Ermesinde, Porto)"));
  assert.ok(page.includes("не зараховано"));
  assert.ok(page.includes("розірвану послідовність «é … é muito … é diferente»"));
  assert.ok(page.includes("№12 «a ver os concertos à borla» — у зразку №92 (Castelo, Lisboa)"));
  assert.ok(page.includes("географічний підсумок як N=71"));
  assert.ok(page.includes("таблиця 3 та вступ прямо вказують N=69"));
  assert.ok(page.includes("hdl.handle.net/21.11129/0000-000F-73CA-C"));
  assert.ok(page.includes("clarin.eu/resource-families/perfil-sociolinguistico-da-fala-bracarense"));
  assert.ok(page.includes("sites.google.com/site/projectofalabracarense/corpus/descarregar"));
  assert.ok(page.includes("clup.pt/arquivodialetal/"));
  assert.ok(page.includes("cl.up.pt/arquivo/arquivo/indice.html"));
  assert.ok(page.includes("cl.up.pt/arquivo/como/tabela_fenomenos.pdf"));
  assert.ok(page.includes("cl.up.pt/arquivo/arquivo/fenomenostexto.pdf"));
  assert.ok(page.includes("ARQUIVO_DIALETAL_28%20ENAPL_FARO_UNIV_ALGARVE.pdf"));
  for (const coverage of ["Географічний склад 69 публічних зразків AD-CLUP", "Porto", "Braga", "Viseu", "Aveiro", "63/69", "6/69"]) {
    assert.ok(page.includes(coverage), "missing AD-CLUP geographic coverage: " + coverage);
  }
  const localityRows = [...page.matchAll(/^\s*\["([^"]+)", "(\d+)", "[\d,]+%"\],?$/gm)]
    .filter(([, locality]) => locality !== "Разом");
  assert.equal(localityRows.length, 17, "AD-CLUP public index should expose 17 locality labels");
  assert.equal(localityRows.reduce((sum, row) => sum + Number(row[2]), 0), 69, "AD-CLUP locality counts should sum to 69");
  const islands = new Map(localityRows.map(([, locality, count]) => [locality, Number(count)]));
  assert.equal((islands.get("São Miguel") || 0) + (islands.get("Terceira") || 0) + (islands.get("Funchal") || 0) + (islands.get("Ribeira Brava") || 0) + (islands.get("Porto Santo") || 0), 6, "AD-CLUP island entries should total 6");
  assert.ok(page.includes("pronto e regressar novamente ao carro"));
  assert.ok(page.includes("comer umas bolachinhas"));
  assert.ok(page.includes("зразку №23 (Sé, Porto)"));
  assert.ok(page.includes("зразку №37 (Cinfães, Viseu)"));
  assert.ok(page.includes("sample 121 transcript (Ermesinde, Porto)"));
  assert.ok(page.includes("не зараховано"));
  assert.ok(page.includes("4 стимули не мають точного фразового зіставлення (#4 — лише близький кандидат; #6, #9 і #10 поки не зіставлено)"));
  assert.ok(page.includes("id.letras.up.pt/clup/wp-content/uploads/2024/01/23.pdf"));
  assert.ok(page.includes("id.letras.up.pt/clup/wp-content/uploads/2024/01/37.pdf"));
  assert.ok(page.includes("id.letras.up.pt/clup/wp-content/uploads/2024/01/121.pdf"));
});


test("present subjunctive uses current spelling and correct trigger spelling", () => {
  const source = fs.readFileSync("src/content/pages/moods.ts", "utf8");
  const start = source.indexOf('id: "presente-subjuntivo"');
  const end = source.indexOf('\n  {', start + 1);
  assert.notEqual(start, -1);
  const page = source.slice(start, end < 0 ? undefined : end);
  assert.match(page, /dê, dês, dê, demos, deis, deem/);
  assert.doesNotMatch(page, /dêem|recomendrar/);
  assert.doesNotMatch(source, /dêem/);
  assert.match(page, /recomendar que/);
});


test("periphrase catalog navigation includes canonical page relationships", () => {
  const source = fs.readFileSync("src/content/catalog.ts", "utf8");
  const expected = {
    "ter-de": ["modality-overview", "infinitive-prepositions"],
    "haver-de": ["modality-overview", "futuro"],
    "voltar-a": ["aspect-overview", "infinitive-prepositions"],
    "comecar-a": ["aspect-overview", "infinitive-prepositions"],
    "acabar-de": ["aspect-overview", "infinitive-prepositions"],
    "ir-infinitive": ["verb-system"],
    "other-periphrases": ["aspect-overview", "complex-predicates"],
  };
  for (const [id, related] of Object.entries(expected)) {
    const row = source.split("\n").find((line) => line.includes('["' + id + '"'));
    assert.ok(row, "missing catalog row: " + id);
    for (const target of related) assert.ok(row.includes(target), id + " missing related target " + target);
  }
});


test("core production pages preserve clitic and determiner variation", () => {
  const source = fs.readFileSync("src/content/pages/core-production-2.ts", "utf8");
  const block = (id) => {
    const start = source.indexOf('id: "' + id + '"');
    assert.notEqual(start, -1, "missing page: " + id);
    const end = source.indexOf("\n  page({", start + 1);
    return source.slice(start, end < 0 ? undefined : end);
  };

  const lhe = block("lhe-vs-o-a");
  assert.match(lhe, /Eu lhe vi ontem/);
  assert.match(lhe, /частині бразильських різновидів/);
  assert.match(lhe, /Laurentino de Oliveira \(2020\)/);
  assert.match(lhe, /не універсальне бразильське вживання|не універсальна бразильська модель/);

  const determiners = block("determiner-stacking");
  assert.match(determiners, /este meu livro/);
  assert.match(determiners, /este livro meu/);
  assert.match(determiners, /o este livro/);
  assert.match(determiners, /PT-PT/);
  assert.match(determiners, /PT-BR/);
  assert.match(determiners, /Castro \(2006\)/);
  assert.match(determiners, /Os possessivos em português europeu e português brasileiro/);

  const specificity = block("specificity");
  assert.match(specificity, /related: \["articles-definite","articles-indefinite","generic-reference-articles"\]/);

  const articleOmission = block("article-omission");
  assert.match(articleOmission, /Vou a casa/);
  assert.match(articleOmission, /variety: "PT"/);
  assert.match(articleOmission, /vou para casa/);
});


test("clitic cluster production page links to canonical combination pages", () => {
  const page = fs.readFileSync("src/content/pages/syntax-production-3.ts", "utf8");
  const start = page.indexOf('id: "clitic-clusters"');
  assert.notEqual(start, -1);
  const end = page.indexOf("\n  {", start + 1);
  const block = page.slice(start, end < 0 ? undefined : end);
  for (const target of ["clitic-combinations", "lhe-vs-o-a", "clitic-placement"]) {
    assert.ok(block.includes(target), "clitic-clusters page missing " + target);
  }

  const catalog = fs.readFileSync("src/content/catalog.ts", "utf8");
  const row = catalog.split("\n").find((line) => line.includes('["clitic-clusters"'));
  assert.ok(row);
  for (const target of ["clitic-combinations", "lhe-vs-o", "lhe-vs-o-a"]) {
    assert.ok(row.includes(target), "clitic-clusters catalog row missing " + target);
  }
});


test("valency examples distinguish selected arguments and government alternations", () => {
  const valency = fs.readFileSync("src/content/pages/valency.ts", "utf8");
  const argumentStart = valency.indexOf('id: "argument-vs-adjunct"');
  assert.notEqual(argumentStart, -1);
  const argumentEnd = valency.indexOf("\n  {", argumentStart + 1);
  const argumentPage = valency.slice(argumentStart, argumentEnd < 0 ? undefined : argumentEnd);
  assert.match(argumentPage, /A Ana pôs o livro\./);
  assert.match(argumentPage, /відновлюється з контексту/);
  assert.match(argumentPage, /зазвичай неповна/);
  assert.match(argumentPage, /вибраний локативний аргумент/);
  assert.match(argumentPage, /Modificador e complemento oblíquo/);

  const catalog = fs.readFileSync("src/content/catalog.ts", "utf8");
  const argumentRow = catalog.split("\n").find((line) => line.includes('["argument-vs-adjunct"'));
  assert.ok(argumentRow);
  assert.ok(argumentRow.includes("oblique-complements"));

  const obliqueStart = valency.indexOf('id: "oblique-complements"');
  assert.notEqual(obliqueStart, -1);
  const obliqueEnd = valency.indexOf("\n  {", obliqueStart + 1);
  const obliquePage = valency.slice(obliqueStart, obliqueEnd < 0 ? undefined : obliqueEnd);
  assert.match(obliquePage, /Ciberdúvidas — Complemento indireto e complemento oblíquo/);

  const production = fs.readFileSync("src/content/pages/valency-production.ts", "utf8");
  const alternationStart = production.indexOf('id: "verb-government-alternations"');
  assert.notEqual(alternationStart, -1);
  const alternationEnd = production.indexOf("\n  draft({", alternationStart + 1);
  const alternationPage = production.slice(alternationStart, alternationEnd < 0 ? undefined : alternationEnd);
  assert.match(alternationPage, /Lembro o nome\./);
  assert.match(alternationPage, /Lembro-me do nome\./);
  assert.match(alternationPage, /Eu lembro do nome\./);
  assert.match(alternationPage, /Estudos Linguísticos \(2021\)/);
});


test("regional Portuguese profiles scope tu agreement and African varieties", () => {
  const source = fs.readFileSync("src/content/pages/regional.ts", "utf8");
  const block = (id) => {
    const start = source.indexOf('id: "' + id + '"');
    assert.notEqual(start, -1, "missing regional page: " + id);
    const end = source.indexOf("\n  {", start + 1);
    return source.slice(start, end < 0 ? undefined : end);
  };

  const comparison = block("pt-br-pt-pt");
  assert.match(comparison, /tu \+ 3sg або 2sg залежно від регіону/);
  assert.match(comparison, /Schwenter, Miranda, Pérez & Cataloni \(2024\)/);

  const address = block("tu-voce-regional");
  assert.match(address, /Ріу-Гранді-ду-Сул/);
  assert.match(address, /Пара, Мараньян і Сеара/);
  assert.match(address, /Tu vai hoje\?/);
  assert.match(address, /частотність узгодження залежить від регіону/);
  assert.match(address, /Ronan Pereira \(2022\)/);

  const sentenceTypes = block("sentence-type-variation-pt-br-pt-pt");
  assert.match(sentenceTypes, /tu \+ 2nd or 3rd person/);

  const angola = block("angola");
  assert.match(angola, /Angolan Portuguese: Its historical development/);
  const mozambique = block("mozambique");
  assert.match(mozambique, /Mozambique, The Oxford Handbook/);
  assert.match(mozambique, /estar a \+ infinitivo не є специфічною рисою/);
  const pluricentric = block("pluricentric");
  assert.match(pluricentric, /Que estandardização para o português/);
});
