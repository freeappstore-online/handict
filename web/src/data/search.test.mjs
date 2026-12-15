import assert from "node:assert/strict";
import { test } from "node:test";
import { plainPinyin, search } from "./dictionary.ts";

const first = (q) => search(q)[0]?.simplified;

test("pinyin is found without tones, spaces or with tone numbers", () => {
  for (const q of ["ni hao", "nihao", "nǐ hǎo", "ni3 hao3", "NiHao"]) assert.equal(first(q), "你好", q);
  assert.equal(first("xiexie"), "谢谢");
});

test("the word itself and exact meanings come first", () => {
  assert.equal(first("你好"), "你好");
  assert.equal(first("hello"), "你好");
  assert.equal(first("thank you"), "谢谢");
});

test("plain pinyin drops marks and writes ü as v", () => {
  assert.equal(plainPinyin("nǚ rén"), "nvren");
  assert.equal(plainPinyin("lu:4"), "lv");
});

test("Chinese and empty searches are not treated as pinyin", () => {
  assert.deepEqual(search("  "), []);
  assert.ok(search("好").length > 0);
});
