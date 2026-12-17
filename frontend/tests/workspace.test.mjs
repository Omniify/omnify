import { test } from "node:test";
import assert from "node:assert/strict";
import {
  apps,
  sections,
  home,
  messages,
  searchApps,
  greeting,
} from "../lib/workspace.ts";

test("Home and Messages have distinct destinations", () => {
  assert.equal(home, "/onboarding");
  assert.equal(sections.find((s) => s.name === "Home").href, home);
  assert.equal(sections.find((s) => s.name === "Messages").href, messages);
  assert.deepEqual(
    apps.filter((a) => a.href === messages).map((a) => a.id),
    ["messages"],
  );
  assert.equal(
    apps.find((a) => a.id === "messages").quick,
    messages + "?new=1",
  );
});
test("Search returns each destination once, with the correct app", () => {
  for (const app of apps)
    assert.deepEqual(
      searchApps(app.name.toLowerCase()).map((a) => a.href),
      [app.href],
    );
  assert.equal(searchApps("file")[0].href, "https://drive.google.com/");
  assert.deepEqual(searchApps("  "), []);
});
test("Greeting follows local time", () => {
  assert.deepEqual([9, 12, 17].map(greeting), [
    "Good morning",
    "Good afternoon",
    "Good evening",
  ]);
});
