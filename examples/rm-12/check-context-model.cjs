"use strict";

const assert = require("node:assert/strict");
const { test } = require("node:test");
const { ContextModel, MockService } = require("./context-model.js");

function fixture() {
  const model = new ContextModel(), service = new MockService();
  const search = (query = "", archived = false) => model.search(query, archived);
  const deliverSearch = request => model.receiveSearch(request, service.read(request));
  const select = id => model.select(id);
  const deliverDetail = request => model.receiveDetail(request, service.read(request));
  function ready(id = "P-101", archived = false) {
    deliverSearch(search("", archived));
    deliverDetail(select(id));
    assert.equal(model.detail.id, id);
    assert.equal(model.canAct, true);
  }
  function finish(command, response = service.write(command)) {
    const { next } = model.receiveMutation(command, response);
    const reselect = deliverSearch(next).next;
    if (reselect) deliverDetail(reselect);
  }
  return { model, service, search, deliverSearch, select, deliverDetail, ready, finish };
}

test("CI-01: newest search wins all six arrival orders, including ABA", () => {
  for (const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]) {
    const { model, search, deliverSearch } = fixture();
    const requests = [search("P-101"), search("P-102"), search("P-101")];
    for (const i of order) assert.equal(deliverSearch(requests[i]).accepted, i === 2);
    assert.deepEqual(model.list.map(r => r.id), ["P-101"]);
    assert.equal(model.query, "P-101");
    assert.equal(model.canAct, false);
  }
});

test("CI-02: stale detail (and stale error) cannot replace selected detail, even for ABA", () => {
  for (const order of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]) {
    const { model, search, deliverSearch, select, deliverDetail } = fixture();
    deliverSearch(search());
    const reqs = [select("P-101"), select("P-102"), select("P-101")];
    assert.equal(model.detail, null);
    assert.equal(model.canAct, false);
    for (const i of order) assert.equal(deliverDetail(reqs[i]), i === 2);
    assert.equal(model.detail.id, "P-101");
    assert.equal(model.selectedId, "P-101");
    assert.equal(model.canAct, true);
    assert.equal(model.receiveDetail(reqs[1], { ok: false }), false);
  }
});

test("CI-03: changing filters removes old results/details and invalidates confirmation", () => {
  const { model, ready, search, deliverSearch, select, deliverDetail } = fixture();
  ready();
  assert.equal(model.prepare().id, "P-101");
  const pending = select("P-102");
  const next = search("Birke", true);
  assert.equal(model.confirmation, null);
  assert.equal(model.confirm(), null);
  assert.deepEqual(model.list, []);
  assert.equal(model.selectedId, null);
  assert.equal(deliverDetail(pending), false);
  deliverSearch(next);
  assert.deepEqual(model.list.map(r => r.id), ["P-103"]);
  assert.equal(model.canAct, false);
});

test("CI-04: current read failure and mismatched payload fail closed; retry works", () => {
  const { model, search, deliverSearch, select, deliverDetail } = fixture();
  const a = search("Erle"), b = search("");
  assert.equal(model.receiveSearch(a, { ok: false }).accepted, false);
  assert.equal(model.receiveSearch(b, { ok: false }).accepted, true);
  assert.equal(model.listStatus, "error");
  assert.deepEqual(model.list, []);
  deliverSearch(search());
  const r = select("P-101");
  assert.equal(model.receiveDetail(r, { ok: true, record: { id: "P-102", revision: 1, archived: false } }), true);
  assert.equal(model.detailStatus, "error");
  assert.equal(model.detail, null);
  assert.equal(model.confirm(), null);
  deliverDetail(select("P-101"));
  assert.equal(model.canAct, true);
});

test("CI-05: cancel and selection change invalidate the explicit action intent", () => {
  const { model, service, ready, select, deliverDetail } = fixture();
  ready();
  model.prepare(); model.cancel();
  assert.equal(model.confirm(), null);
  model.prepare();
  deliverDetail(select("P-102"));
  assert.equal(model.confirm(), null);
  assert.equal(service.records.get("P-101").archived, false);
  assert.equal(service.records.get("P-102").archived, false);
});

