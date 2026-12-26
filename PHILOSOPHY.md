# SASD Screen Design Philosophy

> **Context since 2026-12-26:** This Foundation 0.1 is the philosophical core of the [SASD Human Interface Standard (SHIS)](STANDARD.md). The historic name, visual scope and all thirteen principles are retained; the new project identity or intended wider scope changes no statement in this edition and activates no obligation. See the [transition decision](decisions/SHIS-TRANSITION-2026-12-26.md).

## Version 0.1 – Philosophical Foundation

| Attribute | Status |
| --- | --- |
| Version | 0.1 – working draft |
| Date | 2026-12-16 |
| Status | Independent, practically usable basis for discussion; not a binding standard |
| Scope | Visual human–computer interfaces, especially desktop and web applications |
| Companion document | [Research and development backlog](TODO.md) |

## 1. Guiding principle and objectives

> **We aim to make complexity manageable, not to reduce capability.**

The SASD Screen Design Philosophy addresses how capable software can become quick for people to learn, reliably manageable and efficient to use over the long term. Its focus is software ergonomics and usability, particularly visual, cognitive, physical and emotional strain during interaction with software.

The interface should direct the user's attention towards their actual domain task instead of consuming it through avoidable interaction problems. This also applies under time pressure, interruptions, growing information volumes, differing abilities and changing work environments.

Not all domain complexity is avoidable. The philosophy opposes unnecessary interaction complexity and the uncontrolled transfer of technical or domain complexity to the user.

## 2. Scope and place within SASD

The Screen Design Philosophy is developed independently. It is neither corporate identity nor corporate design, neither a mere style guide nor simply an optimization of clicks and mouse travel. Visual design is a means to an end, not an end in itself.

It combines ergonomics, usability, human–computer interaction, information and interaction architecture, and technical presentation-layer architecture. Findings may inform the SASD Development Standard, the SASD UI Toolkit and individual applications. Whether this eventually becomes a binding independent standard or a profile of the Development Standard remains open.

Version 0.1 creates no blanket redesign obligation. Identified weaknesses may be addressed directly; suitable development cycles should provide opportunities for improvement. Specific product decisions remain in their respective projects.

## 3. Philosophical principles

These principles consolidate the discussion to date. They provide direction and will evolve through practical experience and research. Their technical operationalization is not yet complete.

| ID | Principle | Statement |
| --- | --- | --- |
| SDP-P01 | Manageability | We aim to make complexity manageable, not to reduce capability. |
| SDP-P02 | User-centeredness | Software should follow the thinking, goals and working practices of the individual user. |
| SDP-P03 | Orientation and action guidance | At all times, with as little mental effort as possible, users should be able to recognize where they are, what they are working on, the state of their work, and how to proceed – which meaningful next steps are available and how to reach them. |
| SDP-P04 | Cognitive relief | The interface should consume as little as possible of the mental capacity needed for the user's actual task. |
| SDP-P05 | Visibility according to need | Full availability does not imply full visibility. |
| SDP-P06 | Scalability | Capability and information volume should be able to grow without perceived complexity growing to the same extent. |
| SDP-P07 | Working practices and architecture | Architecture should support users' working practices. Users' working practices should not be dictated by application architecture. |
| SDP-P08 | Continuity | A good interface supports both working and resuming work. |
| SDP-P09 | Adaptability | Applications should accommodate different needs without losing predictability and reliability. |
| SDP-P10 | Human control | Software may help users shape their work environment, but must not take control of it away from them. |
| SDP-P11 | Scientific verifiability | Where meaningful and feasible, design decisions should be assessable through traceable observations and scientific investigation. |
| SDP-P12 | Supportive interaction | Interfaces should help prevent mistakes and convey reassurance without creating unnecessary pressure. |
| SDP-P13 | Adaptation with stability | Adaptive interfaces should accommodate users and work environments without unnecessarily changing familiar landmarks and interaction patterns. |

### Cross-cutting hypothesis: displacement of complexity

A visually calmer interface is not necessarily easier to use. Fewer visible components can increase searching, navigation, window switching or configuration. What matters is the total avoidable burden of the actual task. This hypothesis should be tested in practice.

### Cross-cutting objective: user acceptance

Technically interesting design is valuable only if it actually helps users and they accept it. Acceptance is a research topic in its own right alongside effectiveness, efficiency, error prevention and accessibility. It is not synonymous with habituation or measurable speed. A popular solution may also have disadvantages.

## 4. Initial practical guidance

These patterns are recommendations for current development, not mandatory component requirements.

