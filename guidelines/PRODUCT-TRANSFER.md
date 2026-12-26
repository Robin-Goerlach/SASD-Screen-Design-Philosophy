# Product transfer and maintenance — RM-09

[Deutsch](PRODUCT-TRANSFER.de.md) · [Candidate patterns](DESIGN-PATTERNS.md)

**Review snapshot: 2026-12-22.** The product checks below use public repository documentation. They identify candidate review tasks. They supply no evidence that a defect exists or a product change has been approved.

## Transfer across tasks and platforms

| Context | Start here | Check before adopting more |
| --- | --- | --- |
| Small desktop utility or small web form | One clear working screen, labelled inputs, visible confirmation and a recovery path. Use SDP-PAT-03 if a save can fail. | Test one real invalid input, then correct and save using only the keyboard. Use the actual host's focus, status and assistive-technology behavior. |
| Search and edit in a larger workspace | Review SDP-PAT-01 and SDP-PAT-04 with realistic filters and unsaved work. | Open two similarly named records, edit one and return to the filtered result. Compare single-editor behavior before introducing tabs or additional windows. |
| Optional details and configuration | Use SDP-PAT-02 and SDP-PAT-05 only when a specific task exposes burden or access problems. | Compare visible details with disclosure and fixed defaults with manual preferences. Include a collapsed error, narrow layout, enlarged text, screen reader and a route to an infrequent command. |

For web adoption, verify browser focus, reflow, semantics and spoken announcements. For native desktop adoption, use the platform accessibility API and test real keyboard commands, window ownership, dialogs, and monitor or scale changes if applicable. These are separate compatibility checks. Browser scaffolding does not certify either platform. In terminal tools, use textual errors and recovery instructions where useful. GUI-specific focus and window patterns do not transfer directly.

## Prioritized product review proposals

| Priority and candidate | Concrete review | Decision point |
| --- | --- | --- |
| 1 · PIMS | Local search, editing and reversible archiving are documented. Use fictional projects and a filtered catalog to review open, edit, archive, undo and return under SDP-PAT-01. | Change the UI only if scope, disappearance of the archived entry or return focus is unclear in an authorized test. [PIMS documentation](https://github.com/Robin-Goerlach/SASD-PIMS/blob/9c01dcbf26f3f0b62a6dc3f564c67cb25dcf83ad/README.md) |
| 2 · Workbench | The documented desktop flow has optimistic concurrency and guidance for stale Entry editors. Rehearse a competing save in an isolated data root with SDP-PAT-04. | Preserve safeguards already in place. Improve only a verified gap in conflict wording, keyboard recovery or return to the original entry. [Workbench documentation](https://github.com/Robin-Goerlach/SASD-Workbench/blob/88523aed60d7ba2a5d6067ba96f5f9a02340fd6b/README.md) |
| 3 · next bounded RDS tool with a GUI | Compare one visible error and success route in a small form with SDP-PAT-03. | Keep one focused review note. Escalate only if the task reveals accessibility, data integrity or recovery needs beyond the tool's scope. [RDS working draft](https://github.com/Robin-Goerlach/SASD-Rapid-Development-Standard-RDS-/blob/4f535a2c093c10760d54a7a4f15e2e66a47bb555/README.md) |

## Ownership and adoption

| Area | Responsibility |
| --- | --- |
| SDP | Own stable pattern IDs, intent, evidence, limitations and changes. Review contradictions and close a claim only with evidence tied to a revision. |
| Product project | Own the decision, domain rules, persistence, permission checks, user workflow and platform verification. Record the consulted SDP revision and the result in an existing review. |
| SASD UI Toolkit | Own reusable component behavior and backend accessibility, where independently demonstrated reuse warrants implementation. Try existing controls first. Port a proven contract only after more than one credible consumer supports it. [UI Toolkit documentation](https://github.com/Robin-Goerlach/SASD-UI-Toolkit/blob/4ffc6b02fff11f15fe65b8646bef470471fba58e/README.md) |
| Design system | If a shared design system is later adopted, own design tokens and visual or interaction specifications tied to evidence. Keep workflow and persistence choices in products. This review assigns a prospective role and makes no adoption decision. |
| Development Standard and RDS | Development Standard may surface an informative desktop review prompt. RDS can use a short review for a suitable tool. Required profiles, qualification and release gates are determined by the respective standards. |

**Development Standard check.** All five files in the [informative desktop proposal](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) were read at head `51f11800cc341ada9cf8b87ea0b76cc933c1a52c`: README, Quick Start, desktop profile index, project brief and checklist. The profile links both Foundation 0.1 language versions at a pinned revision. The proposal is open. The [desktop profile on the current main base](https://github.com/Robin-Goerlach/SASD-Development-Standard/blob/f12e2c038205892107440b4a58bfd41f21214036/docs/20-profiles/desktop/README.md) had no SDP section. [Quality Gates](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410248) failed and [TaskHost reference](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410258) passed at that PR head. Adoption on main remains pending.

**Prompt routing.** The checked PR changes documentation. If automated routing is approved later, publish the revised prompt references, regenerate the versioned catalog and hashes, and show that a desktop GUI project receives the informative note, a CLI-only project does not, and an unspecified or mixed project receives a classification question or a note limited to its desktop part. Verify that generated output, existing non-desktop routes and normative checks agree with the intended change. Automation remains open.

## Evidence check and next review

Eight existing Playwright scripts passed again at 320 and 1,100 CSS pixels (Chromium 158.0.8127.0, Playwright 1.62.1): RM-03 dashboard and task views, [RM-04 form](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/5), [RM-05 conflict, draft and window recovery](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/6), [RM-06 validation timing](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/7) and [RM-07 preferences](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/8). The test scripts and corresponding HTML matched their GitHub snapshots. RM-02 uses its existing technical record. RM-08 uses its documented paper cases. Native usability, participant feedback and independent review remain open.

For a new observation, record the pattern ID, date, product revision, task, platform/input method, evidence type and limitations. Add the source to the pattern and note the disposition and revision in both languages. If evidence conflicts, retain both contexts and say what decision changed. For RM-10, review the candidate scope, remaining verification and governance with the owner before any change in status.

**RM-18 update (2026-12-26):** [Product transfer checklist](../templates/PRODUCT-TRANSFER-CHECKLIST.md) and [phase review](../decisions/RM-18-READINESS.md) consolidate the prior proposals. PIMS and Toolkit main refs and open Development Standard PR #8 checked; no new native evidence. 23/23 scripts passed in the cumulative candidate; no adoption or generic toolkit implementation. Retain product-specific ownership and the priority of a bounded actual PIMS/NVDA or appropriate native assistive rehearsal.


**Actual PIMS transfer follow-up (2026-12-26, candidate):** [PIMS product-transfer record](../research/PIMS-PRODUCT-TRANSFER-2026-12-26.md) supersedes the earlier lack of actual product evidence for the bounded search/edit/archive workflow. Native automated Windows controls and real SQLite exercised; 129/131 tests, two specific failed context-integrity assertions; uncertain write outcome characterized. No manual NVDA or user evidence. Transfer recommendation withheld; product owner to decide targeted remediation.
