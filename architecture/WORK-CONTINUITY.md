# Draft continuity across views

[Deutsch](WORK-CONTINUITY.de.md)

Working draft for [RM-05](../ROADMAP.md) and SDP-026. It covers the first architecture decision in this milestone: where a draft and its return context belong when the user moves from a list to an editor and back.

## Choose a host for the task

A single editor is a useful starting point when records are handled one at a time. Add a tab or split view when the user routinely returns to several unfinished records or compares them directly. A separate window earns its place when the workflow benefits from independent positioning or multiple monitors. Carry the same record identity and save rules across these hosts. Choose the simplest host that supports the actual working sequence.

| State | Owner and lifetime |
|---|---|
| Saved record and revision | The domain or persistence layer. Validate authorization, domain rules and expected revision on save. |
| Draft and its original revision | An edit session identified by workspace and stable record ID. A changed filter or similar title leaves the draft associated with its original record. If two editable sessions for the same record are allowed, use distinct edit session IDs and reconcile competing saves. |
| Return context | The originating list view. Preserve search, sort and selection where helpful. If a changed record leaves the list, retain its scope and focus a visible list heading or next item, with an explanation. |
| Layout and presentation preferences | The workspace, tab or window. Restoring a view preserves the separate draft and saved revision. Recheck access before exposing a recovered record. |

## Guard the save and recovery paths

- Track unsaved edits against the version on which they began. Background refresh can update the surrounding list. A refreshed record must leave any unsaved edit and its base revision intact until the conflict is resolved.
- Save using the draft's expected revision. If another save wins, preserve the draft and show that the stored record changed. Offer compare or copy where authorized, then reload or reconcile based on the user's decision. A failed save keeps the unsaved or conflicting state visible.
- Decide separately whether the app keeps drafts after restart. Before offering recovery, check identity, current access and revision. If persistent recovery is absent, give a clear leave-or-discard choice at the boundary where work would be lost. Follow the product’s retention and access rules for any locally stored draft.

## Walkthrough for architecture review

Start with two similarly named records. A starts at revision 7. A filtered list opens its editor, then the user makes an unsaved change. Use these cases to review a proposed implementation before choosing a windowing model.

| Case | Expected outcome |
|---|---|
| Open B and return to A | B has its own draft and identity. Returning to A recovers its unsaved text. |
| A changes to revision 8 elsewhere | The save from revision 7 reports a conflict. Revision 8 and A’s draft both survive. |
| A leaves the active filter after a successful save | The list retains the original filter and explains the disappearance. Focus moves to a reachable target. |
| Close or restart while A has an unsaved draft | An available recovery path rechecks access and revision. Otherwise the application warns before the user loses the draft. |

The [RM-02 mock editor](../examples/rm-02/SASD-RM-02-Mustereditor.html) and its [technical record](../research/DESKTOP-EXPANDER-PILOT.md) illustrate distinct drafts and the return to a search during a tab session. The revision-conflict case was exercised separately. H-C08 and production behavior remain open.

## Technical walkthrough for revision conflicts

In the [HTML mock interface](../examples/rm-05/SASD-RM-05-Revisionskonflikt.html), a second session simulates saving to the same in-memory record. The draft based on revision 7 remained when revision 8 was saved. The conflict view showed the original and current text. Another change to revision 9 invalidated the open comparison. After reconciliation, a further change before save blocked the write again. A new comparison and explicit reconciliation allowed the merged text to be saved. Reconciliation alone was not a save.

The [Playwright check](../examples/rm-05/check-revision-conflict.cjs) passed in Chromium at 1,100 and 320 CSS pixels. It also checks focus on the conflict heading and return to the draft field. With Playwright and Chromium installed, run `node examples/rm-05/check-revision-conflict.cjs`. Optionally set `SDP_CHROMIUM_PATH` to the Chromium executable.

Revisions simulate a conditional write. Concurrent access to a real service and spoken screen-reader output remain open.

## Technical walkthrough for draft recovery

“Entwurf für Neustart sichern” stores the note with its record identity and base revision in browser storage. The checkpoint captures the state at the time of the click. On startup, the editor first shows the saved record and offers to resume or discard the draft. Explicitly resuming a draft based on an older revision opens the conflict comparison. The checkpoint remains until a successful save or explicit discard. If storage access fails, the interface reports the failed checkpoint.

