# Dashboard summaries, filters and drill-down

[Deutsch](DASHBOARD-SCOPE.de.md)

Provisional design aid for [RM-03](../ROADMAP.md). It extends the [screen design guidelines](SCREEN-DESIGN.md) and links SDP-007, SDP-008 and SDP-027 to a synthetic review case. The example is a design check for H-C05. It does not measure ease of use or assess expert views (H-C03, SDP-014 and SDP-031).

## Choose the entry point

| Work on entry | Starting view worth testing | Check in the design review |
|---|---|---|
| Choose between several tasks or respond to a status change | Dashboard with current priorities, a short activity summary and routes to the relevant lists | Each summary supports a recognizable decision. Routine work remains reachable without a crowded overview. |
| Find and compare many records | List or explorer with visible search scope, filters and sorting | The user can distinguish an empty result from an empty collection and recover the previous view after inspecting a record. |
| Resume a specific task | Resume the workspace with the object, project and saved state visible | Give a route to the overview. If access or availability changed, explain what can be resumed and where to go next. |

Put summaries on the dashboard and extended comparison or editing in the relevant working view. A dashboard warning should name the affected context and offer an action suited to the problem. Keep the route available in a narrow layout with keyboard and assistive technology. Choose the number of summaries based on the tasks and space available.

## Connect a summary to the records behind it

1. **Name what is counted.** “2 active items to review” specifies status and scope. Where useful, expose the workspace or period in the surrounding heading. Use the same access, domain state and filter rules when producing the count and opening its result. Apply access restrictions before exposing counts, previews or identifiers.
2. **Carry the summary's filter into the destination.** A link with that label opens the active review list, regardless of an unrelated saved view. Keep the summary's filter visible in the list. “Back” can restore the prior list context, including search, sort and position when the target still exists.
3. **Explain differences.** A preview such as “2 of 12 results” distinguishes the subset shown from the total for the visible scope. If data changed after the dashboard loaded, display the current total and make the update recognizable. If the count is unavailable, give a loading or unavailable state. A known zero means the query ran and found no matching records.
4. **Give reset a clear destination.** Keep Archive reachable independently. In this example “Clear filters” returns to all active records in the current workspace and preserves the workspace boundary. A saved view restores its visible criteria, including sorting where it controls sorting. Favorites and recency are ways to find work. An older non-favorite may still require action.
5. **Account for archive transitions.** Explain where the item goes and expose a route to Archive. If returning from an edit after the record leaves the current result set, report what changed, update the count and offer a next target or the archive route. Restore to active work according to the agreed product semantics.

Counterexample: a tile says “2 to review” but opens “Favorites”, a saved view that hides an older matching record. Its count and destination describe different sets. Exposing the scope in both places makes the discrepancy reviewable.

## Synthetic walkthrough

The example uses a single workspace. “Visible” means the current person has access to the record. The restricted record is listed solely in this fixture and is absent from the hypothetical interface.

| Record | Lifecycle | Status | Favorite | Access |
|---|---|---|---|---|
| P-101 | Active | Review | Yes | Visible |
| P-102 | Active | Waiting | No | Visible |
| P-103 | Active | Review | No | Visible |
| P-104 | Active | Done | No | Visible |
| P-105 | Archived | Review | Yes | Visible |
| P-106 | Archived | Done | No | Visible |
| P-107 | Active | Waiting | Yes | Visible |
| P-108 | Active | Review | No | Restricted |

P-103 is the oldest active record. The saved view “Active favorites” displays P-101 and P-107.

| Step | Check | Expected result |
|---|---|---|
| 1 | Open the dashboard and follow “2 active items to review” | The list shows P-101 and P-103 with Active and Review visible, even if Active favorites was last used. |
| 2 | Clear filters, then open Active favorites | Reset shows all five permitted active records. Favorites shows P-101 and P-107, with its filter visible. |
| 3 | Open Archive | It shows P-105 and P-106. P-105 remains absent from the active review count despite its Review status. |
| 4 | Start from the fixture, archive P-103 from the active review list and return | The review list shows one result (P-101), with a message and a route to P-103 in Archive. P-108 remains undisclosed. |
| 5 | In a fresh copy, search the active list for a missing ID, then simulate an unavailable count | Search shows a known zero with a clear-filters route. An unavailable count says it is unavailable and leaves a route to the relevant list. |
| 6 | Review the same route at narrow width and with keyboard and assistive technology | Keep the action, filter labels, count and reset reachable. Expose changed results and an understandable focus destination after archiving. |

Steps 1–4 can be checked against the fixture, including the archive transition. Steps 5–6 require checking the interface in use. For a later product comparison, record completion, incorrect assumptions about scope, discovery of the older review item and effort to return to a familiar view. A consistent count and destination can be verified before drawing conclusions about usability.

## Technical walkthrough — 2026-12-18

The local [mock interface](../examples/rm-03/SASD-RM-03-Dashboard.html) uses the eight fictional records above. The dashboard and list share the same selection rule. Archiving and restoration change session state. Reloading starts a fresh case. Under “Prüfsteuerung”, the dashboard count can be set to unavailable.

| Step | Browser observation |
|---|---|
| 1 | The dashboard count opens P-101 and P-103 even after using Active favorites. Active and Review remain visible as filters. |
| 2 | Reset shows five active records. Favorites shows two. |
| 3 | Archive shows P-105 and P-106. Both are excluded from the active count. |
| 4 | After archiving P-103, dashboard and review list each show one result. The archive route focuses P-103 directly. After restoration, both the dashboard and review list return to two. |
| 5 | A search for P-999 returns a known zero and can be reset. When the count is unavailable, the review list remains reachable via a named action. |
| 6 | The keyboard reaches the dashboard action, filters and reset. Back restores the query, sorting and focus on the opened row. After archiving, the list receives focus. The accessibility tree exposes the message and updated count. |

All six steps passed in the automated [browser walkthrough](../examples/rm-03/check-dashboard.cjs) at widths of 1,100 and 320 CSS pixels (Chromium 158.0.8127.0, Playwright 1.62.1, Node.js 24.24.0). Checked views had no horizontal overflow. To reproduce with Playwright and Chromium installed, run `node examples/rm-03/check-dashboard.cjs` from the repository. For a separately installed Chromium, set `SDP_CHROMIUM_PATH` to its executable.

The prototype simulates visibility locally. H-C05 remains a usability hypothesis. Spoken screen-reader output and checks in real workflows are pending.
