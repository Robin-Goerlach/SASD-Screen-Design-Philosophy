# Initial practical screen design guidelines

Version 0.1 · provisional recommendations, not a binding standard. Based on the [philosophy](../PHILOSOPHY.md). In trade-offs, give greater weight to the context of use, risks and observed benefits than to formal adherence to a pattern.

## 1. Entry pages and dashboards

A dashboard welcomes the user and communicates status, orientation, necessary actions and a route to the next task. The FRITZ!Box is an inspiring example of separating overview and detailed configuration. A dashboard can itself be the product's purpose (Personal Desktop Dashboard); for a calculator or focused editor, the direct workspace may be more appropriate. Resuming the last work context is an option, not a universal substitute for dashboards.

- Summaries, relevant activities, upcoming milestones, prioritized notices and access to work areas instead of full tables, editors and configurations.
- Limited previews with recognizable total amounts; not every metric requires a tile or chart. Leave space free when appropriate. Hierarchy, typography, spacing and color should convey meaning.
- For new features, first decide in which domain area the command belongs. Dashboard area need not grow automatically with functionality.
- Warnings with clear meaning and next actions; do not hide critical warnings behind detail areas. Do not constantly portray routine states as alarming.

The [dashboard and filter design aid](DASHBOARD-SCOPE.md) uses a single fixture to show how the summary, filters, result list and archive fit together.

## 2. Screen types and task orientation

| Type | Primary purpose |
|---|---|
| Dashboard | Orientation and overview |
| Workspace | Domain task, potentially using multiple tools |
| Explorer | Find, select and organize information |
| Editor | Edit content |
| Inspector | Details of the selected object |
| Wizard | Guide through a bounded procedure |
| Report | Evaluation and analysis |
| Settings | Preferences and configuration |
| Administration | Technical management |

Not every type needs its own screen. The primary purpose must remain recognizable. The UI is not a graphical representation of the database or internal module structure. Public websites, product pages, customer portals, domain web applications, monitoring and administration have different objectives. Roles and domain tasks may require different entry views; role permissions remain independent.

## 3. Orientation, navigation and action guidance

Users should always be able to identify where they are, the relevant object and project, what they are doing, what is saved, the meaningful next steps and how to reach them. This is especially important under time pressure, after interruption and with similar-looking windows.

| Element | Question | Design guidance |
|---|---|---|
| Breadcrumb | Where am I in the domain structure? | Logical path, navigable ancestors, also on desktop; do not confuse with history |
| Back/history | How did I get here? | After entry from search, return to that search state where sensible |
| Main navigation | What areas exist? | Stable position and understandable terms |
| Window title/tabs | Which context is open? | Object and project identifiable even in independent windows |
| Status/dirty state | What is saved? | Visible state, errors and conflicts |
| Process indicator | How far have I progressed? | For linear procedures; do not force on arbitrary creative work |
| Next action | What can I do now? | Recognizable route and understandable consequences; no unnecessarily rigid sequence |

Hypothetical PIMS example: `Home › Projects › Project Alpha › Requirements › REQ-042`. When accessed through global search, the breadcrumb still describes the domain hierarchy, whereas Back represents actual history. For small tools without hierarchy, title and status suffice.

Interruptions: preserve context, search results, active filters, scroll/cursor position and drafts where necessary. Unsaved state and resumption must remain identifiable across multiple windows. Do not blindly restore stale data; handle conflicts visibly.

### Choose the cue that answers the user's question

- **Use a breadcrumb when** users frequently enter below the top level and a meaningful parent offers a useful route. Derive the path from the domain context, including after a direct link. For an object shared by several projects, label the current relationship explicitly. A small editor with one workspace may only need a title and status.
- **Restore the actual route when useful.** In the PIMS example, Back from REQ-042 can return to the search query, filters and selected result. Selecting Project Alpha in the breadcrumb opens that project. A direct link may have no in-app history. Offer an explicit route such as “Open project” in that case.
- **Keep scope and state visible across views.** Give same-named records distinguishable titles, such as “Alpha · REQ-042” and “Beta · REQ-042”. Show “Unsaved changes”, “Saving”, “Saved” or a specific failure/conflict at the affected object. On returning to a filtered list, show the filters and result count. If a changed record is now absent, explain the active restriction and offer a way to reveal it.
- **Make continuation possible.** After a window or project switch, restore relevant selection, draft, filters and position where practical. If a record changed remotely or access was lost, show which context can be recovered and offer an explicit next action, such as reviewing the conflict. Keep the saved status tied to the actual persisted version.
- **Show the next action and its scope.** In a linear import, indicate the current step, remaining requirements and available actions. In an open-ended workspace, offer meaningful alternatives such as “Continue editing” or “Review changes”. An action that archives an object should name the project and object and explain the effect before commitment. A bare “Continue” or a badge without a route leaves the next step ambiguous.

