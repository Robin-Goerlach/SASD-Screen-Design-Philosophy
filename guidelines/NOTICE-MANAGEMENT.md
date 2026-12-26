# RM-17 candidate — context-sensitive notification, warning and error management

[Deutsch](NOTICE-MANAGEMENT.de.md) · [RM-12 context integrity](CONTEXT-INTEGRITY.md) · [RM-13 uncertain outcome](UNCERTAIN-OPERATION.md) · [RM-16 job control](JOB-CONTROL.md) · [RM-11 evidence practice](REVIEW-EVIDENCE-PRACTICE.md)

**Scope (2026-12-26):** Proposed second-phase candidate following RM-16, not previously assigned in the roadmap. SDP-020, SDP-021, SDP-024, SDP-025, SDP-026, SDP-027 and SDP-028 motivate helpful feedback, orientation, cognitive relief and recovery. Complements SDP-P01, SDP-P03, SDP-P04, SDP-P05, SDP-P08, SDP-P10, SDP-P12, SDP-PAT-02 and SDP-PAT-03. Local synthetic two-project workspace and fixed catalog of four conditions, not a PIMS change. No binding notification policy, product integration, actual authorization or 1.0; Foundation 0.1 and D-32 unchanged. All 74 original tasks remain open.

## RM-17.01 — Problem, alternatives and presentation choice

A message can confirm a result, warn about a condition or identify a prerequisite that prevents a particular action. Importance, immediacy, scope, acknowledgement and actual resolution are different properties. Repeated pop-ups consume attention; disappearing or merely acknowledged blockers may falsely suggest that work is safe. A warning must not be made blocking just because it is visually conspicuous.

| Alternative | Benefit | Limitation |
|---|---|---|
| Inline confirmation/validation at the relevant object | Low context-switching cost and direct correction route | Cross-context issues can be missed; keep a summary if needed |
| Transient toast | Low space cost for redundant nonessential information | Timeout, accessibility and missed-information risk; never sole route for critical state |
| Persistent overview with scoped inline state (candidate) | Stable route to current conditions, inspect later without closing a task | Extra list and navigation; distinguish active, deferred, cleared and unseen |
| Modal decision | Appropriate when an immediate explicit decision is essential and no safe default exists | Focus interruption, action confusion, blocking unrelated work; not automatic default for every error |
| Global notification feed/log | Cross-task traceability | Volume, privacy, technical jargon and retention; not equivalent to current actionable state |

Choose the least disruptive presentation that still makes the consequence and meaningful next step perceivable. Distinguish a condition requiring action before proceeding from a decision dialog requesting a consequential choice. Do not equate dismissal, acknowledgement, time elapsed or navigation with approval, correction or permission. Avoid arbitrary thresholds, fake deadlines and color-only distinctions. A toast, audible signal or assertive announcement is not sufficient as the only feedback. Use task- and risk-specific decisions; no universal severity thresholds or mandatory notification center. No measured reduction of workload or proof of acceptance.

## RM-17.02 — Candidate notification and attention contract

The mock has an allowlisted condition key, exact synthetic source and target, positive monotonically increasing revision, level and active/cleared state. Each key represents one condition across updates, not an unrestricted event log. A source may authoritatively clear or change level with a later matching revision. An acknowledged condition is still active; an unresolved condition may block only its scoped operation. Only accepted source state informs this mock gate, not user's presentation flags.

| Level | Default presentation | Gate and interaction |
|---|---|---|
| Information | Routine/polite announcement for new material state; unseen active info in attention overview | Nonblocking; acknowledge to remove from attention, retain last state in full overview |
| Warning | Persistent attention list and scope; routine/polite announcement | Advisory in this specific mock, nonblocking; explicit defer possible, not a resolution |
| Blocker | Persistent prominence, exact affected project, reason and next step | Affected sample action unavailable independently of acknowledgement; no defer; new material active blocker in current project uses assertive channel, unrelated project uses polite channel, remains visible globally |
| Cleared | Latest full overview, routine/polite announcement of material change | Condition no longer blocks; other blockers still apply. Does not prove a specific action succeeded |

