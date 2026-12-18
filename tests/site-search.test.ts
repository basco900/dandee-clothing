import assert from "node:assert/strict";
import { test } from "node:test";
import { searchDestinations } from "../app/lib/site-search";

const urls = (query: string) => searchDestinations(query).map(item => item.href);

test("men does not include women", () => assert.deepEqual(urls("men"), ["/men"]));
test("women finds only womenswear", () => assert.deepEqual(urls("women"), ["/women"]));
test("menswear and womenswear can be searched by prefix", () => {
  assert.deepEqual(urls("mens"), ["/men"]);
  assert.deepEqual(urls("womens"), ["/women"]);
});
test("case and excess whitespace do not change the result", () => assert.deepEqual(urls("  MeN  "), ["/men"]));
test("multiple words must match the same destination", () => assert.deepEqual(urls("women tailoring"), ["/women"]));
test("punctuation is treated as a word boundary", () => assert.deepEqual(urls("men, tailoring"), ["/men"]));
test("empty and punctuation-only queries show all four destinations", () => {
  assert.equal(urls("").length, 4);
  assert.equal(urls("...").length, 4);
});
test("unknown queries return no results", () => assert.deepEqual(urls("shoes"), []));
test("story and campaign destinations remain discoverable", () => {
  assert.deepEqual(urls("brand story"), ["/#edit"]);
  assert.deepEqual(urls("campaign"), ["/#campaign"]);
});
