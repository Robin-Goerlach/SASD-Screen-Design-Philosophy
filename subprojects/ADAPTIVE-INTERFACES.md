# Research brief: adaptive and self-learning user interfaces

**Status:** strategic research area, separate project conversation. No implementation as part of the Foundation. AUI-001–010.

## Starting point

An interface can adapt to its users and environment without destroying familiar landmarks. There is no single universal user; needs change with the situation. A usable default view must work without configuration. Adaptation is an offer, not a prerequisite. Learning capability is interesting for the Science in SASD and potentially for marketing, provided a real benefit is demonstrated.

| Approach | Decision |
|---|---|
| Static | Developer defines the base view |
| Configurable | User deliberately shapes it |
| Context-dependent | Predictable rules based on the current task |
| Adaptive | System reacts to observed usage or environment |
| Mixed initiative | System suggests, user decides |
| Self-learning | A learning model represents usage patterns; investigate separately |

Adaptability may concern environment, visual presentation, behavior, task, expertise, device, accessibility, workflow or information relevance. Not all adaptation requires AI. Rule-based environmental adaptation and self-learning interfaces are developed separately.

## Working hypothesis: Stable Core – Adaptive Workspace

Main navigation, orientation landmarks, safety-relevant functions, fundamental control locations and command meanings remain stable. Dashboard contents, favorites, expert levels, windows and layout are configurable; detail areas can be context-dependent. Optional suggestions may recommend frequent functions for quick access. Infrequent usage alone is no reason to hide recovery or other important functions.

Automatic changes to control positions or menu order are viewed critically. Alternative hypotheses: subtly highlight a frequently used button or enlarge it within a fixed area without displacing neighboring elements. This too can cause additional distraction. Optional quick access may be better. Do not automatically reassign keyboard shortcuts. Do not confuse usage statistics with domain importance.

## Environmental adaptation as a separate workstream

Examples: more perceptible contrast in bright light, a different background at dusk, reduced luminance of large surfaces at night; rain and sunshine are only indirect indicators. Individually configurable: time/date, weather, location, ambient light sensor, optional webcam, intervals, background, text, highlight colors, minimum contrast, font size, transition speed and manual override. Not all products must implement every option. Users with individual needs can disable adaptation fully or partly. No color adjustments that obscure warnings or convey information through color alone. Consider system-wide accessibility settings.

Investigate conflicting data, thresholds, averaging, hysteresis, manual lock, preview, reset and static fallback. No surprising changes during critical input. Do not combine pure light measurement and eye tracking without separate approvals. See [visual environment](VISUAL-ENVIRONMENT.md).

## Self-learning interfaces – open questions

What data is required and justified by the benefit? How can learning remain local, data-minimizing and transparent? How can we distinguish habit, routine, domain importance and interaction errors? When is a suggestion helpful, when disruptive? Can users reject, undo, reset and switch off at any time? Which models or simple heuristics suffice? What long-term effects do suggestions, configuration and positional stability have on acceptance and work performance? No automatic assessment of individuals and no changes to permissions. No covert learning.

Start research with small reproducible variants: stable view, user-configured quick access, subtle highlighting, explainable suggestion. Discuss further automated adaptation only with sufficient evidence. The actual technical architecture and roadmap remain open.

**RM-08 outcome:** See the [design and evidence review](../guidelines/ADAPTIVE-WORKSPACES.md) for conditional patterns, the static fallback, paper cases and the proposed H-C07 comparison.
