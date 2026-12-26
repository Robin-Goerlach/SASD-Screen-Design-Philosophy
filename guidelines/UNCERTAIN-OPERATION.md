# RM-13 candidate — recover from an unconfirmed operation outcome

[Deutsch](UNCERTAIN-OPERATION.de.md) · [RM-12 context integrity](CONTEXT-INTEGRITY.md) · [RM-11 evidence practice](REVIEW-EVIDENCE-PRACTICE.md)

**Scope (2026-12-26):** proposed follow-on milestone in the second phase, not previously assigned in the roadmap. RM-12 distinguished lost reply from confirmed success and prohibited blind retry; RM-13 asks how a user can resolve uncertainty without accidentally creating a duplicate effect. A deliberately additive operation (adding a fictional inspection note to P-101) is a contrast to updating a state. Local synthetic technical candidate, not an actual PIMS, Education Manager or other product change. All 74 original tasks remain open, particularly SDP-024, SDP-025, SDP-026 and SDP-028. Foundation 0.1 and D-32 unchanged; no 1.0 approval.

## RM-13.01 — Problem, alternatives and intended outcome

A write can succeed at the service while the response is lost. Saying “failed” and offering an unrestricted “try again” risks creating a second note; saying “saved” risks a missing one. The opposite error is forbidding a genuinely new note merely because its text is the same. Outcome, object identity and user intent need independent representation.

Relevant principles: SDP-P03 (orientation), SDP-P07 (working practice and architecture), SDP-P08 (continuity), SDP-P10 (human control), SDP-P12 (supportive interaction). Complements SDP-PAT-03 and SDP-PAT-04 without introducing another accepted pattern.

| Approach | Benefit | Limitation |
|---|---|---|
| Block and manual reconciliation by a responsible person | Suitable when safe replay is not established | Delays work; show exact action identifier and meaningful escalation path. |
| Read current business state after uncertainty | Can establish what is presently visible | Identical text or value is not proof of which operation produced it; later changes can obscure original outcome. |
| Retrieve authoritative receipt for original action (candidate) | Can distinguish confirmed success, definitive rejection and unresolved outcome | Requires product-service contract and authorized access to receipt; lookup itself can fail. |
| Explicit repeat of identical action under proven replay contract (optional candidate) | Can resolve missing delivery without intentionally issuing second action | Requires stable action ID, identical payload, scoped deduplication, safe retention/expiry and atomic consistency; no unconditional or automatic replay. |
| Design naturally repeatable business operation where appropriate | May simplify effect semantics | Must still identify outcome and side effects; additive operations may not be naturally repeatable. |

Keep uncertainty visible without blaming the user or imposing a spurious deadline. Fewer clicks or a calm interface do not prove trust or reduced effort.

## RM-13.02 — Minimal operation/receipt contract

Use immutable operation identity, target and normalized payload distinct from each transient request attempt. User decisions and service status transitions are separate. The mock assigns session-local serial IDs, not production globally unique IDs. Retain the same action and content until definitive outcome; a new action requires explicit new intent. The service must not treat a later user action with the same text as retransmission.

| State | Visible information and available action |
|---|---|
| Draft | Not sent; editable; submit only a non-empty note. |
| Sending | Exact operation and target; no confirmed outcome; prevent duplicate submit or changing intent. |
| Uncertain | No false success or definitive failure; keep immutable draft and action ID. Read receipt/status; no new action or blind repetition. If unresolved, use action ID for escalation. |
| Checking | Read-only status request; no additional write. |
| Uncertain with explicit replay grant | Still not confirmed. Only explicitly resend identical operation under this mock's service contract; missing receipt is not proof of no effect. Grant can become unavailable before delivery, so service also checks at use. |
| Confirmed | Matching receipt identifies action, target, payload and committed entry; display result. A new note is a separate explicit decision. |
| Definitively rejected | Matching recorded rejection, reason and retained input; correct it and explicitly initiate a new action if appropriate. No automatic retry. |

Only the currently outstanding request attempt can settle displayed state. A malformed, mismatched, lost or ambiguous response remains unconfirmed. A valid status response may establish an earlier outcome even if original response was lost. Stale/duplicate callback does not change current state. The mock journal returns existing terminal receipt for same ID and payload, rejects mismatches without second effect and refuses a new replay when grant unavailable.

**Production boundary:** Product owner/service must define and independently verify identity, permissions and business rules. Production deduplication requires properly scoped stable key, exact intent comparison, atomic/durable handling of effect and receipt (including failures between them), concurrency and retention/expiry rules, authenticated status lookup and reconciliation of uncertain effects. Timeout is not rollback; missing receipt not necessarily failure. Absence of retained key cannot be assumed safe when retention uncertain. Do not deploy a retry button based on this mock alone. If replay not proven safe, leave action unresolved and escalate. In-memory Map/Array demonstrates contract in one JavaScript process, not durable, distributed or exactly-once semantics.

## RM-13.03 — Synthetic local prototype

- [German-language inspection-note prototype](../examples/rm-13/SASD-RM-13-Ungewisser-Speicherausgang.html), beside its [shared operation model](../examples/rm-13/operation-model.js). Download both files into the same local directory. No real data, network, persistent journal or external assets. Reset intentionally destroys synthetic session; browser restart recovery not implemented.
- Explicit original action ID, current decision status, retained input and independently confirmed note list. List represents only receipts confirmed within view, not authoritative catalog. Visible test oracle separately shows synthetic service count; never infer receipt from identical business entry.
- Test controls deliver normal replies, drop before/after execution, return explicit rejection or mismatched response and enable/disable simulated replay contract. Not recommended production UI. Synthetic service uses journal and returns existing receipt for matching intent. Single-threaded implementation does not prove atomicity under real concurrency, crash safety or authorization.
- Semantic HTML, labelled textarea, native controls, visible keyboard focus, textual status region and narrow layout. Status updates distinct from confirmation; no automatically chosen new write. Focus moves from disabled trigger and back to draft on explicit new entry. Native speech and actual user understanding/effort untested.

