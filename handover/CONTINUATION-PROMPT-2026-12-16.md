# SASD Screen Design Philosophy – continuation prompt

As of 2026-12-16 | Working state 0.1 → next iteration

Use the entire following prompt in the new project conversation; attach the ZIP containing Foundation 0.1 if needed.

# 01 · Assignment and project status

## Assignment for the next conversation

I would like to continue developing the independent **SASD Screen Design Philosophy (SDP)** with you. Build on our discussion of 14–16 December 2026 and the resulting **0.1 – Philosophical Foundation**. Do not start from scratch. First read the existing documentation in full, reconcile it with the current repository and preserve previous decisions, research questions and open tasks. Be critical, disagree with reasons and make practical proposals. Our objective is an early usable, iteratively maturing concept, not a perfect standard only in five years.

## Guiding principle and focus

**We aim to make complexity manageable, not to reduce capability.**

The focus is the visual human–computer interface: how do we design capable software such that people can rapidly learn it, safely manage it and use it efficiently in the long term, with as little avoidable physical, cognitive and emotional burden as possible? Ergonomics, usability and cognitive ergonomics are central. Corporate identity, corporate design and merely minimizing clicks or mouse travel are not the core of the project. Architecture should support users' working practices, not vice versa.

## Next sensible work step

Initially work on a bounded, practically usable section for version 0.2: **navigation, orientation and component reduction**. Check what already exists in 0.1 before extending it. Develop traceable guidelines, concrete decision criteria, a short review and a small experiment plan. The version designation is a proposal, not an already agreed release. If the inventory reveals a more urgent blocker, justify an adjusted sequence. Separate research projects remain in the backlog; do not begin parallel large-scale development.

## Working method

Use available GitHub tools for actual repository work. Report what you read, changed, verified or could not achieve. Do not ask for repetition of information already present in supplied files. If access is missing, preserve results as locally downloadable Markdown files. Do not merely assemble intentions; develop a concrete, verifiable next documentation state.

# 02 · Agreed context for continuation

## Previous decisions and boundaries

SDP remains independent. Future normative standardization or integration as a profile is open. The already prepared informative linkage to the SASD Development Standard is expressly desired. No artificial obligation to implement every design idea. Improve existing applications when specific weaknesses are identified or during suitable development cycles. Preserve working interfaces. PIMS serves solely as an example here; specific product changes belong in its own project conversation.

Dashboards are expressly welcome, for example as welcoming entry pages and overviews inspired by the FRITZ!Box web interface. They should provide orientation, status, necessary actions and onward navigation instead of displaying all functions and data at once. Not every product needs a dashboard. Expert views are useful when voluntary, understandable and, when needed, multi-layered or task-specific. They are not a permissions system. Domain expertise and software proficiency differ. There is no single universal user; needs also depend on task, experience, strain, limitations and environment.

## The 13 principles from Foundation 0.1

Use the existing IDs and original formulations in PHILOSOPHY.de.md as the reference. This overview is a reminder, not a replacement.

- **SDP-P01 – Manageability:** Make complexity manageable; preserve capability.
- **SDP-P02 – User-centeredness:** Software should follow the individual user's thinking, goals and working practices.
- **SDP-P03 – Orientation and action guidance:** Location, work object, state and meaningful next steps and their access paths must be recognizable with little mental effort.
- **SDP-P04 – Cognitive relief:** Preserve attention for the domain task.
- **SDP-P05 – Visibility according to need:** Availability does not imply full visibility.
- **SDP-P06 – Scalability:** Grow functions and data without equivalent growth in perceived complexity.
- **SDP-P07 – Working practices and architecture:** Architecture supports people.
- **SDP-P08 – Continuity:** Support work and resumption.
- **SDP-P09 – Adaptability:** Accommodate individual needs without losing reliability.
- **SDP-P10 – Human control:** Adaptations remain under user control.
- **SDP-P11 – Scientific verifiability:** Investigate decisions traceably.
- **SDP-P12 – Supportive interaction:** Help prevent errors without creating unnecessary pressure.
- **SDP-P13 – Adaptation with stability:** Do not unnecessarily change familiar landmarks and interaction patterns.

The Foundation is a working draft, not a list of new normative duties. Justify changes and make them traceable in decision records.

# 03 · Repository and handover

## Existing documentation

The starting material is **SASD-Screen-Design-Philosophy-0.1.zip**, containing 18 Markdown files. If unavailable in the next conversation, specifically request it or read the published edition, if present. Treat the archive as a coherent snapshot; check differences against separately provided files. The documentation is a substantive consolidation, not a verbatim transcript.

