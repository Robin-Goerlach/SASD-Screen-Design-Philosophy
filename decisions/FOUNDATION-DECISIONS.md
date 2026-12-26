# Decision register – Foundation 0.1

As of 2026-12-16. This register consolidates the discussion of 14–16 December 2026; it is not a verbatim transcript. Statuses explicitly distinguish confirmed direction, provisional working foundations and ideas still to be examined. Not every positively received example is a mandatory implementation.

## Agreed direction

**Current name and direction addendum D-33 (2026-12-26):** The owner selected SHIS and renamed the repository. The [transition decision](SHIS-TRANSITION-2026-12-26.md) and [standard framework](../STANDARD.md) document the path to an independent standards project. D-01–D-32 retain their original wording; earlier naming options are historical, informative/normative boundaries, approvals and open research remain. No product change or 1.0.

| ID | Decision | Implication |
|---|---|---|
| D-01 | Develop the Screen Design Philosophy independently | Later standardization/linkage to the Development Standard remains open. |
| D-02 | Guiding principle: make complexity manageable, not reduce capability | Optimize total avoidable burden, not minimalism. |
| D-03 | Focus on visual human–computer interfaces, ergonomics and usability | Not a corporate design project; clicks/mouse travel are only partial aspects. |
| D-04 | Dashboards are explicitly welcome when they provide orientation | Do not overload with all functions and data; FRITZ!Box as inspiration, not a design to copy. |
| D-05 | Support standard/expert views | User control; explore multiple levels and task-specific variants. |
| D-06 | Software should follow users' thinking, goals and working practices | Distinguish domain expertise from software proficiency; no uniform user assumption. |
| D-07 | Orientation includes location, work, state and next steps | Breadcrumbs also on desktop as a candidate, not an obligation. |
| D-08 | Architecture supports working practices | Consider window architecture and UI states early; no unnecessary platform components. |
| D-09 | Systematically review scientific foundations, but start practically | Research in parallel; critically assess ISO standards and current/older studies. |
| D-10 | Investigate iterations, acceptance and complexity displacement | Do not impose a favorite idea against negative results. |
| D-11 | Fix specific UI weaknesses or use suitable product cycles | No blanket redesign obligation, no artificial pressure. PIMS only an example. |
| D-12 | Environmental adaptation individually enabled, disabled and configured | Consider individual needs, manual override and accessibility. |
| D-13 | Explore eye tracking, color theory/environmental measurement and self-changing UI separately | Preserve research questions in Markdown and TODO; do not force implementation in 0.1. |
| D-14 | Address privacy and research ethics in advance | Do not claim independent external oversight. Integrate SES later. |
| D-15 | Start small and improve section by section | Documentation should provide value now. |

## Provisional working foundations and proposals

- Thirteen principles P01–P13 as initial Foundation, not normative requirements for all products.
- Stable Core – Adaptive Workspace as a working hypothesis: fixed orientation landmarks and controllably adjustable areas.
- Component reduction using accordions, expanders, panels, tabs, additional windows and contextual commands; actual benefits and acceptance remain open.
- Presentation levels Guided, Standard, Advanced, Expert, Diagnostic as a conceptual model; no mandatory count and no permission levels.
- URT (SASD Usability Research Toolkit) as a possible tool name; Research Lab/HIL/VIR/HCIL as earlier name ideas, not decided.
- Small reviews, A/B or multi-variant experiments, source register and knowledge management initially in Markdown.
- English introduction and detailed German working documents as the original starting point; final language strategy and possible complete translation were unresolved at that time.

Proposed working decision D-20 (RM-03). In the [design aid](../guidelines/DASHBOARD-SCOPE.md), the overview and its filtered destination use the same domain criteria. The example deliberately includes archived and older records. The entry view and the value of expert views remain dependent on the task, product and later evaluation.

