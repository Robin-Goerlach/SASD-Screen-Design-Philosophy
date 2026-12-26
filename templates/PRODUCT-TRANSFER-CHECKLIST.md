# Product transfer checklist — RM-18 candidate

[Deutsch](PRODUCT-TRANSFER-CHECKLIST.de.md) · [Readiness and integration review](../decisions/RM-18-READINESS.md)

Use this alongside the existing [screen design review](SCREEN-DESIGN-REVIEW.md) and [RM-11 evidence practice](../guidelines/REVIEW-EVIDENCE-PRACTICE.md), not as a second mandatory quality gate. Choose a real task and the smallest proportionate review; preserve a good existing UI. These checks are proposed for an applicable product change; they do not amend any Approved standard.

## Review record (copy into the product PR)

- Product/revision, SDP revision, actual host/platform and task:
- Context, actors/permissions, data sensitivity, baseline and alternatives (including no change):
- Review depth A/B/C per RM-11, why; product owner, implementer, reviewer:
- Scenario, observed vs expected, result and evidence reference for each applicable ID:
- Evidence class D (documentary), T (synthetic technical), L (scoped literature), P (actual product), U (user empirical); attach N to negative/inconclusive results. Never infer P/U from T.
- Status per row: PASS (scope/revision and evidence), FAIL (defect + disposition), OPEN (missing evidence), N/A (reason, reviewer). Missing or untested is not N/A. No average score.
- Residual risk, stop criteria, rollback/recovery, owner decision, review date and follow-up:

## Before implementation: define the task and contract

| ID | Review question and acceptance evidence | Trace |
|---|---|---|
| TR-01 | Is there a real task or friction? Compare baseline and proposed alternative with same capability, task and data. Justify added components and review depth; no speculative redesign. | SDP-P01/P02/P04/P06; RM-02/RM-06 |
| TR-02 | Can the person identify the record, filter/scope, status, next step and way back? A row number, similar name or visible subset is not stable identity. Specify labels/counts and return route. | SDP-P03/P05; SDP-PAT-01; RM-03/RM-12/RM-14 |
| TR-03 | Specify ownership of domain data, draft/base revision, view state, operation identity, receipts and notice conditions. Permissions and revision/business checks belong to the service, not the presentation. Decide read generations, confirmed intent, stale/error behavior and pending navigation policy. | SDP-P07/P08/P10; SDP-PAT-04; RM-05/RM-12/RM-13 |
| TR-04 | Define authority for success, rejection, conflict and unknown outcome, durable reconciliation and explicit retry policy. Separate operation receipt from current record state, notice acknowledgement and progress. Define whether compensation is possible, its eligibility, revision and consequences. | SDP-P10/P12; SDP-PAT-03; RM-13–RM-17 |
| TR-05 | Preserve usable defaults, stable controls, visible keyboard paths and system accessibility; justify any adaptive preference or proposal. Define manual reset and fallback. Separate permission from expert/density settings. | SDP-P09/P10/P13; SDP-PAT-02/05; RM-07/RM-08 |
| TR-06 | Is observation necessary? Use synthetic data for technical review; define minimum data, scope and stop rules. Separate ethics approval from engineering; no covert tracking or personal scoring. Retain the absence of independent external oversight. | SDP-P11/P12; [ethics](../ethics/RESEARCH-ETHICS.md) |

## Before merge: exercise the implementation, including failures

