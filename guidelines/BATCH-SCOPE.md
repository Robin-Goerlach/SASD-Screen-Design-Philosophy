# RM-14 candidate — explicit selection scope and safe batch actions

[Deutsch](BATCH-SCOPE.de.md) · [RM-12 context integrity](CONTEXT-INTEGRITY.md) · [RM-13 unconfirmed operation outcome](UNCERTAIN-OPERATION.md) · [RM-11 evidence practice](REVIEW-EVIDENCE-PRACTICE.md)

**Scope (2026-12-26):** Proposed second-phase milestone not previously assigned. SDP-027 asks for explicit filtering and scope; RM-12 protects the identity of a single record and RM-13 separates an effect from its receipt. RM-14 examines how multiple selected objects remain understandable and action targets remain exact across pages and filter changes. Synthetic active-project archive catalog; no modification to PIMS, Education Manager or any other product. All 74 original tasks remain open, particularly SDP-024, SDP-026, SDP-027 and SDP-028. Foundation 0.1 and D-32 unchanged; no 1.0 approval.

## RM-14.01 — Selection is not the same as the result set

A search shows only a subset of records. A user can select three records on page one and then another on page two. “All” can mean visible rows, matching rows on all pages, previously selected records or the entire catalog. Ambiguous scope can cause an unintended action even if each write is correct.

| Design choice | Benefit | Cost/limitation |
|---|---|---|
| Page-local selection cleared on page change | Simplest scope | Impedes intentional multi-page selection. |
| Explicit cross-page selection within one submitted search (candidate) | Permits deliberate accumulation of exact IDs | Must show total selected, off-page count, identities and clear action. |
| Retain selection across filter changes | Useful when collecting from independent queries | Hidden targets increase risk; require a distinct collection/review mechanism. Not selected for this baseline. |
| Select all matching results | Efficient for large sets | Must distinguish this from selecting visible page, define snapshot/version, exclusions and large-batch risk. Not implemented. |
| Individual actions only | Low operational complexity | Repetitive work when a legitimate bulk task exists. Consider actual usage need. |

SDP-P01, SDP-P03, SDP-P06, SDP-P10 and SDP-P12 are relevant; complements SDP-PAT-01 (scope/return) and SDP-PAT-03 (correctable state and explicit result). Reduced clicks alone do not prove ergonomic benefit. Do not prescribe batch actions when a product does not need them.

## RM-14.02 — Candidate scope and command contract

The submitted normalized query is the active scope, not unsubmitted input. The mock filters an active-only snapshot by ID/name and paginates it. Distinguish current result count, visible page, total selected and off-page count. The page selection command adds only eligible records visible on that page; never means all matching results or all records. IDs, not names or row positions, identify selected objects.

| Transition | Observable contract |
|---|---|
| New submitted query | Clear selection and unconfirmed preview, show change; no hidden carry-over even when an ID remains visible. Equivalent normalized query does not change scope. |
| Page navigation | Preserve selected identities within same submitted scope; show off-page count and full selected list. No implicit selection of neighbor. |
| Select/deselect/clear | Only visible eligible records can be selected; clear affects entire set. Changed selection invalidates old preview. |
| Explicit refresh | Replace snapshot, clear selection/preview, clamp page to existing page if necessary; retain latest completed result and unresolved-ID lock. |
| Prepare archive | Freeze exact list of IDs, names and expected revisions, independent of subsequent list positions; show all targets and count, including off-page targets. Cancel available. |
| Confirm | Recheck generation, current scope, selected IDs/revisions against snapshot; issue immutable batch identity and targets. While pending this simple mock blocks scope/selection/refresh/new commands; no automatic cancellation or retargeting. |
| Settle | Only matching outstanding attempt accepted. Match batch ID and per-target receipts against exact command. A missing, malformed or ambiguous target receipt is uncertain; a foreign/duplicate ID or wrong batch ID invalidates entire response. Confirmed archive requires matching revision increment and archived state in the mock. Explicit conflict and rejection remain distinct. |
| After action | Separate counts and statuses for every original target, including ones no longer in current view; refresh current scope and clear selection. No automatic retry or claim of all-or-nothing success. Uncertain IDs cannot be selected again during this synthetic session; use identity for reconciliation. |

