# SASD Human Interface Standard (SHIS) — framework

[Deutsch](STANDARD.de.md) · [Home](README.md) · [Requirements register](standard/REQUIREMENTS.md)

**Status:** working draft, 2026-12-26; independent standards project, no approved normative edition. Foundation 0.1 remains informative. [D-33](decisions/SHIS-TRANSITION-2026-12-26.md) records the owner's choice of name and direction, not blanket approval of proposed requirements.

## Purpose and scope

Make necessary functional and informational complexity manageable without sacrificing legitimate task outcomes. Favor correctness, accessible completion, human control, continuity, learnability, and sustainable efficiency over component counts, conformity to a preferred layout, or click minimization. An interface is a means for a person to act on a system: output, input, feedback, state and recovery matter as much as visuals.

| Layer | Responsibility | Current status |
|---|---|---|
| Philosophy | Why; [13 SDP principles](PHILOSOPHY.md), evidence and tensions | Foundation 0.1 informative |
| Standard | What observable outcomes are intended; scope, requirements, applicability, verification, exceptions | [Initial candidates](standard/REQUIREMENTS.md), not binding |
| Profiles | Which outcomes and tests apply to a particular interaction modality and context | Desktop/web first; additional profiles pending |
| Engineering and research | How a product can achieve outcomes; alternatives, patterns, architecture, synthetic tests and studies | Existing [guidelines](guidelines/SCREEN-DESIGN.md), [patterns](guidelines/DESIGN-PATTERNS.md), [architecture](architecture/PRESENTATION-ARCHITECTURE.md), [research](research/RESEARCH-AGENDA.md) |
| Governance | Who accepts a revision, decides exceptions and integrates requirements into development | Proposed below, no new enforcement |

### Intended profiles

| Profile | Scope / examples | Evidence boundary |
|---|---|---|
| GUI desktop | Windows, Linux, macOS native interaction; meaningful labels, keyboard, window lifecycle, scaling, actual assistive technology | Existing desktop-centered work; browser proxies do not establish native accessibility |
| GUI web | Browser semantics, focus, reflow, navigation, status and recovery | Existing HTML prototypes and browser regression; no blanket product conformance |
| CLI | Interactive commands, predictable options and errors, exit status, text/structured output, explicit destructive intent and recoverability | Transfer candidate; no GUI widget requirements, terminal or automation-interaction verification open |
| TUI | Terminal focus/navigation, resize, non-color status, alternate access paths | Transfer candidate; separate terminal/assistive verification |
| Mobile/touch | Target activation, gesture alternatives, orientation, interruption, accessible inputs | Future profile; device evidence missing |
| Speech / multimodal | Understandable feedback, ambiguity correction, alternate input/output, explicit confirmation where meaningful | Future profile; no mandatory microphone or sensing |
| Human–AI interaction | Distinguish suggestions from confirmed actions, limitations, target/scope, control and recovery | Future profile; no agent autonomy or AI implementation approved |

Pure machine-to-machine API design, domain logic, authorization architecture, visual branding, product scope, and research tooling are not governed here as independent specifications. SHIS is concerned with their observable consequences for human interaction. Human-facing diagnostic output and API consoles can fall within a declared profile. A small tool may need a single bounded review; feature count or implementation technology alone does not determine review depth.

## Status and wording

- **INFORMATIVE:** established principle, guideline, example or research evidence; no mandatory product obligation.
- **CANDIDATE:** proposed, reviewable requirement with stable ID, applicability, rationale, acceptance scenario and limits. “Must” in a candidate describes its intended test condition, **not an active obligation**.
- **APPROVED:** only a recorded owner decision for a specified revision, version, profile, applicable products, verification criteria and effective/transition policy can activate an obligation. No such requirements are created by this transition.
- **DEPRECATED / SUPERSEDED:** retain ID, prior text and evidence; record replacement, reason, date and migration guidance. Never reuse an ID for a different meaning.

For an approved edition, MUST would mark a required outcome in the declared scope, SHOULD a recommendation with documented trade-off where relevant, and MAY an option. No status can override law, security, accessibility or an existing approved product obligation. Conflicts go to the responsible owners; do not silently weaken a protection. A principle does not by itself mandate a widget, pattern, toolkit, framework or service architecture.

