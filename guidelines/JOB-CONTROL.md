# RM-16 candidate — controlled interruption and resumption of long-running jobs

[Deutsch](JOB-CONTROL.de.md) · [RM-13 uncertain outcome](UNCERTAIN-OPERATION.md) · [RM-14 selection scope](BATCH-SCOPE.md) · [RM-15 action reversal](ACTION-REVERSAL.md) · [RM-11 evidence practice](REVIEW-EVIDENCE-PRACTICE.md)

**Scope (2026-12-26):** Proposed second-phase candidate following RM-15, not previously assigned in the roadmap. SDP-024, SDP-025, SDP-026, SDP-027 and SDP-028 motivate orientation, progress and user control during longer processing. Complements SDP-P01, SDP-P03, SDP-P04, SDP-P07, SDP-P08, SDP-P10, SDP-P12, SDP-PAT-03 and SDP-PAT-04. Synthetic single-job document indexing, with a fixed set of five document identities and independently confirmed units. No product integration, actual processing service, new normative requirement or 1.0; Foundation 0.1 and D-32 unchanged. All 74 original tasks remain open.

## RM-16.01 — Problem, alternatives and progress semantics

A process may take seconds or hours. A spinner cannot reveal whether work is proceeding, paused, awaiting an answer or finished. A button labelled Cancel cannot promise all side effects are rolled back; a request to pause cannot stop a non-interruptible unit halfway through. A display of 100% processing does not prove that every unit succeeded.

| Alternative | Benefit | Limitation |
|---|---|---|
| Blocking operation with status | Appropriate for brief, indivisible operations | Displaces work and may make a slow or stalled operation appear frozen |
| Background job with stable identity and accessible status | Allows other tasks | Job lifetime, notifications, permissions and safe return need a real service contract |
| Immediate cancellation/rollback | Appropriate only for a proven cancellable or transactional operation | Cannot promise rollback of irreversible or already confirmed effects |
| Cooperative pause/cancel at safe unit boundaries (candidate) | Retains confirmed partial results, allows explicit continuation | The current unit may still finish; design boundaries, prerequisites and recovery |
| No pause, only safe status/check and eventual outcome | Suitable when interruption is unsafe | User must understand the restriction and have a meaningful escalation path |

The mock uses cooperative boundary semantics and a fixed denominator. Show **confirmed terminal units / exact fixed target count**, including separate success and rejection counts, the active or unresolved identity, and waiting/not-run counts. Never interpret this progress as a success rate. If the denominator is unknown or changes, show an honestly indeterminate indicator and meaningful counts/phases, not fabricated percentages or ETA. This candidate intentionally does not implement dynamic denominators or duration estimates. For a real background job, closing a view, losing connection and pausing processing must be distinct; leaving a view must not silently cancel or claim persistence. No human-research claim of improved productivity, lower burden or trust.

## RM-16.02 — Candidate state, command and receipt contract

One immutable job ID, fixed manifest, monotonically distinct step/lookup identities within the synthetic session. One active step at a time; each target gets at most one confirmed terminal result. Start is explicit, never implicit on view opening. Step scheduling is a manual test harness; no real timer, worker, network or file indexing.

| State/transition | Observable contract |
|---|---|
| Ready | No job started; exact target list; explicit Start. |
| Running | At most one in-flight step. Show its target and step ID; dispatch, elapsed time or local effect alone do not count as confirmed progress. |
| Pause requested | If no step is active, pause at once; otherwise prevent new dispatch and await a definitive step receipt. No Resume until paused. |
| Paused | No new processing; retain identity, exact manifest and confirmed results; Resume continues the same job from first unprocessed target, not from scratch. |
| Cancel requested | Explain partial effects will remain. Explicit confirmation; if no step active, cancel now, otherwise wait for definitive step receipt. Cancel can supersede an outstanding pause; it cannot undo the current work. |
| Canceled | Confirmed results retained, remaining untouched targets marked not run. No further dispatch, resume or restart in this single-job mock. |
| Uncertain/blocked | Missing, wrong or malformed receipt does not establish success or rejection; exclude from confirmed progress. Stop new dispatch; preserve uncertain target and stop intent. Cancel request during uncertainty is recorded but not confirmed. |
| Status lookup | Explicit read-only query bound to the unresolved step and unique lookup identity. Missing, mismatched or absent journal reply keeps blocked. Valid matching receipt settles step; if more work remains, pause by default or fulfill previously requested cancel. No automatic replay, restart or resumption. |
| Completed | All five steps have confirmed terminal results. Success and rejection remain separate; if final unit completed while stop was requested, completion wins because nothing remains to stop. No false all-success label. |

