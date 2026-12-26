# RM-12 candidate — preserve context integrity during asynchronous work

[Deutsch](CONTEXT-INTEGRITY.de.md) · [RM-11 review practice](REVIEW-EVIDENCE-PRACTICE.md) · [RM-10 product source review](../research/RM-10-FOLLOWUP-2026-12-26.md)

**Scope (2026-12-26):** proposed second-phase milestone following RM-11, in response to the owner's instruction to continue. RM-12 was not previously assigned in the roadmap. The narrow question is whether changing selection or scope while requests are outstanding can lead to misleading details or a wrong-record action. The prior PIMS inspection identified a *risk hypothesis*, not a reproduced PIMS defect. This is a technical, synthetic study in the SDP repository, not a PIMS fix or product requirement. All 74 original tasks remain open, particularly SDP-024, SDP-026 and SDP-027. Foundation 0.1, the informative status, D-32 and RM-10 release gates remain unchanged.

## RM-12.01 — Model the problem and alternatives

A user first selects project A, then B, while the response for A is still outstanding. A later result for A must not override B. A similar problem arises when search filters change or a confirmed operation completes after the user has left the record. An A→B→A sequence must distinguish the first and last A even though the object ID matches. Names, list positions and visible buttons alone cannot establish identity.

This concerns SDP-P01, SDP-P03, SDP-P08, SDP-P10 and SDP-P12, and complements SDP-PAT-01 (scope/return) and SDP-PAT-04 (record identity and revision). Separate input text from the **submitted active scope**. Display the latest accepted result and status, not merely the last network response.

| Approach | Benefits | Trade-off / when to use |
|---|---|---|
| Serial workflow, block changes while pending | Simpler state, fewer overlapping requests | Blocks other work; useful for short, genuinely indivisible operations or when safe cancellation is impossible. |
| Cancel superseded reads | Saves work if cancellation is supported | Cancellation is best effort; a completed callback can still arrive. Cancellation alone is not a correctness rule. |
| Latest-intent generation and identity checks (candidate) | Permits new search/selection while older responses drain | Requires explicit state and generation checks; loading must not look like the prior record. |
| Retain previous result as an explicitly stale read-only reference | Useful for comparison in suitable tasks | Must be unmistakably stale; editing/action targets need separate guards. The mock instead clears stale details for a simple baseline. |
| Parallel workspaces | Useful when independent concurrent tasks have demonstrated value | Each workspace needs its own context and operation bindings. Do not introduce multiple windows solely to solve stale responses. |

Do not extrapolate a usability advantage or a mandate for asynchronous work from a successful regression.

## RM-12.02 — Define a minimal state and command contract

Use an immutable request identity/generation for each submitted search or detail request; record the intended scope (query, archive filter, optional preferred ID). A response is accepted only when it matches the currently outstanding request for that state. Ignore stale successes **and errors**; an old response must not clear a current error or restore a stale action. The candidate uses in-process object identity and increasing serial numbers; a real transport needs an appropriate explicit correlation mechanism.

| State or transition | Observable contract |
|---|---|
| Search requested | Active scope shown; old list and details no longer active; selection and unconfirmed intent cleared. |
| Current search settles | Accepted list or explicit error displayed; no implicit selection of an unrelated row. Optional preferred ID restored only if present in the new list. |
| Detail requested | Selected ID and loading status shown, old detail removed, action unavailable. |
| Detail settles | Only current request with matching immutable record ID can furnish details; incomplete/failed/mismatched response leaves actions disabled. |
| Prepare action | Only a ready list and detail with aligned ID permit preparation; snapshot target ID, expected revision and requested state; show target and cancel path. |
| Cancel/context switch before confirmation | Discard unconfirmed intent; no mutation. Confirmation rechecks current ID, revision, desired state and absence of an outstanding write. |
| Confirmed action pending | Bound to immutable ID/revision independent of current selection; no second write or implicit retargeting. The candidate serializes writes globally, but allows navigation. |
| Action result | Report the original target explicitly. Success requires matching ID, expected new revision and requested state. Conflict or uncertain reply remains distinct. Invalidate outdated reads and reload current scope; preserve a still-visible preferred identity only. |

