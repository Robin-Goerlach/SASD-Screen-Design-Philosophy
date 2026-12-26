"use strict";
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { BatchModel, MockService } = require("./batch-model.js");

function fixture() {
  const service = new MockService(), model = new BatchModel(service.snapshot());
  const ids = rows => rows.map(r => r.id);
  const selected = () => ids(model.selection);
  const prepare = () => { const p = model.prepare(); assert.ok(p); return p; };
  const submit = () => { prepare(); const c = model.confirm(); assert.ok(c); return c; };
  const deliver = (c, options) => model.receive(c, service.archive(c, options), service.snapshot());
  const status = () => Object.fromEntries(model.results.rows.map(r => [r.id, r.status]));
  return { service, model, ids, selected, prepare, submit, deliver, status };
}

test("BA-01: initial active-only scope and page selection do not select all records", () => {
  const { model, selected } = fixture();
  assert.equal(model.filtered.length, 7);
  assert.equal(model.pages, 3);
  assert.equal(model.toggle("P-108", true), false);
  assert.equal(model.toggle("P-104", true), false);
  model.selectPage();
  assert.deepEqual(selected(), ["P-101", "P-102", "P-103"]);
  assert.equal(model.offPageCount, 0);
});

test("BA-02: selection crosses pages only within the same submitted scope", () => {
  const { model, selected, prepare, ids } = fixture();
  model.toggle("P-101", true); model.goPage(2); model.toggle("P-106", true);
  assert.deepEqual(selected(), ["P-101", "P-106"]);
  assert.equal(model.offPageCount, 1);
  const p = prepare();
  assert.deepEqual(ids(p.targets), ["P-101", "P-106"]);
  model.goPage(3);
  assert.equal(model.offPageCount, 2);
  assert.equal(model.preview, p);
});

test("BA-03: changed scope clears selection and stale preview even if record still matches", () => {
  const { model, selected, prepare } = fixture();
  model.toggle("P-101", true); prepare();
  model.search("Erle");
  assert.deepEqual(selected(), []);
  assert.equal(model.filtered.some(r => r.id === "P-101"), true);
  assert.equal(model.preview, null);
  assert.equal(model.confirm(), null);
  assert.equal(model.notice, "scope-cleared");
  model.toggle("P-101", true); const p = prepare();
  model.search("  ERLE ");
  assert.equal(model.preview, p);
});

test("BA-04: changing selection invalidates preview, clear is global", () => {
  const { model, selected, prepare } = fixture();
  model.selectPage(); prepare();
  model.toggle("P-102", false);
  assert.equal(model.confirm(), null);
  model.goPage(2); model.toggle("P-106", true);
  assert.deepEqual(selected(), ["P-101", "P-103", "P-106"]);
  model.clearSelection();
  assert.deepEqual(selected(), []);
  assert.equal(model.canPrepare, false);
});

test("BA-05: cancel has no effect; refreshing clears selection and old preview", () => {
  const { model, service, selected, prepare } = fixture();
  model.toggle("P-101", true); prepare(); model.cancel();
  assert.equal(model.confirm(), null);
  assert.equal(service.records.get("P-101").archived, false);
  prepare(); service.revise("P-101"); model.refresh(service.snapshot());
  assert.deepEqual(selected(), []);
  assert.equal(model.preview, null);
  assert.equal(model.confirm(), null);
});

test("BA-06: confirmed target set is immutable; further commands and navigation blocked pending", () => {
  const { model, submit } = fixture();
  model.toggle("P-101", true); model.goPage(2); model.toggle("P-105", true);
  const cmd = submit();
  assert.ok(Object.isFrozen(cmd)); assert.ok(Object.isFrozen(cmd.targets));
  assert.ok(cmd.targets.every(Object.isFrozen));
  assert.throws(() => { cmd.targets[0].id = "P-103"; }, TypeError);
  assert.equal(model.search("Erle"), false);
  assert.equal(model.goPage(3), false);
  assert.equal(model.toggle("P-104", true), false);
  assert.equal(model.selectPage(), false);
  assert.equal(model.clearSelection(), false);
  assert.equal(model.refresh([]), false);
  assert.equal(model.confirm(), null);
});

test("BA-07: archive exactly confirmed IDs across pages; results preserved after refresh", () => {
  const { model, service, submit, deliver, status } = fixture();
  model.toggle("P-101", true); model.goPage(2); model.toggle("P-105", true);
  const cmd = submit(); deliver(cmd);
  assert.deepEqual(status(), { "P-101": "archived", "P-105": "archived" });
  assert.equal(service.records.get("P-101").archived, true);
  assert.equal(service.records.get("P-105").archived, true);
  for (const id of ["P-102","P-103","P-104","P-106","P-107"]) assert.equal(service.records.get(id).archived, false);
  assert.equal(model.selection.length, 0);
  assert.equal(model.results.batchId, cmd.id);
  model.refresh(service.snapshot());
  assert.equal(model.results.batchId, cmd.id);
});

