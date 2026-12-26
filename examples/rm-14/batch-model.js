"use strict";

// Educational, single-process model; no network, persistence or real permissions.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SdpBatchModel = api;
})(typeof globalThis === "object" ? globalThis : this, function () {
  const fixtures = [
    ["P-101", "Projekt Erle", false], ["P-102", "Projekt Erle II", false],
    ["P-103", "Projekt Birke", false], ["P-104", "Projekt Eiche", false],
    ["P-105", "Projekt Erle Süd", false], ["P-106", "Projekt Linde", false],
    ["P-107", "Projekt Buche", false], ["P-108", "Projekt Ahorn", true],
  ].map(([id, name, archived]) => ({ id, name, archived, revision: 1 }));
  const copy = r => ({ ...r });
  const normalize = s => String(s).trim().toLocaleLowerCase("de");

  class BatchModel {
    constructor(records, pageSize = 3) {
      this.records = records.map(copy);
      this.pageSize = pageSize;
      this.query = "";
      this.page = 1;
      this.selected = new Set();
      this.quarantined = new Set();
      this.preview = null;
      this.pending = null;
      this.results = null;
      this.generation = 0;
      this.sequence = 0;
      this.notice = "";
    }
    get filtered() {
      return this.records.filter(r => !r.archived && (normalize(r.id).includes(this.query) || normalize(r.name).includes(this.query)));
    }
    get pages() { return Math.max(1, Math.ceil(this.filtered.length / this.pageSize)); }
    get visible() { return this.filtered.slice((this.page - 1) * this.pageSize, this.page * this.pageSize); }
    get selection() { return this.filtered.filter(r => this.selected.has(r.id)); }
    get offPageCount() { return this.selection.filter(r => !this.visible.some(v => v.id === r.id)).length; }
    get canPrepare() { return !this.pending && this.selection.length > 0 && this.selection.every(r => !this.quarantined.has(r.id)); }

    invalidate() { this.preview = null; ++this.generation; }

    search(query) {
      if (this.pending) return false;
      const next = normalize(query);
      if (next === this.query) return true; // Same submitted scope; preserve intent.
      const removed = this.selected.size;
      this.query = next;
      this.page = 1;
      this.selected.clear();
      this.invalidate();
      this.notice = removed ? "scope-cleared" : "scope-changed";
      return true;
    }

    goPage(page) {
      if (this.pending || !Number.isInteger(page) || page < 1 || page > this.pages) return false;
      this.page = page;
      return true; // Changing page alone does not change scope or selection.
    }

    toggle(id, checked) {
      if (this.pending || this.quarantined.has(id) || !this.visible.some(r => r.id === id)) return false;
      const before = this.selected.has(id);
      if (before === Boolean(checked)) return true;
      if (checked) this.selected.add(id); else this.selected.delete(id);
      this.invalidate();
      this.notice = "";
      return true;
    }

    selectPage() {
      if (this.pending) return false;
      let changed = false;
      for (const r of this.visible) {
        if (!this.selected.has(r.id) && !this.quarantined.has(r.id)) {
          this.selected.add(r.id);
          changed = true;
        }
      }
      if (changed) this.invalidate();
      this.notice = "page-selected";
      return true;
    }

    clearSelection() {
      if (this.pending) return false;
      this.selected.clear();
      this.invalidate();
      this.notice = "selection-cleared";
      return true;
    }

    refresh(records) {
      if (this.pending) return false;
      this.records = records.map(copy);
      this.selected.clear();
      this.invalidate();
      this.page = Math.min(this.page, this.pages);
      this.notice = "refreshed";
      return true; // Quarantined IDs and previous outcomes deliberately survive.
    }

    prepare() {
      if (!this.canPrepare) return null;
      const targets = this.selection.map(r => Object.freeze({ id: r.id, name: r.name, revision: r.revision }));
      this.preview = Object.freeze({ generation: this.generation, query: this.query, targets: Object.freeze(targets) });
      return this.preview;
    }

    cancel() {
      this.preview = null; // No service request.
    }

    confirm() {
      const p = this.preview;
      this.preview = null;
      if (!p || !this.canPrepare || p.generation !== this.generation || p.query !== this.query) return null;
      const rows = this.selection;
      if (rows.length !== p.targets.length || p.targets.some(t => !rows.some(r => r.id === t.id && r.revision === t.revision))) return null;
      this.pending = Object.freeze({ id: "B-" + (++this.sequence), targets: p.targets });
      this.results = null;
      return this.pending;
    }

    /**
     * Match the original batch and each original target. No absent, duplicated,
     * foreign or malformed receipt can be promoted to confirmed success.
     */
    receive(command, receipt, refreshedRecords) {
      if (!command || command !== this.pending) return false;
      const outcomes = receipt?.outcomes;
      const ids = command.targets.map(t => t.id);
      const wellScoped = receipt?.batchId === command.id && Array.isArray(outcomes) &&
        outcomes.every(o => o && ids.includes(o.id)) && new Set(outcomes.map(o => o.id)).size === outcomes.length;
      const rows = command.targets.map(t => {
        const o = wellScoped ? outcomes.find(o => o.id === t.id) : null;
        let status = "unknown";
        if (o?.status === "archived" && o.revision === t.revision + 1 && o.archived === true) status = "archived";
        else if (o?.status === "conflict" || o?.status === "rejected") status = o.status;
        if (status === "unknown") this.quarantined.add(t.id);
        return Object.freeze({ ...t, status });
      });
      this.pending = null;
      this.results = Object.freeze({ batchId: command.id, rows: Object.freeze(rows) });
      this.refresh(refreshedRecords);
      this.notice = "completed";
      return true;
    }
  }

  class MockService {
    constructor() { this.records = new Map(fixtures.map(r => [r.id, copy(r)])); }
    snapshot() { return [...this.records.values()].map(copy); }
    revise(id) {
      const r = this.records.get(id);
      if (!r) throw Error("Unknown synthetic record");
      this.records.set(id, { ...r, revision: r.revision + 1 });
    }
    archive(command, { reject = [], lose = [] } = {}) {
      const outcomes = [];
      for (const t of command.targets) {
        const r = this.records.get(t.id);
        if (!r || r.archived || reject.includes(t.id)) {
          outcomes.push({ id: t.id, status: "rejected" });
        } else if (r.revision !== t.revision) {
          outcomes.push({ id: t.id, status: "conflict" });
        } else {
          const updated = { ...r, archived: true, revision: r.revision + 1 };
          this.records.set(r.id, updated);
          if (!lose.includes(t.id)) outcomes.push({ id: t.id, status: "archived", revision: updated.revision, archived: true });
        }
      }
      return { batchId: command.id, outcomes };
    }
  }

  return { BatchModel, MockService };
});
