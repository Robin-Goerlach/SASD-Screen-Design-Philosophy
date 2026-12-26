"use strict";

// Local educational model: no network, persistent journal, or real permissions.
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.SdpOperationModel = api;
})(typeof globalThis === "object" ? globalThis : this, function () {
  const same = (op, other) => other && op.id === other.id && op.target === other.target && op.text === other.text;
  const receipt = (op, state, fields = {}) => ({ ...op, state, ...fields });

  class OperationModel {
    constructor(newId) {
      this.newId = newId;
      this.target = "P-101";
      this.draft = "";
      this.state = "draft";
      this.operation = null;
      this.request = null;
      this.sequence = 0;
      this.result = null;
      this.replayAllowed = false;
    }
    get canSubmit() { return this.state === "draft" && !!this.draft.trim(); }
    edit(text) {
      if (this.state !== "draft") return false;
      this.draft = String(text);
      return true;
    }
    begin(kind) {
      this.replayAllowed = false;
      this.request = Object.freeze({ token: ++this.sequence, kind, operation: this.operation });
      this.state = kind === "lookup" ? "checking" : "sending";
      return this.request;
    }
    submit() {
      if (!this.canSubmit) return null;
      this.operation = Object.freeze({ id: this.newId(), target: this.target, text: this.draft.trim() });
      return this.begin("first");
    }
    lookup() {
      return this.state === "uncertain" ? this.begin("lookup") : null;
    }
    replay() {
      return this.state === "uncertain" && this.replayAllowed ? this.begin("replay") : null;
    }
    /**
     * Only the outstanding attempt may settle. A timeout is not a rejection.
     * A valid status response must name the exact immutable intent; even a
     * matching row or note in a list is not proof of this operation's outcome.
     */
    receive(request, response) {
      if (!request || request !== this.request) return false;
      this.request = null;
      this.state = "uncertain";
      this.result = null;
      this.replayAllowed = false;
      if (!same(this.operation, response)) return true;
      if (response.state === "committed" && typeof response.entryId === "string" && response.entryId.length > 0) {
        this.state = "committed";
        this.result = Object.freeze({ entryId: response.entryId });
      } else if (response.state === "rejected" && typeof response.reason === "string" && response.reason.length > 0) {
        this.state = "rejected";
        this.result = Object.freeze({ reason: response.reason });
      } else if (request.kind === "lookup" && response.state === "not-recorded" && response.replayAllowed === true) {
        // This is a grant to repeat the SAME intent under the mock contract,
        // not proof that the original operation did not happen.
        this.replayAllowed = true;
      }
      return true;
    }
    /** A separate user decision is required to start a new intent. */
    newDraft() {
      if (this.state !== "committed" && this.state !== "rejected") return false;
      if (this.state === "committed") this.draft = "";
      this.state = "draft";
      this.operation = null;
      this.result = null;
      return true;
    }
  }

  /**
   * Synthetic service with a receipt journal and explicitly bounded replay grant.
   * In production, journal and effect need consistent atomic/durable handling,
   * authorization and explicit retention/expiry semantics. This is just Map/Array.
   */
  class MockService {
    constructor() {
      this.journal = new Map();
      this.entries = [];
      this.replayAvailable = true;
    }
    send(request, reject = false) {
      const op = request.operation;
      if (request.kind !== "first" && request.kind !== "replay") throw new Error("Not a write");
      const existing = this.journal.get(op.id);
      if (existing) return same(op, existing) ? { ...existing } : receipt(op, "mismatch");
      if (request.kind === "replay" && !this.replayAvailable) return receipt(op, "unknown");
      if (reject) {
        const denied = receipt(op, "rejected", { reason: "Synthetische Ablehnung" });
        this.journal.set(op.id, denied);
        return { ...denied };
      }
      const entryId = "V-" + String(this.entries.length + 1).padStart(3, "0");
      // Synchronous mock; NOT a database transaction or exactly-once proof.
      this.entries.push(Object.freeze({ entryId, target: op.target, text: op.text, operationId: op.id }));
      const confirmed = receipt(op, "committed", { entryId });
      this.journal.set(op.id, confirmed);
      return { ...confirmed };
    }
    lookup(request) {
      if (request.kind !== "lookup") throw new Error("Not a status request");
      const op = request.operation;
      const existing = this.journal.get(op.id);
      if (existing) return same(op, existing) ? { ...existing } : receipt(op, "mismatch");
      return receipt(op, "not-recorded", { replayAllowed: this.replayAvailable });
    }
  }

  return { OperationModel, MockService };
});