The [Playwright check](../examples/rm-05/check-draft-recovery.cjs) closed Chromium and reopened it using the same temporary profile. At 1,100 and 320 CSS pixels it checked resumption, stale base revision, discard, restart after save, foreign record identity and unavailable browser storage. To reproduce, run `node examples/rm-05/check-draft-recovery.cjs` from the repository with Playwright and Chromium installed. The test uses a fixed intercepted address without network access.

The prototype uses fictional data and checks record identity. Login, production permissions and differences in browser rules for opening local files remain open.

## Restoring a window after a monitor or layout change

The presentation host restores window geometry independently of the active work context. A corrected position preserves the draft and revision. The prototype uses logical coordinates and monitor work areas throughout. A native adapter must check coordinate conversion, scaling and the placement options of the target platform.

1. Defer placement while there is no valid work area and retain the saved values.
2. Use the saved monitor's current work area when available. Otherwise, choose the work area with the largest overlap with the old position. With no overlap, use the primary monitor.
3. Keep the entire window within the work area. Shrink it first if it exceeds the area. Keep negative coordinates if the monitor to the left is still valid.
4. Center a default position when the layout format is old or the geometry is invalid. A temporary correction should preserve the saved user preference.

The [HTML simulation](../examples/rm-05/SASD-RM-05-Fensterwiederherstellung.html) exposes seven configurations by keyboard. The [Playwright check](../examples/rm-05/check-window-recovery.cjs) passed at 1,100 and 320 CSS pixels. It compares target monitor and position after a disconnect, smaller area, valid negative position, overlapping replacement monitor, old layout, invalid size and unavailable configuration. Saved geometry and focus on the action were preserved. Run `node examples/rm-05/check-window-recovery.cjs` with Playwright and Chromium installed.

The simulation calculates placement. Native monitor events, scaling and multi-window lifecycle remain product checks.

## Complementary asynchronous context contract (RM-12)

[Context integrity](../guidelines/CONTEXT-INTEGRITY.md) extends draft/revision continuity with request generations, stable action target binding and reload of current scope after a confirmed action. This is a technically checked synthetic candidate; atomic persistence, permissions and conflict handling remain product-service responsibilities.

## Complementary unconfirmed operation outcome contract (RM-13)

[Unconfirmed operation outcome](../guidelines/UNCERTAIN-OPERATION.md) extends draft and context continuity with immutable action ID, separate receipt lookup and explicitly permitted identical replay only. Synthetic candidate; atomic/durable effect and receipt, authorization and restart recovery remain product-service responsibilities.

## Complementary selection and batch action contract (RM-14)

[Explicit selection scope and safe batch actions](../guidelines/BATCH-SCOPE.md) extends stable identity to multiple records in one submitted search scope. Selection persists across pages and is cleared by filter change/refresh; confirmation binds exact IDs and revisions. Per-target results, unresolved IDs locked in the mock. Authorization, real processing and durable reconciliation remain product service responsibilities.

## Complementary reversal contract (RM-15)

[Safe reversal of confirmed actions](../guidelines/ACTION-REVERSAL.md) extends the action contract with a distinct receipt-bound domain action with expected revision and new outcome. No global rollback or replay on uncertainty. Authorization, downstream effects, atomic processing and durable reconciliation remain product service responsibilities.

## Complementary job and progress contract (RM-16)

[Controlled interruption and resumption of long-running jobs](../guidelines/JOB-CONTROL.md) extends continuity to longer jobs with stable identity and safe step boundaries. Pause/cancel requested is distinct from confirmed, result and progress stay attached to job. No promise of rollback or automatic resumption. Actual workers, durable checkpoints, authorization and lifecycle remain product service responsibilities.

## Complementary notice and context contract (RM-17)

[Context-sensitive notification, warning and error management](../guidelines/NOTICE-MANAGEMENT.md) extends continuity with stable condition identity, revision matching, target-scoped gate and explicit context navigation. Acknowledgement and deferral are not domain resolution; escalation restores attention. Route to affected project retains local drafts. Actual delivery, origin, authorization and durable reconciliation remain product service responsibilities.