- Entry and version: README.md, README.de.md, PHILOSOPHY.de.md, TODO.de.md, CHANGELOG.md
- guidelines/SCREEN-DESIGN.de.md
- architecture/PRESENTATION-ARCHITECTURE.de.md
- decisions/FOUNDATION-DECISIONS.de.md
- research/RESEARCH-AGENDA.de.md, research/COMPLEXITY-AND-ACCEPTANCE.de.md, research/SOURCES.de.md
- subprojects/EYE-TRACKING.de.md, subprojects/VISUAL-ENVIRONMENT.de.md, subprojects/ADAPTIVE-INTERFACES.de.md
- ethics/RESEARCH-ETHICS.de.md
- templates/SCREEN-DESIGN-REVIEW.de.md, templates/EXPERIMENT.de.md, templates/LITERATURE.de.md

## GitHub status on 2026-12-16 (last known at that time)

The intended independent repository was unreachable via GitHub access (404); an upload had not been confirmed. Check whether it has since been created. Do not put files in another repository on your own initiative. If available, inspect existing files and branches and integrate the prepared documentation without losing others' changes. If unavailable, identify the blocker and continue locally.

https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy

In the SASD Development Standard, PR #8 was created on branch docs/screen-design-philosophy-adoption. Five files were supplemented and read back: README.md, QUICKSTART.md, templates/documents/PROJECT-BRIEF-TEMPLATE.md, docs/20-profiles/desktop/README.md and checklists/project-initiation/DESKTOP-PROFILE-ADOPTION-CHECKLIST.md. The last known PR status was open, not merged; CI unverified. Check the actual status before further changes.

https://github.com/Robin-Goerlach/SASD-Development-Standard/pull/8

The notices should remind desktop projects of SDP at initialization and later on substantial UI changes, independent of technology. No change to the Approved baseline and no new release gates. Direct linking to a verified SDP edition and technical propagation to prompt packages and project generators remain open. For later prompt-package changes, regenerate catalog/hashes consistently and test desktop/non-desktop routing. A documented reminder does not yet demonstrate automation.

# 04 · Focus for the next iteration

## A. Explore orientation and navigation

Develop design recommendations that help users, especially under time pressure or after interruption, recognize where they are, what they are editing, whether it is saved and how to proceed. Distinguish domain hierarchy (breadcrumbs), actual history (Back), main navigation, object and window titles, process progress and status. Breadcrumbs are a candidate on desktop too, not a universal obligation. Consider direct entry through search, changing projects, multiple windows, parallel tasks, active filters and invisible/unsaved states. Next steps should be recognizable without unnecessarily forcing a rigid sequence. Critical actions must clearly convey their target context and effects.

## B. Component reduction and displacement of complexity

Compare permanently visible regions with expanders/accordions, tabs, side panels, context menus, modal/modeless dialogs and separate windows. Justify selection by frequency, importance, spatial comparison needs, dependencies, risk of error, discoverability and resumption. Rarely used does not mean unimportant. Consider focus, keyboard, screen readers, visible errors in collapsed areas and small-display layout. Explore acceptance of desktop accordions; their presumed lower prevalence versus web applications is as yet unconfirmed.

Our cross-cutting hypothesis: visually calm interfaces may merely relocate search, navigation or configuration effort. Assess total avoidable burden, not only visible element counts. Multiple windows can facilitate parallel work but also cause context loss and window chaos. Assess necessary presentation architecture proportionately: navigation, state, independent workspaces, conflict prevention and session recovery; do not build generic managers in advance.

## C. Plan a small practical study

Choose exactly one design question for an initial comparison, e.g. always-visible detail fields versus expander or navigation with/without breadcrumb. Describe identical tasks and content, test variants, target group, starting conditions and order. Observe achievement, time, errors, discoverability, orientation and resumption effort, subjective acceptance and reasons for rejection. Consider practice effects. First plan a small exploratory study without cameras or major research software. Do not infer statistical generalizability from self-testing. Do not confuse acceptance with speed. Define criteria for rejecting or revising a preferred idea.

Use existing TODO IDs, especially SDP-001 to SDP-005, SDP-010 to SDP-014, SDP-024, SDP-026 and SDP-027. Check their actual descriptions in the archive; do not reinterpret IDs or mark complete without evidence.

# 05 · Preserve open workstreams

## Independent research areas (do not implement now)

