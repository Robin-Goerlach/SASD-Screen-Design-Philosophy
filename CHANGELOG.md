# Changelog

## Candidate — critical transfer review before PIMS remediation (2026-12-26)

- [Critical second review](decisions/PRODUCT-TRANSFER-CRITICAL-REVIEW-2026-12-26.md): 14 review concerns and minimal alternatives, qualified initial PIMS evidence, corrected malformed PIMS baseline links and distinguished engineering invariants from ergonomic benefit. No new PIMS test, production code change, RM, gate closure or normative decision.

## Candidate — first actual PIMS product-transfer review (2026-12-26)

- [PIMS transfer evidence](research/PIMS-PRODUCT-TRANSFER-2026-12-26.md): all 15 criteria; Windows 129/131, two reproduced failed context-integrity assertions, ambiguity after simulated commit failure. Positive SQLite/revision evidence retained. PIMS documentation PR and separate red diagnostic draft; no product corrections. G10-04 and other unresolved gates remain open, all 74 tasks unchanged; no release or normative adoption.

## Integrated — RM-18 (2026-12-26)

- PR #19 merged with ancestry preserved. [Merge and branch audit](decisions/RM-18-MERGE-REVIEW.md): 135/135 files verified, 119/119 non-browser tests rerun successfully, hosted 23/23 scripts confirmed at unchanged technical revision; 19 branches without unique commits. No deletion performed. No release or normative adoption.


## In progress — RM-18 closeout candidate (2026-12-26)

- [Readiness review](decisions/RM-18-READINESS.md) across both phases; cumulative ancestry #12–#18, reconciled contract boundaries, D-32 and open RM-10 gates preserved.
- [Product transfer checklist](templates/PRODUCT-TRANSFER-CHECKLIST.md) with 15 IDs, checks before implementation, merge and release, evidence status and platform boundaries.
- Reproduced RM-12 gap: new action possible after uncertain outcome. Add session-local target block and visible status, handle absent reply safely; no durable reconciliation invented. Ten cross-contract model and six structural tests; 23/23 scripts passed in hosted run, RM-12 now 8/8 browser walkthroughs. Workflow extended only by exact branch.
- All 74 original tasks open; no product change, participant research, normative approval, rename or 1.0.


## In progress — RM-17 candidate (2026-12-26)

- [Context-sensitive notification, warning and error management](guidelines/NOTICE-MANAGEMENT.md) as proposed follow-on milestone: information/warning/blocker state, distinct acknowledgement and resolution, scoped attention, revisions, explicit return and draft retention; 24/24 new model tests, 6/6 new browser walkthroughs and 19/19 prior check scripts passed.
- Extended existing targeted GitHub Actions workflow for exact RM-17 test branch; no schedule.
- No product change, participant research, normative approval or 1.0; all 74 original tasks open.

## In progress — RM-16 candidate (2026-12-26)

- [Controlled interruption and resumption of long-running jobs](guidelines/JOB-CONTROL.md) as proposed follow-on milestone: fixed job scope, confirmed progress, cooperative pause/cancel, retained partial effects, read-only reconciliation without automatic resumption; 20/20 new model tests, 6/6 new browser walkthroughs and 17/17 prior check scripts passed. Initial narrow-layout failure and correction documented.
- Extended existing targeted GitHub Actions workflow for exact RM-16 test branch; no schedule.
- No product change, participant research, normative approval or 1.0; all 74 original tasks open.

## In progress — RM-15 candidate (2026-12-26)

- [Safe reversal of confirmed actions](guidelines/ACTION-REVERSAL.md) as proposed follow-on milestone: receipt-bound single-target compensation with new revision and distinct command ID, conflict/rejection/uncertainty distinct; 16/16 new model tests, 6/6 new browser walkthroughs and 15/15 prior check scripts passed.
- Extended existing targeted GitHub Actions workflow for exact RM-15 test branch; no schedule.
- No product change, participant research, normative approval or 1.0; all 74 original tasks open.

