import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { normalizeArticleDates } from "../src/lib/articleDates.ts";

const today = "2026-12-12";
const article = { slug: "example", publishedDate: "2026-11-05", modifiedDate: "2026-12-12" };

test("existing article dates pass through without changing content", () => {
  const articles = JSON.parse(readFileSync(new URL("../src/content/data/articles.json", import.meta.url), "utf8"));
  assert.deepEqual(normalizeArticleDates(articles, today), articles);
  assert.strictEqual(normalizeArticleDates([article], today)[0], article);
});

test("a blank Last Updated removes the field without changing publication date", () => {
  const input = { ...article, modifiedDate: "" };
  assert.deepEqual(normalizeArticleDates([input], today), [{ slug: "example", publishedDate: "2026-11-05" }]);
  assert.equal(input.modifiedDate, "");
});

test("rejects missing, malformed, and future publication dates on published articles", () => {
  for (const publishedDate of [undefined, null, "", "11/05/2026", "2026-02-30", "2026-12-13"]) {
    assert.throws(() => normalizeArticleDates([{ ...article, publishedDate }], today), /example:.*Published Date/);
  }
});

test("rejects impossible, future, and out-of-sequence revision dates", () => {
  for (const modifiedDate of [null, "2026-11-31", "2026-12-13", "2026-11-04"]) {
    assert.throws(() => normalizeArticleDates([{ ...article, modifiedDate }], today), /example:.*Last Updated/);
  }
});

test("drafts may leave dates blank or plan a future publication date", () => {
  const drafts = [
    { slug: "undated", status: "draft" },
    { slug: "planned", status: "draft", publishedDate: "2026-12-29" }
  ];
  assert.deepEqual(normalizeArticleDates(drafts, today), drafts);
});
