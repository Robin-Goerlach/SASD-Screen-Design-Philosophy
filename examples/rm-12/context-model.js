"use strict";

// Shared model for the local browser mock and dependency-free Node tests.
// No network, persistence, real permissions, or production data.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SdpContextModel = api;
})(typeof globalThis === "object" ? globalThis : this, function () {
  const copy = record => ({ ...record });
  const fixtures = [
    { id: "P-101", name: "Projekt Erle", note: "Prüfstand Nord", archived: false, revision: 1 },
    { id: "P-102", name: "Projekt Erle II", note: "Prüfstand Süd", archived: false, revision: 1 },
    { id: "P-103", name: "Projekt Birke", note: "Archivierter Prüfstand", archived: true, revision: 1 },
  ];

  /** Represents the current scope, selection, and explicit action intent. */
  class ContextModel {
    constructor() {
      this.seq = 0;
      this.query = "";
      this.includeArchived = false;
      this.searchRequest = null;
      this.list = [];
      this.listStatus = "idle";
      this.selectedId = null;
      this.detailRequest = null;
      this.detail = null;
      this.detailStatus = "idle";
      this.confirmation = null;
      this.operation = null;
      this.operationResult = null;
      // Session-local quarantine: a fresh read is not an operation receipt.
      this.unresolved = new Set();
    }

    /** Requests are immutable snapshots. A generation distinguishes even A→B→A. */
    request(kind, fields) {
      return Object.freeze({ kind, token: ++this.seq, ...fields });
    }

    clearSelection() {
      this.selectedId = null;
      this.detailRequest = null;
      this.detail = null;
      this.detailStatus = "idle";
      this.confirmation = null;
    }

    search(query, includeArchived, preferredId = null) {
      this.query = String(query);
      this.includeArchived = Boolean(includeArchived);
      this.clearSelection();
      this.list = [];
      this.listStatus = "loading";
      this.searchRequest = this.request("search", { query: this.query, includeArchived: this.includeArchived, preferredId });
      return this.searchRequest;
    }

    /** A stale response, including a stale error, must have no observable effect. */
    receiveSearch(request, response) {
      if (request !== this.searchRequest) return { accepted: false };
      this.searchRequest = null;
      const records = response?.records;
      if (!response?.ok || !Array.isArray(records) || records.some(r => !r || typeof r.id !== "string") ||
          new Set(records.map(r => r.id)).size !== records.length) {
        this.listStatus = "error";
        return { accepted: true };
      }
      this.list = records.map(copy);
      this.listStatus = "ready";
      const preferred = request.preferredId;
      return { accepted: true, next: preferred && this.list.some(r => r.id === preferred) ? this.select(preferred) : null };
    }

    select(id) {
      this.clearSelection();
      if (this.listStatus !== "ready" || !this.list.some(r => r.id === id)) return null;
      this.selectedId = id;
      this.detailStatus = "loading";
      this.detailRequest = this.request("detail", { id });
      return this.detailRequest;
    }

    receiveDetail(request, response) {
      if (request !== this.detailRequest) return false;
      this.detailRequest = null;
      const r = response?.record;
      if (!response?.ok || !r || r.id !== this.selectedId || r.id !== request.id ||
          !Number.isSafeInteger(r.revision) || r.revision < 1 || typeof r.archived !== "boolean") {
        this.detailStatus = "error";
        return true;
      }
      this.detail = copy(r);
      this.detailStatus = "ready";
      return true;
    }

    /** Alignment is checked again when issuing an operation, not just at render time. */
    get canAct() {
      return this.listStatus === "ready" && this.detailStatus === "ready" && !!this.detail &&
        this.detail.id === this.selectedId && this.list.some(r => r.id === this.selectedId) && !this.operation && !this.unresolved.has(this.selectedId);
    }

    prepare() {
      if (!this.canAct) return null;
      this.confirmation = Object.freeze({ id: this.detail.id, revision: this.detail.revision, archive: !this.detail.archived });
      return this.confirmation;
    }

    cancel() { this.confirmation = null; }

    confirm() {
      const intent = this.confirmation;
      this.confirmation = null;
      if (!intent || !this.canAct || intent.id !== this.detail.id ||
          intent.revision !== this.detail.revision || intent.archive === this.detail.archived) return null;
      this.operationResult = null;
      this.operation = this.request("mutation", intent);
      return this.operation;
    }

    /**
     * Mutations are bound to their original ID/revision even after navigation.
     * The completion message names that ID; reload only the currently desired scope.
     * A failed or malformed reply cannot establish success.
     */
    receiveMutation(request, response) {
      if (request !== this.operation) return { accepted: false };
      this.operation = null;
      const record = response?.record;
      const success = response?.ok === true && record && record.id === request.id &&
        record.revision === request.revision + 1 && record.archived === request.archive;
      this.operationResult = Object.freeze({
        id: request.id, archive: request.archive,
        status: success ? "success" : response?.ok === false && response.error === "conflict" ? "conflict" : "uncertain",
      });
      if (this.operationResult.status === "uncertain") this.unresolved.add(request.id);
      // No reconciliation contract in RM-12: do not unlock on a read or another action.
      // Invalidate all outstanding reads (including snapshots predating the write).
      return { accepted: true, next: this.search(this.query, this.includeArchived, this.selectedId) };
    }
  }

  /** Synthetic service: reads return a snapshot; writes recheck ID and revision. */
  class MockService {
    constructor() { this.records = new Map(fixtures.map(r => [r.id, copy(r)])); }
    read(request) {
      if (request.kind === "search") {
        const query = request.query.trim().toLocaleLowerCase("de");
        return { ok: true, records: [...this.records.values()]
          .filter(r => (request.includeArchived || !r.archived) &&
            (r.id.toLowerCase().includes(query) || r.name.toLocaleLowerCase("de").includes(query)))
          .map(({ id, name, archived }) => ({ id, name, archived })) };
      }
      if (request.kind === "detail") {
        const r = this.records.get(request.id);
        return r ? { ok: true, record: copy(r) } : { ok: false, error: "missing" };
      }
      throw new Error("Unrecognized read request");
    }
    write(request) {
      if (request.kind !== "mutation") throw new Error("Unrecognized write request");
      const r = this.records.get(request.id);
      if (!r || r.revision !== request.revision || r.archived === request.archive) return { ok: false, error: "conflict" };
      const updated = { ...r, archived: request.archive, revision: r.revision + 1 };
      this.records.set(r.id, updated);
      return { ok: true, record: copy(updated) };
    }
    /** Deterministic concurrent revision change, only in the synthetic service. */
    revise(id) {
      const r = this.records.get(id);
      if (!r) throw new Error("Unknown synthetic record");
      this.records.set(id, { ...r, revision: r.revision + 1 });
    }
  }

  return { ContextModel, MockService };
});
