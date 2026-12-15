import assert from "node:assert/strict";
import { test } from "node:test";
import { addCopy, addTranslation, mostUsed } from "./history.ts";

const hello = { zh: "你好", en: "hello", pinyin: "nǐ hǎo" };
const thanks = { zh: "谢谢", en: "thanks", pinyin: "xiè xie" };

test("a phrase translated again moves to the top instead of appearing twice", () => {
  let list = addTranslation([], { ...hello, at: 1 });
  list = addTranslation(list, { ...thanks, at: 2 });
  list = addTranslation(list, { ...hello, at: 3 });
  assert.deepEqual(list.map((t) => [t.zh, t.at]), [["你好", 3], ["谢谢", 2]]);
});

test("copies are counted and the most copied comes first", () => {
  let list = addCopy([], hello, 1);
  list = addCopy(list, thanks, 2);
  list = addCopy(list, hello, 3);
  assert.deepEqual(mostUsed(list).map((c) => [c.zh, c.count]), [["你好", 2], ["谢谢", 1]]);
  assert.deepEqual(mostUsed(addCopy(list, thanks, 4)).map((c) => c.zh), ["谢谢", "你好"]);
});
