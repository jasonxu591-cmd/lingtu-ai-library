import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, globSync } from "node:fs";
import { shelves } from "../docs/.vitepress/catalog.mjs";

test("产品书架有唯一标识，每本书都有章节", () => {
  assert.equal(new Set(shelves.map((s) => s.id)).size, shelves.length);
  for (const shelf of shelves) {
    assert.ok(shelf.folders.length);
    for (const folder of shelf.folders) {
      assert.ok(existsSync("docs/" + shelf.id + "/" + folder.id), folder.name);
      for (const book of folder.books)
        assert.ok(book.chapters.length, book.title);
    }
  }
});

test("每篇正文只收录一次，标题与下载文件有效", () => {
  const seen = new Set();
  for (const { text, link } of shelves.flatMap((s) =>
    s.folders.flatMap((f) => f.books).flatMap((b) => b.chapters),
  )) {
    const file = "docs" + link + ".md";
    assert.ok(!seen.has(file), file);
    seen.add(file);
    const source = readFileSync(file, "utf8");
    assert.equal(source.split("\n")[0], "# " + text);
    for (const [, path] of source.matchAll(/withBase\(['"]([^'"]+)['"]\)/g)) {
      assert.ok(existsSync("docs/public" + path), path);
    }
  }
  assert.deepEqual(
    seen,
    new Set(
      globSync("docs/**/*.md").filter((file) => file !== "docs/index.md"),
    ),
  );
});