Check step receipt against job, step, target and enumerated terminal result; an old callback cannot settle a new step. Separate simulation service journal and observable result model; oracle is not a receipt. A missing journal entry does not prove no effect. If authority cannot establish the outcome, leave blocked, use identifiers for authorized reconciliation and do not repeat or start affected work. See RM-13 for limitations of explicit replay contracts and RM-15 for compensation as separate domain action, not cancellation.

**Production boundary:** This single-threaded, in-memory simulator does not prove durable job lifecycle, real concurrency, authorization, transactional checkpoints, distributed deduplication, exactly-once processing, cancellation safety, reboot recovery or job continuation after closing the page. A real service must implement stable authorized identity and manifest, durable status/receipt/checkpoint, independent prerequisites and permission checks at each unit/resume, safe scheduling and cancellation acknowledgements, explicit retry semantics, expiry, failure recovery and responsible escalation. If the unit is not atomically interruptible, disclose the boundary; if stopping is impossible, do not claim it. If work runs outside the client, the server must report authoritative status even when client disconnects. The mock's cancellation preview temporarily disables other manually driven controls; this is not a production worker freeze. No multi-job scheduler, concurrent units, timing simulation, background invocation, close/reopen persistence or automatic restart. A failed/rejected unit is synthetically definitive and independent of later units; real dependencies may require halting instead.

## RM-16.03 — Local synthetic prototype

Download [German HTML](../examples/rm-16/SASD-RM-16-Auftragssteuerung.html) and [shared model](../examples/rm-16/job-model.js) into the same local directory. Five synthetic document IDs; progress bar explicitly labelled as confirmed completed units including rejections, alongside textual counts and per-target results. Pause, resume, explicit cancel confirmation with safe default focus, visible pending/blocked states and separate test harness. Native controls, focus destination and text status (no color-only semantics), responsive layout. Harness chooses normal/rejected/lost-before/lost-after/wrong-target reply and independent lookup response. Oracle shows simulated effects separately, never presented as definitive business confirmation. No personal data, recording or timing measurement.

## RM-16.04 — Evidence and reproduction

Execute from repository root with Node.js:

```bash
node --test examples/rm-16/check-job-model.cjs
```

Local Node.js 24.24.0: 20/20 tests passed.

| Case | Expected observation | Local result |
|---|---|---|
| JB-01 | Single immutable job and manifest, no implicit start | Pass |
| JB-02 | Dispatch/effect before receipt not confirmed progress | Pass |
| JB-03 | Fixed denominator and separate success/rejection counts | Pass |
| JB-04 | Pause at boundary without processing | Pass |
| JB-05 | Pause request waits for current receipt | Pass |
| JB-06 | Resume same job with next exact unprocessed target | Pass |
| JB-07 | Cancel at boundary retains results and marks untouched units | Pass |
| JB-08 | Pending cancellation waits, no rollback | Pass |
| JB-09 | Cancel supersedes pause; no premature resume | Pass |
| JB-10 | Canceled paused job cannot restart or resume | Pass |
| JB-11 | Last completed unit takes precedence over late stop, rejection visible | Pass |
| JB-12 | Lost reply after effect blocks progress and further dispatch | Pass |
| JB-13 | Matching lookup establishes outcome, no automatic resume | Pass |
| JB-14 | Missing delivery/journal remains unresolved, no replay | Pass |
| JB-15 | Cancel during uncertainty waits for matching lookup | Pass |
| JB-16 | Lost or stale lookup cannot settle new lookup | Pass |
| JB-17 | Late step callback cannot count twice or affect current step | Pass |
| JB-18 | Cloned command rejected; duplicate mock dispatch/callback no second effect | Pass |
| JB-19 | Pause intent retained during uncertainty and lookup | Pass |
| JB-20 | Malformed receipt not success; ordinary completion all confirmed | Pass |