| ID | Acceptance evidence for applicable behavior | Trace |
|---|---|---|
| TR-07 | Test keyboard and focus, visible labels/status (not color alone), correctable errors even in collapsed areas, standard and optional command paths; preserve draft and do not overwrite concurrent changes. Test narrow/enlarged layout and system colors as applicable. | SDP-PAT-02/03/04; RM-02/RM-04/RM-05/RM-07 |
| TR-08 | With two similarly named records, reorder reads incl. errors; change filters/selection before confirmation and navigate during pending operation if allowed. Verify ID/revision binding, no stale result or wrong-target mutation. Test reload after lost-before and lost-after responses; unresolved targets remain blocked while independent work is safe. | SDP-PAT-01/04; RM-12/RM-13; INT-01–04 |
| TR-09 | For batch use, verify exact selected IDs/revisions across pages, explicit confirmation, stale scope/preview, non-selected records unchanged; exercise mixed confirmed/rejected/conflict/unknown results. A fresh snapshot cannot settle unknown. No blind retry or reversal of unknown effects. | RM-14/RM-15; INT-05 |
| TR-10 | Verify deliberate same-intent replay only if independently supported by service; otherwise fail closed. Verify explicit compensation only with original matching receipt, current eligibility and revision. New effect/receipt, not deletion of history; check competing edit. | RM-13/RM-15; INT-06/07/09 |
| TR-11 | For jobs, test immutable manifest, pause/cancel at safe boundary, distinct confirmed/success/rejected/not-run/unknown counts, lost result and explicit reconciliation/resume; canceled is not undone. For notices check severity/context, deduplication, notice version, source/target, stale clear/ack and recovery. Clearing/acknowledging a notice must not settle a domain operation. | RM-16/RM-17; INT-07–10 |
| TR-12 | Verify actual service boundaries: permissions denied, concurrent revisions, transport loss, process restart, duplicate submission, journal durability/retention, atomicity or explicit partial effects (as relevant). No cross-fixture mock IDs or in-process object identity as production authorization. Record independent read of authoritative state, receipt and audit linkage; protect test data. | RM-05/RM-12–RM-17; evidence P needed |

## Before release: assess actual platform and ownership

| ID | Acceptance evidence | Trace |
|---|---|---|
| TR-13 | In actual supported host, manually rehearse keyboard-only and real assistive technology (e.g. Windows NVDA with actual desktop application); record versions, steps, speech/focus, expected vs actual. On web also test responsive reflow and semantic behavior; native separately test window/scale/dialog and shortcut conflicts if relevant. CLI only: text/status/exit codes/recovery and actual terminal/assistive behavior; do not impose GUI widgets. | RM-04/RM-05/RM-07; G10-04 |
| TR-14 | Examine discovery, correction, return and resumption effort, along with acceptance, setup cost and unintended burden. A DOM snapshot or fewer clicks alone does not demonstrate benefit. Record N results and use a separately authorized method for any U claim. | H-C01–H-C09; RM-06/RM-08; G10-03/05 |
| TR-15 | Record actual product evidence, gaps, exceptions and reviewer/owner decision. Fix wrong-target mutation, inaccessible required action or false success before recommending adoption in that scope; unresolved critical risk stops the candidate. Keep a reproducible regression and maintenance owner. Escalate proposed shared component only with >1 credible consumer. Apply the product's actual release gates; SDP 1.0 separately requires G10-01–07. | RM-09/RM-10/RM-11/RM-18; G10-06/07 |

## Minimal worked example (paper only)

A single-record local editor: A/B/C depth chosen according to actual write risk (at least consider B for persistence). TR-01–04, TR-06–08, TR-12–15 applicable; TR-05 applies at least to accessible defaults; TR-09 and job-specific part of TR-11 N/A only if no batch/jobs; notice portion and reversal TR-10 reviewed if applicable. Two fictional records, stale revision, lost receipt, keyboard path. Record expected safe behavior but leave actual status OPEN until tested. No product, adoption or participant result claimed. For a CLI-only tool consider the same state and outcome rules without screen widgets.

Next: [product transfer priorities](../guidelines/PRODUCT-TRANSFER.md); return the completed record to the product PR and cite its revision in SDP only if approved.


**Review-note (2026-12-26, proposal):** [critical second review](../decisions/PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.md) identifies compound-row and proportionality ambiguities. Keep this checklist candidate and original evidence; consider the proposed split of evidence outcomes and risk-based application before product remediation. No new mandatory gate.