**Eye tracking / Usability Research Toolkit (URT):** application-independent, voluntary webcam gaze measurement; compare one or two cameras. Investigate calibration, gaze accuracy, precision, drift, glasses, head movement, synchronization, OS constraints, uncertainty and missing data. At 60 cm viewing distance, 1.4° corresponds geometrically to about 1.47 cm; this is not our own observed accuracy. A second camera does not guarantee improvement. Distinguish searching from reading, thinking, comparing and interruption. Do not interpret gaze data as proof of intentions, emotions or productivity. Explore combinations with volunteered task events, times, errors and feedback; heatmaps only with context and uncertainty. Preserve URT IDs.

**Color theory and visual environment (VIS):** distinguish illuminance, luminance, computed and perceived contrast, reflections and color effects. Monitor and camera can be changed simultaneously; automatic exposure, gain and white balance distort measurements. My own calibration idea should only be developed in the separate conversation. Prefer an ambient light sensor if suitable. Brief periodic webcam activation after separate explicit revocable permission is an option to investigate: measurement window, stabilization, time limit, visible activity, immediate release on errors and camera conflicts. No image storage/transmission, audio or face analysis; do not measure at a locked computer. Respect OS/browser permissions.

**Adaptive and self-learning interfaces (AUI):** treat time/date, weather, actually measured light, device, task and use context separately. Weather is not a reliable measure of room lighting. Each adaptation should be separately enableable, disableable and individually configurable; consider fixed manual settings, preview, reset, accessible fallbacks and OS preferences. Do not force location permission. Preserve stable control positions; examine subtle highlighting or resizing within fixed regions without displacing neighbors. Make learned suggestions explainable, rejectable and reversible; no unsolicited rearrangement. Stable Core – Adaptive Workspace is a working model, not validated. Consider rule-based and self-learning methods separately; marketing only with demonstrable benefits.

## Further later investigations

Input ergonomics (required-field labeling, appropriately timed red/green feedback, neutral initial states, not color alone), concise tooltips, traceable suggested values, keyboard shortcuts, alternative paths, accessibility, multi-layered expert views, information scalability through favorites/filters/search/archive and long-term productivity. Preserve as separate work packages; do not solve all of them incidentally.

# 06 · Science, ethics and acceptance criteria

## Research and knowledge management

Use ISO 9241 (especially parts 11, 110 and 115), accessibility guidelines and scientific HCI/ergonomics research as starting points. When exploring further, specifically look for recent primary studies, systematic reviews and older robust findings, e.g. ACM CHI, IUI and Human Factors. Examine publication, method, sample, uncertainty, reproducibility and transferability. Claim full texts read only if actually available. Distinguish normative requirement, empirical finding, SASD-derived conclusion, hypothesis and design recommendation. No purported scientifically proven benefit without evidence. Record sources with author, year, DOI/URL, result, limits and relevance. Reuse source register and templates; Markdown suffices initially, later consider knowledge management via Workbench/Research Notebook or a research radar. Do not assume a large new system.

## Research ethics

**We investigate the quality of the interface, not the quality of the user.** Research involving people only after suitable review of voluntariness, informed revocable participation, purpose limitation, visible activity, data minimization, local processing, third-party protection, retention, deletion and stop criteria. No covert surveillance or individual performance assessment. Eye tracking and light measurement have separate permissions. The SASD Ethics Standard is not yet a reliably implemented oversight body. Document objectively: there is currently no independent external oversight; self-assessment and possible external feedback do not replace independent review or establish legal compliance. Do not experiment with unacceptable or unresolved risks.

## Expected results of the next work section

- Inventory with verified GitHub and document status, contradictions and open blockers.
- Concrete extended guidelines for navigation, orientation, action guidance and component reduction, with examples, counterexamples and selection criteria; do not present unvalidated rules as obligatory.
- Compact expanded Screen Design Review and a small reproducible comparison study with clear question and acceptance criteria.
- Updated TODO list with stable IDs, research and decision documentation, CHANGELOG and appropriate cross-links. Do not silently remove existing content; complete only with traceable results.
- If repository available: version changes, preferably in a reviewable branch/PR, read files back, check links and report actual CI/merge status. Do not claim approval that has not occurred. If access is missing, deliver a downloadable Markdown package.

Document in detail, but work in small iterations. The original language strategy was an English README with German working documents; full English editions were outstanding. Consider the SASD preference for English with complete German parallel versions, without making the next small iteration depend on a complete translation at that time. In conclusion, identify decisions still requiring my approval and the most sensible individual next task.
