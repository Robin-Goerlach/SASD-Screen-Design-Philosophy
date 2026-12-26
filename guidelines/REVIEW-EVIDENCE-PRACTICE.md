# RM-11 candidate — practical design review and evidence handover

[Deutsch](REVIEW-EVIDENCE-PRACTICE.de.md) · [Short review template](../templates/SCREEN-DESIGN-REVIEW.md) · [RM-10 follow-up](../research/RM-10-FOLLOWUP-2026-12-26.md)

**Scope and status:** Proposed second-phase work package, 2026-12-26. The canonical roadmap previously ended at RM-10. Following the owner's instruction to continue with the next RM, this candidate converts the RM-10 follow-up priorities into a proportionate, reusable review procedure. It does not assert approval of a 1.0 release, normative standard, new research phase, product change or participant study. The short review remains valid and optional. This package is complete as a documentary candidate, not an empirically validated procedure.

## RM-11.01 — Select the appropriate review depth

Use existing product review/issue/PR records rather than creating duplicate paperwork. Record one concrete task and a baseline. Select only relevant criteria; identify exclusions with a reason.

| Depth | Trigger | Minimum useful evidence |
|---|---|---|
| A — lightweight | Small CLI or GUI change, low impact, easily reversible | Defined task, observed result, known limits, next action. For pure CLI only use relevant principles; do not require visual components. |
| B — workflow | New editor/navigation/filter, changed interaction or state, repeated user problem | Representative task and alternatives, correct record/scope, validation and recovery, keyboard, actual platform and visual constraints; real assistive technology where relevant. |
| C — higher consequence / research | Irreversible action, sensitive data, permission boundary, automation/adaptation, or empirical claim about people | Product risk review, appropriate domain and accessibility input, explicit authorization, suitable evidence and stop criteria. For people research apply the separate ethics process first. |

Depth is a recommendation based on consequence and uncertainty, not project size or a mandatory quality gate. Small tools can require depth C. If a concern is irrelevant, mark it not applicable with rationale; if applicable but not checked, mark it open.

## RM-11.02 — Make each evidence item interpretable

Use the existing short review for the actual review. When handing off a finding, append this minimal record only as needed:

| Field | What to record |
|---|---|
| Context | Product, immutable revision, platform/version, task, input mode, viewport/scaling/reader when relevant; baseline and comparison. |
| Criterion | Stable principle/pattern/task ID if applicable, expected observable outcome, including what would falsify it. |
| Method | Source inspection, static check, simulated interaction, actual technical runtime, manual native/assistive test, or separately authorized participant study; exact command or steps. |
| Outcome | Pass, fail, partial, blocked, not run, or not applicable; say what actually happened and attach reproducible evidence, including negative outcomes. |
| Limits | What method cannot establish; environment issues, uncertainty, missing coverage, sample and generalizability if relevant. |
| Disposition | Retain, targeted improvement, investigate, defer or reject; responsible product project, next action and closure evidence. |

The result attaches to the criterion, revision and method, not the entire product. Never infer a native or empirical pass from a browser/DOM assertion. A failure before executing a test is an environment block; a failed assertion is a failed criterion until investigated. Preserve an earlier failure even when corrected later, with both revisions and revised outcome. No percentage or aggregate score replaces unresolved consequential criteria.

## RM-11.03 — Review the full interaction, not the screen alone

Use a synthetic task with two similar objects when wrong identity could cause harm. Cover only applicable paths; record actual evidence independently per path.

| Path | Observable criterion |
|---|---|
| Enter | From normal route and relevant search/direct entry, selected context and object are clear. |
| Act | User can identify the intended next action and its scope; unrelated data or permissions are not changed. |
| Correct | Invalid input receives perceivable, actionable feedback; correctable values remain. |
| Leave and resume | State and context are retained or loss is explicitly explained; arrival focus and navigation are predictable. |
| Reverse or stop | Cancel, undo or recovery behaves as promised; no misleading claim of reversibility for irreversible actions. |
| Access | Real target platform, keyboard, scaling, contrast and applicable assistive technology; distinguish actual speech and focus from DOM/AX checks. |
| Change | Where asynchronous results can arrive out of order, latest intended context wins; stale response cannot target another record. |

