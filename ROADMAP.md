# SASD Human Interface Standard (SHIS) — Roadmap

[Deutsch](ROADMAP.de.md)

**Planning edition:** 0.1 · 2026-12-18  
**Foundation:** 0.1 — Philosophical Foundation (working draft)  
**Status:** proposal for review; no release authorization, implementation mandate, fixed deadline or normative product requirement  
**Baseline:** [main, 3ce8db7](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/3ce8db7ee9e3708a004e35afddead0fe7522c958)

> **We aim to make complexity manageable, not to reduce capability.**

## 1. Purpose and long-term objective

SHIS evolves the independent SASD Screen Design Philosophy (SDP) approach to the visual human–computer interface into a human-interface standards project. The documented established scope remains intact; additional profiles are proposals. Its objective is to make capable software quickly learnable, safely manageable and sustainably usable by people with different abilities, experience, tasks, working conditions and situational needs. The software should follow the user's thinking and working practices, not force the user to adopt the application's architectural structure.

The roadmap translates the existing [Foundation](PHILOSOPHY.md), [decisions](decisions/FOUNDATION-DECISIONS.md), [guidelines](guidelines/SCREEN-DESIGN.md), [research agenda](research/RESEARCH-AGENDA.md) and [TODO](TODO.md) into a practicable direction. It does not replace those documents. It makes dependencies, concrete outputs, criteria for reviewing outcomes and reasons for deferring topics visible. It is intentionally not an inventory of mandatory controls or a plan to implement every idea.

The overarching questions remain:

- Does the interface help the user concentrate on the actual task rather than on operating the software?
- Does the user know, with little mental effort, where they are, what they are working on, what state the work is in, and how to continue?
- Can the user find and use important functionality even when it is not continuously visible?
- Can the interface grow in capability and information volume without an equivalent increase in perceived complexity?
- Does a proposed change reduce total avoidable burden or move it to searching, navigation, configuration, window switching, relearning or uncertainty?
- Is the change accepted, accessible, predictable and reversible where appropriate?
- What evidence supports a change, and what evidence would cause us to withdraw it?

Corporate identity, corporate design and visual fashion are not the core of SHIS. Click counts and mouse travel are useful secondary observations, not optimization targets in isolation. Dashboards are welcome when they provide a useful entry point and overview. PIMS and other SASD applications remain examples here, not implementation assignments.

## 2. Current baseline and separate work already in progress