## In progress — RM-14 candidate (2026-12-26)

- [Explicit selection scope and safe batch actions](guidelines/BATCH-SCOPE.md) as proposed follow-on milestone: fixed scope, cross-page selection, immutable target/revision list, per-target results and local unresolved-ID lock; 16/16 new model tests, 6/6 new browser walkthroughs and 13/13 prior check scripts passed.
- Extended existing targeted GitHub Actions workflow for exact RM-14 test branch; no schedule.
- No product change, participant research, normative approval or 1.0; all 74 original tasks open.

## In progress — RM-13 candidate (2026-12-26)

- [Unconfirmed operation outcome](guidelines/UNCERTAIN-OPERATION.md) as proposed follow-on milestone: receipt/replay contract, local note mock, shared model; 15/15 new model tests, 6/6 new browser walkthroughs and 11/11 prior scripts successful.
- Extended existing targeted GitHub Actions workflow for exact RM-13 test branch; no schedule.
- No product change, participant research, normative approval or 1.0; all 74 original tasks open.

## In progress — RM-12 candidate (2026-12-26)

- [Context integrity during asynchronous work](guidelines/CONTEXT-INTEGRITY.md) as proposed follow-on milestone: state contract, local catalog, shared model, 12/12 model tests, 6/6 new browser walkthroughs and 9/9 older scripts successful.
- Extended existing targeted GitHub Actions workflow for the exact RM-12 test branch; no schedule.
- No product change, participant research, normative approval or 1.0; all 74 original tasks open.

## In progress — RM-11 candidate (2026-12-26)

- [Practical design review and evidence handover](guidelines/REVIEW-EVIDENCE-PRACTICE.md) as proposed follow-on milestone; five documentary subpackages, three review depths, seven workflow paths and eight paper cases. No new binding requirement or empirical validation; RM-10 gates remain.

## In progress — RM-10 follow-up (2026-12-26)

- Integrated PR #11; eleven branch heads fully included in main, none deleted.
- [Follow-up](research/RM-10-FOLLOWUP-2026-12-26.md) with portable RM-02 regression, GitHub Actions runs (first 8/9, corrected 9/9), PIMS source review and pending practical/ethics/release criteria.
- No product change, participant research or 1.0 release; all 74 tasks remain open.

## Unreleased — RM-10 maturity review (2026-12-26)

- Added [RM-10.01 through RM-10.10 maturity review](decisions/RM-10-READINESS.md) with principle coverage, evidence and release assessment, prioritized follow-up, and proposed decision D-32.
- Prepared an integrated review candidate from main and open PRs #5–#10 without changing their branches or releasing 1.0; original 74 tasks remain open. Verified the restored RM-02 editor by SHA-256.
- Checked all eight test scripts for syntax; a new Chromium run was unavailable due to a missing browser executable. Historical technical evidence is not reported as new results.
- Registered four already-reviewed RM-08 sources as SRC-029–SRC-032 (not a fresh literature review); updated entry points and handover.

## Unreleased — RM-04

- Added [input validation](guidelines/INPUT-VALIDATION.md) with a mock form and browser checks for error recovery, draft preservation and save status.
- Added and browser-tested optional keyboard-accessible help and explicit adoption of a template value.
- Checked a visible save button and form-scoped keyboard shortcut using the same validation.

## Unreleased — RM-03 preparation

- Added a [design aid](guidelines/DASHBOARD-SCOPE.md) covering entry views and verifiable dashboard counts, with a synthetic case for filters and archive.
- Added [task-specific views](guidelines/TASK-VIEWS.md) with walkthrough cases for draft continuity, error recovery, return, access and separate tabs.
- Added a local mock interface and reproducible browser walkthrough for TV-1 to TV-5. All cases passed at 1,100 and 320 CSS pixels.
- Added a dashboard mock interface and reproducible browser walkthrough for counts, filters, archive and keyboard use. Six steps passed at 1,100 and 320 CSS pixels.