Measure acceptance or subjective effort only with an appropriate, authorized method. Component counts, click counts or task time alone do not prove lower cognitive load. Do not prescribe dashboards, tabs or expanders absent a concrete task advantage.

## RM-11.04 — Evidence classification dry run

These are paper examples calibrated against the actual RM-10 records, not new runtime, product or participant tests. They check that the procedure distinguishes good, incomplete and adverse evidence.

| Case | Example input | Correct disposition |
|---|---|---|
| RC-01 | PIMS archive confirmation uses a cancel default and reversible state in source. | Positive source evidence only; practical criterion partial pending real catalog/identity test. |
| RC-02 | Browser executable absent; all launches fail before assertions. | Blocked environment, no functional verdict; host reproduction needed. |
| RC-03 | Eight scripts pass; RM-02 has a failed accessibility-related assertion. | Eight bounded runtime passes; failed assertion separately investigated; no overall pass and no real-reader claim. |
| RC-04 | A prototype has fewer controls but no real task comparison. | No demonstrated reduction in effort or improvement in acceptance; compare complete workflows. |
| RC-05 | PIMS source suggests stale asynchronous selection, not reproduced. | Risk hypothesis, reproduce on isolated test data; stop if identity mismatch; no confirmed bug or unauthorized fix. |
| RC-06 | Pure CLI utility has no graphical layout; keyboard-driven validation remains relevant. | Graphical layout not applicable with reason; applicable input/error/continuity paths still reviewed. |
| RC-07 | A person-facing comparison has no ethics approval. | Not run, stop and obtain separate decision; no camera/recording or participant recruitment. |
| RC-08 | New version or contradictory evidence after a prior pass. | Preserve historic result, add exact revision/method, reopen affected criterion, reassess scope. |

Paper dry-run result: all eight classifications distinguish method, outcome and follow-up without claiming a product-wide pass; open questions remain open. No external independent validation or study of procedure utility.

## RM-11.05 — Handover and maintenance

- Product project owns applicable design decisions, tests, safeguards and release. SHIS maintains the evidence convention, stable IDs, guidance and limitations. UI Toolkit owns shared control implementation only when authorized; a reusable pattern does not force a redesign.
- In the existing issue/PR/review include only the selected evidence records. Link exact SHIS and product revisions. When a claim changes, update both language versions, relevant evidence register/decision log and changelogs; retain old findings with dates and successor links.
- A maintainer designation and cadence remain owner decisions; proposed default is event-driven review when the workflow, platform, relevant evidence or claimed scope changes. No scheduled tasks or mandatory gate.
- Escalate unresolved identity, data-loss, access or consent risk to the responsible product owner before using affected functionality. Do not substitute source inspection for needed platform/research verification.
- Keep the Foundation 0.1 and original 74 tasks unchanged. D-32 remains proposed. No release 1.0 or obligation on Development Standard/RDS.

## Acceptance and next step

| Subpackage | Candidate acceptance |
|---|---|
| RM-11.01 | Three proportional depths, selection rules and exclusions documented. |
| RM-11.02 | Evidence record defines revision, method, outcome, limits and disposition without conflating evidence types. |
| RM-11.03 | Seven workflow paths include error, orientation, continuity, access and async identity. |
| RM-11.04 | Eight paper cases reviewed, including negative, blocked and not-applicable evidence. |
| RM-11.05 | Ownership boundary, bilingual maintenance and safe handover documented. |

All five documentary acceptance criteria addressed. Owner review of this proposed milestone and actual use in a native product review are still required before claiming that it works in practice. No original task closes automatically. The next individual practical step remains the RM-10 Windows/assistive-technology rehearsal; use this evidence convention for the handover. Define any subsequent RM only with an identified need and owner decision, not to bypass RM-10 gates.

**RM-12 addendum:** [Context integrity](CONTEXT-INTEGRITY.md) addresses RC-05 in a synthetic check (12/12 model tests, 6/6 browser walkthroughs). PIMS risk still not reproduced natively; no product-wide success or defect claimed.

**RM-18 addendum:** [transfer checklist](../templates/PRODUCT-TRANSFER-CHECKLIST.md) operationalizes this review across implementation, merge and release. Use the same evidence record, A/B/C depth and N findings. The [phase review](../decisions/RM-18-READINESS.md) contains synthetic technical evidence, not a completed product review; failed or missing evidence must remain visible.
