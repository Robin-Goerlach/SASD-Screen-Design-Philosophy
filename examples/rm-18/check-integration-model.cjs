"use strict";
// Contract comparison across independent synthetic fixtures, NOT a shared backend.
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { ContextModel, MockService: ContextService } = require("../rm-12/context-model.js");
const { OperationModel, MockService: OperationService } = require("../rm-13/operation-model.js");
const { BatchModel, MockService: BatchService } = require("../rm-14/batch-model.js");
const { create: reversal } = require("../rm-15/reversal-model.js");
const { create: job } = require("../rm-16/job-model.js");
const { create: notices, catalog } = require("../rm-17/notice-model.js");

function context() {
  const m = new ContextModel(), s = new ContextService();
  const search = (q = "", archived = true) => m.receiveSearch(m.search(q, archived), s.read(m.searchRequest));
  const select = id => { const r = m.select(id); return m.receiveDetail(r, s.read(r)); };
  const settle = (c, reply) => {
    const { next } = m.receiveMutation(c, reply);
    const { next: detail } = m.receiveSearch(next, s.read(next));
    if (detail) m.receiveDetail(detail, s.read(detail));
  };
  search(); select("P-101");
  return { m, s, search, select, settle };
}
function batch() {
  const s = new BatchService(), m = new BatchModel(s.snapshot());
  m.toggle("P-101", true); m.toggle("P-102", true);
  return { m, s, confirm: () => { assert(m.prepare()); return m.confirm(); } };
}
function operation() {
  let seq = 0;
  const m = new OperationModel(() => "X-" + ++seq), s = new OperationService();
  m.edit("Synthetic review"); const c = m.submit();
  const lookup = () => { const r = m.lookup(); m.receive(r, s.lookup(r)); };
  return { m, s, c, lookup };
}
function post(m, key, revision, level, state = "active") {
  return m.receive({ ...catalog.find(c => c.key === key), revision, level, state });
}
function startJob() { const m = job(); assert(m.start()); return m; }
function lookupJob(m) { const r = m.beginLookup(); assert(r); assert(m.settleLookup(r, m.read(r))); }

test("INT-01: scope change invalidates both detail intent and batch preview", () => {
  const a = context(), b = batch();
  assert(a.m.prepare()); assert(b.m.prepare());
  const stale = a.m.select("P-102"); a.search("P-101");
  assert(!a.m.receiveDetail(stale, a.s.read(stale)));
  b.m.search("Erle");
  assert.equal(a.m.confirm(), null); assert.equal(b.m.confirm(), null);
  assert.equal(b.m.selection.length, 0);
});

test("INT-02: different pending navigation policies retain confirmed targets", () => {
  const a = context(), b = batch();
  a.m.prepare(); const single = a.m.confirm(), group = b.confirm();
  a.select("P-102"); assert.equal(a.m.selectedId, "P-102");
  assert.equal(b.m.search("Erle"), false);
  assert.equal(b.m.toggle("P-103", true), false);
  assert(Object.isFrozen(group.targets) && group.targets.every(Object.isFrozen));
  a.settle(single, a.s.write(single));
  b.m.receive(group, b.s.archive(group), b.s.snapshot());
  assert.equal(a.m.operationResult.id, "P-101");
  assert.equal(a.s.records.get("P-102").archived, false);
  assert.deepEqual(b.m.results.rows.map(r => r.id), ["P-101", "P-102"]);
});

test("INT-03: RM-12 lost reply quarantines target even after refresh and other action", () => {
  for (const effect of [true, false]) {
    const a = context();
    a.m.prepare(); const c = a.m.confirm();
    if (effect) a.s.write(c);
    a.settle(c, null);
    assert.equal(a.m.operationResult.status, "uncertain");
    assert.equal(a.s.records.get("P-101").archived, effect);
    assert.equal(a.m.prepare(), null);
    a.search(); a.select("P-102");
    assert(a.m.prepare()); const other = a.m.confirm();
    a.settle(other, a.s.write(other));
    assert.equal(a.m.operationResult.status, "success");
    a.search(); a.select("P-101");
    assert(a.m.unresolved.has("P-101"));
    assert.equal(a.m.canAct, false); assert.equal(a.m.prepare(), null);
    assert.equal(a.m.confirm(), null);
  }
});

test("INT-04: absent current read response fails closed, stale absence ignored", () => {
  const a = context();
  const old = a.m.search("", true), current = a.m.search("P-101", true);
  assert.equal(a.m.receiveSearch(old, null).accepted, false);
  assert(a.m.receiveSearch(current, null).accepted);
  assert.equal(a.m.listStatus, "error"); assert(!a.m.canAct);
  a.search(); const d = a.m.select("P-101");
  assert(a.m.receiveDetail(d, null)); assert.equal(a.m.detailStatus, "error"); assert(!a.m.canAct);
});

