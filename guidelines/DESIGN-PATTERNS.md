# Candidate design patterns — RM-09

[Deutsch](DESIGN-PATTERNS.de.md) · [Product transfer and maintenance](PRODUCT-TRANSFER.md)

Use these candidates in a design review when there is a concrete task or friction. A small tool may need a single screen and one error path. A complex workspace may need separate views and recoverable edit sessions. Keep the existing design when it already meets the task. The first revision of each candidate is dated 2026-12-22. “Browser example” means observed behavior in a synthetic HTML workflow. “Design candidate” means that the proposed behavior still requires implementation or comparison. Neither label grants an adoption or release decision.

## SDP-PAT-01 — Show scope and preserve the way back

- **Context and problem.** A list, search or dashboard opens a record. A filtered subset can look complete, and returning from the editor can disrupt orientation.
- **Trade-off and alternatives.** Identify current scope and state, provide a visible way to broaden it and return to it after editing. A small single-purpose tool may need just a descriptive title and result count. A complex workspace may benefit from a named view, filter and count. Decide whether an explicit parent path adds information beyond the task title.
- **Example and counterexample.** Show “Active · 4 of 12”, offer access to the archive, and explain if a saved item leaves the active filter. A dashboard tile that silently excludes older records or a breadcrumb that acts like browser history gives misleading cues.
- **Accessibility and architecture.** State the filter and counts in text and keep a keyboard route to all records. Restore focus to a visible return target. Let the list own filter, sort and return state. Record identity and access stay with the domain layer.
- **Evidence and revision.** Browser examples [dashboard](DASHBOARD-SCOPE.md) and [task views](TASK-VIEWS.md) (RM-03, H-C03, H-C05). Technical checks cover scope, archive, working context and return. Lookup effort and discovery of excluded items in a product remain open. Keep counts and filters visible if using only a compact summary.

## SDP-PAT-02 — Disclose secondary details while preserving recovery

- **Context and problem.** A screen carries basic task controls plus diagnostics, optional fields or occasional details. Showing everything can crowd routine work. Collapsing details adds a discovery and navigation step.
- **Trade-off and alternatives.** Keep often-needed or time-critical information visible. Consider a labelled disclosure for optional detail. Prefer visible details when several values must be compared or errors would be hidden. A tab or inspector is a candidate when the secondary information has its own meaningful task.
- **Example and counterexample.** A duration error opens its collapsed detail and leads to the field. A collapsed group hiding an invalid required field with neither text nor recovery route prevents correction.
- **Accessibility and architecture.** Use a named, keyboard-operable control with exposed expanded state and a predictable focus route. Retain the draft independently of the visible group. Let validation identify the target independently of the disclosure widget.
- **Evidence and revision.** The [RM-02 protocol and technical walkthrough](../research/DESKTOP-EXPANDER-PILOT.md) and [RM-04 validation example](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/blob/9fc1c803d085bdf1746a48198b1da0ee42f236b8/guidelines/INPUT-VALIDATION.md) exercise recovery in browser examples (H-C01, H-C06). Compare always visible and collapsed details in the actual work context before claiming lower effort.

## SDP-PAT-03 — Make correction possible and save state explicit

- **Context and problem.** People enter data whose validity can depend on several fields. Early feedback can interrupt unfinished input. Waiting too long can postpone useful correction.
- **Trade-off and alternatives.** Put required status and useful constraints by the field. Choose the first feedback point for the task. Use submit as the reference when partial input is expected. Compare earlier feedback when a completed input is clearly invalid and immediately correctable. Recheck a field with a known error during correction. Keep help and template suggestions optional and their adoption explicit.
- **Example and counterexample.** A rejected save retains all values and links from textual errors to fields. Successful save has a distinct status. Turning a field red while a person is entering the first digit, silently replacing it with a suggestion or clearing the form on failure undermines recovery.
- **Accessibility and architecture.** Pair inline text with a focusable summary when errors span several fields. Expose status across input methods. Keep a visible submit command. A shortcut uses the same operation and preserves multiline entry. Authoritative validation and persistence stay in the domain or service layer.
- **Evidence and revision.** [RM-04 guidance and browser example](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/blob/9fc1c803d085bdf1746a48198b1da0ee42f236b8/guidelines/INPUT-VALIDATION.md) and the [RM-06 timing comparison](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/blob/f202c4a44212ec0555f88fbc5aab2ebcb7d1499c/research/VALIDATION-EVIDENCE.md) distinguish behavior from the open timing question H-C06. A technical change in when the message appears does not establish a usability advantage.

## SDP-PAT-04 — Keep drafts attached to records across views

