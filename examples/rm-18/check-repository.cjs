"use strict";
// Structural checks: not a semantic translation review, a network link check or certification.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const root = path.resolve(__dirname, "../..");
const read = p => fs.readFileSync(path.join(root, p), "utf8");
const pair = p => [p, p.replace(/\.md$/, ".de.md")];
const matches = (s, re) => [...s.matchAll(re)].map(m => m[1]);
const exact = (actual, expected, label) => assert.deepEqual([...actual].sort(), [...expected].sort(), label);
const series = (prefix, n, digits = 2) => Array.from({length: n}, (_,i) => prefix + String(i+1).padStart(digits,"0"));
// Frozen original 74 IDs from the RM-17 parent, not regenerated from the file being tested.
const original = "AUI-001 AUI-002 AUI-003 AUI-004 AUI-005 AUI-006 AUI-007 AUI-008 AUI-009 AUI-010 RES-001 RES-002 RES-003 RES-004 RES-005 RES-006 RES-007 RES-008 RES-009 RES-010 SDP-001 SDP-002 SDP-003 SDP-004 SDP-005 SDP-006 SDP-007 SDP-008 SDP-010 SDP-011 SDP-012 SDP-013 SDP-014 SDP-020 SDP-021 SDP-022 SDP-023 SDP-024 SDP-025 SDP-026 SDP-027 SDP-028 SDP-029 SDP-030 SDP-031 SDP-040 SDP-041 SDP-042 SDP-043 URT-001 URT-002 URT-003 URT-004 URT-005 URT-006 URT-007 URT-008 URT-010 URT-011 URT-012 URT-013 URT-014 URT-015 URT-016 URT-017 VIS-001 VIS-002 VIS-003 VIS-004 VIS-005 VIS-006 VIS-007 VIS-008 VIS-009".split(" ");
const task = /(?:SDP|URT|VIS|AUI|RES)-\d{3}/g;
function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap(e =>
    e.name === ".git" || e.name === "node_modules" ? [] :
    e.isDirectory() ? walk(path.join(dir,e.name)) : [path.join(dir,e.name)]);
}
const files = walk(root).filter(p => p.endsWith(".md")).map(p=>path.relative(root,p));

test("AUD-01: every Markdown document has both language editions", () => {
  for (const p of files) {
    const other = p.endsWith(".de.md") ? p.replace(/\.de\.md$/, ".md") : p.replace(/\.md$/, ".de.md");
    assert(files.includes(other), p + " missing " + other);
    assert(read(p).trim().length > 0, p);
  }
});
test("AUD-02: exact original backlog and all open statuses", () => {
  for (const p of pair("TODO.md"))
    exact(matches(read(p), /^- \[ \] \*\*((?:SDP|URT|VIS|AUI|RES)-\d{3})\*\*/gm), original, p);
});
test("AUD-03: roadmap once-only assignments and exact row counts agree", () => {
  const assignments = [];
  for (const p of pair("ROADMAP.md")) {
    const part = read(p).split(/^## 7\./m)[1].split(/^### /m)[0];
    const rows = part.split("\n").filter(l => l.startsWith("|") && (l.split("|")[2] || "").match(task));
    const mapping = rows.map(line => {
      const [,label,ids,count] = line.split("|");
      const list = ids.match(task);
      assert.equal(Number(count.trim()), list.length, line);
      return list;
    });
    exact(mapping.flat(), original, p);
    assignments.push(mapping);
  }
  assert.deepEqual(assignments[0], assignments[1]);
});
test("AUD-04: 13 principles, 32 sources, nine hypotheses, five pattern headings", () => {
  for (const [file,re,ids] of [
    ["PHILOSOPHY.md", /^\| (SDP-P\d{2}) \|/gm, series("SDP-P",13)],
    ["research/SOURCES.md", /^\| (SRC-\d{3}) \|/gm, series("SRC-",32,3)],
    ["research/COMPLEXITY-AND-ACCEPTANCE.md", /^\| (H-C\d{2}) \|/gm, series("H-C",9)],
    ["guidelines/DESIGN-PATTERNS.md", /^## (SDP-PAT-\d{2}) /gm, series("SDP-PAT-",5)],
    ["decisions/RM-10-READINESS.md", /^\| (G10-\d{2}) /gm, series("G10-",7)]
  ]) for (const p of pair(file)) exact(matches(read(p),re),ids,p);
});
test("AUD-05: original 32 decision identifiers retained across decision and initialization records", () => {
  for (const p of pair("decisions/FOUNDATION-DECISIONS.md")) {
    const init = p.replace("FOUNDATION-DECISIONS","REPOSITORY-INITIALIZATION");
    const ids = [...new Set(matches(read(p)+"\n"+read(init), /\b(D-\d{2})\b/g))];
    for (const id of series("D-",32)) assert(ids.includes(id), p + ": " + id);
  }
});
test("AUD-06: relative Markdown link paths resolve (not anchors or external URLs)", () => {
  const missing = [];
  for (const p of files) {
    // Simple inline Markdown destinations; excludes code-only examples, external URLs and anchors.
    const prose = read(p).replace(/^\x60{3}[^\n]*[\s\S]*?^\x60{3}/gm,"").replace(/\x60[^\x60\n]*\x60/g,"");
    for (const raw of matches(prose,/\]\(([^\s)]+)\)/g)) {
      if (/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(raw)) continue;
      const rel = decodeURIComponent(raw.split("#")[0]);
      const target = path.resolve(root,path.dirname(p),rel);
      if (!fs.existsSync(target)) missing.push(p+" -> "+raw);
    }
  }
  assert.deepEqual(missing, []);
});
