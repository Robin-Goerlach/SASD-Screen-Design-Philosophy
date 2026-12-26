# Evidence register and first validation comparison

[Deutsch](VALIDATION-EVIDENCE.de.md)

Starting point for [RM-06](../ROADMAP.md), RES-001, RES-002 and RES-007. The entries distinguish a checked behavior, a published finding and an open usability hypothesis. They reflect the available repository and review snapshots on 2026-12-19.

## Evidence and limits

| Hypothesis and design | Evidence available | What remains to establish |
|---|---|---|
| H-C01 · Collapsed desktop details | [RM-02 protocol and technical run](DESKTOP-EXPANDER-PILOT.md). Automated DOM checks exercised draft continuity and the error route. | Discoverability, burden, real keyboard and screen-reader operation, and comparison with visible details. |
| H-C03 · Task-specific views | [RM-03 browser walkthrough](../guidelines/TASK-VIEWS.md#technical-walkthrough--2026-12-18). Five cases exercise switching, focus and preservation of draft and access state. | Whether a named view makes the work clearer than an inline inspector. |
| H-C05 · Relevance filters | [RM-03 dashboard walkthrough](../guidelines/DASHBOARD-SCOPE.md#technical-walkthrough--2026-12-18). Six cases check counts, filtering, archive and return context. | Discoverability of an excluded or older record and the user's effort in realistic work. |
| H-C06 · Supportive validation | [RM-04 review snapshot](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/blob/9fc1c803d085bdf1746a48198b1da0ee42f236b8/guidelines/INPUT-VALIDATION.md). Chromium checks show that error recovery, help and save paths work. SRC-027 and SRC-028 provide external research context. | How the time of the first validation affects interruption, correction and uncertainty in this form. |
| H-C04 and H-C08 · Working across windows and resume | [RM-05 review snapshot](https://github.com/Robin-Goerlach/SASD-Screen-Design-Philosophy/blob/ec6b2b48e4a025709c9895445c6c49881414505d/architecture/WORK-CONTINUITY.md). Browser checks cover conflicts, an actual browser restart and simulated monitor geometry. | Whether the cues reduce resumption effort, native window-platform behavior, and parallel work in a product. |

The W3C guidance in SRC-004 informs labels, errors and status messages. The Bargas-Avila et al. abstract (SRC-027) reports better outcomes for feedback after completing the form in two studies. Its exact feedback variants and estimates require full-text review. Seckler et al. (SRC-028, full text) tested changes to multiple guidelines together, which motivates collecting both objective and subjective observations. Neither source isolates the exact two alternatives below in this inspection workflow. The technical runs above record operating behavior. They supply no measured participant workload.

## Protocol draft — VAL-01, timing of the first error

**Question (H-C06, SDP-020):** In the fictional inspection form, does showing the first error when leaving a changed field help users correct it sooner, or interrupt their work compared with showing it on the first attempt to save?

- **A:** First show a duration error at the first save attempt, as in the pinned RM-04 walkthrough. **B:** For duration only, first show the same inline error when the user leaves that field after entering an invalid value. Both variants keep the same rule (whole minutes 15–120), field order, always-visible range, existing errors, suggestion, focus behavior at submit, summary and save logic. Open the duration section in both at the start. Keep correction behavior after the first error identical.
- **Cases:** X uses title “Werkstatt”, estimate 12 minutes and note “Tür prüfen”. Y uses title “Lager”, estimate 13 minutes and note “Regal prüfen”. Give the same instruction in both: transfer the values, use the nearest permitted whole minute if necessary, and save. For both, a correct saved record has duration 15 and the given title and note. Users may enter 15 directly. Record such trials as no opportunity to observe feedback timing, retaining them in overall completion counts.
- **Order:** Run a technical dry run first with keyboard and pointer and verify that timing alone changes. For a later four-person exploratory exercise, assign X/A then Y/B, X/B then Y/A, Y/A then X/B, and Y/B then X/A across the four sessions. Use the same input method, viewport and browser within each pair. A brief practice task uses a separate neutral case and exercises navigation without triggering either validation condition.
- **Measures:** From task start to confirmed save, record correct save without help, blocked save attempts, whether correction happened before the first save, and assistance or abandonment. Ask immediately after each task about perceived interruption and uncertainty using separate scales from 1 (not at all) to 5 (very strongly). Ask preference and reason after both. Use a manual stopwatch. Separate unassisted completion from completion after help. Count a task stopped at 120 seconds as incomplete, and mark technical failures separately instead of omitting them silently.
- **Decision:** Preserve correction and valid values first. On equal unassisted correctness, consider a variant for further testing if at least three comparable pairs point in the same direction for perceived interruption and correction or attempt counts do not worsen for those pairs. Report other patterns as mixed or inconclusive. Treat each pair with no feedback opportunity as unavailable for the timing comparison and state its count. A preference or a faster time alone carries no decision. The proposed scale, time limit and decision rule are exploratory.
- **Ethics and status:** This is a draft with no participant results. Consult the [ethics checklist](../ethics/RESEARCH-ETHICS.md) before any voluntary trial. Use fictional form data, manual notes without names, visible timing, and a predefined local retention and deletion plan. No camera, audio or recording is needed. Stop on withdrawal, and record no personal or task content in the public repository. Report this setup, outcomes and negative findings with the [experiment template](../templates/EXPERIMENT.md).

## Technical dry run — 2026-12-19

The [HTML comparison](../examples/rm-06/SASD-RM-06-Validierungsvergleich.html) uses the same form logic for both variants. The [Playwright check](../examples/rm-06/check-validation-timing.cjs) passed in Chromium 158.0.8127.0 at 1,100 and 320 CSS pixels for X and Y. Both kept the field neutral during typing. Only B first showed the inline error on leaving the field. Both showed the same summary on save and preserved the note through correction. The check used pointer and keyboard input.

With Playwright and Chromium installed, run `node examples/rm-06/check-validation-timing.cjs`. Optionally set `SDP_CHROMIUM_PATH` to its executable. The dry run supplies no measure of preference, uncertainty or perceived interruption. A voluntary study and spoken assistive output remain open.


## Actual product follow-up — 2026-12-26 (candidate)

[First PIMS transfer review](PIMS-PRODUCT-TRANSFER-2026-12-26.md): SDP-PAT-01/04 and RM-12/13 now have bounded actual product technical evidence, including two reproducible negative native control results and an ambiguous write-outcome characterization. H-C03/05/06/08 remain hypotheses; no U, manual native/assistive test or proof of lower effort. Retain both positive domain safeguards and negative findings; no owner approval or gate closure.