Production boundary: the product service must independently verify access, business rules and stable record identity, enforce expected revision atomically and define conflict/unknown-result recovery. Never trust a client-side disabled control, a UI check or a supplied ID as authorization. Cancellation is not rollback; a lost response does not imply the write did not happen. Refresh authoritative state rather than retrying blindly. The synthetic service is an in-memory demonstration of identity/revision checking, not an authorization or transaction implementation. Revision increment of exactly one is a mock-specific protocol, not a universal requirement.

## RM-12.03 — A bounded prototype

- [German-language local catalog](../examples/rm-12/SASD-RM-12-Kontextintegritaet.html) and its adjacent [shared model](../examples/rm-12/context-model.js). Download both files into the same directory and open the HTML locally. No network, persistence, real product data or third-party assets. Reset deliberately resets only the synthetic session.
- Three fictional projects: P-101 and P-102 have similar names, P-103 is archived. Search by ID/name and toggle archive inclusion. The active scope, selected identity, operation status and explicit confirmation are independently visible.
- The separate test-control panel deliberately delivers snapshots in any order, injects read or uncertain-operation errors, simulates a concurrent revision change, and shows the synthetic service state. Reads capture snapshots at request creation; writes check ID and revision on delivery. The injected failure button skips the fake write; the model test separately models a committed write with a lost response. Neither panel nor manual delivery is recommended product UI.
- Semantic HTML headings, labelled inputs, native buttons, text statuses, visible focus, cancel-first focus in the confirmation and a narrow layout. Result-row focus is restored after re-render when that row remains. The confirmation is inline, not a modal. Test deliveries focus the test heading because their control disappears. This is not a result about actual spoken announcements or user behavior.

## RM-12.04 — Evidence and reproducible checks

Run the [dependency-free model tests](../examples/rm-12/check-context-model.cjs) from repository root with Node.js:

```bash
node --test examples/rm-12/check-context-model.cjs
```

Local Node.js 24.24.0: 12/12 named tests passed; the first two each exercise all six permutations of three requests, including A→B→A. No timing sleeps, network or production data. Criteria and actual local outcomes:

| Case | Expected observation | Local result |
|---|---|---|
| CI-01 | Latest search wins all arrival orders, even repeated ID/scope | Pass |
| CI-02 | Latest detail wins all arrival orders, old error ignored | Pass |
| CI-03 | Filter switch clears old identity and confirmation | Pass |
| CI-04 | Current read error and wrong-ID payload block action; retry works | Pass |
| CI-05 | Cancel or selection change prevents unconfirmed write | Pass |
| CI-06 | Pending confirmed command targets original ID; result names it; current selection restored if visible; duplicate callback ignored | Pass |
| CI-07 | Pre-write snapshot cannot resurrect archived result | Pass |
| CI-08 | Stale expected revision rejected; reload without automatic retry | Pass |
| CI-09 | Reactivation keeps ID and other fields and increments mock revision | Pass |
| CI-10 | Commit with lost reply remains uncertain, no automatic retry | Pass |
| CI-11 | Duplicate result IDs and malformed operation reply do not establish valid state/success | Pass |
| CI-12 | Archive under active-only filter does not automatically select neighbor | Pass |

The [browser script](../examples/rm-12/check-context-browser.cjs) runs three scenarios at 1,100 and 320 CSS pixels: reordered searches/details and cancel/selection invalidation; archive bound to original ID across navigation and reversible reactivation; current read failures, revision conflict and retry. Includes keyboard activation, focus restoration, text statuses, selected identity, no stale visible detail, no horizontal overflow at scenario end, selected Chromium accessibility-tree entries and no page JavaScript errors. It uses Playwright 1.62.1; follow the [RM-10 environment setup](../research/RM-10-FOLLOWUP-2026-12-26.md) or specify `SDP_CHROMIUM_PATH`. Execute `node examples/rm-12/check-context-browser.cjs`. Local browser executable was unavailable; hosted execution is separate.