## Unreleased — RM-05

- Added [draft continuity across views](architecture/WORK-CONTINUITY.md) with review cases for record switches, revision conflicts, filters and restart.
- Tested revision conflicts, repeated concurrent changes and explicit reconciliation in a [mock interface](examples/rm-05/SASD-RM-05-Revisionskonflikt.html).
- Tested explicit draft checkpoints and recovery after restarting the browser.
- Simulated and tested seven window recovery scenarios after monitor or layout changes.
- Added the exact documented RM-02 mock editor to the repository.

## Unreleased — proposed 0.2 iteration

- Added selection criteria and examples for navigation, orientation, resumption and visibility on demand.
- Extended the voluntary screen design review and planned an exploratory desktop expander pilot.
- Reviewed sources on breadcrumbs, expanders and resumption and documented limits to transfer.
- Updated the backlog and decision register. Results from the planned pilot are pending.
- Reconciled the roadmap after both merges and documented the local mock editor’s [technical dry run](research/DESKTOP-EXPANDER-PILOT.md#technical-dry-run--2026-12-18). Manual browser and screen-reader checks are pending.

## Unreleased — RM-06

- Added the [evidence register and VAL-01 comparison draft](research/VALIDATION-EVIDENCE.md) and two form-validation sources.
- Added the A/B technical check of the first validation trigger as an HTML example and Playwright check.

## 0.1 — repository initialization and bilingual edition (2026-12-18)

- Imported the complete original 18-file Foundation snapshot and preserved the two earlier drafts and dated continuation prompt.
- Added complete English/German parallel editions, bilingual navigation, agent working instructions and a provenance record.
- Established the independent repository and documented the language convention. All original 74 backlog tasks remain open pending evidence.
- Kept 0.1 as a working draft; no product modification, normative change or experimental validation.
- Proposed a bilingual [roadmap](ROADMAP.md) through a possible 1.0, accounting for all 74 original tasks, separate conditional research paths, review criteria and open decisions; no task closed or new version released.

## 0.1 — Philosophical Foundation (2026-12-16, working draft)

- Consolidated the design discussion into thirteen philosophical principles and practical recommendations.
- Established orientation and next-step guidance, manageable complexity, acceptance, and long-term usability as key concerns.
- Preserved open questions in a stable-ID backlog and separate research briefs.
- Added presentation architecture considerations, provisional ethics guidelines, a source register, and lightweight review and experiment templates.
- No product changes, external validation, certification, or research-tool implementation are implied by this documentation baseline.

## Unreleased — RM-07

- Added and browser-tested [optional workspace density](guidelines/WORKSPACE-PREFERENCES.md) with independent preferences, preview, reset and migration.
- Added and browser-tested [optional per-workspace quick access](guidelines/WORKSPACE-PREFERENCES.md).
- Compared [standard and pinned keyboard paths](guidelines/WORKSPACE-PREFERENCES.md#keyboard-comparison-for-h-c09) and recorded a walkthrough for a later pilot.
- Distinguished the two review buttons by name and verified the quick-access heading, focus and status regions in Chromium.
- Completed the [RM-07 technical work package](guidelines/WORKSPACE-PREFERENCES.md#rm-07-work-package-outcome), fixed narrow-layout overflow at 200% root text size, and checked forced colors and partial storage failures.

## Unreleased — RM-08

- Completed the [design and evidence review](guidelines/ADAPTIVE-WORKSPACES.md), with a static fallback, manual precedence, three research summaries, ten paper test cases and a bounded comparison plan.

## Unreleased — RM-09

- Added the [candidate pattern catalog](guidelines/DESIGN-PATTERNS.md) and [product transfer review](guidelines/PRODUCT-TRANSFER.md). Reran eight browser scripts, verified the Development Standard desktop proposal and recorded its outstanding integration.
