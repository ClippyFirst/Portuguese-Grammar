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
  const end = source.indexOf("\\n  },", start);
  const page = source.slice(start, end < 0 ? undefined : end);
  assert.match(page, /морфем/i);
  assert.match(page, /словозмін/i);
  assert.match(page, /словотвір/i);
  assert.match(page, /закінчен/i);
  assert.match(page, /casa.*casas/s);\n  assert.match(page, /feliz.*infeliz/s);
});
