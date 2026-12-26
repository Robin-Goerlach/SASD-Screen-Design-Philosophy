# RM-10 — Maturity assessment and 1.0 decision proposal

[Deutsch](RM-10-READINESS.de.md)

**Review date:** 2026-12-26. **Assessment:** completed documentary readiness review; candidate for owner review, not released. **Recommendation:** retain SDP as an independent informative philosophy. Do not approve 1.0 yet. **Authority:** the [Foundation](../PHILOSOPHY.md), [roadmap](../ROADMAP.md), [backlog](../TODO.md) and [decision register](FOUNDATION-DECISIONS.md) remain authoritative. This record supplies evidence and proposed decisions; it does not change the Foundation's version or the status of existing tasks.

**Subpackages:** RM-10.01 inventory checked; RM-10.02 coherence assessed; RM-10.03 evidence documented, new browser/product evidence open; RM-10.04 ergonomics/accessibility assessed, live check open; RM-10.05 scope proposed; RM-10.06 transfer boundaries proposed; RM-10.07 open items preserved; RM-10.08 structural check passed; RM-10.09 release criteria proposed; RM-10.10 decision prepared, owner approval open.

## RM-10.01 — Completeness and provenance

The review covers the actual main snapshot and all six open predecessor PRs, rather than treating an incomplete main as the whole project. The integrated review candidate preserves the existing PR histories and all file paths. The original branches and main are not changed by creating the candidate.