[Browser checks](../examples/rm-16/check-job-browser.cjs) exercise three scenarios at 1,100 and 320 CSS px: pause boundary/resume/completion with rejection; cancel preview/pending stop/retained outcomes; uncertain replies/lookup/delayed cancellation. Check keyboard activation, focus on safe cancellation decision and status heading, disabled unsafe paths, explicit progress values, target/state/count text, status role, absence of JS exceptions and horizontal overflow at initial, final and selected intermediate checkpoints. Reproduce in the [RM-10 isolated test environment](../research/RM-10-FOLLOWUP-2026-12-26.md).

**Initial hosted run (negative finding):** [Run 51976238813](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51976238813) on [commit 2ea7403](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/2ea7403a45962d0c45b3c3a532a9485173eba4b2) failed on horizontal overflow of the new mock at 320 CSS px after the first narrow scenario. Three wide scenarios, all 20 model tests and 17 prior scripts passed; the remaining narrow browser run was not executed. Flexible control groups received bounded wrapper/select widths and wrapping buttons and text; overflow checks expanded to initial, final and selected intermediate states with width/offending-element diagnostics. Domain model and model tests unchanged.

**Corrected hosted run:** [GitHub Actions 51976557095](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51976557095) completed successfully for [corrected technical commit ee82e95](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/ee82e9582919b244c47958d832d2699631a76aa0); 20/20 new model tests, 6/6 new browser walkthroughs and 17/17 prior check scripts passed. Total 19/19 scripts (14 browser, 5 model check scripts). Playwright 1.62.1, Chromium 151.0.7922.34. No native Windows/assistive evidence.

The existing targeted workflow is extended for this exact branch and files; no schedule or repository write permission. Synthetic technical assertions do not prove real service correctness, actual assistive speech, usability or speed.

**Structural check:** 123 files, 42 EN/DE Markdown pairs, 864 local references including 40 checked Markdown anchors; no missing targets or differing checked ID sets. New HTML 24 static IDs and six label/reference targets without duplicate or missing IDs. All 74 original checkboxes per language and all previous prototype/test files unchanged against RM-15; no files deleted.

## RM-16.05 — Handover and acceptance

| Subpackage | Candidate acceptance |
|---|---|
| RM-16.01 | Compare alternatives; distinguish progress, confirmed outcome, pause, cancel and rollback. |
| RM-16.02 | Define immutable identity/manifest, cooperative boundaries, uncertainty and status contract. |
| RM-16.03 | Deliver runnable synthetic model and UI with isolated manually controlled steps and receipts. |
| RM-16.04 | Run reproducible tests; document actual results and limits. |
| RM-16.05 | Bilingual handover, preserve existing status, tasks and gates. |

RM-16.01–RM-16.05 technically and documentarily completed; owner review and actual product/service/assistive rehearsal pending.

For later isolated product review use [RM-11 practice](REVIEW-EVIDENCE-PRACTICE.md). Select a legitimate long-running task; define safe boundaries and per-unit side effects. Include delayed step/stop acknowledgements, rejection/unknown, connection loss, crash between effect and checkpoint, authorized resume after restart, changed permission/manifest, actual worker shutdown and competing jobs, real keyboard/focus and spoken feedback. Do not start affected work if outcome cannot be established. No participant research, telemetry or independent validation; [ethics](../ethics/RESEARCH-ETHICS.md) applies to separate human research. Existing RM-10 gates remain. Next practical step: outstanding native Windows/assistive rehearsal and authorized service tests under isolation. RM-17–RM-18 not yet defined.

**RM-17 addendum:** [Context-sensitive notification, warning and error management](NOTICE-MANAGEMENT.md) separates notification/acknowledgement state from actual job outcome and gate scope. 24/24 new model tests, 6/6 new browser walkthroughs and 19/19 prior check scripts passed. No inference of success, replay or authorization from a message or acknowledgement alone.