| Item | Verified state at planning time | Consequence |
|---|---|---|
| Foundation 0.1 | Thirteen principles, initial guidelines, review and working documents already usable | Begin with the existing text; do not restart foundational discussion |
| Repository | Independent public repository with bilingual documentation, verified import and existing MIT license | English .md and complete German .de.md maintained together |
| Backlog | 74 original open tasks: SDP 29, URT 16, VIS 9, AUI 10, RES 10 | IDs and exact task wording remain authoritative in TODO; no task closed by planning |
| Research | 22 initial source IDs, nine cross-cutting hypotheses, research briefs and templates | Initial leads, not a systematic literature review or empirical validation |
| 0.2 work | [Navigation and expander protocol](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/1) merged at [0a666a7](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/commit/0a666a73af3dd11d23fe71a95f2c7531482c1e3d), immediately following the [roadmap](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/2) | Local mock editor and [technical dry run](research/DESKTOP-EXPANDER-PILOT.md#technical-dry-run--2026-12-18) available. Manual browser walkthrough and participant results are pending |
| Development Standard | [PR #8](https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8) open and unmerged, canonical bilingual Foundation linked on its feature branch | Informative guidance only. [Quality Gates](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410248) failed; [TaskHost reference baseline](https://github.com/Robin-Goerlach/SASD-Development-Standard/actions/runs/50287410258) passed at the checked revision. Resolve and verify in that project; generator integration not demonstrated |
| Research ethics | Provisional self-commitment; no independent external oversight | Review each study before it starts; no claim of external approval or legal compliance |

The header preserves the starting point of the planning edition. The table records the reconciled work status after both merges.

## 3. Planning model

### 3.1 Three cooperating work layers

1. **Principles and practical design:** immediately useful recommendations, decision aids and review routines. Main workstream; independent of specialized research hardware.
2. **Research and evidence:** critical reading of standards and studies, small comparative investigations, longer-term observations, ethical safeguards, knowledge management and independent research subprojects. Can begin in parallel where useful; evidence feeds back into the practical layer.
3. **Product and architecture transfer:** proportionate application in a suitable product development cycle, optional reusable toolkit patterns and informative Development Standard links. Concrete changes, implementation responsibility and release approval stay in the receiving project.

A topic may enter more than one layer. Architecture and accessibility should be considered early, not postponed until their dedicated milestone. Each iteration should select one tightly scoped question, even when the roadmap has many future topics.

### 3.2 Priority and status

- **Now:** preserve the baseline, agree on the roadmap and finish review of the proposed 0.2 material. Apply the current useful review voluntarily.
- **Next:** improve orientation, then address information and interaction load, input support and proportionate architecture as real issues arise.
- **Parallel:** evidence, ethics, accessibility and lightweight knowledge management, at a scale compatible with the project's available resources.
- **Conditional/later:** measurement tools, environmental adaptation and self-learning UI, only after an explicit separate decision and relevant feasibility, safety and benefit checks.
- **Deferred/rejected:** document the reason and what could justify reconsideration. Rejection of a pattern is a valid result.

Use the TODO's existing completion rules. For milestone planning distinguish *proposed*, *in progress*, *reviewable*, *observed/tested in a stated context*, *deferred*, *rejected* and *closed with evidence*. A version label or delivered documentation is not proof of usability. No mandatory schedule, staffing estimate, arbitrary deadline, commitment to a specific toolkit or expectation that every exploratory task will result in software is introduced.

### 3.3 Milestones and versions

The labels below are a proposal to make the earlier topic sequence concrete. They are not irrevocable release numbers. Separate earlier ideas for guideline, review and comparative-study releases may be combined or divided, because each iteration should deliver useful guidance, a review route and an appropriate evidence plan. Apply critical feedback before confirming version boundaries.

| Milestone | Proposed version/topic | Planned outcome | Ordering |
|---|---|---|---|
| RM-00 | 0.1 — Foundation and planning | Usable baseline, roadmap and traceable review | Foundation already exists; roadmap awaits review |
| RM-02 | 0.2 — Navigation, orientation and component reduction | Actionable decisions, expanded review, small no-camera comparison | Immediate |
| RM-03 | 0.3 — Dashboards, information scalability and expert views | Useful entry/overview, discoverable capability, scalable information | Builds on orientation; can address urgent issues early |
| RM-04 | 0.4 — Input ergonomics and inclusive interaction | Supportive validation, concise help, alternative paths | Can overlap with previous milestones |
| RM-05 | 0.5 — Presentation architecture and continuity | Proportional architecture decisions, safe work context and recovery | Early consultation; dedicated consolidation here |
| RM-06 | 0.6 — Research foundation and validation | Evidence register, repeatable reviews, acceptance and long-term observations | Starts now, consolidates here; not a prerequisite for basic use |
| RM-07 | 0.7 — Configurable workspaces and individual needs | Stable default plus user-controlled variants | Only where product needs justify configuration |
| RM-08 | 0.8 — Adaptive interfaces and research integration | Evidence-based, separately controlled adaptation candidates | Conditional; independent research instruments not mandatory |
| RM-09 | 0.9 — Consolidation and product transfer | Reusable patterns, cross-project evidence and integration proposals | After sufficient selected results |
| RM-10 | 1.0 — Mature philosophy decision | Reviewed, coherent foundation with known limitations and maintenance process | Readiness decision, not a deadline or certification |

Research paths URT, VIS and AUI have their own stage gates, not synchronized software releases. A usable SHIS 1.0 must not depend on camera-based measurement or successful self-learning. The proposed 0.8 milestone can be limited to documented research conclusions or intentionally deferred features.

## 4. Main milestones in detail

### RM-00 — Foundation and planning (0.1)

**Purpose:** preserve the agreed direction and make further work traceable.

- Review the original thirteen principles with the project owner; preserve IDs and record justified changes instead of silently rewriting them.
- Use the existing voluntary review and initial patterns without waiting for the entire roadmap.
- Acknowledge the independent repository and bilingual convention already established. Complete the remaining informative desktop linkage in the Development Standard through its own review, including the failed quality gate; do not change the Approved baseline or release requirements.
- Agree or revise the proposed work sequence; keep the distinction between Foundation, roadmap, backlog, research briefs and project-specific requirements.

**Outputs:** reviewed roadmap; dated baseline and decision record; intact backlog; repository cross-links.

**Review criterion:** foundation and open questions remain traceable; priorities are understood; no false claim of validation, external oversight or completed automation. The unresolved areas of repository integration remain open.

### RM-02 — Navigation, orientation and component reduction (0.2)

**Purpose:** enable users to recognize location, work object, state and meaningful next steps, especially under time pressure or after interruption. Reduce visible burden without hiding critical functionality.

1. Distinguish domain hierarchy (breadcrumbs, including desktop where appropriate), actual navigation history (Back), main navigation, object/project/window title, progress, saved/dirty state and next actions.
2. Define examples for direct entry from search, two similarly named objects in different projects, active filters, overlapping contexts, interrupted work, unsaved drafts and critical actions with explicit target and consequences. Do not prescribe a rigid sequence for non-linear work.
3. Compare permanently visible sections, expanders/accordions, tabs, side panels, context menus, modal/modeless dialogs and separate windows. Choose using importance and frequency, comparison needs, dependencies, error risk, discoverability, focus, space and resumption. A rare but important function cannot disappear merely because it is rare.
4. Address keyboard/focus behavior, screen-reader exposure of state, visible errors in collapsed areas, contextual links to affected inputs and small display behavior. Maintain feature parity between comparison variants.
5. Define placing new AI-generated UI controls by intended task rather than default insertion on the dashboard. Consider existing working patterns and explain why a new permanent component is necessary.
6. The integrated [protocol](research/DESKTOP-EXPANDER-PILOT.md) uses the same fictional record editor with always-visible or initially collapsed delivery details. The thresholds remain provisional. A breadcrumb comparison remains a later work package.

**Outputs:** versioned extended guidelines, practical pattern selection matrix, short review extension, one exploratory protocol with synthetic data; after authorization, a local minimal mock-up and documented dry run; subsequent optional comparison and design recommendation or revision/negative result.

**Evidence/review:** task correctness, discoverability, error recovery, resumption, navigation effort, time and subjective workload/preferences measured separately; no camera is necessary. A self-run checks the setup, not general effectiveness. A participant study is contingent on ethics review, voluntary informed consent, accessibility and the finalized method.

**Completion boundary:** a useful draft can be released with explicitly pending evidence after project-owner approval. Do not call accordion universally superior or close user-acceptance and validation tasks without results. The milestone is not authorization to modify PIMS or build a research platform.

### RM-03 — Dashboards, information scalability and expert views (0.3)

**Purpose:** retain dashboards as welcoming overviews, not overloaded all-purpose workspaces; allow growth in data and available functions while maintaining orientation.

- Define dashboard purpose by product: status overview, priorities, current work, recent activity and meaningful next actions; distinguish entry, workspace, list/explorer, editor, inspector, settings, monitoring and report. Consider direct entry or resumption rather than forcing a dashboard on a small single-purpose tool.
- Give overview summaries, drill-down, relevant counts and warnings a defined role. Avoid redundant widgets, permanent settings/editors and misleading empty or clipped states. Do not fix universal tile counts.
- Explore the product-dependent requirements for search, filters, favorites, recent/active items, archive, sorting/grouping, saved views and explicit active restrictions/visible result counts; preserve access to excluded data and a reset. Archive is not deletion. Importance is not identical to recency or frequency.
- Investigate information depth, density, guidance, professional role and expertise separately. Explore Guided, Standard, Advanced, Expert, Diagnostic as examples of levels or task-specific views, not a required set or an authorization hierarchy. Standard must be useful without configuration. State and consequences of switching must remain predictable and reversible; no warnings or significant functions hidden.
- Compare desktop, web and mobile contexts where applicable: menus, tree navigation, context menus, docking, panes, responsive layout and small screens; avoid assuming the prevalence or usefulness of any pattern without data.

**Progress:** Design aids for [dashboards and filters](guidelines/DASHBOARD-SCOPE.md) and [task-specific views](guidelines/TASK-VIEWS.md) include synthetic walkthroughs. The view change accounts for drafts, focus, access and separate tabs. The [five task-view cases](guidelines/TASK-VIEWS.md#technical-walkthrough--2026-12-18) passed in the browser prototype. The [six dashboard and filter steps](guidelines/DASHBOARD-SCOPE.md#technical-walkthrough--2026-12-18) also passed in the browser prototype. Spoken screen-reader output, practical product checks and possible comparisons remain open.

**Outputs:** dashboard and information-scaling design aid, possible presentation profiles, example counterpatterns, accessibility/discoverability review and a small comparison when justified.

**Review criterion:** common work is recognizable, rare tasks remain reachable, visible subset/context is clear, and users can find and restore a familiar view. Evaluate H-C03 and H-C05 where feasible. Evidence from a project is scoped to its data, roles and tasks.

### RM-04 — Input ergonomics and inclusive interaction (0.4)

**Purpose:** help prevent errors and ease interaction without generating unnecessary alarm, automation ambiguity or barriers.

- Evaluate timing of validation; neutral required-field indication before input, meaningful incomplete versus invalid states, correction instructions and appropriately visible saved/valid states. Test whether red/green borders reassure or create visual strain. Never rely on color alone; a syntactically valid value may be wrong in the domain.
- Evaluate positive feedback, error summary, route to the affected input (including hidden/closed sections), preservation of entered data and recovery. Critical operation feedback must be understandable.
- Make tooltips concise and useful (purpose, effect, prerequisite), without hiding essential information exclusively in a mouse hover. Provide accessible equivalents.
- Evaluate defaults, suggestions, autocomplete, prefill and templates. Distinguish suggested values from confirmed data; explain source and consequences; preserve the user's final decision.
- Support keyboard shortcuts, focus order, alternative paths and discoverable commands where appropriate. Avoid automatic reassignment of established shortcuts.
- Make accessibility and individual needs cross-cutting: visual, motor and cognitive requirements, contrast, readable type, target sizes, OS preferences and assistive technologies, keyboard and non-color signals. Do not require diagnosis or treat red–green deficiency as the only case.

**Progress:** [Input validation](guidelines/INPUT-VALIDATION.md) has a mock form and browser check. Accessible help and explicit adoption of a suggested value were checked in the same form. The save button and keyboard shortcut share a tested path. Comparative evidence and assistive-technology checks remain open.

**Outputs:** supportive input guideline, feedback/validation state examples, alternative-path review, example tasks and a scoped comparison of one interaction detail.

**Review criterion:** no avoidable critical errors or accessibility barriers within the examined context; completion and error recovery checked; pressure, confidence and preference not inferred from speed. Record H-C06 results and any remaining accessibility limitations. Accessibility remains a condition of work from 0.2 onward, not a feature postponed until this milestone.

### RM-05 — Presentation architecture and continuity (0.5)

**Purpose:** ensure that the technical presentation architecture supports the task rather than dictates the workflow; avoid both future rework and premature generic infrastructure.

- Examine single window, SDI, MDI, tabs, multiple/disconnected windows, modal and modeless dialogs, docking and hybrid approaches using the existing [architecture brief](architecture/PRESENTATION-ARCHITECTURE.md). Compare parallel workflows, direct visual comparisons, focus, resource/lifecycle management, context loss and monitor changes.
- Separate domain use cases, data integrity and authorization from presentation host, navigation history, view/edit state and preferences. Presentation mode is never a permission decision. One command can have several suitable access paths.
- Plan explicit contexts, versioned data conflict handling, draft and dirty-state management, unsaved-change protection, refresh rules, session restoration and recovery. Do not silently overwrite drafts or restore stale work blindly.
- Evaluate whether the existing proportionality model P1–P5 is useful: simple tool to configurable workspace, not a quality ranking or a requirement to construct a universal window manager.
- Investigate error paths and regression cases: wrong active context, simultaneous edits, closed or invalid window positions, different monitors, stale preferences, app restart, changed layout/version and fallback.

**Progress:** [Draft continuity across views](architecture/WORK-CONTINUITY.md) specifies state boundaries and four review cases. Revision conflicts passed in the browser prototype. Draft recovery after a browser restart was also checked. Window recovery after a monitor or layout change was simulated and browser-tested. Native window lifecycle and product transfer remain open.

**Outputs:** architecture decision aid, UML/module responsibility sketches if useful, risk and test matrix, example use cases without tool-specific mandates. Record final architecture decisions in the respective product when separately authorized.

**Review criterion:** clear context, safe saved/unsaved state, appropriate window lifecycle and recovery; domain integrity and access constraints are independent of appearance. Assess H-C04 and H-C08 in relevant workflows and document trade-offs.

### RM-06 — Research foundation, acceptance and validation (0.6)

**Purpose:** establish a traceable scientific and practical basis while maintaining early usefulness.

- Systematically process the [research agenda](research/RESEARCH-AGENDA.md) and [source register](research/SOURCES.md). Evaluate ISO 9241 (notably parts 11, 110 and 115, subject to verified title, edition and access), accessibility guidance and newer/older HCI/ergonomics studies, including primary studies and systematic reviews. Distinguish source type, actual full-text access, method, sample, setting, effect, uncertainty, limitations and transferability. Do not treat technical documentation as ergonomic evidence.
- Keep source metadata, normative requirements, reported results, SASD interpretations, competing hypotheses, recommendations and limitations separate. Build an initially Markdown-based knowledge base using the [literature template](templates/LITERATURE.md); consider a research radar and later Workbench/Research Notebook integration only when demonstrated useful.
- Develop practical comparative and observational methods with the [experiment template](templates/EXPERIMENT.md). Test one question per small study. Match tasks, functionality and data; record user familiarity, device and configuration. Reduce order, practice and fatigue effects; describe missing data/assistance, measurement limits and negative results.
- Study first-use learnability, mastery, recognition after a break/version change, sustained usability with data and function growth, interruptions and resumption. Measure completion, correctness, time, errors/recovery, discoverability, switching, configuration effort and workload; evaluate subjective trust, acceptance, perceived control and reasons for rejection independently. Do not infer mental states from gaze.
- Review whether the research methods themselves introduce burden or affect behavior. Avoid unnecessary stress tests; use controlled synthetic tasks where possible. Consider independent feedback, particularly for heightened risks.
- Develop a small repeatable review and evidence matrix per selected guideline. A recommendation may remain provisional, be restricted to a context, revised or rejected. No claim of universally effective design from an individual self-test or small exploratory sample.

**Progress:** The [evidence register and VAL-01](research/VALIDATION-EVIDENCE.md) link existing checks to open hypotheses. Two form-validation sources include their access status. Both variants passed the browser dry run. Participant findings are pending.

**Outputs:** structured source and findings records, protocols and anonymized/non-personal results, hypothesis status register, documented limitations and guidance updates. Initially no dedicated software system required.

**Review criterion:** a reviewer can trace an assertion to its source or experiment, understand its limitations and reasoning, and identify contradictory findings. Ethics and accessibility are integrated; do not postpone research safeguards until 0.6.

### RM-07 — Configurable workspaces and individual needs (0.7)

**Purpose:** investigate whether software can grow with users without making them maintain the UI themselves.

- Investigate an effective default interface plus optional user-controlled configurations: favorites, saved views, workspace arrangement, information density, task-specific expert depth, quick access and individual accessibility.
- Separate configurable preferences from context-driven rules and learned suggestions. Use **Stable Core – Adaptive Workspace** as a hypothesis: stable navigation, orientation landmarks, fundamental command locations/meaning and safety-critical functions; selected detail regions or views may change.
- Explore configuration costs, discoverability, user explanation, preview/reset, manual override and safe fallback. Consider version migration and restoration of a familiar layout/accessible default.
- Compare conventional fixed layout, user-managed quick access and customized views before considering automatic movement. Use H-C09 to assess benefits versus setup effort.

**Technical work package complete.** The [RM-07 outcome](guidelines/WORKSPACE-PREFERENCES.md#rm-07-work-package-outcome) documents the configuration model and compares the fixed default, compact view and pinned command. Chromium checks cover restoration, migration, storage failures, narrow layouts with enlarged text and forced colors, and accessibility tree semantics. The pinned command takes two extra Tab presses from the note. Keep the standard command as the baseline and the pin as a comparison variant. The manual pilot, screen-reader use, individual accessibility needs and H-C09 acceptance remain open.

**Outputs:** configuration model and interaction guidance, restoration/compatibility test cases, one scoped comparison or decision against unnecessary configuration. No workspace platform mandated.

**Review criterion:** default usable without setup; users can reliably understand, alter and revert settings; accessibility and safety-critical access remain preserved. A result against configuration is legitimate.

### RM-08 — Adaptive interfaces and integration of optional research (0.8)

**Purpose:** investigate adaptation only where it supports real needs, maintaining stable orientation and human control.

- Address rule-based environmental adaptation separately from behavior-based learning. Distinguish system time/date, weather, actual illumination, device, task and individual needs. Provide independent switches/settings for offered signals, preview/reset, static accessible fallback and manual preferences that take precedence.
- Explore stable, unobtrusive highlighting or resizing within fixed layout regions instead of automatic relocation of frequently used commands. Verify focus, neighboring positions, access to rare important commands, acceptance and predictability (H-C07).
- Prefer mixed initiative: explainable recommendations accepted or rejected by the user; opt-out, undo, reset and safe fallback. Explore local and minimal usage data. No covert learning, compulsory telemetry or permissions changes.
- Feed confirmed or limited findings from separate URT/VIS/AUI investigations into design guidance. Weather is an indirect context cue, not a reliable measure of actual room light. An ordinary webcam is only a candidate, not required instrumentation.

**Outputs:** conditional adaptation patterns and evidence, static fallback specification and independent research summaries; prototype only after explicit authorization and required checks.

**Review criterion:** measured benefit beyond novelty, no unacceptable disruption or privacy risk, stable controls and user control maintained. If benefit or feasibility is insufficient, document the negative result or defer implementation; the rest of SHIS remains usable.

**Design and evidence review complete.** The [RM-08 review](guidelines/ADAPTIVE-WORKSPACES.md) specifies a static fallback and manual override, separates signal types and research, and walks through ten synthetic cases. The fixed view remains the baseline. An explainable, reversible suggestion in a fixed region is a comparison candidate. Implementation and participant testing are deferred. H-C07 remains open.

### RM-09 — Consolidation, design patterns and product transfer (0.9)

**Purpose:** consolidate the mature parts of prior work without turning the philosophy into an oversized toolkit or burdening all existing products.

- Review cross-context results; identify which recommendations transfer to desktop or web, which are product-specific and which remain hypotheses. Cover small tools and complex workspaces; do not generalize from one flagship application.
- Convert sufficiently mature guidelines to documented candidate design patterns: context, problem, forces/trade-offs, alternatives, example/counterexample, accessibility, architecture implications, evidence status and revision history.
- Assess concrete opportunities in product projects when weaknesses or suitable cycles are identified; do not redesign working screens indiscriminately. PIMS examples remain illustrative unless separately authorized.
- Evaluate fit with SASD UI Toolkit, design system, Development Standard and RDS. Share proven reusable patterns only when reuse justifies implementation; decide responsibilities to avoid duplicated or premature infrastructure.
- Verify informative Development Standard desktop adoption and future optional project-prompt/generator linkage. If that later work is approved, regenerate catalog/hashes and test desktop and non-desktop routing. Do not claim automatic adoption merely because a link exists.

**Outputs:** maintainable pattern collection, explicit scope/evidence labels, compatibility/transfer notes, cross-project references and prioritized improvement proposals. No mandatory release gate for products.

**Review criterion:** practical feedback and limitations inform the patterns; conflicting evidence and changes are traceable; architectural and research proposals remain proportionate.

**Consolidation complete for review.** The [RM-09 pattern catalog](guidelines/DESIGN-PATTERNS.md) records five candidates, evidence and limits. The [transfer review](guidelines/PRODUCT-TRANSFER.md) distinguishes small tools and complex workspaces, prioritizes product reviews, verifies the informative desktop proposal and records responsibility and future routing checks. Eight browser scripts were rerun. Product changes, participant evidence and automated prompt routing remain open.

### RM-10 — Mature philosophy decision (1.0)

**Purpose:** decide whether a stable 1.0 edition is justified and how it should relate to other SASD standards.

A 1.0 candidate is ready for discussion when:

- The agreed core principles, guidelines, review approach and practical architecture guidance are coherent, bilingual, traceable and useful in relevant contexts.
- Selected claims have appropriate source reviews or practical evidence with clearly stated scope; unresolved questions, negative findings and excluded topics are explicitly identified. No need to solve every research idea first.
- Accessibility, continuity, error prevention, acceptance, privacy and human control are adequately accounted for within the declared scope.
- Product transfer and maintenance responsibilities are understood; the documentation can evolve without breaking stable IDs or silently imposing obligations.
- The available degree of review and oversight is transparent, and risks are not disguised as resolved.

Naming and direction decision D-33 establishes SHIS as an independent standards project with an informative Foundation. Still explicitly decide whether and which candidate requirements become binding or inform a Development Standard profile. Decide the scope, maturity criteria, exceptions, review and transition rules before making any binding requirement. Obtain the project owner's explicit approval; 1.0 does not itself mean certification, full ISO compliance, universal validity, completion of all 74 tasks or external ethics approval.

**Review status 2026-12-26 (before merge):** [RM-10.01–RM-10.10](decisions/RM-10-READINESS.md) have been addressed in the documentary assessment. The integrated review candidate preserves open predecessor PRs #5–#10; no acceptance on main or release approval is implied. Scope, evidence, accessibility, maintenance and normative boundary have been assessed. The owner decision and pending practical/technical evidence currently prevent full closure of RM-10.

**Follow-up 2026-12-26:** PR #11 merged; 9/9 browser scripts passed after test correction; PIMS source review completed. [Findings, limits and open gates](research/RM-10-FOLLOWUP-2026-12-26.md). Next practical task: Windows and actual assistive-technology rehearsal. No 1.0 approval.

## 5. Separate research paths and stage gates

These paths remain independent research topics. Their planned stages do not authorize any application or sensor implementation. Results may be reported into the main roadmap even if no prototype is built. Only after a separate discussion should names, repositories, technical stacks, cost/effort and further milestones be chosen.

### URT — Eye tracking / Usability Research Toolkit (tentative name)

Primary brief: [EYE-TRACKING](subprojects/EYE-TRACKING.md). The working question is whether visual interface design supports purposeful work; it is not whether a person is performing well.

| Stage | Investigation and result | Advancement/stop condition |
|---|---|---|
| URT-A — literature and measurement requirements | Evaluate existing webcam methods, verified studies, target regions on the screen, single vs dual cameras, camera geometry, frame rate, synchronization and limitations | Define task-specific accuracy/precision and target discrimination requirements before selecting hardware; no invented accuracy claims |
| URT-B — technical feasibility and calibration | Small synthetic/technical feasibility tests; single-monitor candidate; independent calibration/test points, drift, glasses, head pose, distance, lighting, repeatability, missing data and uncertainty | Validate measured error distributions, latency and coverage against predeclared requirements; a second camera does not guarantee improvement. If inadequate, restrict to coarse regions or stop |
| URT-C — controlled local measurement design | Assess Windows/Linux/Wayland/macOS constraints; visible user-start/stop sessions, camera selection, permissions, timeouts, safe resource release, optional non-content events and data minimization | No hidden observation, permission bypass, recording of keyboard content or employee monitoring. Study-specific ethics review and consent before any measurement involving people |
| URT-D — search-versus-purposeful-work question | Known tasks and target regions, start, first gaze/action, revisits, successful completion and independent feedback; consider reading, comparing, thinking, distraction, interruption and look-away as alternative explanations | Evaluate metrics only at validated spatial/temporal resolution. Unknown cases remain unclassified; do not infer competence, emotions or individual productivity from gaze |
| URT-E — analysis and optional integration | Heatmaps and gaze paths with uncertainty, coarse regions if necessary; compare voluntary data, task events, times, errors, feedback, and instrument effects on behavior | Report limitations and failures; consider search-phase heuristics/model only after validation. Optional semantic integration in SASD products is a later separately authorized decision |

The geometric example from the brief (60 cm and 1.4° approximately 1.47 cm lateral deviation) is a starting point for target-size reasoning, not a measurement of webcam accuracy. If ordinary cameras cannot discriminate required targets, a no-camera study, coarse-region measurement or appropriately validated reference instrument is preferable to unjustified precision. Camera data are not required for a useful screen design review.

### VIS — Color theory and visual environment measurement

Primary brief: [VISUAL-ENVIRONMENT](subprojects/VISUAL-ENVIRONMENT.md). The initiator's own calibration idea is reserved for its separate discussion; this roadmap does not settle it.

| Stage | Investigation and result | Advancement/stop condition |
|---|---|---|
| VIS-A — quantities and reference plan | Distinguish illuminance, luminance, computed contrast, perceived contrast, reflections and individual perception; investigate independent references, sensor geometry and confounding camera/display settings | Agree the measurement question and reference method, including the initiator's proposed calibration; no absolute lux/luminance claim from an uncalibrated webcam |
| VIS-B — feasibility and calibration | Compare appropriate ambient light sensor and relative webcam estimates; test repeatability, calibration independent of monitor/camera settings, automatic exposure, gain and white balance | Quantify uncertainty and useful range; stop or choose a simpler sensor/reference when inadequate |
| VIS-C — brief optional light measurement | Investigate initialization/stabilization time, configured intervals and time limit, permissions, visible state, energy and video-conference contention; release camera on every end/error | Explicit purpose-specific revocable opt-in, off by default, only derived light indicator in memory; no images, transmission, audio, face processing or locked-computer/unapproved measurement; no bypass of OS/browser restrictions |
| VIS-D — visual design studies | Compare contrast, text size, foreground/background, polarity and lighting in controlled tasks, taking individual needs/preferences into account | Avoid blanket day/light or night/dark assumptions. Evidence must distinguish sensor values from perceived usability; report context, uncertainty and acceptance |
| VIS-E — environmental adaptation input | Return validated measurement conclusions or negative results to AUI; distinguish actual light from time and external weather | No requirement to integrate a webcam; manual preferences and static accessible defaults take precedence |

### AUI — Adaptive and self-learning interfaces

Primary brief: [ADAPTIVE-INTERFACES](subprojects/ADAPTIVE-INTERFACES.md). Keep rule-based adaptation, configurable views, mixed initiative and self-learning separate.

| Stage | Investigation and result | Advancement/stop condition |
|---|---|---|
| AUI-A — stable core and configurable views | Distinguish environmental, task, expertise, device and use context; investigate a usable default and voluntary settings, individual accessibility and costs | Stable orientation, discoverable functions, preview/reset, reversible user control |
| AUI-B — rule-based environmental adaptation | Separately configure time/date, weather/location and light; no forced precise location; examine independent context sources, threshold/averaging/hysteresis, conflicting data, static fallback and manual lock | Validate useful, non-flickering behavior; respect OS accessibility and manual preference; VIS conclusions only where needed, no mandatory sensor |
| AUI-C — stable interaction adaptation | Compare fixed control placement, optional quick access, subtle highlighting or resizing within fixed areas; no unsolicited control relocation or shortcut changes | Test adjacent positions, focus, rare-function access, error/safety impact and acceptance; reject disruptive behavior |
| AUI-D — learning and mixed initiative | Study explainable suggestions, local privacy-preserving models or simple heuristics, distinguish habit/importance and mistakes, accept/reject/undo/disable/reset | Separate feasibility and explicit ethical approval where required; no covert learning, automatic personal assessment, rights change or removal of important functions by usage frequency |
| AUI-E — evidence and transfer | Compare user-controlled alternatives against learning; study long-term effects and required explainability | Document actual benefit and limits before implementation or marketing. No evidence means no benefit claim; keep static/default UI useful |

## 6. Cross-cutting practices and review criteria

### 6.1 Research ethics, privacy and human control

The [provisional ethics guidelines](ethics/RESEARCH-ETHICS.md) apply before any study involving people, including early comparative work without cameras. Define purpose, less intrusive alternatives, data flow and necessity, access/retention/deletion, consent and withdrawal, safeguards for third parties, visible activity, immediate stop and failure handling. No hidden monitoring, emotion inference or personal performance evaluation. Pure lighting and eye tracking have different purposes and separate permissions. Do not publish personal/raw data, private chats or recordings in this public repository.

There is currently no independent external oversight. Document self-assessment, seek independent professional feedback where possible and for heightened risks, and integrate the SASD Ethics Standard when sufficiently established. Self-assessment does not prove legal compliance. Experiments must not start or must stop when risks are unresolved or unacceptable. No experiment or tool is approved by this roadmap.

### 6.2 Evidence and measurement

Use [review](templates/SCREEN-DESIGN-REVIEW.md), [literature](templates/LITERATURE.md) and [experiment](templates/EXPERIMENT.md) templates, adapting them proportionately. Plan success, revision, exclusion and stopping criteria before measurement; avoid universal numerical targets. Assess:

| Dimension | Examples of observable measures or questions |
|---|---|
| Effectiveness and safety | Task success, correctness, wrong object/action, critical errors, potential/actual data loss |
| Efficiency | Time to completion, first correct action, recovery time, search, clicks and mouse travel as supporting measures |
| Orientation and continuity | Identify location/object/state/next action, reach task from search, resumption time, window/context switches |
| Learnability and sustained usability | Initial task acquisition, repeated use, recognition after an interval or version change, growth in data/functions |
| Acceptance and cognitive/emotional ergonomics | User-reported effort, preference and reasons, confidence, trust, perceived control, voluntary use and reasons for rejection |
| Accessibility | Keyboard-only workflow, focus/state exposure, non-color cues, contrast/type/size needs, assistive technology where relevant |
| Configuration and adaptation | Setup time, discoverability, reversibility, stability, fallback and ability to stop/change settings |
| Measurement quality | Sample/context, order effects, calibration/reference (if applicable), uncertainty, missing data and instrument-induced behavior |

For a comparison, preserve identical domain functionality, equivalent data and task, record version/device/conditions and vary ordering where suitable. Predefine what would justify keeping, revising, retesting or rejecting a candidate. Do not turn pilot thresholds from PR #1 into general design requirements. An exploratory self-test or small sample does not establish statistical generalizability or causality. Report contradictory/negative results and qualitative feedback as seriously as positive results.

### 6.3 Knowledge management and evidence traceability

Maintain a lightweight chain: principle → task/question → source and/or hypothesis → protocol → observations/findings (including negative results) → decision → guideline/pattern → optional product transfer. Preserve stable IDs; use Git history and bilingual Markdown. For each finding record date, status, scope, source or experiment, method, limitations, alternatives, implications and follow-up. Mark inaccessible standards or unverified bibliographic leads explicitly.

Start with Markdown and current templates. Later decide whether Research Notebook, Workbench, a research radar or an independent knowledge-management system brings enough value to justify effort. Chats can be used to explore topics; return substantive results with task IDs, not complete private transcripts. Do not assume a tool has been developed or selected.

### 6.4 Acceptance, revision and conflict handling

A successful design for one group or context may fail elsewhere; differences in domain expertise, software experience, role, strain, accessibility and preference are not defects in the user. Investigate habit and learning separately. Preserve working alternatives, report rejection reasons and avoid pushing favored patterns despite evidence. When a trade-off cannot be resolved, provide explicit choice or context-specific guidance rather than a universal rule.

### 6.5 Practical workflow for each iteration

1. Read current main, open PRs, Foundation, TODO, decision register and applicable brief. Select one question and relevant task ID(s); note scope, dependencies and what is deliberately excluded.
2. Record current behavior/baseline, target users/tasks, platform and context. Identify risks, alternatives, accessibility and architecture implications early.
3. Develop the smallest useful guideline, review change, example, prototype or study plan. No product implementation or specialized research sensor without separate authorization.
4. Use appropriate method and ethical preconditions. Record observable results when available; clearly label pending or exploratory evidence.
5. Compare against predeclared criteria; decide retain/revise/retest/reject/defer. Keep untested ideas as hypotheses, and close individual TODO tasks only on traceable completion criteria.
6. Update English and German versions, task status, references, decision rationale and both changelogs. Verify links, stable IDs, branch/head, and any actual tests/CI. Do not assert approval or release before it exists.
7. Return a concise handover with remaining work, blockers, risks and exactly one proposed next task; review roadmap ordering as evidence changes.

## 7. Completeness register — primary assignment of all original backlog tasks

This table is a coverage check, not a second TODO list. Each of the 74 original task IDs occurs once in the primary assignment column, with the full description and status authoritative in [TODO](TODO.md). Dependencies and overlapping relevance remain valid; primary assignment does not prohibit earlier attention. New findings/tasks must be added to TODO with stable IDs and then mapped here.

| Primary work package | Task IDs (complete original set) | Count |
|---|---|---:|
| RM-00 Foundation and repository integration | SDP-001, SDP-040 | 2 |
| RM-02 Navigation, component selection, review and first comparison | SDP-002, SDP-003, SDP-004, SDP-005, SDP-006, SDP-010, SDP-011, SDP-012, SDP-013, SDP-024, SDP-030 | 11 |
| RM-03 Dashboards, information scaling and expertise/context | SDP-007, SDP-008, SDP-014, SDP-027, SDP-031 | 5 |
| RM-04 Input support, interaction paths and accessibility | SDP-020, SDP-021, SDP-022, SDP-023, SDP-028 | 5 |
| RM-05 Presentation architecture | SDP-026 | 1 |
| RM-06 Emotional ergonomics and long-term usability | SDP-025, SDP-029 | 2 |
| RM-06 Research methods, sources and knowledge management (parallel from start) | RES-001, RES-002, RES-003, RES-004, RES-007, RES-008, RES-010 | 7 |
| Cross-cutting ethics (before any applicable research) | RES-005, RES-006, RES-009 | 3 |
| RM-09 Patterns and product transfer | SDP-041, SDP-043 | 2 |
| RM-10 Standardization decision | SDP-042 | 1 |
| URT-A/B Feasibility, calibration and scope | URT-001, URT-002, URT-003, URT-004, URT-005, URT-008 | 6 |
| URT-C Session design and platform constraints | URT-006, URT-007, URT-012 | 3 |
| URT-D Search question and comparative method | URT-010, URT-011, URT-013, URT-014 | 4 |
| URT-E Interpretation, quality and model question | URT-015, URT-016, URT-017 | 3 |
| VIS-A/B Quantities, calibration and sensor choice | VIS-001, VIS-002, VIS-003, VIS-004, VIS-009 | 5 |
| VIS-C Optional light measurement | VIS-005, VIS-006, VIS-007 | 3 |
| VIS-D/E Design experiments and transfer | VIS-008 | 1 |
| AUI-A / RM-07 Configurability and individual accessibility | AUI-001, AUI-004, AUI-010 | 3 |
| AUI-B Environmental rules | AUI-002, AUI-003, AUI-005 | 3 |
| AUI-C Stable control placement | AUI-006 | 1 |
| AUI-D/E Learning, control and evidence | AUI-007, AUI-008, AUI-009 | 3 |
| **Total** | **SDP 29 + URT 16 + VIS 9 + AUI 10 + RES 10** | **74** |

### Cross-cutting hypotheses

The nine existing hypotheses in [complexity and acceptance](research/COMPLEXITY-AND-ACCEPTANCE.md) remain open to evidence; this mapping does not prejudge their results.

| Hypothesis | Primary milestone or stage |
|---|---|
| H-C01 — expander/accordion and visible detail | RM-02 |
| H-C02 — breadcrumbs and restoration of orientation | RM-02 |
| H-C03 — multi-layered expert presentation | RM-03/RM-07 |
| H-C04 — multi-window and parallel work | RM-05 |
| H-C05 — relevance filters and information burden | RM-03 |
| H-C06 — supportive validation and hints | RM-04 |
| H-C07 — stable control positions and highlighting | RM-08 / AUI-C |
| H-C08 — resumption cues | RM-02/RM-05 |
| H-C09 — defaults and configurable views | RM-07 |

The [Foundation](PHILOSOPHY.md) with SDP-P01–SDP-P13, the original decisions and SRC-001–SRC-022 remain unchanged authoritative references. New source notes from other open work must be reconciled via their own review; do not overwrite or reuse identifiers.

## 8. Dependencies, risks and decisions still open

### 8.1 Dependency rules

- Orientation and practical review first; no dependence on validated eye tracking, environmental sensors, machine learning or full literature review.
- Research methods, ethics and accessibility run from the outset; dedicated milestones consolidate work rather than delaying safeguards.
- Consider presentation architecture early; a full generic workspace architecture is not a prerequisite to simple improvements.
- Sensor-dependent adaptation requires adequate measurement quality, consent/permission and fallback, but time-based or user-configured behavior can be assessed separately.
- Self-learning research depends on defined benefits, a reliable and ethically acceptable data foundation, explainability, controls and tested alternatives, not on a specific ML stack.
- Product/toolkit integration and possible standardization depend on demonstrated need, transferability and explicit organizational decisions.

### 8.2 Risk register (proposed monitoring, not evidence that these risks occurred)

| Risk | Mitigation or decision trigger |
|---|---|
| Roadmap grows into a compulsory feature catalog | One bounded question per iteration, scope proportionate to product; explicit defer/reject decisions |
| Visually calm but harder to use | Measure total burden, important task reachability, error and resumption rather than component counts |
| Expert features hidden or standard view artificially degraded | User-controlled presentation modes, independent rights, important states visible, discoverability tests |
| Architecture over-engineered or unsuitable for parallel work | Early comparison, responsibility boundaries, product-specific decisions, no speculative manager platform |
| Novelty or habituation mistaken for usability | Comparison, repeated observations, independent acceptance measures, alternative explanations |
| Literature or self-tests overstated | Label evidence and uncertainty, verify sources, no universal conclusions from small studies |
| Camera/telemetry/privacy risks or inadequate measurement quality | Separate authorization, minimized local processing, visible sessions, stop criteria, scoped research, no covert tracking |
| Automatic adaptation surprises or excludes users | Stable controls, accessible default, separate permissions/settings, manual override and reversal |
| Limited independent oversight | Transparent limits, documented decisions and risks, seek external feedback where feasible; stop unresolved risky studies |
| Bilingual/parallel branch divergence | Both languages in each change, stable IDs, current branch verification and reconciliation of reviewable PRs |
| Product/standard adoption overclaimed | Verify actual PR, CI, merge and generator behavior; no Approved-baseline change without explicit decision |

### 8.3 Decision points for project-owner review

- Accept or adjust the proposed version sequence and first bounded topic; no calendar commitments.
- Confirm the chosen 0.2 comparison question, synthetic mock-up scope and proposed protocol, especially thresholds and participant plan if any. Approve only the next necessary activity.
- Decide later which products/cycles, platforms, devices and participant contexts are appropriate for research and transfer.
- Decide separately whether and how to pursue URT (including naming), VIS calibration, AUI and self-learning; whether external feedback, reference hardware or a dedicated repository is feasible and justified.
- Decide whether a research radar or knowledge tool is worth operating; no new platform until practical need is demonstrated.
- Decide integration boundaries with the SASD Ethics Standard, Development Standard, RDS, UI Toolkit and any future design system. Reassess external oversight and evidence before higher-risk research.
- Decide only at sufficient maturity whether and to what extent a normative standard or profile is appropriate. No automatic 1.0 publication or normativity.

## 9. Next concrete work package and handover

1. Review and approve or adjust this roadmap as a planning document. Keep Foundation 0.1 unchanged by the planning decision.
2. Reconciled: the roadmap, guidelines and protocol are now together on main after both merges.
3. Completed: a local mock editor comparing one detail section. The [technical dry run](research/DESKTOP-EXPANDER-PILOT.md#technical-dry-run--2026-12-18) checked navigation, draft continuity, interruption and validation recovery in both variants with synthetic data.
4. Next, walk through case X manually in A and B under matching conditions. Check the narrow layout, keyboard-only operation, screen-reader announcements and stopwatch procedure. Then decide whether to approve an exploratory participant session separately.
5. Return results to the guidelines, review, backlog and decision records. Decide whether a useful 0.2 working edition is ready, with pending evidence clearly visible; otherwise continue one small loop.

**Planning rationale:** make the philosophy usable early, while preserving all future questions and separating research ambition from implementation authorization. The 0.2 comparison remains the proposed first narrow activity because it probes the central concern of complexity displacement directly without depending on specialized hardware. The milestones, ordering and evaluation approach are proposals, not validated or binding decisions. Refresh them from observed outcomes rather than forcing work to satisfy this document.

## 10. Updated handover after the RM-10 maturity review

The RM-02 handover above is retained as historical planning and a concrete pending check. The [maturity review](decisions/RM-10-READINESS.md) and [follow-up](research/RM-10-FOLLOWUP-2026-12-26.md) contain the integrated status, release criteria and follow-up. Next practical task: Windows and actual assistive-technology rehearsal. All original 74 tasks remain open; no new binding requirement.

## 11. Second phase — proposed RM-11

Under the instruction to continue development, [RM-11 — practical design review and evidence handover](guidelines/REVIEW-EVIDENCE-PRACTICE.md) is added as a completed documentary candidate: RM-11.01 review depth, RM-11.02 evidence record, RM-11.03 interaction paths, RM-11.04 eight paper cases, RM-11.05 handover and maintenance. Owner review of the assignment and native rehearsal pending; no bypass of RM-10 gates. RM-12 is proposed in the follow-on step; RM-13 is proposed in the follow-on step; RM-14 is proposed in the follow-on step; RM-15 is proposed in the follow-on step; RM-16 is proposed in the follow-on step; RM-17 is proposed in the follow-on step; RM-18 is proposed in the follow-on step.

## 12. Second phase — proposed RM-12

[RM-12 — context integrity during asynchronous work](guidelines/CONTEXT-INTEGRITY.md) addresses the risk hypothesis from RM-10 and RM-11. RM-12.01 problem/alternatives, RM-12.02 state contract, RM-12.03 synthetic mock, RM-12.04 reproducible checks, RM-12.05 handover. Technical/documentary work completed: 12/12 model tests including six response orders each, 6/6 new browser walkthroughs, 9/9 older browser scripts passed again in the hosted run. No actual PIMS change or confirmed PIMS defect. Owner and native assistive/product review remain open. RM-10 gates and Foundation 0.1 unchanged; RM-13 is proposed in the follow-on step; RM-14 is proposed in the follow-on step; RM-15 is proposed in the follow-on step; RM-16 is proposed in the follow-on step; RM-17 is proposed in the follow-on step; RM-18 is proposed in the follow-on step.

## 13. Second phase — proposed RM-13

[RM-13 — unconfirmed operation outcome](guidelines/UNCERTAIN-OPERATION.md) elaborates on the uncertain write reply from RM-12. RM-13.01 problem/alternatives, RM-13.02 action/receipt contract, RM-13.03 synthetic mock, RM-13.04 reproducible checks, RM-13.05 handover. Technical/documentary work completed: 15/15 new model tests, 6/6 new browser walkthroughs and 11/11 prior scripts passed again in the hosted run. No real transaction/exactly-once guarantee, product change or native assistive test. Owner review and durable service/product evidence pending. RM-10 gates and Foundation 0.1 unchanged; RM-14 is proposed in the follow-on step; RM-15 is proposed in the follow-on step; RM-16 is proposed in the follow-on step; RM-17 is proposed in the follow-on step; RM-18 is proposed in the follow-on step.

## 14. Second phase — proposed RM-14

[RM-14 — Explicit selection scope and safe batch actions](guidelines/BATCH-SCOPE.md) follows SDP-027 and RM-12/RM-13: RM-14.01 problem/alternatives, RM-14.02 selection/action contract, RM-14.03 synthetic mock, RM-14.04 reproducible checks, RM-14.05 handover. Technical/documentary work completed: 16/16 new model tests, 6/6 new browser walkthroughs and 13/13 prior check scripts passed. No real authorization, transaction or durable reconciliation guarantee, product change or native assistive test. Owner review and actual product/service evidence pending. RM-10 gates and Foundation 0.1 unchanged; RM-15 is proposed in the follow-on step; RM-16 is proposed in the follow-on step; RM-17 is proposed in the follow-on step; RM-18 is proposed in the follow-on step.

## 15. Second phase — proposed RM-15

[RM-15 — Safe reversal of confirmed actions](guidelines/ACTION-REVERSAL.md) follows RM-13/RM-14: RM-15.01 problem/alternatives, RM-15.02 receipt/reversal contract, RM-15.03 synthetic mock, RM-15.04 reproducible checks, RM-15.05 handover. Technical/documentary work completed: 16/16 new model tests, 6/6 new browser walkthroughs and 15/15 prior check scripts passed. No real authorization, transaction or durable reconciliation guarantee, product change or native assistive test. Owner review and actual product/service evidence pending. RM-10 gates and Foundation 0.1 unchanged; RM-16 is proposed in the follow-on step; RM-17 is proposed in the follow-on step; RM-18 is proposed in the follow-on step.

## 16. Second phase — proposed RM-16

[RM-16 — Controlled interruption and resumption of long-running jobs](guidelines/JOB-CONTROL.md) follows RM-13/RM-14/RM-15: RM-16.01 problem/alternatives, RM-16.02 job/progress contract, RM-16.03 synthetic mock, RM-16.04 reproducible checks, RM-16.05 handover. Technical/documentary work completed: 20/20 new model tests, 6/6 new browser walkthroughs and 17/17 prior check scripts passed. No real scheduling, authorization, persistence or resumption guarantee, product change or native assistive test. Owner review and actual product/service evidence pending. RM-10 gates and Foundation 0.1 unchanged; RM-17 is proposed in the follow-on step; RM-18 is proposed in the follow-on step.

## 17. Second phase — proposed RM-17

[RM-17 — Context-sensitive notification, warning and error management](guidelines/NOTICE-MANAGEMENT.md) follows RM-12/RM-13/RM-16: RM-17.01 problem/alternatives, RM-17.02 notice/attention contract, RM-17.03 synthetic mock, RM-17.04 reproducible checks, RM-17.05 handover. Technical/documentary work completed: 24/24 new model tests, 6/6 new browser walkthroughs and 19/19 prior check scripts passed. No real notice delivery, authorization, persistence or burden-reduction guarantee, product change or native assistive test. Owner review and actual product/service evidence pending. RM-10 gates and Foundation 0.1 unchanged; RM-18 is proposed in the follow-on step.

## 18. Second phase — proposed RM-18 closeout

[RM-18 — consolidation, integrated quality assurance and product transfer](decisions/RM-18-READINESS.md): RM-18.01 lineage/scope and original tasks, RM-18.02 contract comparison and correction, RM-18.03 [practical transfer checklist](templates/PRODUCT-TRANSFER-CHECKLIST.md), RM-18.04 regression and audit, RM-18.05 maturity/next step. Technical/documentary work completed: 23/23 check scripts, including ten new contract and six structure tests; RM-12 unresolved-target safeguard corrected and two additional browser walkthroughs passed. This is a reviewable cumulative candidate, not an accepted release. Foundation 0.1, all original 74 open tasks and RM-10 gates unchanged. Owner review/integration and actual PIMS/native assistive walkthrough remain next; no RM-19 defined.

**Integration update 2026-12-26:** PR #19 merged with full ancestry. [Merge review](decisions/RM-18-MERGE-REVIEW.md) records verification and eligible branch cleanup. Next individual task: bounded actual PIMS desktop/keyboard/assistive walkthrough. Product/release gates remain open.


## SHIS transition — 2026-12-26

The project owner selected SASD Human Interface Standard and renamed the same repository. [D-33](decisions/SHIS-TRANSITION-2026-12-26.md) supplements D-32 only for name and development direction; no 1.0 acceptance or normative status change. All prior RM and backlog assignments remain intact. Earlier dated statements are snapshots.

Separate workstream, not RM-19 and not a reassignment of the 74 original tasks:

| Step | Deliverable / acceptance criterion | Status |
|---|---|---|
| SHIS-T01 | Preserve identity, [standard framework](STANDARD.md), reference inventory and history bilingually; revision and diff verification | Documentation candidate |
| SHIS-T02 | Review [candidate requirements](standard/REQUIREMENTS.md) for applicability, testability, contradictions, effort and evidence; no binding rules before owner decision | Draft |
| SHIS-T03 | Review the still-open [PIMS transfer PR #20](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/20); separately plan minimal actual product/keyboard/assistive evidence and recovery check; G10-04 remains open | Open |
| SHIS-T04 | Profiles as needed (desktop/web first, CLI/TUI next transfer candidates; touch, speech and AI separately), ownership, exception and transition rules; explicit approval and only then Development Standard/Quality Gates integration | Open |

T03 requires no product change by virtue of this transition. T04 does not presuppose positive results for every research question; approval limits and negative findings remain visible. No automated schedule.