D-20, progress. The [six steps](../guidelines/DASHBOARD-SCOPE.md#technical-walkthrough--2026-12-18) confirmed that count and filtered destination continue to agree after archiving or restoration in the browser prototype. Whether this presentation improves entry remains open in a product context.

Proposed working decision D-21 (RM-03). Evaluate [task-specific views](../guidelines/TASK-VIEWS.md) on concrete tasks. In the example, the selected view belongs to its tab and is independent of density, guidance and permissions. Review draft continuity, visible errors and the route back to Standard. The benefit of a named task view over an inline inspector remains open for comparison.

D-21, progress. The five cases passed in a local browser prototype. The [observations](../guidelines/TASK-VIEWS.md#technical-walkthrough--2026-12-18) show the expected state transitions in that model. The practical benefit of the named view and spoken screen-reader checks remain open.

Proposed working decision D-22 (RM-04). [The mock form](../guidelines/INPUT-VALIDATION.md) first validates on save and then updates errors on fields already flagged. Comparison with earlier feedback remains open.

Proposed working decision D-23 (RM-04). [Input help](../guidelines/INPUT-VALIDATION.md) keeps required information alongside the field and names the source of an optional suggestion. Adoption or replacement requires an explicit action. The browser check confirms this behavior in the mock form. Its value in real workflows remains open.

Proposed working decision D-24 (RM-04). [The alternative save command](../guidelines/INPUT-VALIDATION.md) is scoped to the form and shares the visible button’s submit path. The shortcut is checked in the prototype. Conflicts on target platforms remain to be checked.

## Open organizational decisions

Independent future standard or UI/interaction design profile? Which guidelines become binding, if any? How do Development Standard, RDS, UI Toolkit and a possible UI Design System relate? Which products and participants are suitable for initial studies? Which operating systems, devices and measurement methods make sense? What form of external feedback is feasible in future? How should sources and conversations be maintained long term? Which research tools or repositories are really necessary?

Proposed working decision D-27 (RM-07). [Workspace density](../guidelines/WORKSPACE-PREFERENCES.md) is a deliberate per-workspace preference with a usable default, preview and reset. The technical check verifies behavior. Whether the setting justifies its setup cost remains open.

## Documentation boundaries

No publication of chat transcripts, personal research data, recordings or specific product changes. Documentation contains substantive insights and open questions; a separate complete chat archive would be a different artifact. Research claims must not be treated as proven until sources and transferability have been examined.

## Dated status update — 2026-12-18

The repository and bilingual language convention are now established; see [repository initialization](REPOSITORY-INITIALIZATION.md) for D-16–D-18. Earlier statements about the initial language situation are retained as historical context. Future binding status remains open.

## Proposed 0.2 iteration — 2026-12-18

The verified baseline is [main at `3ce8db7`](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/3ce8db7ee9e3708a004e35afddead0fe7522c958) with 23 complete language pairs. Foundation 0.1 already covers orientation and initial component selection, has a short review, and lists study questions and alternative designs. The historical continuation prompt predates repository setup. Its 404 and the pending translation have since been resolved.

- Proposed working decision D-19. Extend the [guidelines](../guidelines/SCREEN-DESIGN.md) and [review](../templates/SCREEN-DESIGN-REVIEW.md) around concrete tasks. The agreed direction in D-07 through D-11 already covers these recommendations. The first [draft protocol](../research/DESKTOP-EXPANDER-PILOT.md) compares an always-open detail section with one that starts collapsed and opens on demand. This keeps functionality and the domain task comparable and makes discovery, resumption and recovery effort observable.
- The protocol, provisional effort and time cutoffs, a later study with volunteers and potential release as 0.2 are open for review. Assess the transfer of web patterns to native desktop applications in their respective contexts of use.
- [Development Standard PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) is open. The desktop guidance points to the bilingual Foundation 0.1. The [quality gates](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410248) failed on trailing whitespace at `docs/20-profiles/desktop/README.md:30`. The [TaskHost reference check](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410258) passed. Generator and prompt-package integration remain a separate task.

D-19, progress after integration: both documentation PRs are on main at [0a666a7](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/0a666a73af3dd11d23fe71a95f2c7531482c1e3d). The [technical dry run](../research/DESKTOP-EXPANDER-PILOT.md#technical-dry-run--2026-12-18) uses a local HTML file for a desktop browser and synthetic cases. This supports the same workflow in A and B without a product-specific architecture. A manual rehearsal with keyboard, narrow layout and a screen reader precedes any recommendation based on the comparison. The effort thresholds and a study with volunteers remain open for review.

Proposed working decision D-25 (RM-05). [Drafts](../architecture/WORK-CONTINUITY.md) belong to an edit session and its base revision. The presentation host leaves identity and save rules intact. The browser prototype exercises explicit reconciliation and an additional change before save. Resumption from a checkpoint was checked after restarting the browser. Access control and multi-user persistence remain product work.

Proposed working decision D-26 (RM-05). [Window recovery](../architecture/WORK-CONTINUITY.md) applies geometry independently of work state. The simulation retains saved coordinates and calculates a visible fallback for an absent or changed work area. Actual placement behavior of a native window host remains open.

Proposed working decision D-28 (RM-07). [Optional quick access](../guidelines/WORKSPACE-PREFERENCES.md) adds a second path to the standard command with the same effect. The choice is scoped to the workspace. H-C09 still needs to establish whether the second path justifies the setup effort. The keyboard comparison from the draft note found no shorter Tab path with the pin in its current position. Keep the optional prototype for comparison. H-C09 remains open for other starting points and input methods. The pinned button carries a distinct name so it can also be identified in a flat list of controls.

Proposed working decision D-29 (RM-07). The [technical outcome](../guidelines/WORKSPACE-PREFERENCES.md#rm-07-work-package-outcome) retains standard density and the standard command as the baseline. Compact density remains an option and the pin a comparison variant. Reuse the stable default and manual reset in RM-08 design review. H-C09 and product adoption remain open.

**Proposed working decision D-30 (RM-08).** Keep the static baseline with stable command positions and manual control. Carry the [RM-08 review](../guidelines/ADAPTIVE-WORKSPACES.md) into RM-09 as candidate guidance. Retain one explainable and reversible suggestion for controlled comparison. Automatic rearrangement, automatic appearance changes and behavior-based learning remain deferred. H-C07 and product adoption remain open.

**Proposed working decision D-31 (RM-09).** Maintain five [candidate patterns](../guidelines/DESIGN-PATTERNS.md) with scoped evidence and bilingual revision notes. The [transfer review](../guidelines/PRODUCT-TRANSFER.md) prioritizes task-based product checks, separates toolkit and design-system roles, and verifies that the informative desktop proposal is still open. Product adoption, normative status and generator integration require separate decisions.

## Proposed working decision D-32 — 2026-12-26

[RM-10 maturity review](RM-10-READINESS.md): retain SDP as an independent informative philosophy for now. Documentary assessment RM-10.01–RM-10.10 is ready for review; 1.0 release criteria are proposed but not yet satisfied. Owner decision, practical and assistive checks, and a fresh browser run remain open. No normative change, product adoption, research with people or release authorized by this record. SDP-042 and SDP-001 remain open.


**Addendum 2026-12-26 to D-32:** PR #11 integrated; [follow-up](../research/RM-10-FOLLOWUP-2026-12-26.md) records new technical evidence (9/9), PIMS source review and remaining limitations. Proposal status unchanged.

**RM-11 working proposal:** [Review and evidence practice](../guidelines/REVIEW-EVIDENCE-PRACTICE.md) developed from open RM-10 practical and maintenance questions as an optional candidate, not an accepted standard. Assignment, responsibility and actual use pending owner review.

**RM-12 working proposal:** [Context integrity](../guidelines/CONTEXT-INTEGRITY.md) derived from the asynchronous-response risk hypothesis. Considered cancellation-only and serial blocking alternatives; technically tested the selected request-generation, stable-identity and explicit-action-binding candidate. Synthetic evidence, no demonstrated PIMS defect or binding requirement; owner review pending. D-32 unchanged.

**RM-13 working proposal:** [Unconfirmed operation outcome](../guidelines/UNCERTAIN-OPERATION.md) derived from the uncertain write reply in RM-12. Alternatives considered; technically tested synthetic candidate based on immutable intent, authoritative receipt and explicitly bounded identical replay. No production exactly-once guarantee or binding requirement; owner review pending. D-32 unchanged.

**RM-14 working proposal:** [Explicit selection scope and safe batch actions](../guidelines/BATCH-SCOPE.md) derived from SDP-027 and RM-12/RM-13. Alternatives considered; synthetic candidate with explicit cross-page selection within one scope, no cross-filter collection or select-all-matching. Immutable target/revision list and distinct results; no binding requirement, actual transaction guarantee or durable reconciliation; owner review pending. D-32 unchanged.

**RM-15 working proposal:** [Safe reversal of confirmed actions](../guidelines/ACTION-REVERSAL.md) derived from RM-13/RM-14. Alternatives considered; synthetic candidate with receipt-bound single-target compensation, new revision, separate outcome. No global undo stack, binding requirement or actual service/transaction guarantee; owner review pending. D-32 unchanged.

**RM-16 working proposal:** [Controlled interruption and resumption of long-running jobs](../guidelines/JOB-CONTROL.md) derived from RM-13/RM-14/RM-15. Alternatives considered; synthetic candidate with cooperative pause/cancel at safe unit boundaries, confirmed progress, read-only reconciliation and explicit resumption. No binding background service, actual job-safety or persistence guarantee; owner review pending. D-32 unchanged.

**RM-17 working proposal:** [Context-sensitive notification, warning and error management](../guidelines/NOTICE-MANAGEMENT.md) derived from RM-12/RM-13/RM-16. Alternatives considered; synthetic candidate with stable condition identity, separate state and acknowledgement, revision-bound resolution and contextual channel routing. No binding notice policy, demonstrated burden reduction or actual service guarantee; owner review pending. D-32 unchanged.

**RM-18 working proposal (D-32 addendum):** [consolidation and readiness](RM-18-READINESS.md) with verified cumulative history, contract comparison, targeted RM-12 correction and [transfer checklist](../templates/PRODUCT-TRANSFER-CHECKLIST.md). 23/23 scripts passed, but no actual P/U evidence, binding change or 1.0. Keep Foundation 0.1; owner decides merge, status, naming and any release.

**RM-18 integration addendum (2026-12-26, D-32):** [PR #19 merge and cleanup review](RM-18-MERGE-REVIEW.md) documents the authorized repository merge, not a binding adoption. Version, name, open product and release gates unchanged.
