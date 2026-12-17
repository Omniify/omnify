import test from "node:test";
import assert from "node:assert/strict";
import { mergeHistory, status, initials } from "../lib/chat.ts";
test("read takes precedence over delivery", () => {
  assert.equal(status({}), "Sent");
  assert.equal(status({ delivered: "now" }), "Delivered");
  assert.equal(status({ delivered: "then", read: "now" }), "Read");
});
test("pagination and updates keep a single ordered copy", () => {
  assert.deepEqual(
    mergeHistory(
      [{ id: 3 }, { id: 2 }],
      [{ id: 2, content: "edit" }, { id: 1 }],
    ),
    [{ id: 1 }, { id: 2, content: "edit" }, { id: 3 }],
  );
});
test("avatar initials ignore extra spaces", () =>
  assert.equal(initials(" Alice   Rivers "), "AR"));