Scope of unresolved lock is session-local; it is not a real durable reservation. The last result stays visible across scope change/refresh until a new explicit batch begins; no durable result history. RM-13 outlines separate receipt recovery; this mock does not implement that status service. A product needs a deliberate reconciliation route, not a forever-unresolvable UI. If uncertainty cannot be resolved, stop reissuing affected operations and escalate to authorized responsible personnel. Other unaffected records may be selected in this candidate.

**Production boundary:** Select/confirm and disabled controls are not authorization. Product/backend must verify identity, scope, permitted actions, business constraints, expected revisions, request correlation and concurrency independently. For a real service define per-item or atomic semantics in advance; this mock uses per-target processing, not a transaction. Atomic batches have different failure and rollback semantics. Fresh list state or a removed record does not prove which batch caused an effect. Batch size, data sensitivity, irreversible versus reversible action, eligibility, durable audit and safe reconciliation require product-specific decisions. Exact revision increment is a mock-specific protocol. No request transport, service security, persistent transaction, scalable server-side pagination or "select all matching" token demonstrated.

## RM-14.03 — Synthetic local prototype

- [German-language batch scope prototype](../examples/rm-14/SASD-RM-14-Sammelaktionen.html) and adjacent [shared model](../examples/rm-14/batch-model.js). Download both files into the same local directory. Seven active synthetic projects (three per page), one previously archived. Similar names; stable IDs; search by ID/name.
- Native checkboxes, explicit page-select and global-clear commands, visible active scope, selection list and off-page count. Inline preview names every proposed archive target and revision, focus starts on Cancel. Result list identifies each original target separately.
- Separate manual test control simulates simultaneous revision change to P-102, rejection of P-105, lost receipt for P-106 after its write, and a mismatched batch reply without executing writes. Test oracle shows synthetic service state; it is not product UI or authoritative receipt evidence. Reset erases only the synthetic session.
- Semantic headings, labels, plain-text status, visible focus, keyboard controls, responsive layout and selected-row focus preservation when rendering. No color-only outcomes. Real screen-reader speech, user's comprehension, effort and accessibility on native product platforms remain untested.

## RM-14.04 — Evidence and reproduction

Execute the [model tests](../examples/rm-14/check-batch-model.cjs) from repository root with Node.js:

```bash
node --test examples/rm-14/check-batch-model.cjs
```

Local Node.js 24.24.0: 16/16 named tests passed without external dependencies. No timing sleeps, network or production data.

| Case | Expected observation | Local result |
|---|---|---|
| BA-01 | Active-only page selection excludes hidden and archived targets | Pass |
| BA-02 | Same-scope cross-page selection and off-page count; stable preview | Pass |
| BA-03 | Changed scope invalidates selection/preview; equivalent normalized scope preserves | Pass |
| BA-04 | Selection change invalidates preview; clear is global | Pass |
| BA-05 | Cancel no action; refresh invalidates prior selection/preview | Pass |
| BA-06 | Frozen targets; navigation/selection/new commands blocked pending | Pass |
| BA-07 | Only confirmed IDs archived; result preserved after refresh | Pass |
| BA-08 | Partial revision conflict does not suppress confirmed successes | Pass |
| BA-09 | Mixed success/conflict/rejection/unknown correctly distinguished | Pass |
| BA-10 | Missing target receipt remains uncertain despite refreshed business state | Pass |
| BA-11 | No/wrong-batch receipt leaves all targets uncertain | Pass |
| BA-12 | Foreign or duplicate receipt IDs establish no confirmed success in reply | Pass |
| BA-13 | Malformed success receipt does not confirm archive | Pass |
| BA-14 | Late/duplicate callback does not settle new batch or override result | Pass |
| BA-15 | Unresolved IDs blocked across refresh/filter; other eligible records selectable | Pass |
| BA-16 | Empty scope no hidden selection; shrinking result set clamps page | Pass |

