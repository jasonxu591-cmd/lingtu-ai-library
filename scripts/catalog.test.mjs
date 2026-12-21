import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { shelves } from "../docs/.vitepress/catalog.mjs";

const seen = new Set();
for (const shelf of shelves) {
  test(shelf.text, () => {
    assert.ok(shelf.items.length);
    for (const { link, text } of shelf.items) {
      assert.ok(!seen.has(link), link);
      seen.add(link);
      const source = readFileSync("docs" + link + ".md", "utf8");
      assert.equal(source.split("\n")[0], "# " + text);
      for (const [, path] of source.matchAll(/withBase\('([^']+)'\)/g)) {
        assert.ok(existsSync("docs/public" + path), path);
      }
    }
  });
}
