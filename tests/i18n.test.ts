import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

test("trilingual page: selector, localStorage, equal key sets", () => {
  for (const needle of ["localStorage", "ara1725-lang", 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"'])
    assert.ok(PAGE.includes(needle), needle);
  const start = PAGE.indexOf("const I18N = ") + "const I18N = ".length;
  const end = PAGE.indexOf(";\nlet lang", start);
  assert.ok(start > 0 && end > start, "I18N found");
  const dict = JSON.parse(PAGE.slice(start, end)) as Record<string, Record<string, string>>;
  assert.deepEqual(Object.keys(dict.pt).sort(), Object.keys(dict.en).sort());
  assert.deepEqual(Object.keys(dict.es).sort(), Object.keys(dict.en).sort());
  assert.ok(Object.keys(dict.en).length > 20);
});

test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png"])
      assert.ok(txt.includes(link), `${f} missing ${link}`);
  }
});