test("CI-06: confirmed write stays bound to original record through navigation", () => {
  const { model, service, ready, select, deliverDetail, finish } = fixture();
  ready();
  model.prepare();
  const command = model.confirm();
  assert.equal(command.id, "P-101");
  assert.equal(model.confirm(), null);
  deliverDetail(select("P-102"));
  assert.equal(model.canAct, false);
  assert.equal(model.detail.id, "P-102");
  finish(command);
  assert.equal(service.records.get("P-101").archived, true);
  assert.equal(service.records.get("P-102").archived, false);
  assert.equal(model.operationResult.id, "P-101");
  assert.equal(model.operationResult.status, "success");
  assert.equal(model.selectedId, "P-102");
  assert.equal(model.detail.id, "P-102");
  assert.equal(model.receiveMutation(command, { ok: false }).accepted, false);
});

test("CI-07: stale read issued before write cannot resurrect old active listing", () => {
  const { model, service, ready, search, deliverSearch, finish } = fixture();
  ready(); model.prepare();
  const op = model.confirm();
  const old = search("", false);
  const preWriteSnapshot = service.read(old);
  finish(op);
  assert.equal(model.receiveSearch(old, preWriteSnapshot).accepted, false);
  assert.deepEqual(model.list.map(r => r.id), ["P-102"]);
  assert.equal(model.selectedId, null);
  assert.equal(model.canAct, false);
});

test("CI-08: server mock rejects a stale expected revision and reloads without retry", () => {
  const { model, service, ready, finish } = fixture();
  ready(); model.prepare();
  const op = model.confirm();
  service.revise("P-101");
  finish(op);
  assert.equal(model.operationResult.status, "conflict");
  assert.equal(service.records.get("P-101").archived, false);
  assert.equal(model.detail.revision, 2);
  assert.equal(model.operation, null);
  assert.equal(model.confirm(), null);
});

test("CI-09: archived record can be found and reactivated with unchanged identity", () => {
  const { model, service, ready, finish } = fixture();
  ready("P-103", true);
  const before = { ...service.records.get("P-103") };
  assert.equal(model.prepare().archive, false);
  finish(model.confirm());
  assert.deepEqual(service.records.get("P-103"), { ...before, archived: false, revision: 2 });
  assert.equal(model.detail.id, before.id);
  assert.equal(model.operationResult.status, "success");
});

test("CI-10: ambiguous mutation outcome is not claimed successful or retried", () => {
  const { model, service, ready, finish } = fixture();
  ready(); model.prepare();
  const op = model.confirm();
  // Write happened, but reply was lost. This is intentionally not a success claim.
  service.write(op);
  finish(op, { ok: false, error: "transport" });
  assert.equal(model.operationResult.status, "uncertain");
  assert.equal(model.operationResult.id, "P-101");
  assert.equal(service.records.get("P-101").revision, 2);
  assert.equal(model.selectedId, null);
  assert.equal(model.confirm(), null);
});

test("CI-11: invalid result IDs, duplicate IDs and malformed operation reply are not trusted", () => {
  const { model, service, search, ready, finish } = fixture();
  const r = search();
  model.receiveSearch(r, { ok: true, records: [{ id: "P-101" }, { id: "P-101" }] });
  assert.equal(model.listStatus, "error");
  assert.equal(model.select("P-101"), null);
  ready(); model.prepare();
  const op = model.confirm();
  finish(op, { ok: true, record: { ...service.records.get("P-102"), archived: true, revision: 2 } });
  assert.equal(model.operationResult.status, "uncertain");
  assert.equal(service.records.get("P-101").archived, false);
});

test("CI-12: active-only filter excludes archived target without silently selecting neighbor", () => {
  const { model, service, ready, finish } = fixture();
  ready(); model.prepare();
  finish(model.confirm());
  assert.equal(model.selectedId, null);
  assert.equal(model.detail, null);
  assert.equal(model.canAct, false);
  assert.equal(model.operationResult.id, "P-101");
  assert.equal(service.records.get("P-102").archived, false);
});