| Snapshot | Exact reviewed commit | Contents and remaining limitations |
|---|---|---|
| main | [39746a8](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/39746a82608a202cdcab4a91b5ad17646d59ffc6) | Foundation 0.1, RM-02 protocol and technical record, RM-03 design aids and two tested prototypes. No 1.0 release. |
| RM-04 · [PR #5](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/5) | [9fc1c80](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/9fc1c803d085bdf1746a48198b1da0ee42f236b8) | Validation, optional help and explicit suggestions, shared save path. Timing benefit, real shortcut conflicts and speech output remain open. |
| RM-05 · [PR #6](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/6) | [ec6b2b4](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/ec6b2b48e4a025709c9895445c6c49881414505d) | Restores RM-02 HTML, draft continuity, revision conflicts, restart and geometry simulation. Native host and service behavior unverified. |
| RM-06 · [PR #7](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/7) | [f202c4a](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/f202c4a44212ec0555f88fbc5aab2ebcb7d1499c) | Evidence register, additional source notes, VAL-01 dry run. No participant comparison. |
| RM-07 · [PR #8](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/8) | [d217ea8](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/d217ea8c2625f4162deb3c150505967bad396adb) | Scoped preferences, storage failures, density, quick access, enlarged text and forced-color test. No demonstrated acceptance benefit. |
| RM-08 · [PR #9](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/9) | [5aae35f](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/5aae35f914a33edc5bb9414443fc13bab9dc7161) | Stacked on PR #8. Static-first rules, five reviewed studies, ten paper cases. No implementation or participant evidence for adaptation. |
| RM-09 · [PR #10](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/pull/10) | [722e0f2](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/commit/722e0f2d74e7e03c9ceff48367411a9a3f56ad8f) | Stacked on PR #9. Five candidate patterns, transfer review, previous rerun of eight scripts. No product adoption or normative decision. |

Main contained 59 files, including 27 English/German Markdown pairs. The union of main and the six PR heads contained 85 files and 34 pairs (31 active, three historical). A local integration rehearsal contained every union path with no extras; 71 file hashes matched a remote blob and 14 shared documents contained reconciled edits. For the shared documents, nonblank lines added relative to main by PRs #5, #6, #7 and the cumulative PR #10 were present in the rehearsal. This is a line-preservation check, not a proof of semantic equivalence. The new review adds documentation and traceability updates only. No raw research data or private chats were imported.

The restored [RM-02 editor](../examples/rm-02/SASD-RM-02-Mustereditor.html) has SHA-256 `97dafc02799ea37b5eaf8c9512fa0d4f017e17fcb55de27440c6835a31c40df7`, matching the original [technical record](../research/DESKTOP-EXPANDER-PILOT.md). The earlier missing repository example is therefore resolved in the candidate; manual checks are not resolved.

| Inventory | Result |
|---|---|
| Principles | SDP-P01–SDP-P13, all 13 retained, both languages. |
| Original backlog | 74 unique checkbox IDs in both editions, identical order/status; SDP 29, URT 16, VIS 9, AUI 10, RES 10. All 74 open. Each appears exactly once in the primary Roadmap assignment table. |
| Hypotheses | H-C01–H-C09, all nine retained; no hypothesis declared validated by a prototype. |
| Decisions | D-01–D-31 retained, including historical import decisions and provisional design decisions; D-32 proposed below. |
| Sources | SRC-001–SRC-028 retained, plus four already-reviewed RM-08 sources now assigned SRC-029–SRC-032. No identifier reused. These are provenance additions, not new independent literature reviews. |
| Patterns | SDP-PAT-01–SDP-PAT-05 retained as candidates; all five pair evidence with limits. |
| Research workstreams | URT, VIS, AUI, RES remain separate, with their original conditions, hypotheses and tasks. No camera, tracking or learning implementation authorized. |
| Artifacts | Eight HTML prototypes, eight Playwright scripts and their documented technical observations; the RM-02 prototype has no repository Playwright script. |

### Coverage of the 13 principles

The table maps each principle to its most relevant available support and the missing test or boundary. Coverage means that the idea is represented, not that it has been demonstrated across products.

| Principle | Support | Outstanding criterion |
|---|---|---|
| SDP-P01 Manageability | [Complexity](../research/COMPLEXITY-AND-ACCEPTANCE.md), PAT-02/PAT-05 | Compare total task, search, setup, recovery and error burden; no component quota. |
| SDP-P02 User-centeredness | [Task views](../guidelines/TASK-VIEWS.md), [preferences](../guidelines/WORKSPACE-PREFERENCES.md) | Observe actual users in defined tasks; distinguish domain expertise from software proficiency. |
| SDP-P03 Orientation/action | [Navigation](../guidelines/SCREEN-DESIGN.md), [dashboard](../guidelines/DASHBOARD-SCOPE.md) | Direct entry, wrong-context avoidance, return after interruption in an actual workflow. |
| SDP-P04 Cognitive relief | [Evidence register](../research/VALIDATION-EVIDENCE.md) | Separate perceived burden from time and correctness; avoid equating fewer controls with relief. |
| SDP-P05 Visibility by need | [Expander pilot](../research/DESKTOP-EXPANDER-PILOT.md), [validation](../guidelines/INPUT-VALIDATION.md) | Discovery and error recovery in real use; visible detail remains an alternative. |
| SDP-P06 Scalability | [Dashboard](../guidelines/DASHBOARD-SCOPE.md), [task views](../guidelines/TASK-VIEWS.md) | Larger real data and functions, visible scope and access; no universal dashboard. |
| SDP-P07 Architecture | [Presentation architecture](../architecture/PRESENTATION-ARCHITECTURE.md), [continuity](../architecture/WORK-CONTINUITY.md) | Check native host and real persistence/authorization; proportionality. |
| SDP-P08 Continuity | Continuity, expander protocol, PAT-04 | Validate interruption, recovery and competing edits in actual context. |
| SDP-P09 Adaptability | Preferences, [adaptive workspaces](../guidelines/ADAPTIVE-WORKSPACES.md) | Establish setup cost, stable default and benefit for actual needs; no mandatory configuration. |
| SDP-P10 Human control | [Ethics](../ethics/RESEARCH-ETHICS.md), adaptive workspaces | Test disable, reset, undo and failure; never change permissions or execute a command by accepting a visual suggestion. |
| SDP-P11 Verifiability | [Sources](../research/SOURCES.md), [experiment template](../templates/EXPERIMENT.md), evidence register | Full-text/source quality and empirical limits; reproducible observations and negative results. |
| SDP-P12 Supportive interaction | Validation, VAL-01 | Compare timing and uncertainty with actual users; named error and correction route. |
| SDP-P13 Stable adaptation | Adaptive workspaces, PAT-05 | Test wrong suggestions, rare commands, focus and stale signals; no automated rearrangement without evidence. |

## RM-10.02 — Coherence and trade-offs

No contradiction requiring deletion or renumbering of the 13 principles was found in the reviewed core. Several tensions must be handled explicitly rather than resolved by a blanket rule.

| Tension | Proposed interpretation and test |
|---|---|
| Visibility versus capability, P01/P05/P06 | Disclosure is optional; essential commands, warnings and correction routes stay reachable. Compare visible and collapsed details; prefer the alternative with less total avoidable burden. |
| Adaptation versus familiarity, P09/P10/P13 | Accessible Static is the default; optional user choice precedes rules, system accessibility constrains all modes, and proposals are reversible. Defer automation if it disrupts focus, context or safety. |
| User-centered workflow versus consistent architecture, P02/P07/P08 | Product task determines host; stable domain identity, draft, permissions and revision are independent of views. Do not prescribe tabs, docking or multiple windows. |
| Cognitive relief versus expert depth, P04/P06 | Separate density, guidance, domain depth and access. A user may be a domain expert and a novice in the software. |
| Supportive feedback versus premature interruption, P12 | Validate at the appropriate task boundary. Technical timing is checked; the benefit remains open in VAL-01. |
| Speed versus acceptance, P01/P11 | Treat correctness, recovery, subjective effort, preference and sustained use separately; retain unfavorable findings. |
| Principle versus normative requirement | Consistent wording expresses design intent, not an Approved product gate. A pattern is context-dependent; binding requirements need a separate explicit decision. |

No new compulsory control or styling rule is introduced. Overlapping guidance and patterns are intentionally cross-referenced instead of deleting the original rationale.

## RM-10.03 — Evidence and its limits

Use these non-ranking evidence labels: **D** documented design or hypothesis; **T** technical observation of a synthetic fixture; **L** previously reviewed external literature with scope/access stated; **P** actual product workflow evidence; **U** voluntary user-comparison evidence; **N** negative or inconclusive result in its stated context. A T result cannot substitute for P or U; L does not automatically transfer. No P or U result supporting the five patterns was located in the reviewed snapshots.

| Hypothesis | Existing support | Disposition |
|---|---|---|
| H-C01 | T: RM-02 DOM dry run; SRC-024 technical guidance | Open: manual/assistive walkthrough and A/B benefit. |
| H-C02 | L: SRC-023 and SRC-026; mobile survey context limits transfer | Open: actual desktop context recovery and breadcrumb alternative. |
| H-C03 | T: five RM-03 task-view cases | Open: compare named view with inspector; access/speech in host. |
| H-C04 | T: RM-05 revision/restart/geometry cases; D: host alternatives | Open: multi-window comparison, native lifecycle. |
| H-C05 | T: six RM-03 dashboard steps | Open: discovery of older/excluded items; realistic scale. |
| H-C06 | T: RM-04 and VAL-01; L: SRC-027 abstract and SRC-028 bundled intervention | Open: blur versus save with actual users; no general timing rule. |
| H-C07 | D: ten RM-08 paper cases; L: SRC-010 and SRC-029–SRC-032 (different contexts) | Open: no adaptive implementation or participant evidence; keep Static baseline. |
| H-C08 | T: expander and continuity cases; L: SRC-025 interruption study | Open: native recovery and resumption effort. |
| H-C09 | T/N: RM-07 scoped preferences and one vs three Tab presses for standard vs pinned action from the note | Open: no sequential keyboard saving at that starting point; do not enable pin by default; measure other paths and setup/acceptance. |

The source register distinguishes public catalog/technical material, abstract-only (SRC-027), recorded full-text reviews and leads needing verification. The RM-10 review checks traceability of existing evidence, not the original publications anew; it does not complete RES-003, RES-004 or the literature agenda. No ISO 9241 or WCAG conformance is claimed. In particular, review of a web pattern does not establish benefit in native desktop, and light/gaze measurement research does not validate adaptive interface usability.

**Technical reproducibility:** eight Playwright scripts and their HTML inputs match the reviewed remote blobs in the integration snapshot. All eight passed `node --check` on 2026-12-26 (Node.js 24.24.0). Previous browser passes at 320 and 1,100 CSS pixels are recorded in the individual documents and the RM-09 transfer review. A new browser run was attempted on that date but failed before any assertion because the installed Chromium launcher points to a missing executable; Playwright 1.62.1 was present, its bundled browser executable was also absent. The other seven scripts were not launched after this environment failure. It is not a product test failure or a new successful browser run. Re-run all eight in a working Chromium environment, retaining logs and the candidate revision. RM-02 remains a prior jsdom dry run; RM-08 remains a paper walkthrough.

## RM-10.04 — Ergonomics, accessibility and research safeguards

| Area | Documentary/technical coverage | Requirement before claiming verified behavior in a product |
|---|---|---|
| Orientation and continuity | scope, state, focus, recovery and revision-conflict examples | Test direct entry, interruption, wrong-object avoidance, restart and return on the actual host, using fictional data. |
| Keyboard and input | previous keyboard routes, shared save operation, error recovery, focus | Manually verify focus visibility/order, actual OS shortcuts, alternatives, no traps, correction without data loss. |
| Assistive technology | prior selected accessibility-tree checks; label/status guidance | Use real screen reader(s) for the applicable platform, note software versions and spoken output; screen-reader speech was not tested. |
| Visual and individual needs | previous 320/1,100 widths; RM-07 200% root text and forced-color emulation | Check actual reflow, text enlargement, system color/contrast settings, reading order, warning visibility, pointer and other relevant access needs. Emulation is not universal accessibility. |
| Cognitive/physical/emotional ergonomics | research questions, measures and optional settings | Record burden, errors, sense of control and preference separately; no diagnosis, no unmeasured inference. |
| Privacy and safety | ethics checklist, local/minimal data, separate permissions, static fallback | Review purpose, consent, access, retention, withdrawal, third parties and stop before persons are involved; no covert measurement. No independent external oversight presently documented. |

Retain safeguards as project research boundaries, not claims of legal compliance or a product certification. No participants were recruited, no personal data collected and no cameras operated for this review.

## RM-10.05 — Scope and status of guidance

- **Principles:** the 13 Foundation statements are agreed direction in a working draft. Keep their IDs and wording; owner review of SDP-001 is still required.
- **Recommendations/patterns:** use selectively in context, with evidence, alternatives, counterexamples and scope; do not declare dashboard, breadcrumb, expander, modes or a window model compulsory.
- **Hypotheses/open questions:** H-C01–H-C09 and all 74 TODO tasks retain their open status; optional workstreams may be deferred, not relabeled completed.
- **Research safeguards:** the existing ethics boundaries apply to research activity and cannot be bypassed by a design preference.
- **Binding requirements:** none newly created by RM-10. Any future binding profile must define scope, language of requirements, verification, exceptions, accountable approval and transition/version rules before adoption. Do not change another project's Approved baseline.

Scope recommended for 1.0: visual human–computer interfaces, desktop and web, with proportionate advice for small utilities and larger workspaces; mobile, native platform specifics, CLI adaptations, automatic appearance, sensing and self-learning are context-specific/unvalidated or separate work, not universal support claims. The title 1.0 would signify a maintained informative edition, not research completion.

## RM-10.06 — SASD responsibility and transfer

| Project | Proposed relationship |
|---|---|
| SDP | Own rationale, stable IDs, evidence, candidate patterns and review method. |
| Product project | Own use cases, authorization, domain/persistence correctness, platform/accessibility and adoption decisions; preserve good existing UI. |
| SASD UI Toolkit | Implement reusable behavior only after concrete, credible consumer need and independent verification; not a mandate to build a new toolkit. |
| Development Standard and RDS | Link informative guidance, use proportionate project review. Development Standard PR #8 is still open at `51f11800cc341ada9cf8b87ea0b76cc933c1a52c` on the review date; its previously recorded Quality Gates failure and TaskHost pass are not SDP approvals. Automated generator/prompt integration remains open. |
| Future SASD Quality Gates | Candidate questions before implementation, merge and release may be derived from SDP. No mandatory gate introduced here. Standards project owns enforcement, exception authority and evidence expectations. |
| SASD Ethics Standard | Separate integration once responsibility and process are clear; no current independent oversight inferred. |
| Potential design system | Own reusable visual tokens and interaction specs if explicitly approved; do not duplicate SDP rationale or product state. |

Review candidates remain PIMS scope/archive, Workbench conflict/recovery and a small GUI-based RDS tool's error/save route, as outlined in [product transfer](../guidelines/PRODUCT-TRANSFER.md). No product repositories were altered. Before implementation ask which real task and friction justify a change; before merge verify behavior, context, access, draft and recovery; before release verify platform/accessibility and document limitations. These questions are informative until separately approved.

## RM-10.07 — Open findings and prioritized follow-up

| Priority | Next bounded action | Acceptance evidence / ownership |
|---|---|---|
| 1 | Review the integration candidate and predecessor PRs; resolve overlap once | Owner review of combined diff, original histories retained; no duplicate cherry-picks. |
| 2 | Re-run eight browser scripts using verified Chromium and manually walk RM-02 case X in both variants | Record revision, browser/version, viewport, keyboard, screen reader and stopwatch rehearsal; document failure or pass, with no fabricated participant observations. RM-02/RM-03 through RM-07. |
| 3 | Review one small real product workflow with a keyboard and real assistive technology | Scope, error correction/recovery, visible status, no unintended data change; choose product and test context with owner. SDP-002, SDP-028, SDP-043. |
| 4 | Choose a bounded comparison after ethics review: expander or VAL-01 | Protocol, explicit authorization, voluntary participants if appropriate, correctness, effort, acceptance and limitations. SDP-004/005; RES-007/009. Document unfavorable or inconclusive outcomes. |
| 5 | Reconcile source access, maintenance and standard boundary | Verify selected claims from accessible actual sources where needed, note missing full text; decide ownership and risk/exception/change process. SDP-001, SDP-041, SDP-042; RES-002/003. |
| Deferred independently | URT hardware, VIS calibration, AUI automation/learning, knowledge platform or research radar | Keep all associated tasks and decision gates. No implementation until concrete need, feasibility, ethics and authorization. |

Recommendations for later RM-11–RM-18 are a possible second phase, not yet numbered in the canonical roadmap. Do not start new milestones to bypass the outstanding 1.0 decision. Retain all original tasks; evidence for one part does not close a broader task.

## RM-10.08 — Bilingual integrity and verification

The integration snapshot had 34 pairs; the new readiness record creates a further pair. Checked corresponding Markdown paths, sets of principle/task/decision/hypothesis/source/pattern and case IDs, ordered original backlog checkboxes, unique primary Roadmap assignments, relative file targets and heading fragments using a GitHub-style slug approximation. Compared shared-file added lines with the pinned branch snapshots and checked all uniquely added paths. Source references were registered in both languages and the README links the readiness record and all local examples.

Checks are reproducible by inspecting the Git tree, comparing blob hashes, enumerating stable IDs/checkboxes and relative links in both editions, and computing SHA-256 of the RM-02 HTML; use `node --check examples/<milestone>/check-*.cjs` per script and the documented Playwright commands in a prepared environment. Structural ID parity and link checks are not professional translation, external-link validation or full semantic equivalence. Review the English and German wording jointly before release. All changes remain in the integrated review candidate until explicitly accepted.

**Candidate check result:** 87 files, 35 Markdown pairs (32 active, three historical), 618 relative Markdown link occurrences including existing fragments, no missing targets or ID-set mismatches; 13 principles, 74 unique open tasks/assignments (including all 61 earlier archived tasks), 32 decisions including D-32, 32 source IDs, five patterns and eight HTML/eight script files. All ten report sections and seven release criteria present in both languages.

## RM-10.09 — Proposed release gate for an informative 1.0

| Gate | Result in this assessment | Evidence required to change result |
|---|---|---|
| G10-01 Completeness and lineage | Pass for candidate | Preserve both languages, all IDs, tasks, provenance and archive on the actual accepted revision. |
| G10-02 Coherence and boundaries | Pass for documentary review | Owner agrees wording; record alternatives, known conflicts and scope; no normative claims. |
| G10-03 Evidence traceability | Conditional | Record verified source access/limits and prior tests; restore fresh technical regression run. No unsupported generalization. |
| G10-04 Practical applicability and inclusive interaction | Open | At least one representative, bounded product review and real assistive-technology walkthrough; report failures and disposition. |
| G10-05 Risk and ethics | Conditional | Keep privacy/ethics boundaries and explicit absence of independent oversight. No unresolved unacceptable risk in any approved study. |
| G10-06 Integration and maintenance | Open | Review and accept integrated documentation branch, designate owner and update/review method; no other project needs automatic adoption. |
| G10-07 Explicit decision and release | Open | Owner chooses status and approves the exact bilingual release candidate; then update version and changelogs and tag/release separately. |

No numerical score averages away missing gates. An unresolved G10-04 or G10-07 blocks the recommended 1.0 release; G10-03, G10-05 and G10-06 must be resolved or scoped transparently by the owner without mislabeling evidence. A negative research result is not a release blocker if documented and speculative guidance is not asserted as proven. Full completion of all 74 tasks, every research idea and universal validation are not 1.0 prerequisites.

## RM-10.10 — Decision proposal and conclusion

**Proposed working decision D-32:** retain SDP as an independent, informative philosophy and prepare a bounded 1.0 candidate once the gates above are met. Do not adopt a binding standalone standard or Development Standard profile now; both remain future options. The documentary assessment is complete enough for owner review. The evidence and authorization gates remain open, so 1.0 is not released and RM-10 is not declared fully closed.

The owner may accept the informative direction, request a narrower scope, or defer the release. Approval of this audit or merging its documentation is not approval of 1.0, research with people, product changes or mandatory gates. After completing the prioritized checks, record a dated owner decision, exact accepted commit, release scope, exclusions and remaining tasks. Only then change the version and create a release. Continue maintenance with stable IDs, bilingual updates, evidence classification, change rationale and recorded exceptions.

**Next individual task:** review the unified candidate with the owner, then restore a working browser test environment and run the already specified RM-02 manual walkthrough. Preserve the existing working Foundation in the meantime.