test("INT-05: storage effect without matching receipt is not success or reversal eligibility", () => {
  const a = operation(), b = batch(), r = reversal();
  a.s.send(a.c); a.m.receive(a.c, null);
  const c = b.confirm();
  b.m.receive(c, b.s.archive(c, { lose: ["P-101"] }), b.s.snapshot());
  assert.equal(a.m.state, "uncertain"); assert.equal(a.s.entries.length, 1);
  assert.equal(b.s.records.get("P-101").archived, true);
  assert.deepEqual(b.m.results.rows.map(x => x.status), ["unknown", "archived"]);
  b.m.refresh(b.s.snapshot()); assert(b.m.quarantined.has("P-101"));
  // RM-15 uses its own seeded unknown receipt; no transfer of RM-14 IDs.
  assert.equal(r.eligibility("A-4"), "unknown"); assert(!r.prepare("A-4"));
  a.lookup(); assert.equal(a.m.state, "committed");
});

test("INT-06: explicit identical re-delivery grant is not a general restart permission", () => {
  const a = operation(), j = startJob();
  a.m.receive(a.c, null); a.lookup();
  assert(a.m.replayAllowed); const replay = a.m.replay();
  assert.equal(replay.operation, a.c.operation);
  a.m.receive(replay, a.s.send(replay)); assert.equal(a.s.entries.length, 1);
  const unit = j.begin(); j.settle(unit, j.execute(unit, "drop-before"));
  lookupJob(j); assert.equal(j.view().phase, "blocked");
  assert(!j.resume()); assert.equal(j.begin(), null);
});

test("INT-07: explicit compensation creates a revision; cancel stops work but is not undo", () => {
  const r = reversal(), j = startJob();
  r.prepare("A-1"); const c = r.confirm(), before = r.view().oracle;
  r.settle(c, r.execute(c));
  const row = r.view().rows.find(x => x.id === "A-1");
  assert.equal(row.record.revision, 3); assert.equal(row.record.archived, false);
  assert.deepEqual(r.view().oracle.slice(1), before.slice(1));
  const unit = j.begin(); j.requestCancel(); j.settle(unit, j.execute(unit));
  assert.equal(j.view().phase, "canceled"); assert.deepEqual(j.view().oracle, ["DOC-101"]);
  assert.equal(j.view().notRun, 4); assert(!j.resume());
});

test("INT-08: notice acknowledgement or clear is not a job receipt or auto-resume", () => {
  const j = startJob(), n = notices(), unit = j.begin();
  j.settle(unit, j.execute(unit, "lost"));
  assert.equal(j.view().confirmed, 0); assert.equal(j.view().phase, "blocked");
  post(n, "sync:101", 1, "blocker"); n.acknowledge("sync:101", 1);
  assert(!n.canProceed("P-101"));
  post(n, "sync:101", 2, "blocker", "cleared"); assert(n.canProceed("P-101"));
  // Different state machines: a cleared notice cannot settle the job.
  assert.equal(j.view().confirmed, 0); assert(!j.resume());
  lookupJob(j); assert.equal(j.view().phase, "paused");
  assert.equal(j.view().confirmed, 1); assert.equal(j.begin(), null);
  assert(j.resume()); assert.equal(j.begin().target, "DOC-102");
});

test("INT-09: stale condition clear and stale reversal intent fail independently", () => {
  const r = reversal(), n = notices();
  r.prepare("A-1"); r.concurrentEdit("P-101"); r.refresh();
  assert.equal(r.confirm(), null); assert.equal(r.eligibility("A-1"), "conflict");
  post(n, "sync:101", 1, "warning"); n.defer("sync:101", 1);
  post(n, "sync:101", 3, "blocker");
  assert(!post(n, "sync:101", 2, "blocker", "cleared").accepted);
  assert(!n.acknowledge("sync:101", 1)); assert(!n.canProceed("P-101"));
  assert(n.canProceed("P-102"));
});

test("INT-10: resolved progress includes rejection, not an all-success verdict", () => {
  const j = startJob();
  for (let i = 0; i < 5; i++) {
    const unit = j.begin(); j.settle(unit, j.execute(unit, i === 1 ? "reject" : undefined));
  }
  assert.equal(j.view().phase, "completed");
  assert.deepEqual([j.view().confirmed, j.view().success, j.view().rejected], [5, 4, 1]);
  const b = batch(), c = b.confirm(); b.s.revise("P-102");
  b.m.receive(c, b.s.archive(c), b.s.snapshot());
  assert.deepEqual(b.m.results.rows.map(x => x.status), ["archived", "conflict"]);
});