- **Context and problem.** A record can be opened from several views or updated while an edit is pending. A single-record utility has fewer concurrent cases than an editor with tabs or windows.
- **Trade-off and alternatives.** Start with one editor if people work sequentially. Introduce another host when comparison or parallel work requires it. Use a leave decision for an ephemeral edit. Consider recovery on restart when losing work has a demonstrable cost and retained data can be handled appropriately.
- **Example and counterexample.** If the stored revision changes, preserve both the current saved record and the user's draft and provide compare, reload or reconciliation. Reopening on another monitor keeps the work accessible. Using a title or a list position as the identity of a draft can attach it to the wrong record.
- **Accessibility and architecture.** Explain conflict, unsaved state and recovery in text. Keep a keyboard entry point and visible focus after close or resume. An edit session owns the stable record ID, base revision and draft. A host owns layout. Recheck permissions and revision before restoring a draft. Use an atomic expected-revision save.
- **Evidence and revision.** [RM-05 architecture review and browser examples](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/blob/ec6b2b48e4a025709c9895445c6c49881414505d/architecture/WORK-CONTINUITY.md) cover conflicts, restart and synthetic monitor geometry (H-C04, H-C08). Browser results do not establish native window behavior or lower resumption effort.

## SDP-PAT-05 — Preserve a usable default and make adaptation reversible

- **Context and problem.** A workspace offers compact spacing, shortcuts or contextual help. Configuration can impose work before the main task, and automation can move familiar controls.
- **Trade-off and alternatives.** Start from the fixed usable view. Compare an explicit workspace preference, a fixed-position suggestion and doing nothing. Show only a preference that solves an observable recurring problem. Reserve a fixed region for a suggestion, state the reason and allow dismissal and undo. Respect system accessibility and manual choice. Reset only the affected preference or workspace.
- **Example and counterexample.** A compact list reduces spacing while retaining the same entries, command path and filter. Pinning creates a second route, but in the RM-07 example that route takes two additional Tab presses from the note. Moving the original button or applying a stale suggestion after changing records breaks the stable route.
- **Accessibility and architecture.** Preserve reading order, focus, accessible labels and commands in enlarged text and system colors. Keep presentation preferences separate from the record and access policy. Revalidate deferred context signals at the next safe transition and fall back to Static when no valid rule applies.
- **Evidence and revision.** The [RM-07 browser example](WORKSPACE-PREFERENCES.md) checks preference persistence, scoped reset and keyboard behavior (H-C09). The [RM-08 research and paper cases](ADAPTIVE-WORKSPACES.md) qualify a suggestion as a design candidate (H-C07). Actual assistive output, acceptance and a measurable adaptive benefit remain open.

## Complementary technical evidence for SDP-PAT-01 and SDP-PAT-04

[RM-12 context integrity](CONTEXT-INTEGRITY.md) checks delayed replies, stable action identity, revision conflicts and restoration of the current scope in a synthetic catalog. 12/12 model tests and 6/6 new browser walkthroughs passed. Complementary candidate, not an accepted sixth pattern or evidence of native ergonomics or real service security.

## Complementary technical evidence for SDP-PAT-03 and SDP-PAT-04

[RM-13 operation outcome](UNCERTAIN-OPERATION.md) distinguishes lost reply, confirmed success, definitive rejection and unresolved outcome; checks receipt lookup and explicit identical replay under the mock contract (15/15 model tests, 6/6 browser walkthroughs). No additional accepted pattern, production transaction guarantee or demonstrated trust/effort improvement.

## Complementary technical evidence for SDP-PAT-01 and SDP-PAT-03

[RM-14 selection scope](BATCH-SCOPE.md) distinguishes matches, visible page, total selection and exact target confirmation. 16/16 new model tests, 6/6 new browser walkthroughs and 13/13 prior check scripts passed. No additional accepted pattern, production service guarantee or demonstrated ergonomic improvement.

## Complementary technical evidence for SDP-PAT-01 and SDP-PAT-03

[RM-15 reversal](ACTION-REVERSAL.md) distinguishes cancellation, confirmed archive and separate reactivation with a new revision. 16/16 new model tests, 6/6 new browser walkthroughs and 15/15 prior check scripts passed. No additional accepted pattern, production service guarantee or demonstrated ergonomic improvement.

## Complementary technical evidence for SDP-PAT-03 and SDP-PAT-04

[RM-16 job control](JOB-CONTROL.md) distinguishes progress and success, requested/fulfilled stop intent and preserves job/results across pause and resumption. 20/20 new model tests, 6/6 new browser walkthroughs and 17/17 prior check scripts passed. No additional accepted pattern, production service guarantee or demonstrated ergonomic improvement.

## Complementary technical evidence for SDP-PAT-02 and SDP-PAT-03

[RM-17 notice management](NOTICE-MANAGEMENT.md) distinguishes information, warnings and blockers, preserves essential states and restores attention on escalation. 24/24 new model tests, 6/6 new browser walkthroughs and 19/19 prior check scripts passed. No additional accepted pattern, production service guarantee or demonstrated ergonomic improvement.

## RM-18 cross-pattern consolidation

The [contract review](../decisions/RM-18-READINESS.md) clarifies boundaries: SDP-PAT-01/04 preserve context without changing confirmed identity, SDP-PAT-03 separates state from receipt and cancellation from compensation, SDP-PAT-02/05 retain important status and stable accessible defaults. Use the [transfer checklist](../templates/PRODUCT-TRANSFER-CHECKLIST.md); no sixth pattern or evidence of product benefit added.