On narrow windows, keep the current project and object identifiable. If ancestor links are shortened or collapsed, keep them reachable and check that keyboard focus, magnification and assistive technology still expose the path. On the web, the named navigation landmark and current-page semantics follow W3C's breadcrumb pattern. Native desktop applications should use the equivalent toolkit semantics and verify them on supported platforms. See the [source register](../research/SOURCES.md).

## 4. Information scalability and relevance

Functional complexity and informational complexity differ. A simple screen with thousands of objects may overwhelm users. Search, filters, grouping, sorting, favorites, recently edited, active and archived objects, and saved views are possible functional requirements of a product, not universal obligations. The philosophy provides a transferable objective: make personal, temporal, domain, situational, organizational, historical and urgency-related relevance visible.

PIMS example: five selected projects with extensive domain details or many projects with concise basic information; both may be appropriate. For filtered data, show the selection, result count and reset option. Archiving is not deletion. No covert reduction of the data collection through relevance algorithms. Rare information may be decisive.

## 5. Visibility according to need and component reduction

| Pattern | Appropriate when | Counter-risk |
|---|---|---|
| Expander/accordion | Related details rarely needed | Errors and functions hidden, more searching |
| Tab | Equivalent areas, frequent switching | Too many tabs, important information cannot be seen together |
| Side panel/inspector | Contextual details | Less space for core content |
| Modal dialog | Short, bounded procedure | Interrupts and blocks other work |
| Modeless/separate window | Parallel work or comparison | Window chaos, context loss |
| Context menu | Object-related commands | Low discoverability |
| Menu and toolbar | Full access or frequent commands | Overload or long interaction paths |
| Command search | Rare functions | User may not know search term |
| Wizard | Bounded complex process | Sequence too rigid |
| Summary/detail | Large information collections | Decisive individual values missing |

Reduce visible components without merely relocating complexity. Signal status and errors outside collapsed sections; navigate directly to affected fields where appropriate. Consider keyboard focus, screen-reader state, consistent spacing and clear labels. No blanket limits on tile counts, windows or clicks. Consider classic desktop patterns (tree view, status bar, menus, context menus, docking) on equal terms with web patterns. The prevalence of accordions on desktop versus web remains an empirical question.

### Choose how much to keep visible

| Situation | First candidate | Check before adopting it |
|---|---|---|
| Frequent use, a critical warning, a dependency needed for the next step, or a recurring comparison | Keep the relevant fields or summary visible | Can dense details move without obscuring a value needed for action? |
| Infrequent, related detail with a clear label and limited cross-checking | Expander or accordion | Can a first-time user find it? If two sections must be compared, can they stay open together? |
| Independent peer areas used in turn | Tabs | Does each tab preserve position and draft, and show important state when inactive? Use a split view if frequent side-by-side comparison justifies the space. |
| Details that follow the current selection | Side panel | Is the target object clear after selection changes? In a narrow window, can the user open and leave the panel without losing their place? |
| Object-specific secondary command | Context menu | Is there a discoverable menu, toolbar or equivalent route if the command is important or unfamiliar? |
| A decision must be resolved before proceeding | Short modal dialog | Are target, outcome and cancel path clear? Does focus return to a stable control? |
| Parallel inspection or sustained comparison | Modeless dialog or separate window | Is the edited object always identifiable? Can both contexts remain usable on one screen and recover their drafts without silently overwriting one another? |