| Transition | Contract |
|---|---|
| Initial or newer material state (level/state changed) | Replace condition's latest state, reset acknowledgement/deferred flags; deliver one candidate announcement. Escalation overrides deferral, recurrence after clear also restores attention. |
| Duplicate, same revision conflicting payload, older revision | Reject; retain accepted state and flags. No new announcement, no inferred resolution. |
| Newer revision with same level/state | Update revision silently, keep flags; only safe in this mock because meaning is entirely encoded by fixed key/level/state. |
| Acknowledge | Explicit exact key+observed revision; set seen only. Unseen count is not open-condition count; cannot unlock action. |
| Defer/restore | Only active warning can be deferred; remain in outstanding warning/deferred count and full overview. Restore explicitly, no timed expiry; material update resets deferral. |
| Source clear or downgrade | Accept only valid newer matching key/source/target/level/state. A clear-first revision is retained so a late active event cannot resurrect it. Other conditions unchanged. |
| Context route | Explicitly open exact affected project, preserve per-project local draft; no inferred approval, acknowledgement, retry or resolution. |
| Render | Current and global scope labelled; critical and advisory statuses in text; retain focus in unrelated draft; predictable focus destination if focused control disappears or disables. |

**Production boundary:** The fixed in-memory source/catalog is a test harness, not authenticated origin or authorization. The sample gate does not establish that an operation is authorized or safe; production services must independently validate permissions, prerequisites, revisions and outcomes. Rejecting invalid/conflicting events retains the last accepted state in this prototype; a real service must identify stale/missing/contradictory status and reconcile or enter a risk-appropriate safe state; absence of a notice never proves safety. Real event identity, generation/reset, delivery ordering, durable state, retry and deduplication semantics, permission changes, audit/retention, sensitive message content, recovery after disconnect/restart and dispatch throttling need a verified contract. A changed consequence/reason/deadline can be material even with unchanged severity; product subsystems must define richer change detection and recurrence/episode identity. This mock does not implement a general history, timed snooze, notification delivery guarantee, OS notifications, user behavior learning, automatic modal dialog, production action or persistence across reload. Last-announcement text is not the authoritative ongoing status; current counts and rows are. Unrelated notices may need urgent escalation for real safety-critical tasks; contextual channel choice here is narrowly illustrative, not a safety standard.

## RM-17.03 — Local synthetic prototype

Download [German HTML](../examples/rm-17/SASD-RM-17-Meldungsmanagement.html) and [shared model](../examples/rm-17/notice-model.js) into the same local directory. Two synthetic project IDs, fixed conditions for export confirmation, synchronization and save conflict. Explicit global attention/full-overview switch, separate open blocker, advisory, deferred and unseen counts. Informational/cleared latest states remain accessible in full overview; no auto-expiry. Exact context route, local draft, scoped simulated gate. Native buttons/labels, textual status and distinct polite/status and assertive/alert regions; no automatic dialog or unsolicited navigation. Separate test control creates source events, changes level/state/revision, repeats or sends stale deliveries. No personal data, recording or measurement. Accessibility semantics and focus are checked technically, not independently validated by actual assistive output.

## RM-17.04 — Evidence and reproduction

Execute from repository root with Node.js:

```bash
node --test examples/rm-17/check-notice-model.cjs
```

Local Node.js 24.24.0: 24/24 named tests passed.

