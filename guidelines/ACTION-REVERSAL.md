# RM-15 candidate — safe reversal of confirmed actions

[Deutsch](ACTION-REVERSAL.de.md) · [RM-14 selection scope](BATCH-SCOPE.md) · [RM-13 uncertain outcome](UNCERTAIN-OPERATION.md) · [RM-11 evidence practice](REVIEW-EVIDENCE-PRACTICE.md)

**Scope (2026-12-26):** Proposed second-phase candidate, not previously assigned. SDP-024, SDP-025, SDP-026, SDP-027 and SDP-028 motivate preserving orientation and control after a confirmed change. RM-14 archives exact selected records and exposes distinct outcomes; RM-13 warns that a lost response does not establish failure. RM-15 asks how a user can intentionally correct a confirmed archive without overwriting newer work. Complements SDP-P01, SDP-P03, SDP-P08, SDP-P10, SDP-P12, SDP-PAT-01 and SDP-PAT-03. No product change, new binding requirement or 1.0; Foundation 0.1 and D-32 unchanged. All 74 original tasks remain open.

## RM-15.01 — Problem and alternatives

An apparently harmless Undo command can silently erase subsequent changes, repeat an uncertain effect, or act on a different record after a change of view. A confirmed archive is a specific change with a specific receipt; a fresh archived state does not establish its cause. Reversal is not identical to canceling a pending order, abandoning an unsaved draft, restoring a database backup or reversing every downstream consequence.

| Alternative | Benefit | Limitation |
|---|---|---|
| No direct reversal; authorized manual correction | Appropriate for irreversibility or complicated consequences | More effort and potential context loss |
| Short-lived Undo notification | Fast for simple local state | Time pressure, missed notification, insufficient evidence of downstream effects |
| Global undo stack/snapshot rollback | Convenient for isolated editing | Can overwrite independent changes; unsuitable as a universal service contract |
| Receipt-bound single-record compensation (candidate) | Stable target, visible eligibility and separate result | Requires receipt, concurrency policy, authorization, clear reconciliation; not universal |

The mock uses a persistent-on-screen history within one session rather than a timed notification. It does not impose an extra confirmation on all harmless local edits; assess risk and task cost. No empirical claim of improved trust, speed or ease of use.

## RM-15.02 — Candidate state and service contract

| Stage | Contract |
|---|---|
| Original action | Only an authoritative confirmed archive receipt with stable original ID, project ID, and before/after revision is eligible. Rejected/unknown original actions are excluded, even if current state appears archived. |
| Eligibility | Compare latest displayed snapshot with the receipt's after revision and archived state. Changed revision/state means conflict. A previous reversal result (success, conflict, rejection or unknown) closes that receipt's route for this synthetic session; no retry or redo. |
| Scope | Search the history by ID/name. Search change or refresh clears any unconfirmed preview. Normalized equivalent search retains it. Current filter never defines the reversal target. |
| Preview | Show original receipt, exact project ID/name, expected revision, intended reactivation, effect and cancel. A changed scope cannot confirm an old preview. |
| Confirm | Freeze a distinct reversal command ID, original receipt ID, target ID and expected revision. While pending, block scope changes, refresh, other commands and cancellation. Pending does not mean success. |
| Service | Independently check original receipt, exact target, permission and current revision/state; apply reactivation only if still valid. Create a new revision, never roll the revision back; other records unchanged. |
| Receipt | Match reversal command, original ID, target and expected revision. Confirm only proper restored state and new revision; rejection and conflict distinct. Missing/corrupt reply => unknown; stale callback detached from current attempt ignored. |
| Completion | Preserve outcome per original receipt and latest result through search/refresh. Unknown locks that receipt in this session; no fresh displayed state used as proof. Other eligible records can be processed. |

A conflict may require a new, distinct, authorized domain action based on current facts, not forced reuse of an old receipt. An uncertain original or reversal requires authoritative reconciliation as in RM-13 before any further affected action. Stop and seek the responsible authorized person if that cannot be established. The mock intentionally provides no durable status lookup, retry, global rollback, bulk reversal or redo.

**Production boundary:** The records and receipts are pre-seeded synthetic fixtures, not a live import from RM-14. The service is an in-memory simulation; its independent checks and per-command cached reply are not a real transaction, access-control implementation or distributed idempotency guarantee. The UI lock is not security. Real products must atomically validate revision/state and authorization, verify receipt provenance, handle dependency/consequence checks, ensure durable audit and reconciliation, and define retention and access to history. An archive might be reversible while notifications, external transfers or dependent processes are not. Use domain-specific compensation only where semantics are justified. This example does not reverse such effects.

## RM-15.03 — Local synthetic prototype