The [browser test](../examples/rm-14/check-batch-browser.cjs) exercises three scenarios at 1,100 and 320 CSS pixels: exact cross-page selection, cancel and filter invalidation; immutable batch with mixed outcomes and result retention; mismatched reply, unresolved IDs blocked, unrelated selection. Checks keyboard activation, focus, active scope, exact preview, disabled unsafe routes, per-ID outcome and separate test oracle, selected accessibility-tree semantics, no page JS exceptions and horizontal overflow at specified checkpoints. Reproduce using the [RM-10 test environment](../research/RM-10-FOLLOWUP-2026-12-26.md) and node examples/rm-14/check-batch-browser.cjs. Local browser executable absent; hosted tests separate.

**Hosted run:** [GitHub Actions 51963327692](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51963327692) completed successfully for [technical commit 80e2ba7](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/80e2ba71bd9280c1dc35eab8c289bfa36b1c9333); 16/16 new model tests, 6/6 new browser walkthroughs and 13/13 prior check scripts passed. Total 15/15 scripts (12 browser, 3 model). Playwright 1.62.1, Chromium 151.0.7922.34. No native Windows/assistive evidence.

The earlier targeted workflow is extended for this exact branch and relevant files, no schedule or repository write permission. It executes prior prototype tests too. These are synthetic technical assertions; no proof of real service correctness, authorization, transactional atomicity, scalable data processing, actual assistive behavior or usability benefit.

**Structural check:** 111 files, 40 EN/DE Markdown pairs, 782 local references including 40 checked Markdown anchors; no missing targets or differing checked ID sets. All 74 original checkboxes per language and all previous prototype/test files unchanged against RM-13; no files deleted.

## RM-14.05 — Handover and acceptance

| Subpackage | Candidate acceptance |
|---|---|
| RM-14.01 | Describe result versus selection scope and explicitly compare alternatives. |
| RM-14.02 | Define cross-page selection, filter/refresh invalidation, exact confirmation and per-target result contract. |
| RM-14.03 | Deliver runnable synthetic model and UI with separate fault injection. |
| RM-14.04 | Reproducible model and browser tests with observed results and limits. |
| RM-14.05 | Bilingual handover; preserve original tasks/release status and clarify pending product-specific gates. |

**Candidate status:** RM-14.01–RM-14.05 technically and documentarily completed; owner review and actual product/service/assistive rehearsal pending. For eventual product transfer use [RM-11 review practice](REVIEW-EVIDENCE-PRACTICE.md): select an actual bulk task in an isolated test database, document intended scope with pagination, filtering, changed revisions, permission changes and mixed/unknown results. Verify authorized per-record targets, actual stored outcomes, reconciliation and native focus/actual speech. Stop if target or outcome cannot be established. Confirm with owner whether batch feature is justified and which semantics are safe. No integration, binding standard, participant study, telemetry, personal data or independent validation; follow [ethics](../ethics/RESEARCH-ETHICS.md) for separate research.

Next concrete practical step: outstanding native Windows/assistive test with RM-11 procedure and scoped RM-12–RM-14 cases in suitable isolated product environments. All original tasks open; RM-10 gates remain. Later RM numbers not assigned until concrete need exists.

**RM-15 addendum:** [Safe reversal of confirmed actions](ACTION-REVERSAL.md) examines a new receipt-bound single-target reactivation after confirmed archive instead of global rollback. 16/16 new model tests, 6/6 new browser walkthroughs and 15/15 prior check scripts passed. Current list state does not establish unconfirmed action outcome; actual bulk reversal and durable reconciliation not implemented.
