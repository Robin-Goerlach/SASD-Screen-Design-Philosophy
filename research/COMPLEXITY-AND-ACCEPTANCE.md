# Research: complexity displacement, acceptance and long-term productivity

Version 0.1 · hypotheses and experimental questions, not demonstrated effects. Tasks SDP-004/005, SDP-010–014, SDP-024/025/029.

## Starting point

A visually calm interface can shift interaction effort elsewhere. Fewer visible components may mean more navigation, window switching, memory load, configuration or hidden knowledge. Conversely, dense interfaces may make comparison easier for experienced users. We minimize total avoidable burden, not a single number. Acceptance is a separate concern: what users do not voluntarily adopt may provide no benefit, but habituation can also conceal disadvantages.

## Hypotheses to evaluate

| ID | Hypothesis | Alternative explanation/risk |
|---|---|---|
| H-C01 | An expander/accordion improves orientation and reduces distraction compared with permanently open details | Functions are overlooked or search time increases |
| H-C02 | Breadcrumbs and recognizable next steps facilitate context recovery after interruption | Additional bar consumes space; domain structure unclear |
| H-C03 | Multi-layered expert presentation facilitates entry and progression | Users cannot find hidden functions or are uncertain about mode |
| H-C04 | Multi-window operation supports comparison and parallel tasks | Window switching and context confusion outweigh benefits |
| H-C05 | Relevance filters reduce information overload | Important excluded information is not noticed |
| H-C06 | Supportive validation and good hints reduce uncertainty | Too many hints and red/green signals create sensory overload |
| H-C07 | Stable control locations plus optional highlighting support fast repeated work | Highlighting distracts, resizing displaces neighboring elements |
| H-C08 | Resumption cues reduce effort after interruption | Recovery of old contexts confuses users when work has changed |
| H-C09 | Good defaults and configurable views increase acceptance | Configuration costs or unfamiliar changes counteract benefits |

The [evidence register for selected hypotheses](VALIDATION-EVIDENCE.md) records technical results and open validation questions.

## First comparison proposal: desktop component reduction

An identical domain task, e.g. enter a record and locate a rarely used detail. Variants: A permanently visible, B expander/accordion, C tabs, D separate window, E contextual panel. Select only two variants for the first study; hold functionality, data, labels, screen size and task constant. Vary order, document prior knowledge, consider learning and fatigue. Also test errors in collapsed areas, keyboard interaction and resumption after a short interruption. Gather user feedback after both variants, not just observer judgment. First research the prevalence of accordions on desktop versus web; technical availability does not prove ergonomic benefit.

The [desktop expander protocol](DESKTOP-EXPANDER-PILOT.md) specifies A and B in a fictional record editor. Both use the same domain task and visible error message. A dry run will check whether discoverability, resumption and recovery can be observed separately.

## Measures and limitations

Effectiveness (task completed correctly), time to first success, task time, error rate, error recovery time, clicks and mouse travel, switching between windows, search and orientation effort, resumption time, discoverability, configuration effort. Collect subjective strain, trust, sense of control, acceptance and reasons for preference separately. Consider first-use learnability, recognition after a break, experienced use and sustainable manageability as functions and data grow. Do not equate domain expertise with software proficiency.

A single self-test is exploratory and not representative. Speed can come at the expense of accuracy or acceptance. Claims about emotions require appropriate measurement; do not infer emotions from gaze data. No unnecessary stress experiments. Investigate whether new patterns are accepted after habituation and whether familiar interfaces have disadvantages masked by habit. Document results even when they disprove hypotheses.

## Long-term research questions

How can learnability, masterability (working term), memorability and sustainable usability (working term) be distinguished? How can we measure resumption lag and orientation recovery time traceably? What roles do decision effort, memory load, interaction uncertainty, predictability and recoverability play? How can existing workflows remain familiar after version changes? What are the effects of accessibility, time pressure, experience and individual configuration? Which criteria justify changing a popular solution or rejecting a technically faster solution?

Use the [experiment template](../templates/EXPERIMENT.md); optional eye-tracking measurements only after separate validation and ethics review. Provisional recommendations are already usable without measurement hardware.