Download [German HTML](../examples/rm-15/SASD-RM-15-Aktionsruecknahme.html) and [model](../examples/rm-15/reversal-model.js) into the same local directory. Six fictitious projects; four confirmed receipts, one rejection, one unknown. State labels, stable IDs, revision, explicit preview/cancel, pending state, latest result and per-receipt history. Separate test controls simulate concurrent change, authorization rejection, lost response and mismatched target; the test oracle is not a real receipt. Search and refresh remain available outside pending states. Keyboard controls, visible focus, readable text and responsive layout used; no color-only status.

## RM-15.04 — Evidence and reproducible checks

Run from the root with Node.js:

```bash
node --test examples/rm-15/check-reversal-model.cjs
```

Local Node.js 24.24.0: 16/16 tests passed.

| Case | Expected observation | Local result |
|---|---|---|
| RV-01 | Only confirmed archive receipts eligible | Pass |
| RV-02 | Preview binds exact original receipt, target and revision | Pass |
| RV-03 | Cancel leaves model unchanged | Pass |
| RV-04 | Changed filter invalidates preview, hidden target unavailable | Pass |
| RV-05 | Equivalent normalized search retains preview | Pass |
| RV-06 | Refresh clears preview, newer revision conflicts | Pass |
| RV-07 | Frozen pending command blocks context changes | Pass |
| RV-08 | New revision and only exact target reactivated | Pass |
| RV-09 | Concurrent edit after confirmation preserved | Pass |
| RV-10 | Policy rejection leaves storage unchanged | Pass |
| RV-11 | Lost reply remains unknown despite active state | Pass |
| RV-12 | Wrong target receipt remains unknown | Pass |
| RV-13 | Malformed success receipt remains unknown | Pass |
| RV-14 | Late callback cannot complete another command | Pass |
| RV-15 | Unknown retained across filter; other target allowed | Pass |
| RV-16 | Forged clone rejected; repeated mock dispatch/callback no second effect | Pass |

[Browser checks](../examples/rm-15/check-reversal-browser.cjs) cover three scenarios at 1,100 and 320 CSS px: identity/cancel/filter/success, conflict and rejection, uncertainty and history. Check keyboard activation, focus, pending disabled controls, exact visible target/revision, per-receipt result retention, status and heading semantics, absence of JS exceptions and horizontal overflow at final checkpoints. Reproduce in the [RM-10 isolated test environment](../research/RM-10-FOLLOWUP-2026-12-26.md). Hosted evidence: [GitHub Actions 51975163464](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/actions/runs/51975163464) completed successfully for [technical commit 0f53acd](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/0f53acd6b3cf0ff8ba2849041c8d5cbe2c4ce9b7); 16/16 new model tests, 6/6 new browser walkthroughs and 15/15 prior check scripts passed. Total 17/17 scripts (13 browser, 4 model). Playwright 1.62.1, Chromium 151.0.7922.34. No native Windows/assistive evidence.

The existing workflow is extended for this exact branch and files; no schedule or repository write permission. Technical checks do not prove native assistive speech, usability, service correctness or actual security.

**Structural check:** 117 files, 41 EN/DE Markdown pairs, 822 local references including 40 checked Markdown anchors; no missing targets or differing checked ID sets. All 74 original checkboxes per language and all previous prototype/test files unchanged against RM-14; no files deleted.

## RM-15.05 — Handover and acceptance

| Subpackage | Candidate acceptance |
|---|---|
| RM-15.01 | Compare alternatives and distinguish rollback, cancel and compensation. |
| RM-15.02 | Define original receipt, eligibility, immutable command, revalidation and result contract. |
| RM-15.03 | Deliver runnable synthetic model and UI with isolated fault controls. |
| RM-15.04 | Run reproducible checks, record observed results and limits. |
| RM-15.05 | Bilingual handover and preservation of release/backlog status. |

RM-15.01–RM-15.05 technically and documentarily completed; owner review and actual product/service/assistive rehearsal pending.

For later isolated product review use [RM-11 practice](REVIEW-EVIDENCE-PRACTICE.md): pick a genuinely reversible action, identify side effects, test changed revision and authorization, missing or misleading replies, durable receipt/reconciliation, real native keyboard/focus and spoken feedback. No participant study, telemetry, personal data or independent validation; [ethics](../ethics/RESEARCH-ETHICS.md) applies to separate human research. Existing RM-10 gates remain. Next practical step: the outstanding native Windows/assistive rehearsal plus authorized integration tests for relevant candidate paths. RM-16–RM-18 not yet defined.

**RM-16 addendum:** [Controlled interruption and resumption of long-running jobs](JOB-CONTROL.md) distinguishes stopping future units from compensation of confirmed partial effects. 20/20 new model tests, 6/6 new browser walkthroughs and 17/17 prior check scripts passed. No automatic rollback or real durable job control.
