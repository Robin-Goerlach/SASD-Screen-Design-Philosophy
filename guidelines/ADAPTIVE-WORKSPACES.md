# Adaptive workspaces — RM-08 design review

[Deutsch](ADAPTIVE-WORKSPACES.de.md)

**Outcome:** design and evidence review complete. Keep the static view as the baseline. Retain one explainable, dismissible suggestion with stable command positions as a comparison candidate for H-C07. Implementation is deferred pending explicit authorization and a concrete task to evaluate. There are no RM-08 measurements with users.

## 1. Stable view and control

At first use, present the full task with adaptation off. Every command retains its familiar location, label, meaning and keyboard route within the current layout. A narrow or enlarged view can reflow; the suggestion adds no further movement or change in focus order at the same viewport and text size. Keep rare, recovery and safety-critical functions reachable by their usual routes. Preserve the active field, selection, record, draft and filter across appearance changes and resets. Apply system accessibility settings throughout, including the static view. The [RM-07 tests](WORKSPACE-PREFERENCES.md#rm-07-work-package-outcome) support parts of this baseline in one HTML example. They measure neither adaptive changes nor usability in a product.

For an offered appearance preference, provide **Static**, **Manual** and **Rules enabled** modes, plus a separate switch for contextual suggestions. Expose a plain-language reason and the affected workspace. Preview is a temporary, user-initiated rendering of a valid style. Cancel returns to the preceding effective style if still valid, otherwise to the next safe option. Confirming a preview creates a manual choice. Undo restores the previous requested mode and preference, evaluated against current accessibility settings and signal validity. Reset this workspace to Static, disable its adaptive signals and clear pending suggestions. Ordinary saved views, other workspaces and work data remain usable.

Resolve conflicts in this order.

1. Apply system accessibility requirements to every style. Keep a readable static style available. Every permitted style must preserve warnings, labels and focus. Use the static style if an alternative cannot meet that constraint.
2. Honor an explicit manual style or a user-initiated preview. Preview is optional and changes only presentation. While typing, pointing at a control or reviewing a confirmation, defer background changes and suggestions. Apply accessibility constraints, an explicit disable and reset immediately without changing the domain state or moving focus.
3. In enabled rule mode, use only fresh, valid inputs that the user enabled individually. If relevant signals disagree and the rule has no justified precedence, or if data is missing, stale or invalid, use the static style at the next safe interaction boundary. Re-evaluate the current inputs at that boundary rather than replaying a queued change.
4. Contextual recommendations remain in a separate, fixed place. Show a short reason when the user has enabled suggestions and the current task warrants one. Dismissing suppresses that suggestion for the same task occurrence. A task change, expiry, opt-out or reset clears it. Accepting applies only the stated presentation choice, with undo; it never runs the highlighted command.

## 2. Conditions for each signal

| Signal | Proposed use and boundary |
| --- | --- |
| Local time and date | An independently enabled schedule for a manually selected style. Revalidate after clock, zone or daylight-saving changes. The schedule makes no claim about room light or what the person needs. |
| Weather | An opt-in contextual hint with a manually entered place and freshness limit. An unavailable or stale result has no effect. Outdoor weather never substitutes for indoor light measurement or automatically requests precise location. |
| Actual illumination | Consider a suitable ambient light sensor first. Check placement, repeatability and calibration against a reference before defining thresholds. Use different enter/leave thresholds and sustained readings before changing state. Thresholds, dwell time and expiry require evidence for the device and task. Camera research remains separate. |
| Device and viewport | Reflow to keep content usable at the current size without tracking device history or inferring expertise. Preserve access to commands, reading order and focus. |
| Current task | With suggestions enabled, a known and visible workflow step can justify a reversible suggestion. State why it is shown and scope it to that step. |
| Individual needs | Let people choose font, contrast, density or another supported preference directly. Respect system accessibility settings and avoid collecting diagnoses. |
| Behavior history and learning | Separate research question covering necessity, local data minimization, retention, explanation, deletion and revocable participation before any collection. A learned pattern never changes permissions or hides rare commands. |

## 3. Evidence from separate research areas

| Area and primary material | Finding, limits and RM-08 implication |
| --- | --- |
| AUI · [Findlater and McGrenere, CHI 2004, full paper](https://www.cs.ubc.ca/labs/edapt/papers/findlater2004.pdf), SRC-029 | Controlled split-menu study with 27 retained participants. The fixed menu was faster than the adaptive menu in that setup. Most participants preferred the manually configurable menu. Compare real task performance and preference separately. The study does not test modern assistive-technology workflows or the proposed single suggestion. |
| AUI · [Findlater and McGrenere, CHI 2008, full paper](https://www.cs.ubc.ca/~joanna/papers/CHI2008_Findlater.pdf), SRC-030 | In a study of 36 people with desktop- and PDA-sized displays and a fixed control, more accurate adaptive menus helped performance and satisfaction especially on the smaller display. Awareness of the full item set declined. Measure rare-command discovery alongside speed. The task used split menus and predefined accuracy levels. |
| AUI · [Gajos et al., CHI 2008, author full text](https://www.eecs.harvard.edu/~kgajos/papers/2008/kgajos-chi08-predictability.pdf), SRC-010 | Twenty-three volunteers completed counterbalanced button-finding tasks. Both predictability and accuracy affected satisfaction, while only accuracy significantly improved performance or use in this task. The study compared simulated prediction conditions with computer-experienced users. It supports testing wrong suggestions deliberately, not generalizing its accuracy levels as product thresholds. |
| VIS · [Smartphones as a Light Measurement Tool, 2017, full paper](https://www.mdpi.com/2076-3417/7/6/616), SRC-031 | Controlled comparison of three smartphone models with a reference meter. Sensor and calibration choices affected error, especially at lower levels in the reported setup. Calibration and error estimates from those measurements do not transfer directly to another device or workplace. Evaluate repeatability separately and retain manual choice. |
| URT · [Slim et al., 2024, full paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC11627531/), SRC-032 | Across five tasks, the authors compared infrared tracking, manual video annotation and WebGazer in the lab, and both webcam methods online. Twenty of 32 lab participants had analyzable data for all methods. WebGazer was less sensitive to short or subtle effects. These fixation and language tasks do not validate detection of searches among small neighboring UI controls. Use ordinary task observations for the first comparison, without gaze collection. |

These are separate lines of evidence. A study of ambient-light precision does not establish a usability benefit from automatic style changes. Gaze estimation does not explain why a person looked at a control. The [VIS brief](../subprojects/VISUAL-ENVIRONMENT.md), [URT brief](../subprojects/EYE-TRACKING.md), and [AUI brief](../subprojects/ADAPTIVE-INTERFACES.md) keep their own questions and approvals.

## 4. Review cases walked through on paper

The observations below describe the result of applying the proposed rules to synthetic inputs. They are expected behaviors for a later implementation.

| Case | Input or sequence | Expected outcome |
| --- | --- | --- |
| RM08-01 | First open, then restart without a saved preference | Static task works without sensors, accounts or configuration. |
| RM08-02 | Manual style and an active scheduled change arrive together | The manual style remains active. A system contrast constraint takes priority if needed. |
| RM08-03 | A manually chosen workspace style is previewed, then canceled or confirmed | Cancel returns to the valid prior view. Confirm stores the preview as a manual choice. Undo restores the previous requested setting with current constraints. |
| RM08-04 | Forecast stale or contradictory inputs with no justified precedence | Use the static style at the next safe boundary. Weather does not stand in for actual illumination. |
| RM08-05 | Readings alternate around a threshold | Separate entry and exit thresholds plus a dwell period suppress oscillation. The exact values are open. |
| RM08-06 | Signal changes during typing or a confirmation, then becomes stale before work ends | Preserve focus, draft and the current task. Re-evaluate at the safe boundary and fall back to Static instead of applying the obsolete change. |
| RM08-07 | One task suggestion is dismissed, the same step remains, and then the record changes | No repeat for the dismissed task occurrence. Remove the old suggestion on record change. |
| RM08-08 | The user accepts a suggestion, then undoes or disables it | Apply and undo only its stated appearance choice. Disable removes pending suggestions and prevents new ones. The highlighted action is never invoked by acceptance. |
| RM08-09 | Corrupt or unreadable preferences, or reset in one of two workspaces | Use Static where the rule fails or the user resets. Leave the other workspace and in-progress work intact. Communicate a failed settings write or removal. |
| RM08-10 | Open a narrow, enlarged or forced-colors view and find a rare recovery command | Ordinary routes and keyboard focus remain available. Highlighting uses text or another non-color cue, without introducing separate layout movement. |

The paper review surfaced two concrete failure cases to carry into any implementation. An old suggestion can outlive its record, and a queued style can outlive its source reading. Scope suggestions to the current task occurrence and revalidate deferred changes at the safe boundary. An implementation still needs keyboard, accessibility and state-continuity checks against these cases.

## 5. H-C07 pilot and decision

For an authorized comparison, use the same synthetic order-review task and commands in two variants. A has a fixed view with no suggestion. B reserves the same area and offers one short textual suggestion with an explicit reason, dismissal and undo. Its highlight must fit inside the fixed region. Include repeated review steps, a deliberately wrong hint, an interruption and the rare recovery action. Use equally sized records and alternate variant order across participants. Use keyboard and pointer in relevant contexts and rehearse zoom, forced colors and actual assistive technology where applicable.

Measure routine and recovery steps separately. Record completion, errors including accidental activation, time to find the required and rare commands, effort to resume interrupted work, an explanation of what triggered the suggestion, and whether the person would keep it after repeated use. Record setup, dismissals and undo, along with accepted and incorrect hints, and assess their effect on the task separately. Set material time or effort criteria for the actual task before data collection. Stop the variant if a suggestion moves focus, blocks recovery, obscures a warning or changes work. Proceed beyond exploration only if a meaningful task benefit persists beyond initial novelty and the stable paths, accessibility and sense of control hold. Follow the [experiment template](../templates/EXPERIMENT.md) and [ethics review](../ethics/RESEARCH-ETHICS.md) before involving people.

**Disposition:** retain the original command positions and a readily usable static view. Carry the stable fallback, reversible suggestion and test cases into RM-09 as candidate guidance. Defer automatic rearrangement, automatic visual changes and behavioral learning. AUI-002, AUI-003, AUI-005, AUI-006, AUI-007, AUI-008 and AUI-009 remain research tasks. H-C07 remains open until the controlled comparison supplies evidence of benefit and disruption.