## RM-13.04 — Evidence and reproduction

Execute [model tests](../examples/rm-13/check-operation-model.cjs) from repository root with Node.js:

```bash
node --test examples/rm-13/check-operation-model.cjs
```

Local Node.js 24.24.0: 15/15 named tests passed without external dependencies. No timing sleeps, network or production data.

| Case | Expected observation | Local result |
|---|---|---|
| OP-01 | Empty/pending input cannot send twice, edit frozen intent or create another action | Pass |
| OP-02 | Matching committed receipt establishes success | Pass |
| OP-03 | Commit with lost reply stays uncertain until lookup | Pass |
| OP-04 | Missing delivery, valid lookup grant and explicit replay of exact intent | Pass |
| OP-05 | Original and identical replay in either delivery order yield one synthetic effect | Pass |
| OP-06 | Lost lookup reply grants no write | Pass |
| OP-07 | Wrong ID/target/payload or incomplete receipt cannot establish success | Pass |
| OP-08 | Not-recorded reply to first write is not a lookup grant | Pass |
| OP-09 | Absent grant blocks further delivery and new intent | Pass |
| OP-10 | Grant becomes unavailable between lookup and replay; mock refuses write | Pass |
| OP-11 | Recorded rejection retains draft; corrected new action has new ID | Pass |
| OP-12 | Late or repeated callback cannot replace current outcome | Pass |
| OP-13 | Same key with changed target or payload does not create another entry | Pass |
| OP-14 | Separate explicit action with identical text is not falsely deduplicated | Pass |
| OP-15 | Lost rejection receipt remains uncertain until authoritative lookup | Pass |

The [browser test](../examples/rm-13/check-operation-browser.cjs) exercises three scenarios at 1,100 and 320 CSS pixels: commit with lost reply and consciously separate new intent; missing delivery with grant expiry and explicit identical replay; mismatched reply, failed lookup, no grant, definitive rejection and correction. Checks keyboard activation, disabled unsafe routes, retained text, target/action ID, confirmed list versus test oracle, focus, selected Chromium accessibility-tree semantics, absence of page JS exceptions and horizontal overflow at checkpoints. Reproduce using the [RM-10 test environment](../research/RM-10-FOLLOWUP-2026-12-26.md) and node examples/rm-13/check-operation-browser.cjs. Local browser executable absent; hosted tests separate.

**Hosted run:** On code commit [8420d70a](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/8420d70a2d8db37ea01a4b547cd60973eb6446c2), GitHub Actions [run 51960666951](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51960666951) succeeded. Job logs confirm 15/15 new model tests, 6/6 new browser scenario-width combinations (3 scenarios at 1,100 and 320 CSS px, Chromium 151.0.7922.34, Playwright 1.62.1) and 11/11 prior scripts (ten browser scripts and one model-test script); 13/13 total scripts (eleven browser scripts and two model-test scripts). Subsequent documentation does not change tested code or workflow.

Earlier targeted workflow extended for this exact branch and relevant files, no schedule or repository write permission. It executes prior prototype tests too. Synthetic technical assertions, not proof of successful real transactions, durable recovery, real assistive behavior, ergonomic benefit, user acceptance, external oversight or compliance.

**Structural verification:** 105 files, 39 Markdown pairs, 740 relative file references and 40 heading fragments (approximate anchor check); no missing targets or ID-set mismatch. Both backlogs retain all 74 original open checkboxes; Foundation and all prior HTML/JavaScript files byte-identical. Not a professional translation, semantic or external link check.

## RM-13.05 — Handover and acceptance

| Subpackage | Candidate acceptance |
|---|---|
| RM-13.01 | Describe unconfirmed-outcome problem, alternatives and trade-offs, separate effect from user intent. |
| RM-13.02 | Define explicit state/receipt and bounded replay contract with product boundary. |
| RM-13.03 | Deliver runnable synthetic model and UI with separate fault injection. |
| RM-13.04 | Reproducible model and browser tests with observed results and limits. |
| RM-13.05 | Bilingual handover, preserve original tasks/release status and clarify pending product-specific gates. |

**Candidate status:** All five bounded technical/documentary subpackages completed; owner review, durable service/actual product and assistive-technology tests still pending. For eventual product transfer, use [RM-11 review practice](REVIEW-EVIDENCE-PRACTICE.md): select an actual additive operation and isolated test database, simulate write-before-timeout and timeout-before-write, concurrent duplicate deliveries, crash between durable effect/receipt and expiry. Verify authorized receipt lookup, persisted data, exact intended payload, recovery after restart and no unintended repeated effect. Inspect native focus/text/scaling/actual speech, including loss of connectivity. Stop if outcome cannot be reconciled or service contract insufficient. Neither integration nor binding standard authorized. No new participant study, telemetry, personal data or independent validation; follow [ethics](../ethics/RESEARCH-ETHICS.md) for separate research.

Next concrete practical step: outstanding native Windows/assistive test with RM-11 procedure and RM-12/RM-13 cases in suitable isolated product environments. All original tasks open; RM-10 gates remain. Later RM numbers not assigned until concrete need exists.