**Hosted run:** On code commit [fc7247df](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/fc7247dff5ae3e7019cc182ce04d10597dc050f7), GitHub Actions [run 51956094371](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51956094371) completed successfully. Job logs confirm 12/12 model tests, 6/6 new browser scenario-width combinations (3 scenarios at 1,100 and 320 CSS px, Chromium 151.0.7922.34, Playwright 1.62.1) and 9/9 inherited browser scripts. In total 11/11 scripts succeeded (10 browser scripts and one model-test script); no assertion failed. Code and workflow are not changed by subsequent documentation.

The existing targeted workflow is extended for this exact test branch and relevant files (no schedule, deployment or write permission). It also executes all earlier prototype checks. This is technical evidence, not an assertion of functional coverage for a real backend, atomic writes in a database, platform-independent accessibility, reduced effort or user acceptance. The model tests explicitly classify failures and uncertainties instead of counting a failed launch or a paper exercise as a pass.

**Structural verification:** 99 files, 38 Markdown pairs, 700 relative file references and 40 heading fragments (approximate anchor check); no missing targets or ID-set mismatch. Both backlogs retain all 74 original open checkboxes; Foundation and all prior HTML/check-script files byte-identical. This is not a professional translation, semantic or external link check.

## RM-12.05 — Handover and acceptance

| Subpackage | Candidate acceptance |
|---|---|
| RM-12.01 | Describe async wrong-context risk and alternatives without claiming a PIMS bug. |
| RM-12.02 | Define current-scope, generation/identity, explicit confirmation and result invariants, with production boundary. |
| RM-12.03 | Deliver a runnable synthetic mock with separate test controls and shared model. |
| RM-12.04 | Named, reproducible model and browser checks with observed results and limits. |
| RM-12.05 | Bilingual handover, traceable evidence, unchanged open tasks and release status. |

**Candidate status:** All five bounded technical/documentary subpackages completed; owner review and actual product/assistive test still pending. The source review finding remains a hypothesis until reproduced in a native product. For transfer, adapt the [RM-11 evidence record](REVIEW-EVIDENCE-PRACTICE.md): use two similarly named records and controllably delayed test service responses in an isolated database, verify current identity, action target, revisions, cancel, error/unknown outcome, focus and actual screen-reader speech. Stop on any wrong-record outcome. Use existing product review/PR, not a blanket redesign. The owner chooses product, platform and whether to change it. No participant study, telemetry, personal data or independent oversight; follow [research ethics](../ethics/RESEARCH-ETHICS.md) for any separately approved research.

Next concrete practical step: the pending RM-10 native Windows/assistive test with the RM-11 procedure and this specific async scenario. No release 1.0; no original task is closed. Later RM numbers remain unassigned until a concrete follow-on need.

**RM-13 addendum:** [Unconfirmed operation outcome](UNCERTAIN-OPERATION.md) elaborates the uncertain reply in CI-10 with a separate synthetic receipt/replay model (15/15 model tests, 6/6 browser walkthroughs). No blind retry; optional explicit identical replay only under a verified service contract. Real persistence and service evidence pending.

**RM-14 addendum:** [Explicit selection scope and safe batch actions](BATCH-SCOPE.md) extends target binding to multiple stable IDs, with scope-change selection invalidation and per-target receipts. 16/16 new model tests, 6/6 new browser walkthroughs and 13/13 prior check scripts passed. Current list state does not establish unconfirmed action outcome; durable reconciliation pending.

**RM-18 correction (2026-12-26):** The integrated [review](../decisions/RM-18-READINESS.md) reproduced a fresh-read loophole after a lost write receipt (reactivation could be prepared). Session-local unresolved IDs now block further action on that target even after refresh or another successful write. Other records remain independently usable. Missing response handled as read error/unknown write; explicit text exposes unresolved targets. No product receipt/reconciliation service; reset is test-only. INT-03/04 and two extra browser walkthroughs passed (8/8 total). Prior CI-01–12 retained.