Example: a record's rarely used delivery options can sit under “Delivery details”. If a delivery code is invalid, show “Delivery details · 1 error” and offer a route from the error summary that expands the section and focuses the field. Keep a frequently compared delivery destination visible. Putting it in a second window would trade visual space for switching and context recovery. If a section collapses while its contents hold focus, restore focus to the section control. Check expanded state, error announcements, keyboard access and small windows. Consult the [source register](../research/SOURCES.md) for the web pattern.

Compare one real task in the current and proposed layouts. Record which details people miss, how they recover after interruptions, and what they have to search for or remember. Count the cost of initial discovery and repeated use as well as the space gained. The [screen design review](../templates/SCREEN-DESIGN-REVIEW.md) and [desktop expander protocol](../research/DESKTOP-EXPANDER-PILOT.md) give concrete ways to examine these trade-offs.

## 6. Multi-layered expert views

The FRITZ!Box expert switch is an inspiration. Possible levels: Guided (assistance), Standard (regular use), Advanced (extended domain functions), Expert (specialized tools), Diagnostic (technical states). The count and labels are proposals. Users can be domain experts while beginners with the software. They may prefer different depth depending on the task.

Separate volume of information, depth, available functions, density, guidance and window organization. The standard view should not be an artificially inferior application; advanced functions remain discoverable. Mode changes should be visible, reversible and independent of permissions; save preferred mode where appropriate. Do not hide critical states. Focus, Compact, Presentation and Custom Workspace are independent optional variants, not mandatory modes.

The [task-specific view design aid](TASK-VIEWS.md) illustrates switching between Standard and Diagnostics with independent tab state, stable permissions and direct error recovery.

## 7. Input ergonomics, color and validation

| State | Proposal |
|---|---|
| New required field | Neutral, marked as required |
| Incomplete input | Appropriate hint without premature alarm |
| Valid input | Discreet confirmation with text/icon where useful, not necessarily permanently green |
| Invalid after meaningful validation | Clear explanation: problem and correction |
| Missing required field at completion | Mark clearly and guide to field |
| Critical action | Clear consequences and suitable safeguards |

A red border can help but also cause strain. A green border can reassure, but many green borders create new visual noise. Do not rely on color alone; include text, icons and accessible state descriptions. Avoid a wall of error messages on initial opening. Format validity does not imply domain correctness. Prefill (date, project, recently used value, templates), autocomplete and suggestions can save work; provenance and commitment must be clear, and consequential decisions must not be silently adopted.

The [input validation aid](INPUT-VALIDATION.md) shows the workflow from neutral required-field labeling to a successful save.

## 8. Tooltips, keyboard and alternative paths

Concise tooltips explain purpose, effects, prerequisites or consequences; they do not merely repeat labels. Example: “Archive project – removes it from the active overview; it remains recoverable.” A keyboard shortcut may also be shown. Important information remains accessible without a mouse/tooltip. Use consistent shortcuts, focus handling, menus, context menus, quick access and command search where beneficial. No surprising automatic reassignment. Not every command needs every path.

## 9. Visual calm, accessibility and adaptation

No corporate-design mandate. Legibility, contrast, hierarchy, sizes, appropriate density, focus indicators and alternative interaction paths support tasks. Consider small laptops, large monitors, touch, desktop and web separately. Motor, cognitive and visual needs may vary; do not limit consideration to red–green color vision deficiencies. Respect operating-system preferences and individual settings. Automatic color schemes and adaptive highlighting are optional, separate research topics; no unexpectedly moving buttons. See [Adaptive Interfaces](../subprojects/ADAPTIVE-INTERFACES.md).

The [RM-07 density example](WORKSPACE-PREFERENCES.md) shows a reversible layout preference that preserves work context.

## 10. Product development and review

For each substantial UI extension, deliberately justify placement, especially for AI-generated changes. Do not replace existing, effective interaction concepts without reason. Address identified deficits directly and use suitable development cycles. No blanket requirement to adopt new patterns. Examples from PIMS, Workbench, Finance Control, Health Research Notebook, Notes, Mail Workbench and other programs illustrate the discussion, not a definitive visual inventory. Existing README concept views are partly mockups, not verified implementations.

Use the [Screen Design Review](../templates/SCREEN-DESIGN-REVIEW.md) and [backlog](../TODO.md). For difficult trade-offs, consider a comparison variant and user feedback.
