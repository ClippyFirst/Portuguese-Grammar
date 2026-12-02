import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

test("inventory unit 44 has a semantic abstract-noun owner distinct from article selection", () => {
  const source = fs.readFileSync("src/content/pages/nouns.ts", "utf8");
  const start = source.indexOf('id: "abstract-nouns"');
  assert.notEqual(start, -1, "abstract-nouns must have a dedicated canonical page");
  const page = source.slice(start, source.indexOf("\n  },", start));
  assert.match(page, /абстрактн/i);
  assert.match(page, /конкретн/i);
  assert.match(page, /стан|властив|процес|поді/i);
  assert.match(page, /злічуван|незлічуван|рахуван/i);
  assert.match(page, /articles-abstract-nouns/);
  assert.match(page, /номіналізац/i);
  const articleOwner = fs.readFileSync("src/content/pages/core-production-2.ts", "utf8");
  assert.match(articleOwner, /related: \["abstract-nouns"/);
});

test("catalog owns the abstract-nouns page exactly once", () => {
  const catalog = fs.readFileSync("src/content/catalog.ts", "utf8");
  const rows = [...catalog.matchAll(/^\s*\["abstract-nouns",/gm)];
  assert.equal(rows.length, 1);
  assert.match(catalog, /^\s*\["abstract-nouns",\s*"nouns",\s*"abstract-nouns",/m);
});

test("inventory unit 47 has an integrated nominal-inflection and agreement explanation", () => {
  const source = fs.readFileSync("src/content/pages/agreement.ts", "utf8");
  const start = source.indexOf('id: "agreement-na"');
  const end = source.indexOf('\n  },', start);
  assert.notEqual(start, -1);
  const page = source.slice(start, end);
  assert.match(page, /іменн(ої|у) груп/i);
  assert.match(page, /детермінатив/i);
  assert.match(page, /рід.*числ|числ.*рід/s);
  assert.match(page, /узгоджен.*прикметник|прикметник.*узгоджен/s);
  assert.match(page, /займенник/i);
  assert.match(page, /agreement-sv|узгодження підмета з дієсловом/i);
  assert.match(page, /articles-abstract-nouns|determiners-agreement/);
  const overview = fs.readFileSync("src/content/pages/fundamentals.ts", "utf8");
  assert.match(overview, /related: \[[^\]]*"agreement-na"/s);
});
