# SASD Human Interface Standard (SHIS) – TODO and research backlog

**As of:** 2026-12-16 · **Status:** open, to be addressed iteratively

Companion document to [Philosophical Foundation 0.1](PHILOSOPHY.md).

**Transition note (2026-12-26):** original 74 tasks, wording, identifiers (including SDP prefixes), and open states are preserved. Standard-engineering work is tracked separately in the [roadmap transition](ROADMAP.md#shis-transition--2026-12-26) and [framework](STANDARD.md); no original task is closed or reassigned.

This document preserves outstanding ideas from the discussion to date. It is not a binding roadmap or an instruction to implement every feature. Priorities are proposals. Each workstream can be explored in its own project conversation; decisions not yet discussed remain open. Tasks are marked complete only after a traceable result.

## 1. Short term: use the philosophy in practice

- [ ] **SDP-001** Jointly review Foundation 0.1 and confirm or correct its wording.
- [ ] **SDP-002** Try the short screen design review during an appropriate development cycle; do not redesign existing good interfaces without reason.
- [ ] **SDP-003** Develop initial practical guidelines for dashboards, orientation, breadcrumbs, visible next steps, component reduction and expert views.
- [ ] **SDP-004** Conduct a small comparison for an existing or planned interface; document the baseline, isolate exactly one design question and record the result.
- [ ] **SDP-005** Explicitly examine user acceptance: voluntary use, preference, reasons for rejection, learning effort and effects after habituation; do not equate acceptance with speed.
- [ ] **SDP-006** Incorporate feedback, observed problems, rejected ideas and decisions in the next version.

## 2. Component reduction and displacement of complexity

- [ ] **SDP-010** Compare desktop expanders/accordions with permanently visible areas, tabs, side panels and separate windows. Do not claim prevalence in desktop applications without data.
- [ ] **SDP-011** Measure discoverability, interaction errors, additional clicks, window switches, search time, context loss and perceived burden.
- [ ] **SDP-012** Examine preservation of context during expansion/collapse, visible errors in collapsed areas, keyboard interaction and focus handling.
- [ ] **SDP-013** Examine when users prefer familiar desktop patterns to novel concepts and whether initial rejection persists after practice.
- [ ] **SDP-014** Investigate multi-layered, task-specific expert views; separately consider presentation density, guidance, information volume and domain depth.

## 3. Separate subproject: eye tracking / usability measurement tool

**Goal:** voluntary, application-independent investigation of visual human–computer interface quality. Working name SASD Usability Research Toolkit (URT), not yet decided. Preserve questions here only; design and implementation in a separate conversation.

### Measurement methods and technical feasibility

- [ ] **URT-001** Evaluate existing webcam eye-tracking methods, available models and scientific comparative studies.
- [ ] **URT-002** Compare one camera against two cameras: calibration, synchronization, camera geometry, gaze direction, head movement, latency, effort and measurement uncertainty. Two cameras do not guarantee greater accuracy.
- [ ] **URT-003** Determine which actual target sizes on a monitor can reliably be distinguished; convert angular error to screen distance and validate empirically (at 60 cm and 1.4°, approximately 1.47 cm, a geometric example, not our own measurement).
- [ ] **URT-004** Investigate calibration with independent test points, repetition, drift, glasses, lighting, seated position, resolution and frame rate.
- [ ] **URT-005** Report accuracy, precision, data loss, timestamp quality and coverage; discard measurements of insufficient quality. Account for uncertainty regions in gaze coordinates.
- [ ] **URT-006** Investigate cross-platform, application-independent measurement architecture; separately assess constraints from permissions, window management and Wayland. Optional integration in SASD applications later.
- [ ] **URT-007** Let users start/stop measurement sessions; an application may request a session but must not activate it covertly. Camera selection, visible status and stopping at any time.

### Core question: is the user searching or working purposefully?

- [ ] **URT-010** Operationalize search behavior: expected target region, known task, task start time, first gaze at target, repeated gaze shifts, first action and successful completion.
- [ ] **URT-011** Distinguish searching, reading, comparing, thinking, interruption, uncertainty and looking away from the screen as alternative explanations.
- [ ] **URT-012** Combine gaze data with voluntarily collected task events, mouse actions, completion time, errors and user feedback. Do not record the content of keyboard input; avoid sensitive window titles and screenshots by default.
- [ ] **URT-013** Assess suitable measures (Dwell Time, Time to First Fixation, Revisit Count, time to action) and limits of webcam measurements; evaluate coarse screen regions rather than individual buttons when quality is low.
- [ ] **URT-014** Design simple comparative tasks of equal domain difficulty with varied order; consider practice and fatigue effects. Include subjective feedback.
- [ ] **URT-015** Investigate a heuristic or later model for detecting search phases only after the data foundation is validated. Do not infer emotions, competence or work performance from gaze data alone.
- [ ] **URT-016** Analyze heatmaps/gaze paths with measurement uncertainty and context; no automated assessment of individuals.

## 4. Separate subproject: color theory and visual environment measurement

**Goal:** traceable measurement of the actual visual work environment and investigation of brightness, luminance, contrast, color design and perception. The initiator has a calibration idea; development of that idea is expressly reserved for the separate conversation.

- [ ] **VIS-001** Distinguish physical quantities: illuminance in lux, luminance in cd/m², computed color contrast, reflected light and individual perception.
- [ ] **VIS-002** Capture camera auto-exposure, gain, white balance, monitor brightness, screen reflections, camera position and ambient light as confounding factors.
- [ ] **VIS-003** Discuss the initiator's calibration plan; evaluate reference sensors, reference surfaces and independent validation without prejudging the measurement method.
- [ ] **VIS-004** Assess whether an existing ambient light sensor is more suitable than the webcam; do not present relative webcam estimates as absolute lux measurements.
- [ ] **VIS-005** Investigate optional brief periodic webcam activation: initialization time, stabilization, measurement window, time limit, camera authorization, driver behavior, contention with video conferences and energy consumption.
- [ ] **VIS-006** Separate authorization for light measurement; off by default; clearly configurable interval and purpose, visible measurement status, revocable at any time. Retain only the aggregated light indicator in memory; no image files, transmission, audio or face processing. Release the camera after each measurement and on failure. Omit measurement when the computer is locked or in unauthorized situations.
- [ ] **VIS-007** Check desktop and web permissions; SASD authorization does not replace OS/browser permission. No bypassing renewed permission prompts or camera indicators.
- [ ] **VIS-008** Investigate color, contrast, font size, polarity (light/dark) and ambient light in controlled comparisons; account for individual preferences and visual needs.

## 5. Separate subproject: adaptive and self-learning interfaces

- [ ] **AUI-001** Distinguish environment, context, expertise, device and behavior adaptation. Rule-based adaptation does not necessarily require AI.
- [ ] **AUI-002** Make time/date, weather and light adaptation individually switchable and configurable; investigate fixed manual settings, preview and reset.
- [ ] **AUI-003** Do not force location collection for weather; allow a manually entered place name or coarse location. Treat weather retrieval and location permission separately from camera permission. Weather is only an indirect indicator of room light.
- [ ] **AUI-004** Consider individual colors, contrast, fonts, background, glare sensitivity and other requirements. Respect operating-system preferences; do not require a diagnosis.
- [ ] **AUI-005** Investigate switching thresholds, averaging, hysteresis, manual lock and sensible fallbacks to avoid flicker and surprising changes.
- [ ] **AUI-006** Preserve stable navigation and spatial interaction patterns. Compare adaptive highlighting or resizing within fixed layout regions; test effects on neighboring positions, focus and acceptance.
- [ ] **AUI-007** Distinguish user-controlled adaptation, contextual rules, learned suggestions and automatic changes. Treat self-learning methods as separate research.
- [ ] **AUI-008** Make suggestions explainable, rejectable, reversible and switchable off; never automatically remove important rare functions because of their frequency of use. Investigate privacy for local usage models.

RM-07 technical work package complete (AUI-001, AUI-004, AUI-010). The [RM-07 outcome](guidelines/WORKSPACE-PREFERENCES.md#rm-07-work-package-outcome) documents configurations, the comparison and restoration evidence. The associated tasks stay open for individual accessibility needs, product transfer and acceptance.

RM-08 design and evidence review complete. See the [static fallback, evidence and comparison plan](guidelines/ADAPTIVE-WORKSPACES.md). Implementation, validation with users and AUI-002, AUI-003, AUI-005, AUI-006, AUI-007, AUI-008 and AUI-009 remain open.

RM-09 consolidation complete for review (SDP-041, SDP-043). See the [five candidates](guidelines/DESIGN-PATTERNS.md) and [prioritized transfer review](guidelines/PRODUCT-TRANSFER.md). Product verification and future pattern revisions remain open.

## 6. Further independent investigations

- [ ] **SDP-020** Supportive input validation: timing of errors, neutral required fields, positive confirmation and clear correction guidance; not color alone.
- [ ] **SDP-021** Concise tooltips, keyboard-accessible help and explanations of effects; do not place essential information exclusively in tooltips.
- [ ] **SDP-022** Suggested values, defaults, autocomplete, templates and their provenance; do not silently adopt consequential decisions.
- [ ] **SDP-023** Keyboard shortcuts, command search, alternative interaction paths, focus handling and learnability.
- [ ] **SDP-024** Orientation under time pressure and after interruption, breadcrumbs, navigation, state and progress information, and meaningful next actions.
- [ ] **SDP-025** Emotional ergonomics, trust, sense of control and long-term productivity: define measures and limits.
- [ ] **SDP-026** Presentation architecture: single window, multi-window, tabs, modal/modeless dialogs, context management, conflicts, unsaved data, session recovery.
- [ ] **SDP-027** Information scalability: filters, search, favorites, archives, saved views; explicit display of active restrictions.
- [ ] **SDP-028** Include accessibility and individual needs as cross-cutting concerns in all workstreams.

## 7. Research, knowledge management and ethics

- [ ] **RES-001** Plan lightweight knowledge management for literature, standards, hypotheses, observations, experiments and resulting decisions. Markdown first; do not assume a large dedicated software system.
- [ ] **RES-002** Record scientific sources structurally: title, authors, date, DOI/URL, method, sample, findings, limitations, transferability, implications for SASD and validation status.
- [ ] **RES-003** Systematically study ISO 9241 (especially parts 11, 110 and 115) and relevant accessibility guidelines where full texts are accessible. Mark missing access.
- [ ] **RES-004** Consider a research radar for HCI, ergonomics, interruptions, adaptive interfaces and usability. Include current studies and older robust findings; distinguish preprints from peer-reviewed research.
- [ ] **RES-005** Create a provisional privacy and ethics checklist for experiments: purpose, consent, data flow, retention, deletion, risks, stopping, third parties in camera view, no employee surveillance. Apply it before experiments involving people.
- [ ] **RES-006** Integrate the SASD Ethics Standard later. Until then, self-assessment and decision logs; seek independent feedback for higher-risk research where possible. Do not claim independent oversight or legal compliance.
- [ ] **RES-007** Develop a common format for small A/B experiments, task descriptions, success criteria, measurement limits, acceptance and documented negative results. Label individual tests exploratory.

RM-06 progress (RES-001, RES-002, RES-007): the [evidence register and VAL-01 protocol draft](research/VALIDATION-EVIDENCE.md) are available. Variants A and B have been technically checked. Participant findings are pending.

## 8. Later organizational decisions

- [ ] **SDP-040** Use an independent repository; confirm storage, long-term language strategy and links to SASD projects. The structure is a proposal; verify GitHub publication status separately.
- [ ] **SDP-041** Transfer mature recommendations into guidelines and design patterns.
- [ ] **SDP-042** Assess binding force and potential integration in the SASD Development Standard only when sufficiently mature; no artificial deadlines or implementation mandates.
- [ ] **SDP-043** Pursue relevant improvements in individual product projects when problems are identified or during suitable development cycles. PIMS remains an example, not a change request.

## 9. Sources for the next investigation

These links are a small starting point, not a comprehensive literature review. Technical documentation demonstrates availability or interfaces, not the ergonomic benefits of a design.

- Microsoft WPF Expander: https://learn.microsoft.com/en-us/dotnet/desktop/wpf/controls/expander
- Microsoft WinUI Expander: https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/expander
- Windows camera privacy: https://support.microsoft.com/en-us/windows/privacy/windows-camera-microphone-and-privacy
- MDN MediaDevices.getUserMedia: https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia
- W3C Media Capture and Streams: https://www.w3.org/TR/mediacapture-streams/
- Microsoft Ambient light sensors: https://learn.microsoft.com/en-us/windows-hardware/design/component-guidelines/ambient-light-sensors
- W3C WCAG 2.2: https://www.w3.org/TR/WCAG22/
- ISO 9241-11: https://www.iso.org/standard/63500.html
- ISO 9241-110: https://www.iso.org/standard/75258.html

## 10. Working method

Select the next manageable section, make the research question concrete, develop a small useful solution or study, and feed the findings back. Multiple iteration loops are explicitly intended. Ideas not yet validated remain visible as hypotheses. The philosophy should help now, not only after all research is completed.

## 11. Additions for backlog completeness

- [ ] **SDP-007** Preserve dashboards as welcoming entry points and overviews; examine home page versus task resumption as a product-specific option.
- [ ] **SDP-008** Investigate screen types, classic desktop interaction patterns, responsive web/mobile views, visual calm and information density.
- [ ] **SDP-029** Measure requirements around version transitions, recognition, rarely used functions and long-term manageability.
- [ ] **SDP-030** Check AI-assisted UI extensions for unnecessary permanent controls; explicitly document placement decisions.
- [ ] **SDP-031** Consider roles, experience, situational strain and individual preferences separately; no forced expert classification.
- [ ] **URT-008** Evaluate a single-monitor MVP and platform-specific constraints; multi-monitor later; no automatic assessment outside approved sessions.
- [ ] **URT-017** Validate whether the measuring instrument and status indicator themselves change user behavior; report measurement gaps and failures.
- [ ] **VIS-009** Examine calibration independent of camera and monitor settings; plan references and comparative measurements.
- [ ] **AUI-009** Explore self-learning UI separately from rule-based environmental adaptation; marketing claims only on the basis of demonstrated results.
- [ ] **AUI-010** Examine individual accessibility, configuration costs, acceptance and return to the familiar view.
- [ ] **RES-008** Explore research questions in separate project conversations; feed results, task IDs and decisions back into this repository.
- [ ] **RES-009** Review risks and consent for research involving people; openly acknowledge lack of independent external oversight; do not approve unacceptable or unresolved risks.
- [ ] **RES-010** Develop methods for long-term observations and qualitative feedback; record discontinuation and negative outcomes.

## 12. Mapping to working documents

| Area | Document | Tasks |
|---|---|---|
| Philosophy, guidelines, review | [Guidelines](guidelines/SCREEN-DESIGN.md), [Review](templates/SCREEN-DESIGN-REVIEW.md) | SDP-001–008, 020–024, 027–031 |
| Complexity displacement and acceptance | [Research questions](research/COMPLEXITY-AND-ACCEPTANCE.md) | SDP-004–005, 010–014, 025 |
| Eye tracking | [Subproject](subprojects/EYE-TRACKING.md) | URT-* |
| Visual environment/color theory | [Subproject](subprojects/VISUAL-ENVIRONMENT.md) | VIS-* |
| Adaptive and self-learning UI | [Subproject](subprojects/ADAPTIVE-INTERFACES.md) | AUI-* |
| Architecture | [Architecture](architecture/PRESENTATION-ARCHITECTURE.md) | SDP-026 |
| Research and ethics | [Agenda](research/RESEARCH-AGENDA.md), [Sources](research/SOURCES.md), [Ethics](ethics/RESEARCH-ETHICS.md) | RES-* |
| Organization | [Decisions](decisions/FOUNDATION-DECISIONS.md) | SDP-040–043 |

None of the new tasks has been experimentally completed merely by preparing these documents.

## 13. Repository initialization status — 2026-12-18

SDP-040: repository and complete English/German documentation established. See [import record](decisions/REPOSITORY-INITIALIZATION.md); the remaining linkage and automation questions are tracked separately and this task remains open. All original 74 tasks retain their IDs and open status.

RM-03 progress (SDP-007, SDP-008, SDP-027): The [design aid](guidelines/DASHBOARD-SCOPE.md) and expected outcomes for the synthetic case are available. For SDP-014 and SDP-031, the [task view design aid](guidelines/TASK-VIEWS.md) specifies state, access and focus checks. The five task-view cases passed in the browser prototype. The [six dashboard and filter steps](guidelines/DASHBOARD-SCOPE.md#technical-walkthrough--2026-12-18) also passed in the browser prototype. Usability and product transfer remain open.

## RM-05 progress

SDP-026: [Draft and return context](architecture/WORK-CONTINUITY.md) are specified. Repeated revision conflicts and explicit reconciliation were checked in the browser prototype. Recovery after a browser restart was also checked. Seven window recovery cases passed in the simulation. Production authorization and native window lifecycle remain open.

## 14. Progress on the proposed 0.2 iteration — 2026-12-18

- SDP-003, SDP-024, SDP-026 and SDP-027: the [guidelines](guidelines/SCREEN-DESIGN.md) now cover choices for orientation, navigation, resumption and component visibility. Product decisions and supporting evidence remain open.
- SDP-002: the [review](templates/SCREEN-DESIGN-REVIEW.md) includes a short walkthrough from direct entry and after interruption. Application in a product cycle is pending.
- SDP-004, SDP-005 and SDP-010–012: the [protocol](research/DESKTOP-EXPANDER-PILOT.md) for a single desktop expander is ready for review. The [technical dry run](research/DESKTOP-EXPANDER-PILOT.md#technical-dry-run--2026-12-18) with synthetic data is documented. Manual browser, keyboard and screen-reader checks are pending. Acceptance after habituation (SDP-013) and expert views (SDP-014) remain separate questions.
- SDP-001 remains open for joint review. The original 74 tasks retain their open status.

## RM-04 progress — 2026-12-19

SDP-020 and SDP-028: [input validation](guidelines/INPUT-VALIDATION.md) checked in the browser prototype. Spoken screen-reader feedback and workload comparison remain open. For SDP-021 and SDP-022, the mock form exercises keyboard-accessible help with a visible template source and explicit adoption. For SDP-023, the save button and form-scoped shortcut were checked. Other command paths, learnability and real shortcut conflicts remain open.

## RM-10 status — 2026-12-26

The [maturity review](decisions/RM-10-READINESS.md) documents ten subpackages RM-10.01 through RM-10.10. SDP-001 (joint Foundation review), SDP-042 (later standard decision) and all other original tasks remain open. D-32 is a proposal, not approval. Prioritized follow-up is linked, particularly fresh browser runs, real assistive technology/product checks, any separately authorized participant comparisons and explicit owner decision. No checkbox for any of the 74 existing tasks changed.


After integration: [RM-10 follow-up](research/RM-10-FOLLOWUP-2026-12-26.md) records new technical evidence and pending practical/owner criteria; all 74 checkboxes unchanged.

[RM-11 candidate](guidelines/REVIEW-EVIDENCE-PRACTICE.md) supplements optional evidence handover; no new obligation and no change to original tasks.

[RM-12 candidate](guidelines/CONTEXT-INTEGRITY.md) adds technical evidence relevant to SDP-024, SDP-026 and SDP-027 (12/12 model tests, 6/6 browser walkthroughs); none of these or any other original tasks closed. Native product/assistive evidence pending.

[RM-13 candidate](guidelines/UNCERTAIN-OPERATION.md) adds technical evidence relevant to SDP-024, SDP-025, SDP-026 and SDP-028 (15/15 model tests, 6/6 browser walkthroughs); none of these or any other original tasks closed. Durable service and actual ergonomic/assistive evidence pending.

[RM-14 candidate](guidelines/BATCH-SCOPE.md) adds technical evidence relevant to SDP-024, SDP-026, SDP-027 and SDP-028 (16/16 new model tests, 6/6 new browser walkthroughs and 13/13 prior check scripts passed); none of these or any other original tasks closed. Actual product/service, ergonomic and assistive evidence pending.

[RM-15 candidate](guidelines/ACTION-REVERSAL.md) adds technical evidence relevant to SDP-024, SDP-025, SDP-026, SDP-027 and SDP-028 (16/16 new model tests, 6/6 new browser walkthroughs and 15/15 prior check scripts passed); none of these or any other original tasks closed. Actual product/service, ergonomic and assistive evidence pending.

[RM-16 candidate](guidelines/JOB-CONTROL.md) adds technical evidence relevant to SDP-024, SDP-025, SDP-026, SDP-027 and SDP-028 (20/20 new model tests, 6/6 new browser walkthroughs and 17/17 prior check scripts passed); none of these or any other original tasks closed. Actual product/service, ergonomic and assistive evidence pending.

[RM-17 candidate](guidelines/NOTICE-MANAGEMENT.md) adds technical evidence relevant to SDP-020, SDP-021, SDP-024, SDP-025, SDP-026, SDP-027 and SDP-028 (24/24 new model tests, 6/6 new browser walkthroughs and 19/19 prior check scripts passed); none of these or any other original tasks closed. Actual product/service, ergonomic and assistive evidence pending.

[RM-18 closeout candidate](decisions/RM-18-READINESS.md) consolidates the earlier evidence against unchanged IDs and adds [product transfer checks](templates/PRODUCT-TRANSFER-CHECKLIST.md). 23/23 scripts passed, including RM-12 uncertainty safeguard. No original task closes; actual product/assistive evidence, owner and research decisions remain.