test("BA-08: partial revision conflict does not suppress confirmed successes", () => {
  const { model, service, submit, deliver, status } = fixture();
  model.toggle("P-101", true); model.toggle("P-102", true);
  const cmd = submit(); service.revise("P-102"); deliver(cmd);
  assert.deepEqual(status(), { "P-101": "archived", "P-102": "conflict" });
  assert.equal(service.records.get("P-102").archived, false);
  assert.equal(service.records.get("P-102").revision, 2);
  assert.equal(model.pending, null);
});

test("BA-09: partial rejected/uncertain result is exact and not represented as full success", () => {
  const { model, service, submit, deliver, status } = fixture();
  model.selectPage(); model.goPage(2); model.selectPage();
  const cmd = submit(); service.revise("P-102");
  deliver(cmd, { reject: ["P-105"], lose: ["P-106"] });
  assert.deepEqual(status(), { "P-101": "archived", "P-102": "conflict", "P-103": "archived", "P-104": "archived", "P-105": "rejected", "P-106": "unknown" });
  assert.equal(service.records.get("P-105").archived, false);
  assert.equal(service.records.get("P-106").archived, true); // no matching receipt!
  assert.equal(model.quarantined.has("P-106"), true);
  assert.equal(model.confirm(), null);
});

test("BA-10: missing receipt for one target stays unknown despite refreshed state", () => {
  const { model, service, submit, deliver, status } = fixture();
  model.toggle("P-101", true); model.toggle("P-102", true);
  deliver(submit(), { lose: ["P-101"] });
  assert.deepEqual(status(), { "P-101": "unknown", "P-102": "archived" });
  assert.equal(service.records.get("P-101").archived, true);
  assert.equal(model.quarantined.has("P-101"), true);
});

test("BA-11: wrong batch ID or no receipt keeps all original targets uncertain", () => {
  for (const receipt of [null, { batchId: "B-OTHER", outcomes: [{ id: "P-101", status: "archived", revision: 2, archived: true }] }]) {
    const { model, service, submit, status } = fixture();
    model.toggle("P-101", true);
    const cmd = submit();
    model.receive(cmd, receipt, service.snapshot());
    assert.deepEqual(status(), { "P-101": "unknown" });
    assert.equal(model.toggle("P-101", true), false);
  }
});

test("BA-12: foreign and duplicate receipt IDs cannot establish any success in that reply", () => {
  for (const bad of [[{ id: "P-999", status: "archived", revision: 2, archived: true }],
    [{ id: "P-101", status: "archived", revision: 2, archived: true }, { id: "P-101", status: "archived", revision: 2, archived: true }]]) {
    const { model, service, submit, status } = fixture();
    model.toggle("P-101", true); const cmd = submit();
    model.receive(cmd, { batchId: cmd.id, outcomes: bad }, service.snapshot());
    assert.deepEqual(status(), { "P-101": "unknown" });
  }
});

test("BA-13: malformed success receipt cannot confirm archive", () => {
  for (const fields of [{ revision: 50, archived: true }, { revision: 2, archived: false }]) {
    const { model, service, submit, status } = fixture();
    model.toggle("P-101", true); const cmd = submit();
    model.receive(cmd, { batchId: cmd.id, outcomes: [{ id: "P-101", status: "archived", ...fields }] }, service.snapshot());
    assert.deepEqual(status(), { "P-101": "unknown" });
  }
});

test("BA-14: stale/duplicate callbacks cannot settle a new confirmed batch", () => {
  const { model, service, submit, deliver, status } = fixture();
  model.toggle("P-101", true); const a = submit(); const old = service.archive(a);
  model.receive(a, old, service.snapshot());
  model.toggle("P-102", true); const b = submit();
  assert.equal(model.receive(a, old, service.snapshot()), false);
  assert.equal(model.pending.id, b.id);
  deliver(b); assert.deepEqual(status(), { "P-102": "archived" });
  assert.equal(model.receive(b, null, service.snapshot()), false);
  assert.deepEqual(status(), { "P-102": "archived" });
});

test("BA-15: unresolved targets stay blocked across refresh/filter; other records remain selectable", () => {
  const { model, service, selected, submit } = fixture();
  model.toggle("P-101", true); const cmd = submit();
  model.receive(cmd, null, service.snapshot());
  model.refresh(service.snapshot()); model.search("Erle");
  assert.equal(model.toggle("P-101", true), false);
  model.selectPage();
  assert.deepEqual(selected(), ["P-102", "P-105"]);
  assert.equal(model.quarantined.has("P-101"), true);
});

test("BA-16: empty scope has no hidden selections/actions; shrinking results clamps current page", () => {
  const { model, service, submit, deliver } = fixture();
  model.goPage(3); model.selectPage(); deliver(submit());
  assert.equal(model.page, 2);
  assert.equal(model.results.rows[0].id, "P-107");
  model.search("does not exist");
  assert.equal(model.filtered.length, 0);
  assert.equal(model.page, 1);
  assert.equal(model.selection.length, 0);
  assert.equal(model.prepare(), null);
  assert.equal(model.confirm(), null);
});