| Topic | Starting point | Critical question |
| --- | --- | --- |
| Dashboard | Entry point, overview, actions needed and pathways onward | Does it show more than necessary for orientation? |
| Navigation | Clear domain context, breadcrumbs where appropriate even on desktop, visible next steps | Can structure, history and process progress be distinguished? |
| Component reduction | On-demand details via expanders, accordions, panels, tabs or separate windows | Does it cause additional searching? Do errors and important states remain identifiable? |
| Information volume | Search, filters, favorites, recent items, archiving where useful in the domain | Is it apparent that only a subset is displayed? |
| Expert views | Multiple, potentially task-specific presentation depths when needed | Are navigation, safety and access to functions preserved? |
| Window architecture | Single window, tabs, dialogs or multiple windows depending on task needs | Does the structure support parallel work or create window chaos? |
| Input | Clear required-field indicators, concise hints, appropriately timed validation and traceable suggested values | Are users confronted with errors prematurely or are suggestions confused with confirmed data? |
| Interaction paths | Visible commands, appropriate tooltips and consistent keyboard shortcuts | Is important information accessible without a mouse? |
| Continuity | Visible save states and recovery of work context when needed | Can users safely resume after an interruption? |

Domain expertise and proficiency with the software are different qualities. There is no single universal user. Needs vary even for the same person depending on task, experience, strain, limitations and environment. The default interface should already be usable without configuration work.

## 5. Adaptability and the visual environment

Adaptation to time of day, weather, actual illumination, contrast, colors and individual visual needs is a research and design topic. The objective is better usability, not a technical demonstration of adaptability.

If such features are offered, users should be able to enable, disable and configure them collectively and individually. Manual preferences take precedence. An accessible static color scheme and a reset option remain available. Operating-system accessibility settings should be considered. Information must not be conveyed exclusively by color. Individual requirements can go far beyond red–green color vision deficiencies.

Actual room illumination and local weather data are different information sources. Automatic changes should be understandable, avoid flickering or surprises, and preserve orientation. Webcam-based light measurement is merely an option to investigate, not an implementation requirement for version 0.1.

Self-learning interfaces, adaptive highlighting and automated workspace optimization are separate research topics. Presentation modes must not change access rights. Infrequent use alone does not justify hiding an important function.

## 6. Architectural implications

Visual interaction patterns can generate requirements for presentation architecture: independent work contexts, navigation, window lifecycles, editing states, synchronization, conflict handling, session recovery and presentation preferences.

Domain use cases should, wherever possible, be independent of a particular window arrangement. Domain data integrity and authorization remain independent of presentation. However, the extent and structure of presentation architecture should be proportionate to the particular product; small tools do not require a general-purpose workspace platform in advance.

## 7. Iterative development and scientific foundations

We start with useful principles, apply them, observe their effects, critically examine them through external and internal findings, and improve them. Development proceeds section by section rather than waiting until all foundational research is complete.

ISO standards, scientific primary studies, systematic reviews, practical experience and our own experiments complement one another. The age of a source alone is not a sufficient quality criterion. Studies are assessed in terms of method, sample, measurement uncertainty and transferability. Normative requirements, empirical results, SASD-derived conclusions and untested hypotheses remain distinguishable.

Initial research instruments of our own (eye tracking, measurement of the visual environment) and adaptive interfaces have separate workstreams. Knowledge management for sources, findings, decisions and experiments will be considered in due course. Until then, traceable Markdown documents suffice.

## 8. Research ethics and privacy

> We investigate the quality of the interface, not the quality of the user.

Even before completion of the SASD Ethics Standard, provisional safeguards apply to measurements involving people: voluntary, informed, revocable participation; visible measurement activity; purpose limitation and processing locally where possible; data minimization; deletability; no covert surveillance or individual performance assessment. Light measurement and eye tracking have distinct purposes and require separate approvals. The status of the future Ethics Standard does not replace case-specific review.

There is currently no independent external oversight of the research. Documented self-assessments, traceable decisions and, where appropriate, external professional feedback can reduce risks. They do not replace independent review or establish legal compliance. Experiments must not commence, or must be stopped, if risks are unacceptable or unresolved. See [provisional research guidelines](ethics/RESEARCH-ETHICS.md).

## 9. Small screen design review for everyday work

For a new or substantially changed interface, initially consider seven questions as a voluntary working routine:

1. What task does the user actually want to accomplish here?
2. Are location, object, state and meaningful next steps recognizable?
3. Which information and controls are immediately necessary for that purpose?
4. Are additional functions discoverable without overloading the visible interface?
5. Is burden actually reduced or merely shifted to navigation, configuration and window switching?
6. Are accessibility, error prevention and human control preserved?
7. What observation or small test could demonstrate that the design works better and is accepted?

## 10. Status and next steps

Version 0.1 is intended as a working basis for immediate use. The provisional patterns have not yet been validated as universally effective. A full standards assessment, literature review, experimental validation and independent ethics review are not available. Open questions are maintained in the [backlog](TODO.md). This document does not mandate any specific control, webcam feature or self-learning system.

## 11. Further working documents

The [guidelines](guidelines/SCREEN-DESIGN.md) make the philosophy concrete through preliminary recommendations. The [decision register](decisions/FOUNDATION-DECISIONS.md) distinguishes agreed direction, proposals and open decisions. The [research overview](research/RESEARCH-AGENDA.md) and [review](templates/SCREEN-DESIGN-REVIEW.md) support practical and scientific development.
