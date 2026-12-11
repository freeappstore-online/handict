import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { getSavedIds, toggleSaved } from "./saved.ts";

const key = "fas:handict:saved-word-ids";
const originalWindow = globalThis.window;
let values;
let storage;

beforeEach(() => {
  values = new Map();
  storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  globalThis.window = { localStorage: storage };
});

afterEach(() => {
  if (originalWindow === undefined) delete globalThis.window;
  else globalThis.window = originalWindow;
});

test("saved words survive another read and can be removed", () => {
  assert.deepEqual(getSavedIds(), []);
  assert.deepEqual(toggleSaved("ni-hao"), ["ni-hao"]);
  assert.equal(values.get(key), '["ni-hao"]');
  assert.deepEqual(getSavedIds(), ["ni-hao"]);
  assert.deepEqual(toggleSaved("xie-xie"), ["ni-hao", "xie-xie"]);
  assert.deepEqual(toggleSaved("ni-hao"), ["xie-xie"]);
});

test("failed writes never report success or change existing saved words", () => {
  values.set(key, '["ni-hao"]');
  storage.setItem = () => { throw new DOMException("Full", "QuotaExceededError"); };
  assert.throws(() => toggleSaved("xie-xie"), /Could not save.*quota/);
  assert.deepEqual(getSavedIds(), ["ni-hao"]);
});

test("corrupt or invalid stored data remains intact and cannot be silently overwritten", () => {
  for (const content of ["invalid-json", '{"wrong":"shape"}', '["ni-hao",3]']) {
    values.set(key, content);
    assert.throws(() => getSavedIds(), /Could not read/);
    assert.throws(() => toggleSaved("ni-hao"), /Could not read/);
    assert.equal(values.get(key), content);
  }
});

test("unavailable browser storage is surfaced", () => {
  Object.defineProperty(globalThis.window, "localStorage", { get() { throw new DOMException("Blocked", "SecurityError"); } });
  assert.throws(() => getSavedIds(), /unavailable/);
});
