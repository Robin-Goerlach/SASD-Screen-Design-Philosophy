# Presentation architecture – open design and architectural questions

Version 0.1 · discussion, not an architectural mandate. Mapping: SDP-P07, SDP-026 and SDP-030.

## 1. From workflow to architecture

A visual interface is not only design: it influences technical structure. The domain task and parallel work determine suitable window architecture, not the reverse. Changing it later can require substantial rework of the presentation layer. Evaluate options early, but do not abstract everything in advance.

| Architecture | Benefit | Risk |
|---|---|---|
| Single window with changing views | Clear central context | Switching between parallel tasks |
| SDI | One document per main window | Dispersion across many windows |
| MDI | Multiple internal document windows | Nested window management |
| TDI/tabbed workspace | Multiple open contexts | Tab overload |
| Multi-window | Comparison, parallel work, multiple monitors | Conflicts, positioning, focus and orientation |
| Dockable workspace | Individual work environment | Setup effort and layout complexity |
| Dialog/wizard based | Bounded or guided procedure | Work interruption, rigid sequence |
| Hybrid | Task-appropriate combination | Several consistent interaction models required |

PIMS only as a thought experiment: edit a requirement, read an architectural decision, view a specification, check dependencies. A single window provides a clear context, tabs enable parallel open contexts, separate windows allow direct comparison. No actual product decision.

## 2. Responsibilities rather than prescribed classes

- Application shell: stable basic structure, main navigation, dashboard and workspace host.
- Feature presentation: views, view models/presenters and presentation state; avoid coupling domain use cases to window instances.
- Navigation, context and breadcrumb: distinguish logical path, actual history, object identity and next actions.
- Workspace, window, dialog: independent contexts, lifecycle, modals, focus, positioning and multi-monitor behavior; reopen safely on a single monitor.
- Command registry: one domain command, multiple appropriate triggers; resolve the active context clearly.
- View state, session: drafts, dirty state, selection, scroll position, filters and session; restoration without silent overwriting of data.
- Presentation profiles, component registry, layout and preferences: display and density modes, showing/hiding, user-controlled arrangement; no scattered uncontrolled expert-mode logic.
- Query/search services, presentation models and saved views: targeted subsets of large collections, visible filters; the complete domain data remains independent.
- Accessibility and optional adaptation engine: accessible interaction, traceable suggestions, no expansion of permissions.

Not every responsibility requires a class or service. The application layer provides use cases; domain and infrastructure protect domain rules, persistence and access. Presentation preferences are not authorization decisions. Multiple views should reference the same domain state while potentially maintaining independent editing contexts. No window owns the data.

## 3. Multi-window operation and consistency

If an object appears in a dashboard, list and editor, changes must propagate correctly. Refresh read-only views; do not silently overwrite open drafts. Evaluate optimistic concurrency control, conflict displays, undo/redo context, closing with unsaved changes, independent window lifecycles and recovery. SASD Workbench has documented foundations for optimistic concurrency control and protection of unsaved editor contents; actual transferability remains to be examined.

Further checks: release resources and event subscriptions on close, apply keyboard commands only to the correct context, handle version changes to saved layouts, reset invalid stored window positions. Web, desktop and mobile have different possibilities, e.g. browser tabs and OS windows.

## 4. Proportionality

P1 simple tool; P2 main window with views and dialogs; P3 multiple workspaces/tabs; P4 multi-window and workspace management; P5 configurable extensible work environment. This model aids discussion, not maturity or quality ranking. A calculator does not need a generic workspace platform. Complex research or engineering tools may benefit from independent contexts.

[Draft continuity across views](WORK-CONTINUITY.md) specifies ownership of return context, drafts and revision conflicts.

## 5. Open research questions

How late can the host decision (embedded view, tab, window) be made? What interaction costs arise in multi-window use? What technical effort is justified? What information must remain stable in each window? Which patterns transfer across platforms, which do not? How do presentation modes, configuration and adaptability affect testability? How can architectural changes align with existing product cycles?

Record results as concrete architectural decisions in the respective product. No current implementation is required.