| Case | Expected observation | Local result |
|---|---|---|
| NT-01 | Empty state, exact known targets | Pass |
| NT-02 | New information polite, nonblocking | Pass |
| NT-03 | Warning visible, nonblocking | Pass |
| NT-04 | Blocker scoped to affected target | Pass |
| NT-05 | Acknowledged info leaves attention, retained in overview | Pass |
| NT-06 | Acknowledged warning stays open | Pass |
| NT-07 | Acknowledged blocker remains prominent and blocks; no defer | Pass |
| NT-08 | Deferred warning remains in counters/overview, no implied acknowledgement | Pass |
| NT-09 | Explicit restore returns warning to attention | Pass |
| NT-10 | Exact duplicate ignored, presentation flags retained | Pass |
| NT-11 | Newer unchanged condition silent, preserves flags | Pass |
| NT-12 | Escalation resets flags and blocks scoped action | Pass |
| NT-13 | Older clear and same-revision conflict cannot unblock | Pass |
| NT-14 | Matching clear only removes that blocker | Pass |
| NT-15 | Invalid identity/revision/level/state rejected | Pass |
| NT-16 | Clear-first tombstone prevents late activation | Pass |
| NT-17 | Recurrence restores attention and flags | Pass |
| NT-18 | Old UI acknowledgement/defer cannot hide escalation | Pass |
| NT-19 | Info and cleared conditions cannot be deferred | Pass |
| NT-20 | Distinct conditions/targets remain separate; blocker first | Pass |
| NT-21 | Immutable view; clear resets deferral | Pass |
| NT-22 | Matched downgrade releases blocker, warning remains | Pass |
| NT-23 | Current blocker assertive, unrelated blocker polite but visible | Pass |
| NT-24 | Repeated unchanged condition silent regardless of context | Pass |

[Browser checks](../examples/rm-17/check-notice-browser.cjs) cover three scenarios at 1,100 and 320 CSS px: acknowledgement/deferral/full overview and unrelated blocker; escalation with no unrelated-draft focus loss and correct context route; matching clear, stale notice and recurrence. Check keyboard activation, focus recovery, draft preservation, action enablement, source revision/state/counters, separate status/alert roles and live text routing, absence of JS exceptions and horizontal overflow at initial, final and selected intermediate checkpoints. Reproduce in the [RM-10 isolated test environment](../research/RM-10-FOLLOWUP-2026-12-26.md). Hosted evidence: [GitHub Actions 51980234547](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/actions/runs/51980234547) completed successfully for [technical commit 852e666](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/852e666a3afd1ad78f6b7d05d634664b852a2370); 24/24 new model tests, 6/6 new browser walkthroughs and 19/19 prior check scripts passed. Total 21/21 scripts (15 browser, 6 model check scripts). Playwright 1.62.1, Chromium 151.0.7922.34. No native Windows/assistive evidence.

The existing targeted workflow is extended for this exact branch and files; no schedule or repository write permission. Synthetic technical assertions do not prove actual assistive speech, notification delivery, real authorization, trust or cognitive load improvement.

**Structural check:** 129 files, 43 EN/DE Markdown pairs, 906 local references including 40 checked Markdown anchors; no missing targets or differing checked ID sets. New HTML 21 static IDs and nine label/reference targets without duplicate or missing IDs. All 74 original checkboxes per language and all previous prototype/test files unchanged against RM-16; no files deleted.

## RM-17.05 — Handover and acceptance

| Subpackage | Candidate acceptance |
|---|---|
| RM-17.01 | Compare alternatives; distinguish information, warnings, blockers and explicit decisions. |
| RM-17.02 | Define exact condition identity, scope, revision, acknowledgement, defer/clear and contextual presentation. |
| RM-17.03 | Deliver runnable synthetic model and UI with isolated source control. |
| RM-17.04 | Run reproducible tests, document results and limits. |
| RM-17.05 | Bilingual handover, preserve backlog and release gates. |

RM-17.01–RM-17.05 technically and documentarily completed; owner review and actual product/service/assistive rehearsal pending.

For later isolated product review use [RM-11 practice](REVIEW-EVIDENCE-PRACTICE.md): select a legitimate routine confirmation, advisory and real blocker; verify meaning, scope and trustworthy source, changed consequences and competing conditions, stale/missing events, reconnect, actual keyboard and spoken feedback, and whether the user can locate and correct the condition without losing work. Test burden of repeated/urgent alerts and unnecessary interruptions in separately authorized comparison before claiming benefit. No participant research, telemetry or independent validation; [ethics](../ethics/RESEARCH-ETHICS.md) applies to separate human research. Existing RM-10 gates remain. Next practical step: outstanding native Windows/assistive rehearsal and actual product tests in isolation. RM-18 not yet defined.
