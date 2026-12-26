"use strict";
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { OperationModel, MockService } = require("./operation-model.js");

function fixture() {
  let seq = 0;
  const model = new OperationModel(() => "OP-" + ++seq), service = new MockService();
  const start = (text = "Prüfung abgeschlossen") => { model.edit(text); return model.submit(); };
  const lookup = () => { const r = model.lookup(); model.receive(r, service.lookup(r)); return r; };
  return { model, service, start, lookup };
}

test("OP-01: an empty or pending intent cannot be submitted twice or edited", () => {
  const { model, start } = fixture();
  assert.equal(model.submit(), null);
  const a = start();
  assert.equal(a.operation.target, "P-101");
  assert.equal(model.submit(), null);
  assert.equal(model.edit("Anderer Text"), false);
  assert.equal(model.newDraft(), false);
  assert.equal(model.lookup(), null);
  assert.equal(model.replay(), null);
});

test("OP-02: only matching confirmed receipt establishes success", () => {
  const { model, service, start } = fixture();
  const a = start();
  model.receive(a, service.send(a));
  assert.equal(model.state, "committed");
  assert.equal(model.result.entryId, "V-001");
  assert.equal(service.entries.length, 1);
  assert.equal(model.replay(), null);
});

test("OP-03: committed but lost answer remains uncertain until status lookup", () => {
  const { model, service, start, lookup } = fixture();
  const a = start();
  service.send(a); model.receive(a, null);
  assert.equal(model.state, "uncertain");
  assert.equal(model.result, null);
  assert.equal(model.submit(), null);
  assert.equal(model.replay(), null);
  lookup();
  assert.equal(model.state, "committed");
  assert.equal(service.entries.length, 1);
});

test("OP-04: lost before execution; explicit re-delivery uses exact immutable intent", () => {
  const { model, service, start, lookup } = fixture();
  const a = start();
  model.receive(a, null); lookup();
  assert.equal(model.state, "uncertain"); assert.equal(service.entries.length, 0);
  assert.equal(model.replayAllowed, true);
  const b = model.replay();
  assert.equal(b.operation, a.operation);
  assert.equal(b.kind, "replay");
  assert.equal(model.replay(), null);
  model.receive(b, service.send(b));
  assert.equal(model.state, "committed");
  assert.equal(service.entries.length, 1);
});

test("OP-05: original and same-intent replay can arrive in either order; one effect", () => {
  for (const originalFirst of [true, false]) {
    const { model, service, start, lookup } = fixture();
    const a = start();
    model.receive(a, null); lookup();
    const b = model.replay();
    const [first, second] = originalFirst ? [a, b] : [b, a];
    const x = service.send(first), y = service.send(second);
    assert.deepEqual(x, y);
    assert.equal(model.receive(a, x), false);
    model.receive(b, y);
    assert.equal(model.state, "committed");
    assert.equal(service.entries.length, 1);
  }
});

test("OP-06: status lookup timeout does not grant another write", () => {
  const { model, start } = fixture();
  const a = start(); model.receive(a, null);
  const b = model.lookup(); model.receive(b, null);
  assert.equal(model.state, "uncertain");
  assert.equal(model.replay(), null);
  assert.equal(model.newDraft(), false);
});

test("OP-07: wrong ID, target, payload and incomplete receipt cannot establish success", () => {
  for (const patch of [{ id: "WRONG" }, { target: "P-102" }, { text: "Wrong" }, { entryId: "" }]) {
    const { model, start } = fixture();
    const a = start();
    model.receive(a, { ...a.operation, state: "committed", entryId: "V-001", ...patch });
    assert.equal(model.state, "uncertain");
    assert.equal(model.result, null);
    assert.equal(model.replay(), null);
  }
});

test("OP-08: not-recorded received on first delivery is not a replay grant", () => {
  const { model, start } = fixture();
  const a = start();
  model.receive(a, { ...a.operation, state: "not-recorded", replayAllowed: true });
  assert.equal(model.state, "uncertain");
  assert.equal(model.replay(), null);
});

test("OP-09: service without replay grant blocks same-intent delivery", () => {
  const { model, service, start, lookup } = fixture();
  const a = start(); model.receive(a, null);
  service.replayAvailable = false; lookup();
  assert.equal(model.state, "uncertain");
  assert.equal(model.replay(), null);
  assert.equal(model.newDraft(), false);
});

test("OP-10: grant becomes unavailable between lookup and replay, service won't write", () => {
  const { model, service, start, lookup } = fixture();
  const a = start(); model.receive(a, null); lookup();
  service.replayAvailable = false;
  const b = model.replay();
  model.receive(b, service.send(b));
  assert.equal(model.state, "uncertain");
  assert.equal(service.entries.length, 0);
  assert.equal(model.replay(), null);
});

test("OP-11: definitive rejection retains draft; corrected new intent gets a fresh ID", () => {
  const { model, service, start } = fixture();
  const a = start(); model.receive(a, service.send(a, true));
  assert.equal(model.state, "rejected");
  assert.equal(model.draft, a.operation.text);
  assert.equal(service.entries.length, 0);
  assert.equal(model.submit(), null);
  assert.equal(model.newDraft(), true);
  model.edit("Korrigierter Prüfvermerk");
  const b = model.submit();
  assert.notEqual(b.operation.id, a.operation.id);
  model.receive(b, service.send(b));
  assert.equal(model.state, "committed");
  assert.equal(service.entries[0].text, "Korrigierter Prüfvermerk");
});

test("OP-12: stale or repeated callback cannot replace current outcome", () => {
  const { model, service, start, lookup } = fixture();
  const a = start(); const receipt = service.send(a);
  model.receive(a, null); lookup();
  assert.equal(model.state, "committed");
  assert.equal(model.newDraft(), true);
  const b = start("Weiterer Vermerk");
  assert.equal(model.receive(a, receipt), false);
  assert.equal(model.state, "sending");
  model.receive(b, service.send(b));
  assert.equal(model.receive(b, null), false);
  assert.equal(model.state, "committed");
  assert.equal(model.result.entryId, "V-002");
});

test("OP-13: reused operation ID for changed payload or target is not accepted", () => {
  const { service, start } = fixture();
  const a = start(); service.send(a);
  for (const patch of [{ text: "Andere Aktion" }, { target: "P-102" }]) {
    const invalid = { ...a, operation: { ...a.operation, ...patch } };
    assert.equal(service.send(invalid).state, "mismatch");
    assert.equal(service.lookup({ ...invalid, kind: "lookup" }).state, "mismatch");
  }
  assert.equal(service.entries.length, 1);
});

test("OP-14: separately chosen new intent with identical text is not falsely deduplicated", () => {
  const { model, service, start } = fixture();
  const a = start(); model.receive(a, service.send(a));
  assert.equal(model.newDraft(), true);
  const b = start(a.operation.text); model.receive(b, service.send(b));
  assert.notEqual(a.operation.id, b.operation.id);
  assert.equal(service.entries.length, 2);
});

test("OP-15: lost rejection answer is uncertain until explicit rejection receipt arrives", () => {
  const { model, service, start, lookup } = fixture();
  const a = start(); service.send(a, true); model.receive(a, null);
  assert.equal(model.state, "uncertain");
  lookup(); assert.equal(model.state, "rejected");
  assert.equal(model.draft, a.operation.text);
  assert.equal(service.entries.length, 0);
});
