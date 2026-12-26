"use strict";
// Structural checks for the SHIS draft. They do not prove semantic translation,
// normative approval, product compliance, or actual accessibility.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const root = path.resolve(__dirname, "../..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const editions = ["", ".de"];
const pattern = /\b(?:SDP-P\d{2}|TR-\d{2})\b/g;
const series = (p, n, digits) => Array.from({length: n}, (_, i) =>
  p + String(i + 1).padStart(digits, "0"));
const rows = s => s.split("\n").filter(l => /^\| SHIS-R-\d{3} \|/.test(l))
  .map(l => {
    const [, id, type, outcome, observation, trace] = l.split("|");
    return { id: id.trim(), type: type.trim(), outcome: outcome.trim(),
      observation: observation.trim(), trace: trace.trim() };
  });
const req = editions.map(e => read("standard/REQUIREMENTS" + e + ".md"));
const records = req.map(rows);

test("SHIS-01: 14 candidate IDs are unique, ordered and present in both languages", () => {
  for (const list of records) {
    assert.deepEqual(list.map(r => r.id), series("SHIS-R-", 14, 3));
    for (const r of list) {
      assert(["I", "E"].includes(r.type), r.id);
      assert(r.outcome && r.observation && r.trace, r.id);
    }
  }
  assert.deepEqual(records[0].map(r => r.type), records[1].map(r => r.type));
});

test("SHIS-02: candidate trace parity and all original principles and transfer IDs covered", () => {
  const traces = records.map(list => list.map(r => r.trace.match(pattern) || []));
  assert.deepEqual(traces[0], traces[1]);
  const all = new Set(traces[0].flat());
  for (const id of [...series("SDP-P", 13, 2), ...series("TR-", 15, 2)])
    assert(all.has(id), id);
});

test("SHIS-03: candidate status and no approval are explicit in both registers", () => {
  assert.match(req[0], /Every entry is CANDIDATE, none APPROVED/);
  assert.match(req[1], /Jeder Eintrag ist CANDIDATE, keiner APPROVED/);
  for (const e of editions) {
    const framework = read("STANDARD" + e + ".md");
    for (const status of ["INFORMATIVE", "CANDIDATE", "APPROVED", "DEPRECATED / SUPERSEDED"])
      assert(framework.includes(status), status);
    assert(framework.includes("G10-01–G10-07"));
  }
});

test("SHIS-04: project entry points, D-33 and transition IDs agree", () => {
  for (const e of editions) {
    for (const f of ["README", "AGENTS", "ROADMAP", "TODO"])
      assert.match(read(f + e + ".md").split("\n")[0], /SASD Human Interface Standard/);
    const roadmap = read("ROADMAP" + e + ".md");
    assert.deepEqual([...roadmap.matchAll(/^\| (SHIS-T\d{2}) \|/gm)].map(m => m[1]),
      series("SHIS-T", 4, 2));
    assert.match(read("decisions/FOUNDATION-DECISIONS" + e + ".md"), /\bD-33\b/);
    assert.match(read("decisions/SHIS-TRANSITION-2026-12-26" + e + ".md"), /\bD-33\b/);
    assert.match(read("PHILOSOPHY" + e + ".md").split("\n")[0], /SASD Screen Design Philosophy/);
  }
});

test("SHIS-05: named profiles and transfer scope remain distinguishable", () => {
  for (const e of editions) {
    const s = read("STANDARD" + e + ".md");
    for (const key of ["GUI", "CLI", "TUI", "PIMS", "UI Toolkit", "Quality Gates", "Development Standard"])
      assert(s.includes(key), key);
    assert(s.includes("https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/20"));
  }
});
