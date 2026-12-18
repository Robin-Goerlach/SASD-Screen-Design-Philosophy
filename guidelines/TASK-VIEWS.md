# Task-specific views

[Deutsch](TASK-VIEWS.de.md)

Provisional design aid for [RM-03](../ROADMAP.md), SDP-014 and SDP-031. The walkthrough makes the predictions of [H-C03](../research/COMPLEXITY-AND-ACCEPTANCE.md) concrete. It specifies expected behavior for a fictional workspace.

## Choose a view by the task

Start with a usable standard view. Add a named task view where a recurring activity needs several related details or controls together, such as comparing inspection results. When a single optional section is enough, start with an expander or inspector. Use a split view if the main need is side-by-side comparison. Any workspace-wide preference needs a broader reason, such as a persistent density preference across tasks.

| Dimension | Example | Design consequence |
|---|---|---|
| Domain depth | Show raw inspection readings alongside the verdict | Name the view after the activity, for example “Diagnostics”, and keep a visible way back. |
| Density | Fit more rows by reducing spacing | Keep the same data, commands and scope. Check focus, readability and zoom independently of the chosen activity. |
| Guidance | Show explanations or a guided sequence on request | Keep guidance available regardless of domain depth. A domain specialist may still want help with this application. |
| Role and permissions | Inspector may edit. Observer may read permitted details. | Compute access from the role and object. Showing a task view never confers authorization. |
| Situational needs | The same person alternates between rapid triage and detailed comparison | Let each work context retain its chosen presentation when useful. Treat preference as a user choice. |

## Keep the transition predictable

- **Keep the current task visible.** Show object identity, current view, save state and any actionable warning or conflict in both views. Keep “Save”, “Discard” and “Return to standard view” reachable wherever they apply. Expose relevant details through a named route with an outcome that can be understood before activation.
- **Carry work through the switch.** Keep the same record, draft and applicable filters. If the change is triggered from a work field present in both views, keep focus there. If its section closes, move focus to a visible control that can reopen it. Restore the prior scroll position when returning to the same context if this helps resume work.
- **Handle hidden blockers.** When a field present only in Diagnostics blocks saving, show a specific error in Standard. Provide a direct route that opens Diagnostics and focuses the field. If access makes correction unavailable, explain what recovery is possible and retain permitted draft state under the product's access policy. A hidden or inaccessible field must never give the appearance that changes were saved.
- **Make preferences local and reversible.** Treat the selected task view as session state of the current pane or tab. A remembered default for future sessions should be an explicit, reversible choice. “Reset view” restores layout defaults while preserving the record, filters and draft. If a remembered view becomes unavailable, use the standard view and explain the fallback. Recheck access after a role change or reload before showing any cached details.
- **Make the route operable across inputs.** Check the current-view label, focus when returning, error navigation and key commands in a narrow layout, at zoom, with keyboard and with a screen reader. Do not rely on an unlabeled expert switch or color to indicate the current view.

Counterexample: a global “Expert” switch changes every open tab, moves the Save command and hides a draft error when turned off. The switch raises the cost of switching tasks. Prefer a local, named option with stable work state for this example.

## Synthetic walkthrough

The inspection workspace has two tabs. Both can stay open. Tab 1 was opened from a list filtered to active inspections. In Tab 1, record I-101 belongs to an inspector who can edit the note and calibration offset. In Tab 2, the same person can only observe record I-202, including its permitted diagnostic readings. The offset range is −2 to +2. Use 0 and 5 for valid and invalid draft values. The workflow below uses this example's local view choice and configurable density as separate controls.

| Case | Action | Expected outcome |
|---|---|---|
| TV-1 | In Tab 1, enter an unsaved note in Standard and open Diagnostics with a keyboard command from the note field. | I-101, the draft note and unsaved state remain. Focus remains on the note, if the note field is still displayed. Tab 2 stays in Standard. |
| TV-2 | In Tab 1, enter 5 in Calibration offset, return to Standard and save. Follow the error route, enter 0 and save again. | The first save is blocked. Standard shows the offset error, and the route opens Diagnostics and focuses Calibration offset. The corrected save commits both draft fields for I-101. |
| TV-3 | In Tab 2, open Diagnostics as an observer. Try to issue the same edit via the underlying operation. | Permitted readings appear. Edits to I-202 are rejected with no state change. Tab 1 retains its inspector rights and its current view. |
| TV-4 | In Tab 1, with an unsaved note, choose Compact and then Reset view. | Reset restores Standard and default density for Tab 1. The note, record and filters remain. Tab 2 keeps its chosen view and presentation preferences. |
| TV-5 | Reopen Tab 2 with a remembered Diagnostics view after diagnostic-read access is removed. | Standard opens with the reason for the fallback. The record remains visible under its basic read permission. No stale diagnostic results are shown. |

The cases define state and access expectations. An interactive check should also confirm the keyboard sequence, visible focus, screen-reader announcements and clarity at narrow width.

## Technical walkthrough — 2026-12-18

The German-language [mock interface](../examples/rm-03/SASD-RM-03-Aufgabenansichten.html) opens as a local HTML file. The fictional draft stays in memory during the session. “Prüfsteuerung” exposes a direct write attempt on I-202, remembering the Diagnostics view and revoking read access. The prototype simulates permissions in the browser.

| Case | Browser observation |
|---|---|
| TV-1 | Alt+Shift+D from the note opened Diagnostics in Tab 1. Focus, note, record and draft state stayed in place. Tab 2 stayed in Standard. |
| TV-2 | Saving with offset 5 was blocked. Standard showed the error. The recovery route opened Diagnostics and focused the field. With 0, both draft fields saved. After another edit, Discard restored the saved note and 0. |
| TV-3 | Permitted readings were visible. A direct save through the same operation was rejected on I-202. Note and offset were unchanged. I-101 remained editable. |
| TV-4 | Reset view returned Tab 1 to Standard and default density. Its record, filter and unsaved note were retained. Tab 2 kept Diagnostics and compact density. |
| TV-5 | The remembered Diagnostics view opened before access was revoked. After revocation, Tab 2 reopened in Standard with an explanation. The basic note remained visible. Stale diagnostic values were removed from the interface and the accessibility tree. |

All cases passed in the automated [browser walkthrough](../examples/rm-03/check-task-views.cjs) at widths of 1,100 and 320 CSS pixels (Chromium 158.0.8127.0, Playwright 1.62.1, Node.js 24.24.0). Checked views had no horizontal overflow. The checks exercised keyboard routes, focus and selected accessibility tree entries. From the repository with Playwright and Chromium installed, run `node examples/rm-03/check-task-views.cjs`. For a separately installed Chromium, set `SDP_CHROMIUM_PATH` to its executable.

Spoken announcements with a real screen reader, cross-platform behavior and user preference for a named Diagnostics view over an inspector remain open. The browser run checks the technical implementation of the five cases. Its simulated permission check is not a security assessment of a production service.

## Compare one design choice if a product needs evidence

Compare a standard view with an inline inspector against the same standard view with a named Diagnostics task view. Keep records, data, commands, role rules, warnings, navigation labels and density as close as possible. Vary only the placement of the same diagnostic content. Start from Standard in both versions, include a routine task and a diagnostic task, and alternate the order of equivalent test records and versions. Record discoverability without assistance, correct edits, wrong-record actions, successful return to Standard and perceived effort separately. Change or drop the task view if it makes an essential action harder to find or recover. Treat easier orientation or lower effort as an open hypothesis until observed. Follow the [experiment template](../templates/EXPERIMENT.md) and [ethics guidance](../ethics/RESEARCH-ETHICS.md) for any later study.
