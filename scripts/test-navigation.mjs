import assert from "node:assert/strict";
import { PaneHistory } from "../orange-split-extension/navigation.mjs";

const a = new PaneHistory();
const b = new PaneHistory();
const frame = {
  contentWindow: {
    location: {
      // A same-document navigation can fire the event before replace returns.
      replace: url => a.record(url, true),
    },
  },
};
a.record("/a");
b.record("/b");
a.record("/a#more");
b.record("/b#more");
for (let pass = 0; pass < 3; pass++) {
  a.go(frame, -1);
  assert.equal(a.current, "/a");
  assert.equal(a.canGo(-1), false);
  assert.equal(b.current, "/b#more");
  a.go(frame, 1);
  assert.equal(a.current, "/a#more");
  assert.equal(a.canGo(1), false);
}
a.go(frame, -1);
a.record("/new");
assert.equal(a.canGo(1), false);
a.record("/replacement", true);
assert.equal(a.current, "/replacement");
a.go(frame, -1);
assert.equal(a.current, "/a");
assert.throws(() => a.go({ contentWindow: null }, 1));
assert.equal(a.current, "/a");
for (let i = 0; i < 100; i++) a.record("/" + i);
for (let i = 0; i < 100; i++) a.go(frame, -1);
assert.equal(a.current, "/20");
console.log("Navigation history tests passed.");