## Proposed review and decision model

1. **Before implementation:** identify the real task, target platform, actor and permissions, relevant approved product constraints, consequences of mistakes, and baseline/no-change alternative. Select applicable candidate checks (or approved requirements once they exist). Establish observable acceptance criteria and proportionate depth A/B/C per [RM-11](guidelines/REVIEW-EVIDENCE-PRACTICE.md); escalate on actual risk, not software size alone.
2. **Before merge:** exercise applicable positive and negative paths at the smallest realistic layer; record expected/observed results, revision, environment, independent state/effect checks where relevant, and gaps. Separate stable engineering invariants (wrong-target mutation, false success, inaccessible necessary action) from usability hypotheses. A reproduced invariant violation can justify a targeted bug fix without claiming better ergonomics.
3. **Before release:** test applicable actual host/input/assistive and service boundaries; choose product-specific release disposition under the existing product's gates. Use [TR-01–TR-15](templates/PRODUCT-TRANSFER-CHECKLIST.md) as a candidate review aid, not a second automated gate. Keep a single evidence record; split compound rows into individually applicable observations.

Each check records applicability (with reason for N/A), status PASS / FAIL / OPEN (PARTIAL only with listed subchecks), blocked/not-run distinction, evidence method and revision, remaining risk, owner and disposition. Design specified, technical verification, actual product verification, comparative/user evidence and approval are separate fields; never aggregate passes into a certification or safety percentage. Use the existing [evidence register](research/VALIDATION-EVIDENCE.md) and RM-11 conventions; negative findings and rejected alternatives remain accessible. Research involving people is independently subject to the [ethics review](ethics/RESEARCH-ETHICS.md); there is no independent external oversight at present and no statutory/ISO/WCAG conformity claim.

### Proposed change control

The SHIS maintainer prepares bilingual revisions, trace links, rationale and change classification (editorial vs new/changed outcome). The owner decides the exact candidate text and profile. Before any normative activation specify: referenced prior and new revision, scope/applicability and explicit exclusions, acceptance tests/evidence and limitations, effective point and legacy migration window, affected product owner(s), maintenance ownership, exception authority and expiry/review condition. No automatic retroactive redesign. An exception record names the requirement/version, context, alternative safeguard, residual risk, approver, duration/reassessment and evidence; an unresolved critical risk cannot be hidden behind a waiver. A previously applicable product safeguard remains in force unless changed through its own approval process.

## Relationships

| SASD workstream | Owns | Handoff |
|---|---|---|
| SHIS | Interaction outcomes, principles, profile scope, evidence, candidate rules and revision history | Versioned IDs and verifiable criteria |
| [SASD Development Standard](https://github.com/Robin-Goerlach/SASD-Development-Standard) / RDS | Development process, architecture/testing discipline, existing approved requirements | Informative references now; explicit adoption decision later |
| SASD Quality Gates | Enforcement process, entry/merge/release evidence and exception policy if adopted | Consume approved scoped SHIS criteria later; avoid duplicate gates |
| [SASD UI Toolkit](https://github.com/Robin-Goerlach/SASD-UI-Toolkit) | Reusable implementation and platform contracts where genuine shared need exists | Examples/reference implementations; no mandatory toolkit dependency |
| [SASD PIMS](https://github.com/Robin-Goerlach/SASD-PIMS) / other products | Domain scope, authorization, data integrity, concrete workflow, platform tests and release | Consumed SHIS revision, actual evidence, decision and follow-up |
| SASD Ethics Standard | Ethics governance when integrated | Preserve separate study approvals; no automatic sensor/participant permission |

## Maturity and next actions

The [roadmap](ROADMAP.md) preserves RM-01–RM-18 and the [74 original open tasks](TODO.md). The [RM-10 readiness](decisions/RM-10-READINESS.md) G10-01–G10-07 still apply to the proposed informative 1.0; notably actual product/assistive evidence, governance and explicit release approval remain open. Name and direction are decided; adoption, normative editions and profile coverage are not. [PR #20](https://github.com/Robin-Goerlach/SASD-Human-Interface-Standard/pull/20) is a distinct transfer/critical review proposal; resolve it before a product redesign. No automatic research, release, gate, repository or product modification follows from this framework.
